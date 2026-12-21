import secrets
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from app.database import get_db
from app.models import User, DoctorCode
from app.schemas import RegisterRequest, LoginRequest, TokenResponse
from app.auth import hash_password, verify_password, create_access_token, get_current_user

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/register", response_model=TokenResponse)
def register(req: RegisterRequest, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == req.email).first():
        raise HTTPException(400, "Email đã tồn tại")

    # Nếu là doctor, phải có mã hợp lệ trong DB
    used_code = None
    if req.role == "doctor":
        if not req.doctor_code:
            raise HTTPException(403, "Vui lòng nhập mã bác sĩ")

        used_code = db.query(DoctorCode).filter(
            DoctorCode.code == req.doctor_code,
            DoctorCode.is_used == "active"
        ).first()

        if not used_code:
            raise HTTPException(403, "Mã bác sĩ không hợp lệ hoặc đã được sử dụng")

    user = User(
        email=req.email,
        hashed_password=hash_password(req.password),
        full_name=req.full_name or req.email,
        role=req.role,
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    # Đánh dấu mã đã dùng
    if used_code:
        used_code.is_used = "used"
        used_code.used_by = user.id
        used_code.used_at = datetime.utcnow()
        db.commit()

    token = create_access_token({"sub": str(user.id), "role": user.role})
    return TokenResponse(
        access_token=token,
        user={"id": str(user.id), "email": user.email, "role": user.role, "full_name": user.full_name},
    )


@router.post("/login", response_model=TokenResponse)
def login(req: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == req.email).first()
    if not user or not verify_password(req.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Sai email hoặc mật khẩu")

    token = create_access_token({"sub": str(user.id), "role": user.role})
    return TokenResponse(
        access_token=token,
        user={"id": str(user.id), "email": user.email, "role": user.role, "full_name": user.full_name},
    )


@router.get("/me")
def me(user: User = Depends(get_current_user)):
    return {"id": str(user.id), "email": user.email, "role": user.role, "full_name": user.full_name}