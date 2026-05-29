from math import ceil
from typing import Any, Dict, List

def paginate_list(items: List[Any], page: int, page_size: int) -> Dict[str, Any]:
    total_items = len(items)
    total_pages = max(1, ceil(total_items / page_size))
    current_page = min(max(1, page), total_pages)
    start = (current_page - 1) * page_size
    end = start + page_size

    return {
        'page': current_page,
        'page_size': page_size,
        'total_pages': total_pages,
        'total_items': total_items,
        'items': items[start:end],
    }
