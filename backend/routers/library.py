from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel

from database.database import get_db
from auth.auth_bearer import get_current_user
from services.library_service import (
    save_paper,
    get_saved_papers,
    delete_paper
)

router = APIRouter(
    prefix="/library",
    tags=["My Library"]
)


class PaperRequest(BaseModel):
    title: str
    authors: list[str]
    year: str
    abstract: str
    summary: str
    url: str
    saved_at: str


@router.get("/")
def library(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return get_saved_papers(
        db,
        current_user["user_id"]
    )


@router.post("/")
def save(
    paper: PaperRequest,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return save_paper(
        db,
        current_user["user_id"],
        paper.model_dump()
    )


@router.delete("/{paper_id}")
def delete(
    paper_id: int,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    deleted = delete_paper(
        db,
        current_user["user_id"],
        paper_id
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Paper not found."
        )

    return {
        "message": "Removed successfully."
    }