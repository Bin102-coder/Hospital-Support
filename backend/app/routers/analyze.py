from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Report, User
from app.schemas import AnalyzeRequest, AnalyzeResponse
from app.llm_service import extract_triage, generate_summary, LLMBusyError
from app.auth import require_role

router = APIRouter(prefix="/api", tags=["analyze"])


@router.post("/analyze", response_model=AnalyzeResponse)
def analyze(
    req: AnalyzeRequest,
    db: Session = Depends(get_db),
    user: User = Depends(require_role("patient")),  # Chỉ bệnh nhân mới được gọi
):
    busy_msg = "Hệ thống AI đang quá tải, vui lòng thử lại sau ít phút."

    # Bước 1: LLM extract
    try:
        triage = extract_triage(req.raw_input)
    except LLMBusyError as e:
        print(f"[LLM] extract_triage that bai: {e}")
        raise HTTPException(status_code=503, detail=busy_msg)

    # Bước 2: LLM tạo báo cáo
    try:
        summary = generate_summary(triage)
    except LLMBusyError as e:
        print(f"[LLM] generate_summary that bai: {e}")
        raise HTTPException(status_code=503, detail=busy_msg)

    # Bước 3: lưu DB — patient_id lấy từ token, KHÔNG lấy từ req
    report = Report(
        patient_id=user.id,
        raw_input=req.raw_input,
        extracted_json=triage.model_dump(),
        summary_text=summary,
        urgency=triage.urgency,
        confidence=triage.confidence,
    )
    db.add(report)
    db.commit()
    db.refresh(report)

    return AnalyzeResponse(
        report_id=report.id,
        triage=triage,
        summary=summary,
    )