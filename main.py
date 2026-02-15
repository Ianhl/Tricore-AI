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
from llm_utils import build_messages, decide_params, generate_flashcards_from_conversation, select_mode_from_uuid, text_to_speech
from fastapi.staticfiles import StaticFiles

OPENAI_API_KEY = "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"

# -------------- SETUP -----------------  #
app = FastAPI()

client = AsyncOpenAI(
    api_key=OPENAI_API_KEY
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True
)

database_models.Base.metadata.create_all(bind=engine)


# Mount static files directory for serving audio files
# Create the directory if it doesn't exist
os.makedirs("static/audio", exist_ok=True)
app.mount("/static", StaticFiles(directory="static"), name="static")


@app.get("/")
def greet():
    return {"message": "Welcome to Fast API"}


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
    db_conversations = db.query(database_models.Conversation).all()
    return db_conversations


@app.get("/messages")
def get_all_messages(db: Session = Depends(get_db)):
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
async def chat(req: models.ChatRequest, db: Session = Depends(get_db)):
    """
    Chat endpoint that integrates conversation history with LLM modes.
    """
    # 1) Verify conversation exists
    convo = db.query(database_models.Conversation).filter(
        database_models.Conversation.id == req.conversation_id
    ).first()
    if not convo:
        raise HTTPException(status_code=404, detail="Conversation not found")
    
    selected_mode = select_mode_from_uuid(req.conversation_id)

    # 2) Save user message
    user_msg = database_models.Message(
        conversation_id=req.conversation_id,
        role="user",
        content=req.message,
    )
    if not convo.description == "Untitled conversation":
        response = await client.chat.completions.create(
            model="gpt-4o",
            messages=[
                {"role": "system", "content": "You create short conversation titles. Respond with ONLY the title, no labels or extra text."},
                {"role": "user", "content": f"Create a 4-word title for this message: {user_msg.content}"}
            ],
            temperature=0.7,
            max_tokens=20  # Limit output length
        )
        reply_text = response.choices[0].message.content.strip()
        # Remove any quotes or extra formatting
        reply_text = reply_text.strip('"').strip("'")
        convo.description = reply_text
        db.commit()

    # print(response.choices[0].message.content)
    
    db.add(user_msg)
    db.commit()

    # 3) Load recent history
    history = get_last_messages(db, req.conversation_id, limit=12)

    # 4) Build messages with mode-specific system prompt
    messages = build_messages(req.message, selected_mode)
    
    # 5) Add conversation history (skip the last message since it's already in messages)
    # Insert history between system prompt and current user message
    system_message = messages[0]  # The system prompt
    current_user_message = messages[1]  # Current user input
    
    # Build full message list: system + history + current
    full_messages = [system_message]
    
    # Add history (excluding the last message we just added)
    for m in history[:-1]:  # Exclude the last one (current user message)
        full_messages.append({"role": m.role, "content": m.content})
    
    # Add current user message
    full_messages.append(current_user_message)

    # 6) Get temperature and presence_penalty based on mode
    temperature, presence_penalty = decide_params(selected_mode)

    # 7) Call OpenAI
    try:
        result = await client.chat.completions.create(
            model="gpt-4o-mini",
            messages=full_messages,
            temperature=temperature,
            presence_penalty=presence_penalty,
            max_tokens=300,  # Adjust as needed
        )
        
        reply_text = result.choices[0].message.content.strip()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"OpenAI API error: {str(e)}")

    # 8) Save assistant response
    assistant_msg = database_models.Message(
        conversation_id=req.conversation_id,
        role="assistant",
        content=reply_text,
    )
    db.add(assistant_msg)
    db.commit()

    # return {"reply": reply_text}
    # audio_file_path = await text_to_speech(reply_text, client)
    # return {"reply": reply_text, "audio_file_path": audio_file_path}
    # return {"reply": reply_text, "audio_file_path": "http://localhost:8000/audio/file.mp3"}

    audio_file_path = await text_to_speech(reply_text, client)
    
    return {"reply": reply_text, "audio_file_path": audio_file_path}


