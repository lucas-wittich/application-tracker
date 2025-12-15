from datetime import datetime
from typing import List

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..core.db import get_db
from ..models.application import Application
from ..models.status_history import ApplicationStatusHistory

router = APIRouter(prefix="/applications", tags=["status_histories"])


class StatusHistoryRead(BaseModel):
    id: int
    application_id: int
    from_stage: str | None
    to_stage: str
    source: str
    created_at: datetime

    class Config:
        from_attributes = True


@router.get("/{application_id}/status-histories", response_model=List[StatusHistoryRead])
def get_status_histories(application_id: int, db: Session = Depends(get_db)):
    app = db.query(Application).filter(Application.id == application_id).first()
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")

    histories = (
        db.query(ApplicationStatusHistory)
        .filter(ApplicationStatusHistory.application_id == application_id)
        .order_by(ApplicationStatusHistory.created_at.asc())
        .all()
    )
    return histories
