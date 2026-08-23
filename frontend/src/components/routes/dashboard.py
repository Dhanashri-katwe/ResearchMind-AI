from fastapi import APIRouter

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)

@router.get("/stats")
def get_dashboard_stats():
    return {
        "papers_read": 0,
        "saved_papers": 0,
        "search_history": 0,
        "ai_summaries": 0
    }