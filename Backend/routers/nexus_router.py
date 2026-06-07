from fastapi import APIRouter
from pydantic import BaseModel

# Import from your existing pipeline
from pipeline import run_research_pipeline

router = APIRouter(prefix="/api/nexus", tags=["Research"])

class ResearchRequest(BaseModel):
    topic: str

@router.post("/research")
async def research(req: ResearchRequest):
    result = run_research_pipeline(req.topic)   # Your original function
    
    return {
        "topic": req.topic,
        "search_results": result.get("search_results"),
        "reader_results": result.get("reader_results"),
        "report": result.get("report"),
        "feedback": result.get("feedback"),
        "logs": result.get("logs")
    }