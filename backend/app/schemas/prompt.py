from typing import Optional
from uuid import UUID
from pydantic import BaseModel, Field

class PromptRequest(BaseModel):
    prompt: str = Field(..., min_length=5)
    targetLanguage: str = Field(..., min_length=2)
    contextId: Optional[UUID] = None
