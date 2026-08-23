from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from database.database import Base


class SearchHistory(Base):

    __tablename__ = "search_history"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    query = Column(
        String,
        nullable=False
    )

    searched_at = Column(
        String,
        nullable=False
    )

    user = relationship(
        "User",
        back_populates="search_history"
    )