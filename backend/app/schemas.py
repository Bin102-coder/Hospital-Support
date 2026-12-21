from pydantic import BaseModel, Field
from typing import List, Optional, Literal
from uuid import UUID
from datetime import datetime

UrgencyLevel = Literal["CRITICAL", "URGENT", "MODERATE", "LOW"]

class Symptom(BaseModel):
    name: str
    duration: Optional[str] = None
    severity: Optional[Literal["mild", "moderate", "severe"]] = None

class VitalSigns(BaseModel):
    temperature: Optional[str] = None
    blood_pressure: Optional[str] = None
    heart_rate: Optional[str] = None
    spo2: Optional[str] = None

class TriageResult(BaseModel):
    symptoms: List[Symptom]
    vital_signs_mentioned: VitalSigns
    red_flags: List[str]
    missing_info: List[str]
    urgency: UrgencyLevel
    urgency_reason: str
    advice_for_patient: str 
    recommended_action: str
    confidence: float = Field(ge=0.0, le=1.0)

class AnalyzeRequest(BaseModel):
    raw_input: str = Field(min_length=5, max_length=5000)
    patient_id: Optional[UUID] = None

class AnalyzeResponse(BaseModel):
    report_id: UUID
    triage: TriageResult
    summary: str

class ReportOut(BaseModel):
    id: UUID
    raw_input: str
    extracted_json: dict
    summary_text: str
    urgency: str
    confidence: float
    doctor_confirmed: str
    doctor_note: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

class ConfirmRequest(BaseModel):
    doctor_note: Optional[str] = None
    override_urgency: Optional[UrgencyLevel] = None

class RegisterRequest(BaseModel):
    email: str
    password: str = Field(min_length=6)
    full_name: Optional[str] = None
    role: Literal["patient", "doctor"] = "patient"
    doctor_code: Optional[str] = None

class LoginRequest(BaseModel):
    email: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: dict

class DoctorCodeCreate(BaseModel):
    code: Optional[str] = None

class DoctorCodeOut(BaseModel):
    id: UUID
    code: str
    is_used: str
    used_by: Optional[UUID] = None
    created_at: datetime

    class Config:
        from_attributes = True

class UserOut(BaseModel):
    id: UUID
    email: str
    full_name: Optional[str]
    role: str
    created_at: datetime

    class Config:
        from_attributes = True