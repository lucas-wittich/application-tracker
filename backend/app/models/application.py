from sqlalchemy import Column, Integer, String, Date, DateTime, func
from sqlalchemy.orm import relationship

from ..core.db import Base


class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    company = Column(String, nullable=False, index=True)
    role = Column(String, nullable=False)

    applied_date = Column(Date, nullable=True)
    current_stage = Column(String, nullable=False, default="applied")

    url = Column(String(2048), nullable=True)
    expires_date = Column(Date, nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
    )

    status_history = relationship(
        "ApplicationStatusHistory",
        back_populates="application",
        cascade="all, delete-orphan",
        order_by="ApplicationStatusHistory.created_at.asc()"
    )

    notes = relationship(
        "Note",
        back_populates="application",
        cascade="all, delete-orphan",
        order_by="Note.created_at.asc()"
    )
