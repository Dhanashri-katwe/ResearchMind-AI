from datetime import datetime
from sqlalchemy.orm import Session

from models.history import SearchHistory


def save_search(
    db: Session,
    user_id: int,
    query: str
):

    if user_id is None:
        print("WARNING: No user_id. Search will not be saved.")
        return None

    try:

        history = SearchHistory(
            user_id=user_id,
            query=query,
            searched_at=datetime.now()
        )

        db.add(history)
        db.commit()
        db.refresh(history)

        print("=" * 60)
        print("SEARCH HISTORY SAVED")
        print("History ID:", history.id)
        print("User ID:", history.user_id)
        print("Query:", history.query)
        print("Time:", history.searched_at)
        print("=" * 60)

        return history

    except Exception as e:

        db.rollback()

        print("=" * 60)
        print("SEARCH HISTORY SAVE FAILED")
        print("Error:", str(e))
        print("=" * 60)

        return None


def get_search_history(
    db: Session,
    user_id: int
):
    """
    Return only the logged-in user's searches.
    """

    if user_id is None:
        return []

    return (
        db.query(SearchHistory)
        .filter(
            SearchHistory.user_id == user_id
        )
        .order_by(
            SearchHistory.id.desc()
        )
        .all()
    )


def delete_search_history(
    db: Session,
    user_id: int,
    history_id: int
):
    """
    Delete one history item belonging to the logged-in user.
    """

    history = (
        db.query(SearchHistory)
        .filter(
            SearchHistory.id == history_id,
            SearchHistory.user_id == user_id
        )
        .first()
    )

    if history is None:
        return None

    db.delete(history)
    db.commit()

    return history


def clear_search_history(
    db: Session,
    user_id: int
):
    """
    Delete all history belonging to the logged-in user.
    """

    if user_id is None:
        return 0

    deleted_count = (
        db.query(SearchHistory)
        .filter(
            SearchHistory.user_id == user_id
        )
        .delete(
            synchronize_session=False
        )
    )

    db.commit()

    return deleted_count