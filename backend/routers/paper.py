from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.database import get_db
from services.paper_queries import (
    get_all_papers,
    get_paper,
    search_saved_papers,
    delete_paper,
)

from services.paper_search import search_online_papers

# Create router FIRST
router = APIRouter(
    prefix="/papers",
    tags=["Paper Management"]
)

# THEN define routes

@router.get("/online/search")
def online_search(query: str):
    return search_online_papers(query)


@router.get("/")
def all_papers(db: Session = Depends(get_db)):
    return get_all_papers(db)

# ...rest of your routes...
@router.get("/{paper_id}")
def paper_details(
    paper_id: int,
    db: Session = Depends(get_db)
):

    return get_paper(
        db,
        paper_id
    )


@router.get("/search/{keyword}")
def search_database(
    keyword: str,
    db: Session = Depends(get_db)
):

    return search_saved_papers(
        db,
        keyword
    )


@router.delete("/{paper_id}")
def remove_paper(
    paper_id: int,
    db: Session = Depends(get_db)
):

    success = delete_paper(
        db,
        paper_id
    )

    return {
        "deleted": success
    }