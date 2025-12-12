from datetime import date
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..core.db import get_db
from ..models.application import Application
from ..models.status_history import ApplicationStatusHistory


router = APIRouter(prefix="/applications", tags=["applications"])


class ApplicationCreate(BaseModel):
    company: str
    role: str
    applied_date: date


class ApplicationRead(BaseModel):
    id: int
    company: str
    role: str
    applied_date: date
    current_stage: str

    class Config:
        from_attributes = True


class ApplicationUpdateStage(BaseModel):
    new_stage: str
    source: str = "manual"


@router.post("/", response_model=ApplicationRead)
def create_application(payload: ApplicationCreate, db: Session = Depends(get_db)):
    app = Application(
        company=payload.company,
        role=payload.role,
        applied_date=payload.applied_date,
        current_stage="applied",
    )
    db.add(app)
    db.commit()
    db.refresh(app)
    return app


@router.get("/", response_model=List[ApplicationRead])
def list_applications(
    db: Session = Depends(get_db),
    company: Optional[str] = Query(default=None),
    stage: Optional[str] = Query(default=None),
    order_by: str = Query(default="applied_date_desc"),
):
    query = db.query(Application)

    if company:
        query = query.filter(Application.company.ilike(f"%{company}%"))
    if stage:
        query = query.filter(Application.current_stage == stage)

    if order_by == "applied_date_asc":
        query = query.order_by(Application.applied_date.asc())
    elif order_by == "company_asc":
        query = query.order_by(Application.company.asc())
    elif order_by == "company_desc":
        query = query.order_by(Application.company.desc())
    else:
        query = query.order_by(Application.applied_date.desc())

    return query.all()


@router.get("/{application_id}", response_model=ApplicationRead)
def get_application(application_id: int, db: Session = Depends(get_db)):
    app = db.query(Application).filter(Application.id == application_id).first()
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
    return app


@router.patch("/{application_id}/stage", response_model=ApplicationRead)
def update_application_stage(
    application_id: int,
    payload: ApplicationUpdateStage,
    db: Session = Depends(get_db),
):
    app = db.query(Application).filter(Application.id == application_id).first()
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")

    old_stage = app.current_stage
    new_stage = payload.new_stage

    history_row = ApplicationStatusHistory(
        application_id=app.id,
        from_stage=old_stage,
        to_stage=new_stage,
        source=payload.source,
    )
    db.add(history_row)

    app.current_stage = new_stage

    db.commit()
    db.refresh(app)
    return app
