from datetime import datetime

SUPPORTED_LANGUAGES = ['english', 'spanish', 'french', 'german']
CLARIFICATION_TRIGGERS = ['clarify', 'unclear', 'more details', 'more information']

PRESET_INSIGHTS = {
    'english': 'This prompt can be improved by clarifying the desired output and adding a concrete goal.',
    'spanish': 'Esta solicitud puede mejorarse especificando el resultado y el estilo deseado.',
    'french': 'Cette invite peut être enrichie en précisant le format et le contexte souhaités.',
    'german': 'Dieser Prompt lässt sich verbessern, indem Sie das gewünschte Ergebnis genauer beschreiben.',
}

INSIGHT_LIBRARY = [
    {
        'id': str(i),
        'prompt': f'Sample insight prompt {i}',
        'language': 'english',
        'status': 'SUCCESS' if i % 3 else 'NEEDS_CLARIFICATION',
        'insight': f'Dummy insight message for item {i}.',
        'clarification': None if i % 3 else 'Please add a bit more context for the request.',
        'createdAt': datetime.utcnow().isoformat() + 'Z',
    }
    for i in range(1, 21)
]
