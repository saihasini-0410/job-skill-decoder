from __future__ import annotations

import hashlib
import json
import logging
import os
from typing import Optional, TypeVar

from google import genai
from google.genai import types
from pydantic import BaseModel

from .models import (
    AnalyzeJobRequest,
    JobAnalysisResponse,
    QualificationItem,
    RoadmapRefineRequest,
    RoadmapRefineResponse,
    RoadmapStep,
    RoleExplanation,
    SoftSkill,
    TechnicalSkill,
)
from .sample_data import build_demo_analysis, build_demo_roadmap

logger = logging.getLogger(__name__)

_DEFAULT_MODEL = "gemini-3.1-flash-lite"
_FALLBACK_MODELS = ("gemini-3.1-flash-lite", "gemini-3.5-flash-lite", "gemini-3.6-flash")
_SchemaT = TypeVar("_SchemaT", bound=BaseModel)


class _GeminiAnalysisSchema(BaseModel):
    role_explanation: RoleExplanation
    technical_skills: list[TechnicalSkill]
    soft_skills: list[SoftSkill]
    qualifications: list[QualificationItem]
    roadmap_steps: list[RoadmapStep]


class _GeminiRoadmapSchema(BaseModel):
    summary_advice: str
    roadmap_steps: list[RoadmapStep]


def is_gemini_configured() -> bool:
    key = os.getenv("GEMINI_API_KEY", "").strip()
    return bool(key) and key != "your_gemini_api_key_here"


def _get_client() -> Optional[genai.Client]:
    key = os.getenv("GEMINI_API_KEY", "").strip()
    if not key or key == "your_gemini_api_key_here":
        return None
    return genai.Client(api_key=key, http_options=types.HttpOptions(timeout=20000))


def _candidate_models() -> list[str]:
    primary = os.getenv("GEMINI_MODEL", _DEFAULT_MODEL).strip() or _DEFAULT_MODEL
    candidates = [primary, *_FALLBACK_MODELS]
    return list(dict.fromkeys(candidates))


def _generate_structured_json(
    client: genai.Client,
    prompt: str,
    schema_cls: type[_SchemaT],
) -> tuple[_SchemaT, str]:
    """Call Gemini with structured JSON output, trying fallback models on transient errors."""
    last_exc: Optional[Exception] = None
    for model_name in _candidate_models():
        try:
            response = client.models.generate_content(
                model=model_name,
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    response_schema=schema_cls,
                    temperature=0.3,
                ),
            )
            raw_text = response.text or ""
            parsed = schema_cls.model_validate(json.loads(raw_text))
            return parsed, model_name
        except Exception as exc:
            last_exc = exc
            logger.warning("Gemini model %s failed (%s); trying next fallback.", model_name, type(exc).__name__)
    assert last_exc is not None
    raise last_exc


def _experience_label(level: str) -> str:
    mapping = {
        "student_first_intern": "College student seeking a first internship (beginner-friendly, jargon-free)",
        "fresh_graduate": "Fresh graduate entering full-time entry-level tech roles",
        "entry_level": "Junior / early-career developer (0-2 years experience)",
    }
    return mapping.get(level, mapping["student_first_intern"])


