import os
from uuid import UUID
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from database import session, engine
import database_models
from sqlalchemy.orm import Session
from sqlalchemy import asc, desc
import models
from openai import AsyncOpenAI
from llm_utils import build_messages, decide_params, text_to_speech
OPENAI_API_KEY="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"


# -------------- SETUP -----------------  #
app = FastAPI()

client = AsyncOpenAI(
    api_key=OPENAI_API_KEY
)

app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:3000", "http://localhost:5173"],
    allow_methods=["*"],
    allow_credentials=True,
    allow_headers=["*"],
)

database_models.Base.metadata.create_all(bind=engine)


@app.get("/")
def greet():
    return("Welcome to Fast API")


def get_db():
    db = session()
    try:
        yield db
    finally:
        db.close()


# HELPER FUNCTIONS

def get_last_messages(db: Session, conversation_id: UUID, limit: int = 12):
    """
    Get last N messages ordered oldest -> newest.
    """
    msgs = (
        db.query(database_models.Message)
        .filter(database_models.Message.conversation_id == conversation_id)
        .order_by(desc(database_models.Message.created_at))
        .limit(limit)
        .all()
    )
    return list(reversed(msgs))



# Routes

@app.post("/conversations", response_model=models.CreateConversationResponse)
def create_conversation(db: Session = Depends(get_db)):
    convo = database_models.Conversation()
    db.add(convo)
    db.commit()
    db.refresh(convo)
    return {"conversation_id": convo.id}

@app.get("/conversations")
def get_all_conversations(db: Session = Depends(get_db)):
    #query
    db_conversations = db.query(database_models.Conversation).all()
    return db_conversations

@app.get("/messages")
def get_all_messages(db: Session = Depends(get_db)):
    #query
    db_messages = db.query(database_models.Message).all()
    return db_messages
    


@app.patch("/conversations/{conversation_id}/rename")
def rename_conversation(conversation_id: UUID, req: models.RenameConversationRequest, db: Session = Depends(get_db)):
    """
    Rename a conversation
    """
    convo = db.query(database_models.Conversation).filter(
        database_models.Conversation.id == conversation_id
    ).first()
    
    if not convo:
        raise HTTPException(status_code=404, detail="Conversation not found")
    
    convo.title = req.title
    db.commit()
    db.refresh(convo)
    
    return {"conversation_id": convo.id, "title": convo.title}


@app.post("/conversations/{conversation_id}/generate-flashcards", response_model=models.FlashcardGenerationResponse)
async def generate_flashcards(conversation_id: UUID, db: Session = Depends(get_db)):
    """
    Generate flashcards from conversation history using LLM
    """
    # 1) Verify conversation exists
    convo = db.query(database_models.Conversation).filter(
        database_models.Conversation.id == conversation_id
    ).first()
    if not convo:
        raise HTTPException(status_code=404, detail="Conversation not found")
    
    # 2) Get all messages from the conversation
    messages = db.query(database_models.Message).filter(
        database_models.Message.conversation_id == conversation_id
    ).order_by(database_models.Message.created_at).all()
    
    if len(messages) == 0:
        raise HTTPException(status_code=400, detail="No messages in conversation to generate flashcards from")
    
    # 3) Build conversation text for summarization
    conversation_text = ""
    for msg in messages:
        role_label = "Student" if msg.role == "user" else "Study Pilot"
        conversation_text += f"{role_label}: {msg.content}\n\n"
    
    # 4) Generate flashcards using LLM
    try:
        result = await generate_flashcards_from_conversation(conversation_text, client)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating flashcards: {str(e)}")





@app.post("/chat", response_model=models.ChatResponse)
def chat(req: models.ChatRequest, db: Session = Depends(get_db)):
    #Verification
    convo = db.query(database_models.Conversation).filter(database_models.Conversation.id == req.conversation_id).first()
    if not convo:
        raise HTTPException(status_code=404, detail="Conversation not found")

    # Save
    user_msg = database_models.Message(
        conversation_id=req.conversation_id,
        role="user",
        content=req.message,
    )
    
    db.add(user_msg)
    db.commit()

    #Load recent history
    history = get_last_messages(db, req.conversation_id, limit=12)

    # Build OpenAI messages
    
    openai_messages = [
        {"role": "system", "content": "You are a helpful assistant."}
    ]

    for m in history:
        openai_messages.append({"role": m.role, "content": m.content})

    # Call OpenAI

    messages = build_messages(models.ChatRequest.message, models.ChatRequest.mode)

    temperature, presence_penalty = decide_params(models.ChatRequest.mode)


    # result = client.chat.completions.create(
    #     model="gpt-4o-mini",
    #     messages=openai_messages,
    #     temperature=0.7,
    # )

    # reply_text = result.choices[0].message.content.strip()
    reply_text = "I am a man"

    # 6) Save assistant response
    assistant_msg = database_models.Message(
        conversation_id=req.conversation_id,
        role="assistant",
        content=reply_text,
    )
    db.add(assistant_msg)
    db.commit()

    return {"reply": reply_text}


