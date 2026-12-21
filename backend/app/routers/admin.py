import secrets
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, DoctorCode
from app.schemas import DoctorCodeCreate, DoctorCodeOut, UserOut
from app.auth import require_role

router = APIRouter(prefix="/api/admin", tags=["admin"])


# --- Quản lý mã bác sĩ ---
@router.get("/doctor-codes", response_model=list[DoctorCodeOut])
def list_doctor_codes(db: Session = Depends(get_db), admin: User = Depends(require_role("admin"))):
    return db.query(DoctorCode).order_by(DoctorCode.created_at.desc()).all()


@router.post("/doctor-codes", response_model=DoctorCodeOut)
def create_doctor_code(body: DoctorCodeCreate, db: Session = Depends(get_db), admin: User = Depends(require_role("admin"))):
    # Nếu admin không truyền code, tự generate
    code = body.code or f"doctor-{secrets.token_hex(4)}"

    if db.query(DoctorCode).filter(DoctorCode.code == code).first():
        raise HTTPException(400, "Mã này đã tồn tại")

    new_code = DoctorCode(code=code, created_by=admin.id)
    db.add(new_code)
    db.commit()
    db.refresh(new_code)
    return new_code


@router.delete("/doctor-codes/{code_id}")
def delete_doctor_code(code_id: str, db: Session = Depends(get_db), admin: User = Depends(require_role("admin"))):
    dc = db.query(DoctorCode).filter(DoctorCode.id == code_id).first()
    if not dc:
        raise HTTPException(404, "Không tìm thấy mã")
    
    # Xóa hẳn khỏi Database
    db.delete(dc)
    db.commit()
    return {"status": "ok", "message": "Đã xóa mã khỏi hệ thống"}

# --- Quản lý người dùng ---
@router.get("/users", response_model=list[UserOut])
def list_users(db: Session = Depends(get_db), admin: User = Depends(require_role("admin"))):
    return db.query(User).order_by(User.created_at.desc()).all()


@router.delete("/users/{user_id}")
def delete_user(user_id: str, db: Session = Depends(get_db), admin: User = Depends(require_role("admin"))):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(404, "Không tìm thấy người dùng")
    if user.role == "admin":
        raise HTTPException(403, "Không thể xóa tài khoản admin khác")
    db.delete(user)
    db.commit()
    return {"status": "ok", "message": "Đã xóa người dùng"}