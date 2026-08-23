from fastapi import APIRouter
from pydantic import BaseModel

from services.comparison_service import compare

router = APIRouter(
    prefix="/compare",
    tags=["Paper Comparison"]
)

class CompareRequest(BaseModel):
    paper1: dict
    paper2: dict


@router.post("/")
def compare_route(request: CompareRequest):

    return compare(
        request.paper1,
        request.paper2
    )