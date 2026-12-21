"""Create initial CyberGuard NG database schema."""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "0001_initial_schema"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "users",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("full_name", sa.String(150), nullable=False),
        sa.Column("email", sa.String(255), nullable=False),
        sa.Column("password_hash", sa.String(255), nullable=False),
        sa.Column(
            "role",
            sa.String(30),
            server_default="user",
            nullable=False,
        ),
        sa.Column(
            "is_active",
            sa.Boolean(),
            server_default=sa.true(),
            nullable=False,
        ),
        sa.Column(
            "is_verified",
            sa.Boolean(),
            server_default=sa.false(),
            nullable=False,
        ),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
        sa.Column(
            "updated_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
    )

    op.create_index(
        "ix_users_id",
        "users",
        ["id"],
    )

    op.create_index(
        "ix_users_email",
        "users",
        ["email"],
        unique=True,
    )

    op.create_table(
        "scan_records",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column(
            "user_id",
            sa.Integer(),
            sa.ForeignKey("users.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "scan_type",
            sa.String(100),
            nullable=False,
        ),
        sa.Column(
            "target",
            sa.String(2048),
            nullable=False,
        ),
        sa.Column(
            "status",
            sa.String(30),
            server_default="pending",
            nullable=False,
        ),
        sa.Column("risk_level", sa.String(30), nullable=True),
        sa.Column("summary", sa.Text(), nullable=True),
        sa.Column("result", sa.JSON(), nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
        sa.Column(
            "completed_at",
            sa.DateTime(timezone=True),
            nullable=True,
        ),
    )

    op.create_index("ix_scan_records_id", "scan_records", ["id"])
    op.create_index("ix_scan_records_user_id", "scan_records", ["user_id"])
    op.create_index("ix_scan_records_scan_type", "scan_records", ["scan_type"])
    op.create_index("ix_scan_records_status", "scan_records", ["status"])
    op.create_index("ix_scan_records_created_at", "scan_records", ["created_at"])

    op.create_index(
        "ix_scan_records_user_created",
        "scan_records",
        ["user_id", "created_at"],
    )


def downgrade() -> None:
    op.drop_index(
        "ix_scan_records_user_created",
        table_name="scan_records",
    )
    op.drop_index(
        "ix_scan_records_created_at",
        table_name="scan_records",
    )
    op.drop_index(
        "ix_scan_records_status",
        table_name="scan_records",
    )
    op.drop_index(
        "ix_scan_records_scan_type",
        table_name="scan_records",
    )
    op.drop_index(
        "ix_scan_records_user_id",
        table_name="scan_records",
    )
    op.drop_index(
        "ix_scan_records_id",
        table_name="scan_records",
    )
    op.drop_table("scan_records")

    op.drop_index("ix_users_email", table_name="users")
    op.drop_index("ix_users_id", table_name="users")
    op.drop_table("users")
