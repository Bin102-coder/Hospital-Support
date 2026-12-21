import json
import time
from google import genai
from google.genai import types
from app.config import settings
from app.schemas import TriageResult
from app.prompts import SYSTEM_PROMPT_TRIAGE, FEW_SHOT_EXAMPLES, SUMMARY_PROMPT

# Khởi tạo client Gemini
client = genai.Client(
    api_key=settings.OPENAI_API_KEY,
    http_options={'api_version': settings.LLM_API_VERSION}
)


class LLMBusyError(Exception):
    """Tất cả model đều quá tải / không phản hồi (thường là lỗi 503, 429 từ Google)."""


def _model_chain() -> list[str]:
    """Model chính + các model dự phòng (bỏ trùng, giữ thứ tự)."""
    fallbacks = [m.strip() for m in settings.LLM_FALLBACK_MODELS.split(',') if m.strip()]
    chain = []
    for m in [settings.LLM_MODEL, *fallbacks]:
        if m not in chain:
            chain.append(m)
    return chain


def _call_with_fallback(prompt: str, config: types.GenerateContentConfig | None, parse, rounds: int = 2):
    """
    Gọi lần lượt từng model trong chuỗi. Model nào quá tải thì chuyển ngay sang model kế tiếp.
    Nếu cả chuỗi đều lỗi thì chờ một chút rồi thử lại thêm một vòng.
    `parse` nhận response và trả về kết quả (ném lỗi nếu dữ liệu không hợp lệ).
    """
    last_error = None
    for rnd in range(rounds):
        for model in _model_chain():
            try:
                resp = client.models.generate_content(model=model, contents=prompt, config=config)
                result = parse(resp)
                if model != settings.LLM_MODEL:
                    print(f"[LLM] Dung model du phong: {model}")
                return result
            except Exception as e:
                last_error = e
                print(f"[LLM] {model} that bai (vong {rnd + 1}/{rounds}): {str(e)[:200]}")
        if rnd < rounds - 1:
            time.sleep(3)
    raise LLMBusyError(str(last_error)[:300])


def extract_triage(raw_input: str) -> TriageResult:
    """Bước 1: extract triệu chứng → JSON có schema cố định."""
    prompt = SYSTEM_PROMPT_TRIAGE + "\n\n" + FEW_SHOT_EXAMPLES + "\n\nInput: " + raw_input
    config = types.GenerateContentConfig(
        temperature=settings.LLM_TEMPERATURE,
        response_mime_type="application/json",
    )
    return _call_with_fallback(prompt, config, lambda r: TriageResult(**json.loads(r.text)))


def generate_summary(triage: TriageResult) -> str:
    """Bước 2: JSON → báo cáo dễ đọc cho bác sĩ."""
    prompt = SUMMARY_PROMPT.format(json_data=triage.model_dump_json(indent=2))

    def parse(r):
        text = (r.text or '').strip()
        if not text:
            raise ValueError("Model trả về nội dung rỗng")
        return text

    return _call_with_fallback(prompt, None, parse)
