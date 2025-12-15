from datetime import datetime
from typing import List

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..core.db import get_db
from ..models.application import Application
from ..models.note import Note

router = APIRouter(prefix="/applications", tags=["notes"])


class NoteCreate(BaseModel):
    content: str


class NoteRead(BaseModel):
    id: int
    application_id: int
    content: str
    created_at: datetime

    class Config:
        from_attributes = True


@router.post("/{application_id}/notes/", response_model=NoteRead)
def create_note(application_id: int, payload: NoteCreate, db: Session = Depends(get_db)):
    app = db.query(Application).filter(Application.id == application_id).first()
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")

    note = Note(application_id=application_id, content=payload.content)
    db.add(note)
    db.commit()
    db.refresh(note)
    return note


@router.get("/{application_id}/notes/", response_model=List[NoteRead])
def list_notes(application_id: int, db: Session = Depends(get_db)):
    app = db.query(Application).filter(Application.id == application_id).first()
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")

    notes = (
        db.query(Note)
        .filter(Note.application_id == application_id)
        .order_by(Note.created_at.asc())
        .all()
    )
    return notes
