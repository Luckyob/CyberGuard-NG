from fastapi import APIRouter

from app.api.v1.auth import router as auth_router
from app.api.v1.scans import router as scans_router
from app.api.v1.password import router as password_router
from app.api.v1.url_scanner import router as url_scanner_router
from app.api.v1.ip_reputation import router as ip_reputation_router
from app.api.v1.phishing import router as phishing_router


api_router = APIRouter(
    prefix="/api/v1",
)

api_router.include_router(auth_router)
api_router.include_router(scans_router)
api_router.include_router(password_router)
api_router.include_router(url_scanner_router)
api_router.include_router(ip_reputation_router)
api_router.include_router(phishing_router)


@api_router.get("/status", tags=["System"])
async def api_status():
    return {
        "status": "operational",
        "version": "v1",
        "message": "CyberGuard NG API is operational.",
    }
