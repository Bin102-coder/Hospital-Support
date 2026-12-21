import uuid
from datetime import datetime
from sqlalchemy import Column, String, Text, DateTime, ForeignKey, Float, JSON
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from app.database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String)
    role = Column(String, default="patient")  # patient | doctor | admin
    created_at = Column(DateTime, default=datetime.utcnow)

    reports = relationship("Report", back_populates="patient", foreign_keys="Report.patient_id")


class Report(Base):
    __tablename__ = "reports"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)

    raw_input = Column(Text, nullable=False)         # bệnh nhân nhập gì
    extracted_json = Column(JSON, nullable=False)    # output LLM bước 1
    summary_text = Column(Text, nullable=False)      # báo cáo LLM bước 2
    urgency = Column(String, index=True)             # CRITICAL/URGENT/MODERATE/LOW
    confidence = Column(Float)

    doctor_note = Column(Text, nullable=True)        # bác sĩ ghi chú / sửa
    doctor_confirmed = Column(String, default="pending")  # pending | confirmed | overridden
    confirmed_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow, index=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    patient = relationship("User", foreign_keys="Report.patient_id", back_populates="reports")

class DoctorCode(Base):
    __tablename__ = "doctor_codes"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    code = Column(String, unique=True, nullable=False, index=True)
    is_used = Column(String, default="active")  # active | used | revoked
    used_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)
    created_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    used_at = Column(DateTime, nullable=True)