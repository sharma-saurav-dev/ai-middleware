from uuid import UUID
from fastapi import APIRouter, HTTPException, Query
from app.schemas.prompt import PromptRequest
from app.services.prompt_service import PromptService
from app.schemas.response import PromptResponse, PaginatedInsightsResponse

router = APIRouter()
service = PromptService()

@router.post('/prompt', response_model=PromptResponse)
async def submit_prompt(body: PromptRequest):
    if not body.prompt.strip() or len(body.prompt.strip()) < 5:
        raise HTTPException(
            status_code=400,
            detail={'prompt': 'Prompt must be at least 5 characters and cannot be empty.'},
        )

    if not service.is_supported_language(body.targetLanguage):
        raise HTTPException(
            status_code=400,
            detail={'targetLanguage': f"Unsupported language '{body.targetLanguage}'."},
        )

    return await service.process_prompt(body)

@router.get('/insights', response_model=PaginatedInsightsResponse)
async def list_insights(
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=50),
):
    return service.get_paginated_insights(page=page, page_size=page_size)
