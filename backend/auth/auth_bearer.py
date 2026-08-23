from fastapi import Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from auth.jwt_handler import verify_token


# Authentication is optional
# This allows guest users to search.
security = HTTPBearer(auto_error=False)


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    # -----------------------------------------------------
    # GUEST USER
    # -----------------------------------------------------
    # No Authorization header was sent.
    if credentials is None:
        return None

    # -----------------------------------------------------
    # GET TOKEN
    # -----------------------------------------------------
    token = credentials.credentials

    # -----------------------------------------------------
    # VERIFY TOKEN
    # -----------------------------------------------------
    payload = verify_token(token)

    # Invalid/expired token
    if payload is None:
        return None

    # Logged-in user
    return payload