from fastapi import APIRouter
from pydantic import BaseModel

# Import your RAG functions (adjust if import path is different)
try:
    from core.rag_pipeline import rag_pipeline
except ImportError:
    from rag_pipeline import rag_pipeline  # fallback

router = APIRouter(prefix="/api/rag", tags=["RAG"])

class Query(BaseModel):
    query: str

@router.post("/chat")
async def chat(query: Query):
    result = await rag_pipeline(query.query)
    return result

# You can add more endpoints later (upload, etc.)