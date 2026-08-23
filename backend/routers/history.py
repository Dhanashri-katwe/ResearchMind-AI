from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database.database import get_db
from auth.auth_bearer import get_current_user

from services.history_service import (
    get_search_history,
    delete_search_history,
    clear_search_history,
)


router = APIRouter(
    prefix="/history",
    tags=["Search History"]
)


@router.get("/")
def history(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    user_id = current_user["user_id"]

    history_items = get_search_history(
        db=db,
        user_id=user_id
    )

    return [
        {
            "id": item.id,
            "query": item.query,
            "searched_at": item.searched_at
        }
        for item in history_items
    ]


@router.delete("/")
def clear_history(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    user_id = current_user["user_id"]

    deleted_count = clear_search_history(
        db=db,
        user_id=user_id
    )

    return {
        "message": "Search history cleared successfully.",
        "deleted": deleted_count
    }


@router.delete("/{history_id}")
def delete_history(
    history_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    user_id = current_user["user_id"]

    deleted = delete_search_history(
        db=db,
        user_id=user_id,
        history_id=history_id
    )

    if deleted is None:
        raise HTTPException(
            status_code=404,
            detail="Search history not found."
        )

    return {
        "message": "Search history deleted successfully."
    }