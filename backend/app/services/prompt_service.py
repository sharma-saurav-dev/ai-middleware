import uuid
from datetime import datetime
from app.schemas.prompt import PromptRequest
from app.schemas.response import PromptResponse, InsightRow, PaginatedInsightsResponse
from app.services.ai_service import AIService
from app.utils.pagination import paginate_list
from app.db.dummy_data import INSIGHT_LIBRARY

class PromptService:
    def __init__(self) -> None:
        self.ai_service = AIService()

    def is_supported_language(self, language: str) -> bool:
        return self.ai_service.is_supported_language(language)

    async def process_prompt(self, body: PromptRequest) -> PromptResponse:
        result = self.ai_service.generate_response(body.prompt, body.targetLanguage)
        response = PromptResponse(
            status=result['status'],
            requestId=str(uuid.uuid4()),
            insight=result['message'] if result['status'] == 'SUCCESS' else None,
            clarification=result['message'] if result['status'] == 'NEEDS_CLARIFICATION' else None,
        )
        return response

    def get_paginated_insights(self, page: int = 1, page_size: int = 10) -> PaginatedInsightsResponse:
        page_data = paginate_list(INSIGHT_LIBRARY, page, page_size)
        return PaginatedInsightsResponse(
            page=page_data['page'],
            pageSize=page_data['page_size'],
            totalPages=page_data['total_pages'],
            totalItems=page_data['total_items'],
            items=[InsightRow(**item) for item in page_data['items']],
        )
