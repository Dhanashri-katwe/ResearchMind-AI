from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from database.database import Base


class User(Base):

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(100), nullable=False)

    email = Column(String(150), unique=True, nullable=False)

    password = Column(String(255), nullable=False)

    saved_papers = relationship(
        "SavedPaper",
        back_populates="user"
    )

    search_history = relationship(
        "SearchHistory",
        back_populates="user"
    )