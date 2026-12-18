from typing import Literal, Optional
from pydantic import BaseModel, Field


ExperienceLevel = Literal["student_first_intern", "fresh_graduate", "entry_level"]
RequirementType = Literal["compulsory", "preferred"]
SkillStatus = Literal["known", "learning", "unknown"]


class JargonTerm(BaseModel):
    term: str
    simple_meaning: str


class RoleExplanation(BaseModel):
    job_title: str
    company_or_team_context: str
    plain_english_summary: str
    what_you_actually_do: str
    typical_daily_responsibilities: list[str]
    who_is_suitable: str
    jargon_glossary: list[JargonTerm] = Field(default_factory=list)


class TechnicalSkill(BaseModel):
    id: str
    name: str
    category: str
    requirement_type: RequirementType
    simple_explanation: str
    why_company_needs_it: str
    beginner_tip: str


class SoftSkill(BaseModel):
    id: str
    name: str
    requirement_type: RequirementType
    simple_explanation: str
    how_it_shows_up: str


class QualificationItem(BaseModel):
    text: str
    requirement_type: RequirementType
    student_friendly_note: str


class RoadmapStep(BaseModel):
    id: str
    order: int
    phase: str
    title: str
    related_skill_id: Optional[str] = None
    related_skill_name: str
    requirement_type: Literal["compulsory", "preferred", "project"]
    why_this_order: str
    estimated_hours: str
    beginner_action_plan: str
    checklist_tasks: list[str]
    free_search_topics: list[str] = Field(default_factory=list)


class AnalyzeJobRequest(BaseModel):
    job_description: str = Field(..., min_length=40, max_length=15000)
    job_title: str = Field(default="", max_length=150)
    experience_level: ExperienceLevel = "student_first_intern"
    language: str = Field(default="English", max_length=50)
    use_demo: bool = False


class JobAnalysisResponse(BaseModel):
    analysis_id: str
    mode: Literal["gemini", "demo"]
    mode_reason: str
    language: str
    experience_level: ExperienceLevel
    role_explanation: RoleExplanation
    technical_skills: list[TechnicalSkill]
    soft_skills: list[SoftSkill]
    qualifications: list[QualificationItem]
    roadmap_steps: list[RoadmapStep]


class RoadmapRefineRequest(BaseModel):
    job_title: str
    experience_level: ExperienceLevel = "student_first_intern"
    language: str = "English"
    technical_skills: list[TechnicalSkill]
    soft_skills: list[SoftSkill]
    skill_statuses: dict[str, SkillStatus] = Field(default_factory=dict)
    use_demo: bool = False


class RoadmapRefineResponse(BaseModel):
    mode: Literal["gemini", "demo"]
    mode_reason: str
    summary_advice: str
    roadmap_steps: list[RoadmapStep]
