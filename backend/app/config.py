from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    OPENAI_API_KEY: str
    DATABASE_URL: str
    # Các trang web được phép gọi API (cách nhau bởi dấu phẩy)
    FRONTEND_ORIGINS: str = "http://localhost:3000,https://hospital-support-gray.vercel.app"
    JWT_SECRET: str = "doi_thanh_chuoi_random_dai"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 1 ngày
    LLM_MODEL: str = "gemini-2.0-flash"
    # Model dự phòng khi model chính quá tải (cách nhau bởi dấu phẩy)
    LLM_FALLBACK_MODELS: str = "gemini-3.7-flash,gemini-3.5-flash,gemini-flash-latest,gemini-2.5-flash"
    LLM_API_VERSION: str = "v1beta"
    LLM_TEMPERATURE: float = 0.2

    class Config:
        env_file = ".env"

settings = Settings()