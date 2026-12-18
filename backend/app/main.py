from __future__ import annotations

import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .gemini_service import (
    analyze_job_description,
    is_gemini_configured,
    refine_learning_roadmap,
)
from .models import (
    AnalyzeJobRequest,
    JobAnalysisResponse,
    RoadmapRefineRequest,
    RoadmapRefineResponse,
)
from .sample_data import SAMPLE_JOB_DATA

_ENV_PATH = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(dotenv_path=_ENV_PATH)

app = FastAPI(
    title="Job Skill Decoder API",
    description="AI-powered job description decoder, skill-gap analyzer, and student learning roadmap generator.",
    version="1.0.0",
)

_raw_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173")
_allowed_origins = [origin.strip().rstrip("/") for origin in _raw_origins.split(",") if origin.strip()]
_allowed_origin_regex = os.getenv("ALLOWED_ORIGIN_REGEX", r"https://.*\.vercel\.app").strip() or None

app.add_middleware(
    CORSMiddleware,
    allow_origins=_allowed_origins,
    allow_origin_regex=_allowed_origin_regex,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root() -> dict[str, str]:
    return {
        "service": "Job Skill Decoder API",
        "status": "ok",
        "health": "/api/health",
        "docs": "/docs",
    }


@app.get("/api/health")
def health_check() -> dict[str, object]:
    configured = is_gemini_configured()
    return {
        "status": "ok",
        "gemini_configured": configured,
        "default_mode": "gemini" if configured else "demo",
        "model": os.getenv("GEMINI_MODEL", "gemini-3.1-flash-lite"),
    }


@app.get("/api/sample-job")
def get_sample_job() -> dict[str, str]:
    return SAMPLE_JOB_DATA


@app.post("/api/analyze", response_model=JobAnalysisResponse)
def analyze_job(payload: AnalyzeJobRequest) -> JobAnalysisResponse:
    return analyze_job_description(payload)


@app.post("/api/roadmap", response_model=RoadmapRefineResponse)
def generate_personalized_roadmap(payload: RoadmapRefineRequest) -> RoadmapRefineResponse:
    return refine_learning_roadmap(payload)