def analyze_job_description(req: AnalyzeJobRequest) -> JobAnalysisResponse:
    if req.use_demo:
        return build_demo_analysis(
            job_description=req.job_description,
            job_title=req.job_title,
            experience_level=req.experience_level,
            language=req.language,
            reason="Demo Mode selected — showing sample/structured analysis.",
        )

    client = _get_client()
    if client is None:
        return build_demo_analysis(
            job_description=req.job_description,
            job_title=req.job_title,
            experience_level=req.experience_level,
            language=req.language,
            reason="Demo Mode active (GEMINI_API_KEY not set in backend/.env).",
        )

    prompt = f"""
You are a senior career mentor helping a student decode a job or internship posting.
Target reader profile: {_experience_label(req.experience_level)}.
Preferred explanation language: {req.language}.
Write ALL explanations, summaries, notes, and roadmap guidance in {req.language} (keep standard technical terms like Python, Git, REST API in English alongside plain {req.language} explanations).

Analyze the job description below thoroughly. Do NOT merely summarize it—decode jargon into plain English, clearly separate COMPULSORY vs PREFERRED skills/qualifications, explain WHY the company needs each technical skill, and create a logical beginner-friendly learning roadmap ordered from foundational compulsory skills to preferred bonus skills and a final mini-project.

Rules:
- Each technical skill and soft skill must have a unique lowercase slug `id` (e.g., "python", "git-github", "rest-apis").
- `requirement_type` MUST be strictly "compulsory" or "preferred" (or "project" only for a capstone/portfolio roadmap step).
- `roadmap_steps` should have 5 to 8 ordered steps (`order` starting at 1), each with 2–4 actionable `checklist_tasks` and 1–2 `free_search_topics` (search keywords, not invented URLs).
- Keep tone encouraging, realistic, and practical for students.

User-supplied Job Title (if provided): {req.job_title or "Infer from posting"}

Job Description:
\"\"\"
{req.job_description}
\"\"\"
""".strip()

    try:
        parsed, used_model = _generate_structured_json(client, prompt, _GeminiAnalysisSchema)
        digest = hashlib.sha1((req.job_description + req.language + req.experience_level).encode("utf-8")).hexdigest()[:8]
        return JobAnalysisResponse(
            analysis_id=f"gemini-{digest}",
            mode="gemini",
            mode_reason=f"Live AI analysis powered by Google Gemini ({used_model}).",
            language=req.language,
            experience_level=req.experience_level,
            role_explanation=parsed.role_explanation,
            technical_skills=parsed.technical_skills,
            soft_skills=parsed.soft_skills,
            qualifications=parsed.qualifications,
            roadmap_steps=parsed.roadmap_steps,
        )
    except Exception as exc:
        logger.warning("Gemini analysis failed (%s); falling back to Demo Mode.", type(exc).__name__)
        return build_demo_analysis(
            job_description=req.job_description,
            job_title=req.job_title,
            experience_level=req.experience_level,
            language=req.language,
            reason=f"Demo Mode fallback (Gemini unavailable: {type(exc).__name__}).",
        )


def refine_learning_roadmap(req: RoadmapRefineRequest) -> RoadmapRefineResponse:
    if req.use_demo:
        return build_demo_roadmap(req)

    client = _get_client()
    if client is None:
        return build_demo_roadmap(req)

    skill_summary = [
        {
            "id": s.id,
            "name": s.name,
            "requirement_type": s.requirement_type,
            "student_status": req.skill_statuses.get(s.id, "unknown"),
        }
        for s in req.technical_skills
    ] + [
        {
            "id": s.id,
            "name": s.name,
            "requirement_type": s.requirement_type,
            "student_status": req.skill_statuses.get(s.id, "unknown"),
        }
        for s in req.soft_skills
    ]

    prompt = f"""
You are a patient technical mentor creating a personalized study roadmap for a student applying for: {req.job_title}.
Student profile: {_experience_label(req.experience_level)}.
Language: {req.language}.

Below is the student's self-assessment for every extracted skill ("known", "learning", or "unknown"):
{json.dumps(skill_summary, indent=2)}

Create a prioritized, beginner-friendly learning roadmap:
1. First cover COMPULSORY skills marked "unknown" (Phase 1).
2. Next cover COMPULSORY skills marked "learning" (Phase 2).
3. Next cover PREFERRED skills marked "unknown" or "learning" (Phase 3).
4. Do NOT include study steps for skills already marked "known" (mention them briefly as strengths in `summary_advice` instead).
5. End with a capstone mini-project & interview prep step (`requirement_type: "project"`).
Each step needs concrete `checklist_tasks` (2-4 items) and realistic `estimated_hours`.
""".strip()

    try:
        parsed, used_model = _generate_structured_json(client, prompt, _GeminiRoadmapSchema)
        return RoadmapRefineResponse(
            mode="gemini",
            mode_reason=f"Personalized roadmap generated by Google Gemini ({used_model}).",
            summary_advice=parsed.summary_advice,
            roadmap_steps=parsed.roadmap_steps,
        )
    except Exception as exc:
        logger.warning("Gemini roadmap refinement failed (%s); falling back to local prioritization.", type(exc).__name__)
        fallback = build_demo_roadmap(req)
        fallback.mode_reason = f"Local prioritization fallback (Gemini unavailable: {type(exc).__name__})."
        return fallback
