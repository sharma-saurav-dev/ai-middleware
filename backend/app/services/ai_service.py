from typing import Dict
from app.db.dummy_data import PRESET_INSIGHTS, SUPPORTED_LANGUAGES, CLARIFICATION_TRIGGERS

"""AI service layer.

This module contains a dummy AI service implementation used by the prompt
processing workflow. It validates supported languages and generates stubbed
responses for the frontend.
"""

class AIService:
    """A simple AI response generator for prompt middleware.

    This class is intentionally lightweight and uses local dummy data to
    simulate AI responses in development.
    """

    def __init__(self) -> None:
        """Initialize the AI service with the supported language list."""
        self.supported_languages = SUPPORTED_LANGUAGES

    def is_supported_language(self, language: str) -> bool:
        """Return True if the requested language is supported."""
        return language.lower() in self.supported_languages

    def generate_response(self, prompt: str, target_language: str) -> Dict[str, str]:
        """Generate a dummy AI response based on prompt content.

        Args:
            prompt: The user prompt submitted from the frontend.
            target_language: The language target for the AI response.

        Returns:
            A dict containing `status` and `message` keys that describe the
            simulated AI result.
        """
        normalized = prompt.strip().lower()

        # If prompt contains any clarification triggers, ask for clarification
        if any(trigger in normalized for trigger in CLARIFICATION_TRIGGERS):
            return {
                'status': 'NEEDS_CLARIFICATION',
                'message': 'I need more details to provide the best results.',
            }

        # Create a short, contextual summary to make responses vary with the prompt
        words = prompt.strip().split()
        snippet = ' '.join(words[:12])
        if len(words) > 12:
            snippet = snippet + '...'

        insight = PRESET_INSIGHTS.get(target_language.lower(), PRESET_INSIGHTS['english'])
        # Include a small prompt summary so outputs reflect the input
        message = f"{insight} Summary: \"{snippet}\". Translated output will focus on {target_language}."

        return {
            'status': 'SUCCESS',
            'message': message,
        }
