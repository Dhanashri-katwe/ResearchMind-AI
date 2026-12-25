
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.database import get_db
from auth.auth_bearer import get_optional_current_user
from coordinator.coordinator_agent import run_research_pipeline

router = APIRouter(
    prefix="/research",
    tags=["Coordinator Agent"]
)


@router.post("/")
def research(
    query: str,
    db: Session = Depends(get_db),
    current_user=Depends(get_optional_current_user)
):
    user_id = current_user["user_id"] if current_user else None

    print("=" * 60)
    print("RESEARCH REQUEST")
    print("Query:", query)
    print("Logged-in User ID:", user_id)
    print("=" * 60)

    return run_research_pipeline(
        db=db,
        query=query,
        user_id=user_id
    )
