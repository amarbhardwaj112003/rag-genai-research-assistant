import os
import shutil
import logging
import time
import re
from typing import List, AsyncGenerator
from contextlib import asynccontextmanager
from dotenv import load_dotenv

from fastapi import (
    FastAPI,
    HTTPException,
    BackgroundTasks,
    Request,
    APIRouter
)
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import anyio

from core.rag_pipeline import EnterpriseRAG

# ====================== NEXUS IMPORT ======================
from pipeline import run_research_pipeline

# =========================================================
# LOAD ENVIRONMENT VARIABLES
# =========================================================
load_dotenv()

# =========================================================
# LOGGER CONFIGURATION
# =========================================================
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s"
)
logger = logging.getLogger("RAG+GENAI")

# =========================================================
# ENV VARIABLES & DIRECTORIES
# =========================================================
APP_NAME = os.getenv("APP_NAME", "RAG+GENAI Platform")
MODEL_NAME = os.getenv("MODEL_NAME", "tinyllama")
UPLOAD_FOLDER = os.getenv("UPLOAD_DIR", "uploads")
MAX_FILE_SIZE = 20 * 1024 * 1024  # 20MB

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_DIR = os.path.join(BASE_DIR, UPLOAD_FOLDER)
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Global RAG Pipeline
rag: EnterpriseRAG = None

# =========================================================
# LIFESPAN
# =========================================================
@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    global rag
    try:
        rag = EnterpriseRAG(llm_model=MODEL_NAME)
        logger.info(f"EnterpriseRAG initialized with {MODEL_NAME}")
        
        if hasattr(rag, "load_knowledge_base"):
            loaded = rag.load_knowledge_base()
            logger.info(f"Initial knowledge base index load status: {loaded}")
    except Exception as e:
        logger.error(f"RAG Initialization Failed: {e}")
        rag = None

    print("""
╔══════════════════════════════════════════════════════════════╗
║              RAG + GENAI  PLATFORM  v3.0                     ║
║     Enterprise RAG + Autonomous Multi-Agent Research         ║
╚══════════════════════════════════════════════════════════════╝
    """)
    yield

