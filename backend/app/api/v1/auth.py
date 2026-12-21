
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.auth import (
    TokenResponse,
    UserLogin,
    UserRegistration,
    UserResponse,
)
from app.services.auth_service import (
    AuthenticationError,
    EmailAlreadyRegisteredError,
    authenticate_user,
    create_user_access_token,
    register_user,
)


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


DatabaseSession = Annotated[Session, Depends(get_db)]


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED,
)
def register(
    user_data: UserRegistration,
    db: DatabaseSession,
):
    try:
        user = register_user(db, user_data)
        return user

    except EmailAlreadyRegisteredError as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(exc),
        ) from exc


@router.post(
    "/login",
    response_model=TokenResponse,
)
def login(
    credentials: UserLogin,
    db: DatabaseSession,
):
    try:
        user = authenticate_user(
            db=db,
            email=str(credentials.email),
            password=credentials.password,
        )

        return create_user_access_token(user)

    except AuthenticationError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(exc),
            headers={"WWW-Authenticate": "Bearer"},
        ) from exc


@router.get(
    "/me",
    response_model=UserResponse,
)
def get_profile(
    current_user: Annotated[
        User,
        Depends(get_current_user),
    ],
):
    return current_user
