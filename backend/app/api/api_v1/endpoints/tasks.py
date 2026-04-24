from fastapi import APIRouter

router = APIRouter()

@router.get("/today")
def get_today_tasks():
    return {"tasks": []}
