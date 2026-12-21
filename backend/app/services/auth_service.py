
from datetime import timedelta

from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.security import hash_password, verify_password
from app.core.token import create_access_token
from app.models.user import User
from app.schemas.auth import UserRegistration


class AuthenticationError(Exception):
    pass


class EmailAlreadyRegisteredError(Exception):
    pass


def register_user(
    db: Session,
    user_data: UserRegistration,
) -> User:
    email = str(user_data.email).strip().lower()

    existing_user = (
        db.query(User)
        .filter(User.email == email)
        .first()
    )

    if existing_user:
        raise EmailAlreadyRegisteredError(
            "An account with this email already exists."
        )

    user = User(
        full_name=user_data.full_name,
        email=email,
        password_hash=hash_password(user_data.password),
        role="user",
        is_active=True,
        is_verified=False,
    )

    try:
        db.add(user)
        db.commit()
        db.refresh(user)

    except IntegrityError:
        db.rollback()
        raise EmailAlreadyRegisteredError(
            "An account with this email already exists."
        )

    return user


def authenticate_user(
    db: Session,
    email: str,
    password: str,
) -> User:
    normalized_email = email.strip().lower()

    user = (
        db.query(User)
        .filter(User.email == normalized_email)
        .first()
    )

    if user is None or not verify_password(
        password,
        user.password_hash,
    ):
        raise AuthenticationError(
            "Invalid email address or password."
        )

    if not user.is_active:
        raise AuthenticationError(
            "This account is currently unavailable."
        )

    return user


def create_user_access_token(user: User) -> dict:
    expires_in = settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60

    access_token = create_access_token(
        subject=str(user.id),
        expires_delta=timedelta(
            seconds=expires_in
        ),
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "expires_in": expires_in,
        "user": user,
    }
