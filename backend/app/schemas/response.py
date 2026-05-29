from typing import Dict, List, Optional
from pydantic import BaseModel

class PromptResponse(BaseModel):
    status: str
    insight: Optional[str] = None
    clarification: Optional[str] = None
    requestId: str
    errors: Optional[Dict[str, str]] = None

class InsightRow(BaseModel):
    id: str
    prompt: str
    language: str
    status: str
    insight: Optional[str] = None
    clarification: Optional[str] = None
    createdAt: str

class PaginatedInsightsResponse(BaseModel):
    page: int
    pageSize: int
    totalPages: int
    totalItems: int
    items: List[InsightRow]
