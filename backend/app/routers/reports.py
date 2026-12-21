from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Report, User
from app.schemas import ReportOut, ConfirmRequest
from app.auth import require_role

router = APIRouter(prefix="/api/reports", tags=["reports"])


@router.get("/", response_model=list[ReportOut])
def list_reports(
    urgency: str | None = None,
    db: Session = Depends(get_db),
    user: User = Depends(require_role("doctor")),
):
    q = db.query(Report).order_by(Report.created_at.desc())
    if urgency:
        q = q.filter(Report.urgency == urgency)
    return q.limit(100).all()


@router.get("/{report_id}", response_model=ReportOut)
def get_report(
    report_id: UUID,
    db: Session = Depends(get_db),
    user: User = Depends(require_role("doctor")),
):
    r = db.query(Report).filter(Report.id == report_id).first()
    if not r:
        raise HTTPException(404, "Không tìm thấy báo cáo")
    return r


@router.post("/{report_id}/confirm")
def confirm_report(
    report_id: UUID,
    body: ConfirmRequest,
    db: Session = Depends(get_db),
    user: User = Depends(require_role("doctor")),
):
    r = db.query(Report).filter(Report.id == report_id).first()
    if not r:
        raise HTTPException(404, "Không tìm thấy báo cáo")

    if body.doctor_note:
        r.doctor_note = body.doctor_note
    if body.override_urgency:
        r.urgency = body.override_urgency
        r.doctor_confirmed = "overridden"
    else:
        r.doctor_confirmed = "confirmed"

    r.confirmed_by = user.id
    db.commit()
    db.refresh(r)
    return {"status": "ok", "report_id": r.id, "confirmed": r.doctor_confirmed}


@router.put("/{report_id}")
def update_report(
    report_id: UUID,
    body: ConfirmRequest,
    db: Session = Depends(get_db),
    user: User = Depends(require_role("doctor")),
):
    r = db.query(Report).filter(Report.id == report_id).first()
    if not r:
        raise HTTPException(404, "Không tìm thấy báo cáo")

    if body.override_urgency:
        r.urgency = body.override_urgency
    if body.doctor_note is not None:
        r.doctor_note = body.doctor_note

    r.doctor_confirmed = "overridden"
    r.confirmed_by = user.id
    db.commit()
    db.refresh(r)
    return {"status": "ok", "message": "Đã cập nhật báo cáo"}


@router.delete("/{report_id}")
def delete_report(
    report_id: UUID,
    db: Session = Depends(get_db),
    user: User = Depends(require_role("doctor")),
):
    r = db.query(Report).filter(Report.id == report_id).first()
    if not r:
        raise HTTPException(404, "Không tìm thấy báo cáo")

    db.delete(r)
    db.commit()
    return {"status": "ok", "message": "Đã xóa báo cáo"}