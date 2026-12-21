
from datetime import datetime

from sqlalchemy import (
    Column,
    DateTime,
    ForeignKey,
    Index,
    Integer,
    JSON,
    String,
    Text,
    func,
)
from sqlalchemy.orm import relationship

from app.core.database import Base


class ScanRecord(Base):
    __tablename__ = "scan_records"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )

    scan_type = Column(
        String(100),
        nullable=False,
        index=True,
    )

    target = Column(
        String(2048),
        nullable=False,
    )

    status = Column(
        String(30),
        nullable=False,
        default="pending",
        server_default="pending",
        index=True,
    )

    risk_level = Column(
        String(30),
        nullable=True,
    )

    summary = Column(
        Text,
        nullable=True,
    )

    result = Column(
        JSON,
        nullable=True,
    )

    created_at = Column(
        DateTime(timezone=True),
        nullable=False,
        server_default=func.now(),
        index=True,
    )

    completed_at = Column(
        DateTime(timezone=True),
        nullable=True,
    )

    user = relationship(
        "User",
        back_populates="scans",
    )

    __table_args__ = (
        Index(
            "ix_scan_records_user_created",
            "user_id",
            "created_at",
        ),
    )
