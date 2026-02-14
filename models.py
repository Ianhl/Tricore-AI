from pydantic import BaseModel
from uuid import UUID

class CreateConversationResponse(BaseModel):
    conversation_id: UUID


class ChatRequest(BaseModel):
    conversation_id: UUID
    message: str


class ChatResponse(BaseModel):
    reply: str