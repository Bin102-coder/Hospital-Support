"""
Chạy: python scripts/create_admin.py
Tạo tài khoản admin mặc định: admin@hospital.com / admin123
"""
import sys, os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.database import SessionLocal, engine, Base
from app.models import User, DoctorCode
from app.auth import hash_password

Base.metadata.create_all(bind=engine)

ADMIN_EMAIL = "admin@hospital.com"
ADMIN_PASS = "admin123"

db = SessionLocal()

# Tạo admin nếu chưa có
if not db.query(User).filter(User.email == ADMIN_EMAIL).first():
    admin = User(
        email=ADMIN_EMAIL,
        hashed_password=hash_password(ADMIN_PASS),
        full_name="Quản trị viên",
        role="admin",
    )
    db.add(admin)
    db.commit()
    print(f"✅ Đã tạo admin: {ADMIN_EMAIL} / {ADMIN_PASS}")
else:
    print(f"ℹ️ Admin đã tồn tại: {ADMIN_EMAIL}")

# Tạo sẵn 3 mã bác sĩ mẫu
if db.query(DoctorCode).count() == 0:
    for code in ["doctor-hs", "doctor-hs-2", "doctor-hs-3"]:
        db.add(DoctorCode(code=code))
    db.commit()
    print("✅ Đã tạo sẵn 3 mã bác sĩ: doctor-hs, doctor-hs-2, doctor-hs-3")

db.close()