
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from auth.jwt_handler import verify_token


# Required authentication (for protected routes)
security = HTTPBearer()


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials

    payload = verify_token(token)

    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token. Please login again."
        )

    user_id = payload.get("user_id")

    if user_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User ID missing from authentication token."
        )

    return payload


# Optional authentication (for guest and logged-in searches)
optional_security = HTTPBearer(auto_error=False)


def get_optional_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(optional_security)
):
    # Guest user: no token provided
    if credentials is None:
        return None

    token = credentials.credentials
    payload = verify_token(token)

    # Invalid or expired token
    if not payload or payload.get("user_id") is None:
        return None

    return payload
