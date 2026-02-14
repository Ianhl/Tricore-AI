from pydantic import BaseModel
from uuid import UUID

class CreateConversationResponse(BaseModel):
    conversation_id: UUID


class ChatRequest(BaseModel):
    conversation_id: UUID
    message: str
    mode: str


class ChatResponse(BaseModel):
    reply: str
    audio_file_path: str = None  # Optional audio path
