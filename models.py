from pydantic import BaseModel
from uuid import UUID
from typing import Optional

class CreateConversationResponse(BaseModel):
    conversation_id: UUID


class ChatRequest(BaseModel):
    conversation_id: UUID
    message: str
    mode: Optional[str] = None 


class ChatResponse(BaseModel):
    reply: str
    audio_file_path: str = None  # Optional audio path


class RenameConversationRequest(BaseModel):
    conversation_id: UUID
    title: str


class FlashcardGenerationResponse(BaseModel):
    flashcards: list[dict]  # [{"question": "...", "answer": "..."}]
    summary: str