# =========================================================
# FASTAPI APP
# =========================================================
app = FastAPI(
    title="RAG + GENAI Platform",
    description="Enterprise RAG + Multi-Agent Autonomous Research Engine",
    version="3.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

# =========================================================
# SCHEMAS
# =========================================================
class ResearchRequest(BaseModel):
    topic: str

class QueryRequest(BaseModel):
    query: str

# =========================================================
# APIRouter FOR RAG PROCESSING
# =========================================================
rag_router = APIRouter(prefix="/api/rag")

@rag_router.post("/upload", tags=["Document Management"])
async def upload_files(request: Request):
    """
    Direct-stream fallback gateway endpoint.
    Bypasses form-data validation constraints completely by manually processing raw content.
    """
    try:
        content_type = request.headers.get("content-type", "")
        body_bytes = await request.body()
        
        if not body_bytes:
            raise HTTPException(status_code=422, detail="Empty request body received.")

        saved_files = []

        if "multipart/form-data" in content_type:
            boundary_match = re.search(r'boundary=(.*?)(?:;|$)', content_type)
            if boundary_match:
                boundary = boundary_match.group(1).encode()
                parts = body_bytes.split(b'--' + boundary)
                
                for part in parts:
                    if b'filename=' in part:
                        fn_match = re.search(r'filename="([^"]+)"', part.decode('utf-8', errors='ignore'))
                        filename = fn_match.group(1) if fn_match else f"uploaded_doc_{int(time.time())}.dat"
                        
                        header_end = part.find(b'\r\n\r\n')
                        if header_end != -1:
                            file_data = part[header_end + 4:]
                            if file_data.endswith(b'\r\n'):
                                file_data = file_data[:-2]
                            
                            if len(file_data) > MAX_FILE_SIZE:
                                raise HTTPException(status_code=413, detail="File size exceeds 20MB limit.")

                            file_path = os.path.join(UPLOAD_DIR, filename)
                            async with await anyio.open_file(file_path, "wb") as buffer:
                                await buffer.write(file_data)
                            
                            saved_files.append({
                                "filename": filename,
                                "size_bytes": len(file_data),
                                "url": f"/uploads/{filename}"
                            })

        if not saved_files:
            filename = request.headers.get("x-file-name")
            if not filename:
                ext = ".pdf" if "pdf" in content_type else ".txt"
                filename = f"document_{int(time.time())}{ext}"
            
            if len(body_bytes) > MAX_FILE_SIZE:
                raise HTTPException(status_code=413, detail="File size exceeds 20MB limit.")

            file_path = os.path.join(UPLOAD_DIR, filename)
            async with await anyio.open_file(file_path, "wb") as buffer:
                await buffer.write(body_bytes)
                
            saved_files.append({
                "filename": filename,
                "size_bytes": len(body_bytes),
                "url": f"/uploads/{filename}"
            })

        logger.info(f"Direct stream system successfully cached {len(saved_files)} asset(s).")
        return {
            "success": True,
            "message": f"Successfully uploaded {len(saved_files)} document(s).",
            "data": saved_files
        }

    except Exception as e:
        if isinstance(e, HTTPException): raise e
        logger.error(f"Critical fallback parsing exception trace: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to parse custom incoming payload.")

@rag_router.post("/build-index", tags=["AI Intelligence"])
async def build_index(background_tasks: BackgroundTasks):
    """Triggers the EnterpriseRAG pipeline asynchronously."""
    if rag is None:
        raise HTTPException(status_code=503, detail="RAG Pipeline Engine is not initialized.")
        
    def processing_worker():
        try:
            logger.info("Background indexing task started...")
            rag.build_knowledge_base(upload_dir=UPLOAD_DIR)
            logger.info("Background indexing completed successfully.")
        except Exception as err:
            logger.error(f"Error in background index worker thread: {err}")

    background_tasks.add_task(processing_worker)
    
    return {
        "success": True,
        "message": "Indexing worker triggered. Vector embedding creation is executing in the background."
    }

@rag_router.post("/query", tags=["AI Intelligence"])
async def ask_question(request: QueryRequest):
    """Query the local EnterpriseRAG vector space."""
    if rag is None:
        raise HTTPException(status_code=503, detail="RAG Engine is currently unavailable.")
        
    try:
        logger.info(f"Processing RAG Query: '{request.query}'")
        response = rag.ask(request.query)
        
        return {
            "success": True,
            "query": request.query,
            "answer": response.get("answer", "No answer generated"),
            "sources": response.get("sources", [])
        }
    except Exception as e:
        logger.error(f"RAG Query processing failure: {e}")
        raise HTTPException(status_code=500, detail=f"RAG processing failed: {str(e)}")

# Include the Router onto our App Core Instance
app.include_router(rag_router)

# ====================== NEXUS RESEARCH ENDPOINT ======================
@app.post("/api/nexus/research", tags=["Research"])
async def research(req: ResearchRequest):
    """NEXUS Multi-Agent Autonomous Research"""
    try:
        logger.info(f"Starting research on: {req.topic}")
        result = run_research_pipeline(req.topic)
        
        return {
            "success": True,
            "topic": req.topic,
            "search_results": result.get("search_results", []),
            "reader_results": result.get("reader_results", []),
            "report": result.get("report", "No report generated"),
            "feedback": result.get("feedback", ""),
            "logs": result.get("logs", [])
        }
    except Exception as e:
        logger.error(f"Research Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# =========================================================
# MIDDLEWARE & EXCEPTION HANDLER
# =========================================================
@app.middleware("http")
async def add_process_time_header(request: Request, call_next):
    start_time = time.perf_counter()
    response = await call_next(request)
    process_time = time.perf_counter() - start_time
    response.headers["X-Process-Time"] = f"{process_time:.4f}s"
    return response

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled Exception: {exc}")
    return JSONResponse(status_code=500, content={"success": False, "error": "Internal server error"})

# =========================================================
# SYSTEM ENDPOINTS
# =========================================================
@app.get("/", tags=["System"])
async def root():
    return {
        "app": "RAG + GENAI Platform",
        "status": "ACTIVE",
        "version": "3.0.0",
        "features": ["Enterprise RAG", "Multi-Agent Research"]
    }

@app.get("/health", tags=["System"])
async def health():
    return {
        "status": "ONLINE",
        "model": MODEL_NAME,
        "rag_initialized": rag is not None
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)