from sqlalchemy import Column, Integer, String, Text, ForeignKey
from sqlalchemy.orm import relationship
from database.database import Base


class SavedPaper(Base):

    __tablename__ = "saved_papers"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    title = Column(String, nullable=False)

    authors = Column(Text)

    year = Column(String)

    abstract = Column(Text)

    summary = Column(Text)

    url = Column(String)

    saved_at = Column(String)

    user = relationship(
        "User",
        back_populates="saved_papers"
    )