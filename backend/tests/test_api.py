from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_root_endpoint():
    res = client.get("/")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


def test_cors_allows_vercel_origin():
    res = client.options(
        "/api/health",
        headers={
            "Origin": "https://job-skill-decoder.vercel.app",
            "Access-Control-Request-Method": "GET",
        },
    )
    assert res.status_code == 200
    assert res.headers.get("access-control-allow-origin") == "https://job-skill-decoder.vercel.app"


def test_health_endpoint():
    res = client.get("/api/health")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "ok"
    assert "gemini_configured" in data
    assert data["default_mode"] in ("gemini", "demo")


def test_sample_job_endpoint():
    res = client.get("/api/sample-job")
    assert res.status_code == 200
    data = res.json()
    assert "Software Development Intern" in data["job_title"]
    assert len(data["job_description"]) > 100


def test_analyze_validation_rejects_short_description():
    res = client.post(
        "/api/analyze",
        json={
            "job_description": "Too short",
            "job_title": "Intern",
            "experience_level": "student_first_intern",
            "language": "English",
        },
    )
    assert res.status_code == 422


def test_analyze_sample_job_demo_mode():
    sample = client.get("/api/sample-job").json()
    res = client.post(
        "/api/analyze",
        json={
            "job_description": sample["job_description"],
            "job_title": sample["job_title"],
            "experience_level": "student_first_intern",
            "language": "English",
            "use_demo": True,
        },
    )
    assert res.status_code == 200
    data = res.json()
    assert data["mode"] == "demo"
    assert data["role_explanation"]["job_title"]
    assert len(data["technical_skills"]) >= 5
    assert any(s["requirement_type"] == "compulsory" for s in data["technical_skills"])
    assert any(s["requirement_type"] == "preferred" for s in data["technical_skills"])
    assert len(data["soft_skills"]) >= 2
    assert len(data["qualifications"]) >= 3
    assert len(data["roadmap_steps"]) >= 5


def test_analyze_custom_jd_demo_mode_extracts_relevant_skills():
    custom_jd = """
    Role: Data Analytics Intern
    Required:
    - Strong SQL querying skills and Python (Pandas) for cleaning CSV datasets.
    - Git version control basics and clear written communication.
    Preferred:
    - Familiarity with Docker and React dashboards.
    """
    res = client.post(
        "/api/analyze",
        json={
            "job_description": custom_jd,
            "job_title": "",
            "experience_level": "fresh_graduate",
            "language": "English",
            "use_demo": True,
        },
    )
    assert res.status_code == 200
    data = res.json()
    assert data["role_explanation"]["job_title"] == "Data Analytics Intern"
    names = [s["name"] for s in data["technical_skills"]]
    assert any("SQL" in n for n in names)
    assert any("Python" in n for n in names)


def test_roadmap_refinement_prioritizes_unknown_compulsory_first():
    sample = client.get("/api/sample-job").json()
    analysis = client.post(
        "/api/analyze",
        json={
            "job_description": sample["job_description"],
            "job_title": sample["job_title"],
            "use_demo": True,
        },
    ).json()

    statuses = {s["id"]: "known" for s in analysis["technical_skills"]}
    # Mark one compulsory skill unknown and one preferred skill unknown
    compulsory_skill = next(s for s in analysis["technical_skills"] if s["requirement_type"] == "compulsory")
    preferred_skill = next(s for s in analysis["technical_skills"] if s["requirement_type"] == "preferred")
    statuses[compulsory_skill["id"]] = "unknown"
    statuses[preferred_skill["id"]] = "unknown"
    for s in analysis["soft_skills"]:
        statuses[s["id"]] = "known"

    roadmap_res = client.post(
        "/api/roadmap",
        json={
            "job_title": analysis["role_explanation"]["job_title"],
            "experience_level": "student_first_intern",
            "language": "English",
            "technical_skills": analysis["technical_skills"],
            "soft_skills": analysis["soft_skills"],
            "skill_statuses": statuses,
            "use_demo": True,
        },
    )
    assert roadmap_res.status_code == 200
    roadmap = roadmap_res.json()
    steps = roadmap["roadmap_steps"]
    assert len(steps) >= 3
    assert steps[0]["related_skill_id"] == compulsory_skill["id"]
    assert steps[-1]["requirement_type"] == "project"
