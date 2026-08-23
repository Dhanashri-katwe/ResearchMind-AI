from models.saved_paper import SavedPaper


def save_paper(db, user_id, paper):

    existing = db.query(SavedPaper).filter(
        SavedPaper.user_id == user_id,
        SavedPaper.url == paper["url"]
    ).first()

    if existing:
        return existing

    saved = SavedPaper(
        user_id=user_id,
        title=paper["title"],
        authors=", ".join(paper["authors"]),
        year=paper["year"],
        abstract=paper["abstract"],
        summary=paper["summary"],
        url=paper["url"],
        saved_at=paper["saved_at"]
    )

    db.add(saved)
    db.commit()
    db.refresh(saved)

    return saved


def get_saved_papers(db, user_id):

    return (
        db.query(SavedPaper)
        .filter(SavedPaper.user_id == user_id)
        .order_by(SavedPaper.id.desc())
        .all()
    )


def delete_paper(db, user_id, paper_id):

    paper = db.query(SavedPaper).filter(
        SavedPaper.id == paper_id,
        SavedPaper.user_id == user_id
    ).first()

    if not paper:
        return False

    db.delete(paper)
    db.commit()

    return True