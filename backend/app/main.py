from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import Base, engine
from app.routers import analyze, reports, auth, admin

# Tạo bảng (dev only, production dùng alembic)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Hospital Support API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip().rstrip("/") for o in settings.FRONTEND_ORIGINS.split(",") if o.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(analyze.router)
app.include_router(reports.router)
app.include_router(admin.router)

@app.get("/health")
def health():
    return {"status": "ok"}