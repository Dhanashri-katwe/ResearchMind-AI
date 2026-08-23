from fastapi import APIRouter, Depends

from auth.auth_bearer import get_current_user

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/")
def dashboard(user=Depends(get_current_user)):
    return {
        "message": "Welcome to ResearchMind AI Dashboard",
        "user": user
    }


@router.get("/stats")
def dashboard_stats(user=Depends(get_current_user)):
    return {
        "papers_read": 0,
        "saved_papers": 0,
        "search_history": 0,
        "ai_summaries": 0
    }