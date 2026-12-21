# HospitalSupport AI

Hệ thống hỗ trợ bệnh viện: bệnh nhân khai báo triệu chứng, AI (Google Gemini) bóc tách thông tin, phân loại mức độ khẩn cấp (CRITICAL / URGENT / MODERATE / LOW) và tạo báo cáo tóm tắt để bác sĩ duyệt.

## Công nghệ
- **Frontend:** Next.js (App Router), Tailwind CSS, lucide-react
- **Backend:** FastAPI, SQLAlchemy, PostgreSQL, JWT
- **AI:** Google Gemini (`google-genai`), tự chuyển sang model dự phòng khi quá tải

## Vai trò
| Vai trò | Chức năng |
|---|---|
| Bệnh nhân | Khai báo triệu chứng, nhận mức độ ưu tiên và lời khuyên |
| Bác sĩ | Xem danh sách ca, lọc theo mức độ, duyệt / sửa kết luận AI |
| Quản trị | Tạo mã đăng ký bác sĩ, quản lý người dùng |

## Chạy dự án

### Backend
```bash
cd backend
pip install -r requirements.txt
cp .env.example .env        # rồi điền API key Gemini, DATABASE_URL, JWT_SECRET
python scripts/create_admin.py
uvicorn app.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev                 # mở http://localhost:3000
```

> Kết quả AI chỉ mang tính tham khảo, không thay thế chẩn đoán của bác sĩ.
