from __future__ import annotations

import hashlib
import re
from typing import Any

from .models import (
    ExperienceLevel,
    JargonTerm,
    JobAnalysisResponse,
    QualificationItem,
    RoadmapRefineRequest,
    RoadmapRefineResponse,
    RoadmapStep,
    RoleExplanation,
    SoftSkill,
    TechnicalSkill,
)

SAMPLE_JOB_DATA = {
    "job_title": "Software Development Intern (Backend & Full-Stack)",
    "experience_level": "student_first_intern",
    "language": "English",
    "job_description": """Company: BrightStack Cloud Solutions
Role: Software Development Intern (Summer / Fall 2026)
Location: Hybrid / Remote-Friendly (University Students Welcome)

About the Team:
BrightStack builds developer-friendly analytics dashboards and workflow tools for small businesses. As a Software Development Intern, you will join a 6-person agile product squad working alongside full-stack engineers, a product designer, and a mentor who will guide your onboarding and code reviews.

What You Will Do:
- Build and maintain RESTful API endpoints in Python (FastAPI) or Node.js to power new customer dashboard features.
- Implement responsive user interface components using React, HTML/CSS, and modern JavaScript (ES6+).
- Write SQL queries to store, filter, and retrieve application data in PostgreSQL.
- Collaborate via Git and GitHub using feature branches, pull requests, and peer code reviews.
- Write basic unit tests to catch bugs before code reaches production.
- Participate in daily standups, sprint planning, and technical documentation.

Required Qualifications (Must-Have):
- Currently pursuing a Bachelor's or Associate degree in Computer Science, Software Engineering, Information Technology, or equivalent practical project experience.
- Solid foundation in at least one programming language (Python or JavaScript preferred).
- Familiarity with Object-Oriented Programming (OOP) or core Data Structures & Algorithms.
- Basic understanding of Git version control (commit, branch, merge, pull request).
- Clear written communication skills and eagerness to learn from feedback.

Preferred Qualifications (Nice-to-Have / Bonus):
- Experience building a personal or academic web project using React or FastAPI/Express.
- Exposure to SQL databases such as PostgreSQL or SQLite.
- Familiarity with Docker containers or cloud deployment platforms (Vercel, Render, AWS).
- Experience with automated testing frameworks (pytest or Jest).

What You Will Gain:
- Dedicated 1-on-1 engineering mentorship and structured weekly feedback.
- Real production code shipped to active users.
- Potential full-time return offer upon graduation.""",
}


def _make_id(prefix: str, text: str) -> str:
    digest = hashlib.sha1(text.encode("utf-8")).hexdigest()[:8]
    return f"{prefix}-{digest}"


def build_software_intern_demo(language: str = "English", experience_level: ExperienceLevel = "student_first_intern") -> JobAnalysisResponse:
    role = RoleExplanation(
        job_title="Software Development Intern (Backend & Full-Stack)",
        company_or_team_context="You will join a small 6-person product engineering team at BrightStack Cloud Solutions with a dedicated mentor and regular code reviews.",
        plain_english_summary=(
            "This is a beginner-friendly engineering internship where you help build real web features from end to end: "
            "the behind-the-scenes server logic (APIs & database queries) and parts of the screen users click on (React UI). "
            "You are not expected to know everything on day one—the team specifically offers mentorship and code reviews."
        ),
        what_you_actually_do=(
            "Instead of just watching tutorials, you take small, well-defined tasks—like adding a new filter button on a dashboard "
            "and creating the server route that fetches matching records from the database—then share your code on GitHub so senior teammates can review it."
        ),
        typical_daily_responsibilities=[
            "Join a short 15-minute morning team check-in (daily standup) to share what you're working on and ask for help if stuck.",
            "Write backend API endpoints in Python (FastAPI) or Node.js and test them locally.",
            "Build or update clean webpage components in React using HTML, CSS, and JavaScript.",
            "Query and save application data in a SQL database (PostgreSQL).",
            "Open GitHub Pull Requests, read feedback from mentors, and write simple tests to verify your changes don't break anything.",
        ],
        who_is_suitable=(
            "College students or self-taught beginners who have coded in Python or JavaScript, built at least 1–2 small coursework or personal projects, "
            "and want guided experience working on a real software team."
        ),
        jargon_glossary=[
            JargonTerm(term="RESTful API", simple_meaning="A structured set of web URLs that lets a frontend webpage ask the backend server for data or send updates."),
            JargonTerm(term="Pull Request (PR)", simple_meaning="A GitHub request asking teammates to review your code changes before merging them into the main project."),
            JargonTerm(term="Daily Standup / Sprint", simple_meaning="Short daily team check-ins and 1–2 week work cycles used by software teams to stay organized."),
            JargonTerm(term="Unit Tests", simple_meaning="Small automated scripts that check whether an individual function works correctly without manual clicking."),
            JargonTerm(term="Docker Container", simple_meaning="A lightweight box that packages an app and its settings so it runs identically on any computer."),
        ],
    )

    technical_skills = [
        TechnicalSkill(
            id="python-or-js",
            name="Python or JavaScript (ES6+)",
            category="Core Programming Language",
            requirement_type="compulsory",
            simple_explanation="The core programming languages used to write instructions for websites and backend servers.",
            why_company_needs_it="Your daily tasks involve writing server routes (Python/Node.js) and interactive webpage logic (JavaScript).",
            beginner_tip="Pick ONE language to focus on first—Python is great for backend/FastAPI, while JavaScript powers React.",
        ),
        TechnicalSkill(
            id="git-github",
            name="Git & GitHub Workflow",
            category="Developer Tools",
            requirement_type="compulsory",
            simple_explanation="A version-control system that tracks every change to code and lets multiple developers work safely on the same codebase.",
            why_company_needs_it="You will create feature branches, commit changes, and submit Pull Requests for mentor review every week.",
            beginner_tip="Practice `git clone`, `git checkout -b`, `git add`, `git commit`, `git push`, and opening a Pull Request on a test repo.",
        ),
        TechnicalSkill(
            id="dsa-oop",
            name="Data Structures, Algorithms & OOP Basics",
            category="Core CS Concepts",
            requirement_type="compulsory",
            simple_explanation="Fundamental ways to organize data (lists, dictionaries, classes) and write clean, reusable logic.",
            why_company_needs_it="Helps you structure API code cleanly, debug bugs logically, and pass internship technical interviews.",
            beginner_tip="Focus on arrays/lists, hash maps/dictionaries, loops, functions, and basic classes before advanced graph algorithms.",
        ),
        TechnicalSkill(
            id="rest-apis",
            name="RESTful APIs (FastAPI / Node.js)",
            category="Backend & APIs",
            requirement_type="compulsory",
            simple_explanation="Building server endpoints (GET, POST, PUT, DELETE) that send and receive JSON data between frontend and backend.",
            why_company_needs_it="The posting specifically states you will build and maintain RESTful API endpoints for dashboard features.",
            beginner_tip="Start by building a 4-route CRUD API (e.g. a student notes or task tracker) using FastAPI or Express.",
        ),
        TechnicalSkill(
            id="react-html-css",
            name="React, HTML & CSS",
            category="Frontend Development",
            requirement_type="preferred",
            simple_explanation="HTML structures webpage content, CSS styles it, and React builds reusable interactive UI blocks.",
            why_company_needs_it="You'll occasionally implement dashboard UI components; having built even one small React project sets you apart.",
            beginner_tip="Learn components, props, `useState`, and `fetch()` to display data from an API on screen.",
        ),
        TechnicalSkill(
            id="sql-postgresql",
            name="SQL & Relational Databases (PostgreSQL / SQLite)",
            category="Databases",
            requirement_type="preferred",
            simple_explanation="Structured Query Language (SQL) lets you store, search, filter, and join data organized in tables.",
            why_company_needs_it="Used to store and query customer analytics data cleanly without losing records.",
            beginner_tip="Practice `SELECT`, `WHERE`, `INSERT`, `UPDATE`, and basic `JOIN` queries using free SQLite or PostgreSQL.",
        ),
        TechnicalSkill(
            id="automated-testing",
            name="Unit Testing (pytest or Jest)",
            category="Quality & Testing",
            requirement_type="preferred",
            simple_explanation="Writing small automated checks that verify your API or UI functions return the expected result.",
            why_company_needs_it="Prevents accidental bugs from breaking features already used by customers.",
            beginner_tip="Learn how to write 3 simple `assert` tests in pytest (Python) or `expect()` tests in Jest (JS).",
        ),
        TechnicalSkill(
            id="docker-cloud",
            name="Docker & Cloud Deployment Basics",
            category="DevOps & Deployment",
            requirement_type="preferred",
            simple_explanation="Packaging an application so it runs reliably anywhere and putting it live on cloud platforms.",
            why_company_needs_it="Listed as a bonus skill—shows you understand how code goes from a laptop to a live website.",
            beginner_tip="Try deploying one small project on Render or Vercel first, then read a 20-minute intro to Dockerfile basics.",
        ),
    ]

    soft_skills = [
        SoftSkill(
            id="written-communication",
            name="Clear Written Communication",
            requirement_type="compulsory",
            simple_explanation="Explaining what your code does, asking clear questions, and writing short notes teammates can follow.",
            how_it_shows_up="Writing helpful Pull Request descriptions, updating tickets, and documenting API endpoints.",
        ),
        SoftSkill(
            id="feedback-growth",
            name="Receptiveness to Code Review & Feedback",
            requirement_type="compulsory",
            simple_explanation="Treating mentor suggestions on your code as a learning opportunity rather than criticism.",
            how_it_shows_up="Iterating quickly on PR comments and applying suggestions to future tasks.",
        ),
        SoftSkill(
            id="agile-collaboration",
            name="Teamwork in Agile Sprints",
            requirement_type="preferred",
            simple_explanation="Coordinating tasks with designers and engineers in short weekly/biweekly cycles.",
            how_it_shows_up="Giving concise 1-minute standup updates and flagging blockers early instead of staying stuck silently.",
        ),
    ]

    qualifications = [
        QualificationItem(
            text="Pursuing a CS/SE/IT degree OR equivalent practical project experience",
            requirement_type="compulsory",
            student_friendly_note="Notice 'equivalent practical project experience'—if your major is different or you're early in college, strong GitHub projects count!",
        ),
        QualificationItem(
            text="Solid foundation in Python or JavaScript + OOP/Data Structures",
            requirement_type="compulsory",
            student_friendly_note="You don't need mastery of every framework—focus on clean fundamentals in one language.",
        ),
        QualificationItem(
            text="Basic Git version control knowledge",
            requirement_type="compulsory",
            student_friendly_note="Easy to learn in a single afternoon and immediately proves you're ready for team workflows.",
        ),
        QualificationItem(
            text="Personal or academic project using React or FastAPI/Express",
            requirement_type="preferred",
            student_friendly_note="Bonus qualification: building one small end-to-end project before applying moves you to the top of the shortlist.",
        ),
        QualificationItem(
            text="Exposure to SQL, Docker, or pytest/Jest",
            requirement_type="preferred",
            student_friendly_note="Nice-to-have extras—learn these after your core Python/JS, Git, and API basics are solid.",
        ),
    ]

    roadmap_steps = [
        RoadmapStep(
            id="step-git-github",
            order=1,
            phase="Phase 1: Core Foundations",
            title="Master Everyday Git & GitHub Pull Requests",
            related_skill_id="git-github",
            related_skill_name="Git & GitHub Workflow",
            requirement_type="compulsory",
            why_this_order="Every team internship uses Git from day one—learning this first lets you save and showcase every project you build next.",
            estimated_hours="3–4 hours",
            beginner_action_plan="Create a practice GitHub repository, make a separate feature branch, edit a README, push it, and open a Pull Request to yourself.",
            checklist_tasks=[
                "Install Git and configure your name/email locally",
                "Practice `git status`, `git add`, `git commit`, and `git log`",
                "Create a feature branch (`git checkout -b feature/demo`) and push to GitHub",
                "Open and merge your first Pull Request with a clear summary",
            ],
            free_search_topics=["Git branching interactive tutorial", "GitHub Pull Request workflow for beginners"],
        ),
        RoadmapStep(
            id="step-python-js",
            order=2,
            phase="Phase 1: Core Foundations",
            title="Strengthen Core Python or JavaScript + Problem Solving",
            related_skill_id="python-or-js",
            related_skill_name="Python or JavaScript (ES6+)",
            requirement_type="compulsory",
            why_this_order="Programming syntax and data structures (lists, dictionaries/objects, functions) are required before any web framework makes sense.",
            estimated_hours="8–10 hours",
            beginner_action_plan="Review functions, lists/arrays, dictionaries/objects, error handling, and basic classes in your chosen language, then solve 5–8 easy coding exercises.",
            checklist_tasks=[
                "Write clean functions using loops, conditionals, and dictionaries/objects",
                "Practice reading and parsing JSON data in Python or JavaScript",
                "Solve 5 beginner Data Structure problems (arrays, hash maps, strings)",
                "Build a small CLI script using at least one class (OOP practice)",
            ],
            free_search_topics=["Python dictionaries and OOP basics", "JavaScript ES6 modules async await"],
        ),
        RoadmapStep(
            id="step-rest-apis",
            order=3,
            phase="Phase 2: Role-Specific Stack",
            title="Build Your First REST API with FastAPI or Express",
            related_skill_id="rest-apis",
            related_skill_name="RESTful APIs (FastAPI / Node.js)",
            requirement_type="compulsory",
            why_this_order="This is the core day-to-day duty of the internship. Understanding GET/POST routes and JSON responses directly matches the job description.",
            estimated_hours="6–8 hours",
            beginner_action_plan="Build a simple backend API with 4 endpoints (create, list, update, delete items) and test every endpoint using built-in `/docs` (Swagger) or Postman.",
            checklist_tasks=[
                "Understand HTTP methods (GET, POST, PUT, DELETE) and status codes (200, 201, 404, 422)",
                "Create a FastAPI (or Express) server with 4 working CRUD endpoints",
                "Validate incoming request payloads using Pydantic (or Zod/JSON checks)",
                "Test all endpoints locally and push the code to GitHub",
            ],
            free_search_topics=["FastAPI official tutorial first steps", "REST API HTTP status codes explained"],
        ),
        RoadmapStep(
            id="step-react-ui",
            order=4,
            phase="Phase 2: Role-Specific Stack",
            title="Connect a Clean React Frontend to Your API",
            related_skill_id="react-html-css",
            related_skill_name="React, HTML & CSS",
            requirement_type="preferred",
            why_this_order="Once your API works, adding a simple React interface turns your practice into a full-stack project listed under Preferred Qualifications.",
            estimated_hours="6–8 hours",
            beginner_action_plan="Scaffold a Vite + React page that fetches items from your API, displays them in cards, and lets a user submit a form to add a new item.",
            checklist_tasks=[
                "Create 2–3 reusable React components with props",
                "Use `useState` and `useEffect` to fetch and render API data",
                "Handle loading and error states cleanly in the UI",
            ],
            free_search_topics=["React official quick start thinking in React", "Fetch API in React useEffect"],
        ),
        RoadmapStep(
            id="step-sql-db",
            order=5,
            phase="Phase 2: Role-Specific Stack",
            title="Persist Data with SQL Basics (SQLite / PostgreSQL)",
            related_skill_id="sql-postgresql",
            related_skill_name="SQL & Relational Databases (PostgreSQL / SQLite)",
            requirement_type="preferred",
            why_this_order="Real apps don't lose data when the server restarts. Adding basic SQL persistence makes your portfolio project production-realistic.",
            estimated_hours="4–5 hours",
            beginner_action_plan="Practice creating a table, inserting rows, filtering with `WHERE`, and connecting SQLite or PostgreSQL to your backend API.",
            checklist_tasks=[
                "Write `CREATE TABLE`, `INSERT`, `SELECT ... WHERE`, and `UPDATE` SQL queries",
                "Understand primary keys and foreign keys between 2 tables",
                "Connect your FastAPI/Node API to store records in SQLite or PostgreSQL",
            ],
            free_search_topics=["SQLBolt interactive lessons", "SQLite with Python FastAPI tutorial"],
        ),
        RoadmapStep(
            id="step-testing-devops",
            order=6,
            phase="Phase 3: Portfolio & Interview Polish",
            title="Add Basic Automated Tests & Polish Documentation",
            related_skill_id="automated-testing",
            related_skill_name="Unit Testing (pytest or Jest)",
            requirement_type="preferred",
            why_this_order="Writing even 3–5 passing tests and a clean README shows engineering maturity that stands out among student applicants.",
            estimated_hours="3–4 hours",
            beginner_action_plan="Write 3–4 automated tests for your API endpoints using pytest (or Jest) and write a clear README explaining how to run the project.",
            checklist_tasks=[
                "Write 3 passing tests covering valid requests and an invalid input error case",
                "Write a clear `README.md` with setup instructions and screenshots",
                "Bonus: Read an intro guide on Dockerizing a web app",
            ],
            free_search_topics=["FastAPI testing with pytest TestClient", "How to write a good GitHub README"],
        ),
        RoadmapStep(
            id="step-capstone",
            order=7,
            phase="Phase 3: Portfolio & Interview Polish",
            title="Package Your Mini-Project & Practice Explaining Your Code",
            related_skill_id=None,
            related_skill_name="Communication & Portfolio Readiness",
            requirement_type="project",
            why_this_order="Hiring managers ask interns to walk through a project they built—practicing clear explanations prepares you for both resume screening and interviews.",
            estimated_hours="3 hours",
            beginner_action_plan="Prepare a 2-minute walkthrough of your full-stack project: problem solved, how the API + DB + React UI talk to each other, and one bug you fixed.",
            checklist_tasks=[
                "Push your clean project with `.gitignore` and `.env.example` (no secret keys!)",
                "Write 3 concise resume bullet points describing what you built",
                "Practice explaining one technical challenge and how you debugged it out loud",
            ],
            free_search_topics=["How to explain projects in software intern interviews", "STAR method for technical interviews"],
        ),
    ]

    return JobAnalysisResponse(
        analysis_id=_make_id("demo", SAMPLE_JOB_DATA["job_description"] + language + experience_level),
        mode="demo",
        mode_reason="Demo Mode active (predefined sample analysis — add GEMINI_API_KEY in backend/.env for live Gemini AI decoding).",
        language=language,
        experience_level=experience_level,
        role_explanation=role,
        technical_skills=technical_skills,
        soft_skills=soft_skills,
        qualifications=qualifications,
        roadmap_steps=roadmap_steps,
    )


# Catalog used when Demo Mode analyzes custom pasted job descriptions without an API key
_DEMO_SKILL_CATALOG: list[dict[str, Any]] = [
    {
        "id": "python",
        "name": "Python",
        "keywords": ["python", "django", "flask", "fastapi", "pandas"],
        "category": "Core Programming Language",
        "simple_explanation": "A readable, versatile programming language widely used for backend servers, automation, and data tasks.",
        "why_company_needs_it": "Mentioned in the job description as a core language for writing application logic or scripts.",
        "beginner_tip": "Master functions, lists, dictionaries, virtual environments, and clean error handling first.",
        "hours": "6–8 hours",
        "topics": ["Python official tutorial", "Python data structures and functions"],
    },
    {
        "id": "javascript-ts",
        "name": "JavaScript / TypeScript",
        "keywords": ["javascript", "typescript", "es6", "node.js", "nodejs", "js"],
        "category": "Core Programming Language",
        "simple_explanation": "The programming language of web browsers (and Node.js servers); TypeScript adds type safety to catch bugs early.",
        "why_company_needs_it": "Powers interactive frontend features and/or backend JavaScript services described in the role.",
        "beginner_tip": "Focus on variables (`const`/`let`), array methods (`map`/`filter`), promises, and `async/await`.",
        "hours": "6–8 hours",
        "topics": ["MDN JavaScript guide", "Async await and fetch basics"],
    },
    {
        "id": "react",
        "name": "React",
        "keywords": ["react", "next.js", "nextjs", "jsx", "frontend"],
        "category": "Frontend Framework",
        "simple_explanation": "A popular UI library for building interactive webpages out of reusable components.",
        "why_company_needs_it": "Used to build responsive user-facing screens and dashboards cleanly.",
        "beginner_tip": "Learn components, props, `useState`, `useEffect`, and rendering lists from API JSON.",
        "hours": "6–8 hours",
        "topics": ["React official quick start", "React state and props tutorial"],
    },
    {
        "id": "html-css",
        "name": "HTML, CSS & Responsive Design",
        "keywords": ["html", "css", "tailwind", "responsive", "ui"],
        "category": "Frontend Basics",
        "simple_explanation": "HTML defines webpage structure while CSS controls layout, colors, and mobile responsiveness.",
        "why_company_needs_it": "Needed to translate designs into clean layouts that work on both laptops and phones.",
        "beginner_tip": "Practice Flexbox, CSS Grid, and semantic HTML tags (`header`, `main`, `section`, `button`).",
        "hours": "4–5 hours",
        "topics": ["Flexbox Froggy", "MDN responsive web design"],
    },
    {
        "id": "rest-api",
        "name": "REST APIs & Backend Services",
        "keywords": ["rest", "restful", "api", "fastapi", "express", "flask", "django", "backend"],
        "category": "Backend & APIs",
        "simple_explanation": "Web endpoints that allow frontends and services to request, create, update, or delete JSON data.",
        "why_company_needs_it": "The role involves connecting user interfaces to server data and business logic.",
        "beginner_tip": "Build a small 4-endpoint CRUD API and inspect requests/responses in Swagger or Postman.",
        "hours": "5–7 hours",
        "topics": ["REST API design basics", "HTTP methods and status codes"],
    },
    {
        "id": "sql-db",
        "name": "SQL & Databases",
        "keywords": ["sql", "postgres", "postgresql", "mysql", "sqlite", "database", "mongodb", "nosql"],
        "category": "Databases",
        "simple_explanation": "Tools for storing structured application data reliably and querying it efficiently.",
        "why_company_needs_it": "Required to persist user records, analytics, or product data safely.",
        "beginner_tip": "Start with `SELECT`, `WHERE`, `INSERT`, `UPDATE`, and basic `JOIN` statements.",
        "hours": "4–6 hours",
        "topics": ["SQLBolt interactive exercises", "Database normalization basics"],
    },
    {
        "id": "git-github",
        "name": "Git & GitHub",
        "keywords": ["git", "github", "gitlab", "version control", "pull request"],
        "category": "Developer Tools",
        "simple_explanation": "Version control tools that track code history and let teams collaborate safely via branches and Pull Requests.",
        "why_company_needs_it": "Every software team relies on Git for code reviews and safe teamwork.",
        "beginner_tip": "Practice branching, committing, pushing, and opening a Pull Request on GitHub.",
        "hours": "3 hours",
        "topics": ["Learn Git Branching", "GitHub Pull Request workflow"],
    },
    {
        "id": "java-cpp",
        "name": "Java / C++ & OOP",
        "keywords": ["java", "c++", "oop", "object-oriented", "spring"],
        "category": "Core Programming & CS",
        "simple_explanation": "Strongly-typed languages and Object-Oriented Programming concepts for organizing code into classes and objects.",
        "why_company_needs_it": "Mentioned in the posting for building structured, maintainable software systems.",
        "beginner_tip": "Understand classes, objects, inheritance, interfaces, and basic collections.",
        "hours": "6 hours",
        "topics": ["OOP concepts explained simply", "Java or C++ beginner crash course"],
    },
    {
        "id": "dsa",
        "name": "Data Structures & Algorithms",
        "keywords": ["data structures", "algorithms", "problem solving", "complexity"],
        "category": "Core CS Concepts",
        "simple_explanation": "Core computer science building blocks (arrays, hash maps, trees, sorting) for writing efficient code.",
        "why_company_needs_it": "Helps you write fast code and handle technical internship interviews confidently.",
        "beginner_tip": "Focus on arrays, strings, hash maps/sets, stacks, and Big-O time complexity basics.",
        "hours": "6–8 hours",
        "topics": ["Big O notation simply explained", "Arrays and hash maps practice"],
    },
    {
        "id": "testing",
        "name": "Automated Testing",
        "keywords": ["test", "testing", "pytest", "jest", "unit test", "qa"],
        "category": "Quality & Testing",
        "simple_explanation": "Automated scripts that check if your functions and endpoints behave properly after every change.",
        "why_company_needs_it": "Reduces bugs before features ship to real users.",
        "beginner_tip": "Write 3 unit tests for one of your existing project functions using pytest or Jest.",
        "hours": "3 hours",
        "topics": ["pytest getting started", "Unit testing basics for beginners"],
    },
    {
        "id": "docker-cloud",
        "name": "Docker & Cloud Basics",
        "keywords": ["docker", "kubernetes", "aws", "gcp", "azure", "cloud", "ci/cd", "render", "vercel"],
        "category": "DevOps & Cloud",
        "simple_explanation": "Packaging apps cleanly in containers and hosting them on cloud servers.",
        "why_company_needs_it": "Helps teams deploy applications consistently across developer laptops and cloud servers.",
        "beginner_tip": "Deploy one small app on a student-friendly cloud host, then try writing a basic Dockerfile.",
        "hours": "3–4 hours",
        "topics": ["Docker for absolute beginners", "Deploying a web app step by step"],
    },
    {
        "id": "data-ml",
        "name": "Data Analysis & ML Foundations",
        "keywords": ["machine learning", "ml", "ai", "numpy", "scikit", "tableau", "excel", "analytics", "visualization"],
        "category": "Data & AI",
        "simple_explanation": "Cleaning datasets, discovering patterns, and building predictive or analytical summaries.",
        "why_company_needs_it": "Supports data-driven product decisions, dashboards, or AI features mentioned in the posting.",
        "beginner_tip": "Practice loading a CSV file, handling missing values, and plotting 2–3 clear charts.",
        "hours": "5–7 hours",
        "topics": ["Pandas 10 minutes guide", "Exploratory data analysis project"],
    },
]


def _infer_requirement_type(jd_lower: str, keywords: list[str]) -> str:
    preferred_markers = ["preferred", "nice-to-have", "nice to have", "bonus", "plus"]
    required_markers = ["required", "must-have", "must have", "minimum", "what you will do", "responsibilities"]

    pref_idx = min([jd_lower.find(m) for m in preferred_markers if jd_lower.find(m) != -1] or [len(jd_lower)])
    req_idx = min([jd_lower.find(m) for m in required_markers if jd_lower.find(m) != -1] or [0])

    first_hit = len(jd_lower)
    for kw in keywords:
        idx = jd_lower.find(kw)
        if idx != -1:
            first_hit = min(first_hit, idx)

    if first_hit == len(jd_lower):
        return "preferred"
    if pref_idx < len(jd_lower) and first_hit >= pref_idx and first_hit > req_idx:
        return "preferred"
    return "compulsory"


def build_demo_analysis(
    job_description: str,
    job_title: str = "",
    experience_level: ExperienceLevel = "student_first_intern",
    language: str = "English",
    reason: str = "Demo Mode active (add GEMINI_API_KEY in backend/.env for live Gemini AI decoding).",
) -> JobAnalysisResponse:
    normalized_sample = re.sub(r"\s+", " ", SAMPLE_JOB_DATA["job_description"]).strip()
    normalized_input = re.sub(r"\s+", " ", job_description).strip()
    if normalized_input == normalized_sample or "BrightStack Cloud Solutions" in job_description:
        demo = build_software_intern_demo(language=language, experience_level=experience_level)
        demo.mode_reason = reason
        if job_title.strip():
            demo.role_explanation.job_title = job_title.strip()
        return demo

    jd_lower = job_description.lower()
    inferred_title = job_title.strip() or "Technology Intern / Junior Role"
    if not job_title.strip():
        for line in job_description.splitlines():
            clean = line.strip()
            if clean.lower().startswith(("role:", "title:", "position:", "job title:")):
                inferred_title = clean.split(":", 1)[1].strip()
                break

    matched_tech: list[TechnicalSkill] = []
    matched_meta: dict[str, dict[str, Any]] = {}
    for item in _DEMO_SKILL_CATALOG:
        if any(re.search(rf"\b{re.escape(kw)}\b", jd_lower) if kw.isalpha() else kw in jd_lower for kw in item["keywords"]):
            req_type = _infer_requirement_type(jd_lower, item["keywords"])
            matched_tech.append(
                TechnicalSkill(
                    id=item["id"],
                    name=item["name"],
                    category=item["category"],
                    requirement_type=req_type,  # type: ignore[arg-type]
                    simple_explanation=item["simple_explanation"],
                    why_company_needs_it=item["why_company_needs_it"],
                    beginner_tip=item["beginner_tip"],
                )
            )
            matched_meta[item["id"]] = item

    # Guarantee useful baseline skills if JD text was very high-level
    if len(matched_tech) < 3:
        for fallback_id in ("git-github", "python", "rest-api"):
            if fallback_id not in matched_meta:
                item = next(x for x in _DEMO_SKILL_CATALOG if x["id"] == fallback_id)
                matched_tech.append(
                    TechnicalSkill(
                        id=item["id"],
                        name=item["name"],
                        category=item["category"],
                        requirement_type="compulsory" if fallback_id != "rest-api" else "preferred",
                        simple_explanation=item["simple_explanation"],
                        why_company_needs_it=item["why_company_needs_it"],
                        beginner_tip=item["beginner_tip"],
                    )
                )
                matched_meta[item["id"]] = item

    # Sort compulsory first so presentation is clean
    matched_tech.sort(key=lambda s: (0 if s.requirement_type == "compulsory" else 1, s.name))

    soft_skills = [
        SoftSkill(
            id="communication",
            name="Clear Communication & Documentation",
            requirement_type="compulsory",
            simple_explanation="Sharing updates clearly, asking focused questions when stuck, and documenting how your work runs.",
            how_it_shows_up="Daily check-ins, code review comments, and README notes.",
        ),
        SoftSkill(
            id="problem-solving",
            name="Structured Problem Solving",
            requirement_type="compulsory",
            simple_explanation="Breaking an unfamiliar task into small testable steps instead of guessing blindly.",
            how_it_shows_up="Debugging errors using logs, docs, and reproducible steps.",
        ),
        SoftSkill(
            id="team-collaboration",
            name="Team Collaboration & Coachability",
            requirement_type="preferred",
            simple_explanation="Working smoothly with teammates and turning feedback into faster improvement.",
            how_it_shows_up="Pair programming, sprint planning, and acting on mentor feedback.",
        ),
    ]

    qualifications = [
        QualificationItem(
            text="Relevant coursework, bootcamp training, or hands-on starter projects",
            requirement_type="compulsory",
            student_friendly_note="Employers look for proof that you've applied concepts in real mini-projects—not just grades.",
        ),
        QualificationItem(
            text=f"Working familiarity with core tools listed ({', '.join(s.name for s in matched_tech[:3])})",
            requirement_type="compulsory",
            student_friendly_note="Focus on these primary skills before worrying about bonus tools.",
        ),
        QualificationItem(
            text="Bonus tools, testing, or deployment exposure mentioned in the posting",
            requirement_type="preferred",
            student_friendly_note="Nice-to-have skills help you stand out, but are usually learned deeper on the job.",
        ),
    ]

    roadmap_steps: list[RoadmapStep] = []
    ordered_skills = sorted(matched_tech, key=lambda s: (0 if s.requirement_type == "compulsory" else 1))
    for idx, skill in enumerate(ordered_skills[:6], start=1):
        meta = matched_meta.get(skill.id, {})
        phase = "Phase 1: Core Foundations" if skill.requirement_type == "compulsory" and idx <= 2 else (
            "Phase 2: Role-Specific Stack" if idx <= 4 else "Phase 3: Competitive Edge & Polish"
        )
        roadmap_steps.append(
            RoadmapStep(
                id=f"step-{skill.id}",
                order=idx,
                phase=phase,
                title=f"Learn & Practice {skill.name}",
                related_skill_id=skill.id,
                related_skill_name=skill.name,
                requirement_type=skill.requirement_type,
                why_this_order=(
                    "Marked as compulsory in the posting—prioritized early so your core foundation is covered."
                    if skill.requirement_type == "compulsory"
                    else "Listed as a preferred/bonus skill—great to tackle once your compulsory basics are ready."
                ),
                estimated_hours=meta.get("hours", "4–6 hours"),
                beginner_action_plan=skill.beginner_tip,
                checklist_tasks=[
                    f"Learn the core concepts of {skill.name} with a beginner guide",
                    f"Build a small 30–60 minute hands-on exercise using {skill.name}",
                    f"Save your practice code on GitHub with clear notes",
                ],
                free_search_topics=meta.get("topics", [f"{skill.name} beginner tutorial"]),
            )
        )

    roadmap_steps.append(
        RoadmapStep(
            id="step-mini-project",
            order=len(roadmap_steps) + 1,
            phase="Phase 3: Portfolio & Interview Readiness",
            title=f"Build a Mini-Project Aligned with {inferred_title}",
            related_skill_id=None,
            related_skill_name="Portfolio & Interview Readiness",
            requirement_type="project",
            why_this_order="Combining the top 2–3 skills into one small working project gives you concrete proof to discuss in interviews.",
            estimated_hours="5–6 hours",
            beginner_action_plan="Create one focused project using the top required skills from this job, write a clear README, and practice explaining how it works.",
            checklist_tasks=[
                "Combine your top compulsory skills in a small working demo",
                "Write a clear README explaining features and setup steps",
                "Prepare a 2-minute walkthrough of what you built and learned",
            ],
            free_search_topics=[f"{inferred_title} beginner portfolio project ideas"],
        )
    )

    role = RoleExplanation(
        job_title=inferred_title,
        company_or_team_context="Analyzed in Demo Mode from the pasted job description.",
        plain_english_summary=(
            f"For {inferred_title}, the team wants someone who can contribute to practical technical tasks using "
            f"{', '.join(s.name for s in matched_tech[:3])}, collaborate well with teammates, and keep learning on the job."
        ),
        what_you_actually_do=(
            "You will help implement features or technical deliverables, test your work, collaborate with teammates using version control, "
            "and learn engineering workflows through guidance and feedback."
        ),
        typical_daily_responsibilities=[
            f"Work on small assigned tasks using {matched_tech[0].name if matched_tech else 'core tools'}.",
            "Collaborate with teammates, ask clarifying questions, and incorporate code or work reviews.",
            "Test and verify changes before sharing them with the rest of the team.",
            "Document progress and update task trackers cleanly.",
        ],
        who_is_suitable=(
            "Students, fresh graduates, or entry-level applicants who have foundational coding/tool experience and are ready to strengthen any missing skills step by step."
        ),
        jargon_glossary=[
            JargonTerm(term="Compulsory vs Preferred", simple_meaning="Compulsory skills are expected before day one; preferred skills are bonus points that strengthen your application."),
            JargonTerm(term="Code Review", simple_meaning="Teammates reading your code to catch bugs early and help you write cleaner software."),
        ],
    )

    return JobAnalysisResponse(
        analysis_id=_make_id("demo", job_description + inferred_title + language),
        mode="demo",
        mode_reason=reason,
        language=language,
        experience_level=experience_level,
        role_explanation=role,
        technical_skills=matched_tech,
        soft_skills=soft_skills,
        qualifications=qualifications,
        roadmap_steps=roadmap_steps,
    )


def build_demo_roadmap(req: RoadmapRefineRequest) -> RoadmapRefineResponse:
    """Deterministically prioritize roadmap steps based on student's self-assessed skill statuses."""
    all_skills = [
        {
            "id": s.id,
            "name": s.name,
            "requirement_type": s.requirement_type,
            "tip": s.beginner_tip,
            "kind": "technical",
        }
        for s in req.technical_skills
    ] + [
        {
            "id": s.id,
            "name": s.name,
            "requirement_type": s.requirement_type,
            "tip": s.how_it_shows_up,
            "kind": "soft",
        }
        for s in req.soft_skills
    ]

    # Priority weight:
    # 0 = compulsory + unknown
    # 1 = compulsory + learning
    # 2 = preferred + unknown
    # 3 = preferred + learning
    # Skip "known" skills from study steps (user already knows them!), unless everything is known.
    def priority_key(item: dict[str, Any]) -> tuple[int, int]:
        status = req.skill_statuses.get(item["id"], "unknown")
        is_compulsory = item["requirement_type"] == "compulsory"
        if is_compulsory and status == "unknown":
            tier = 0
        elif is_compulsory and status == "learning":
            tier = 1
        elif not is_compulsory and status == "unknown":
            tier = 2
        else:
            tier = 3
        return (tier, 0 if item["kind"] == "technical" else 1)

    gaps = [s for s in all_skills if req.skill_statuses.get(s["id"], "unknown") != "known"]
    gaps.sort(key=priority_key)

    compulsory_unknown = [s for s in gaps if s["requirement_type"] == "compulsory" and req.skill_statuses.get(s["id"], "unknown") == "unknown"]
    compulsory_learning = [s for s in gaps if s["requirement_type"] == "compulsory" and req.skill_statuses.get(s["id"], "unknown") == "learning"]

    steps: list[RoadmapStep] = []
    for idx, skill in enumerate(gaps[:8], start=1):
        status = req.skill_statuses.get(skill["id"], "unknown")
        is_compulsory = skill["requirement_type"] == "compulsory"
        if is_compulsory and status == "unknown":
            phase = "Phase 1: Priority Compulsory Gaps"
            why = "You marked this compulsory skill as 'Don't Know'—tackle this first to cover essential job expectations."
            est = "5–7 hours"
        elif is_compulsory and status == "learning":
            phase = "Phase 2: Strengthen In-Progress Compulsory Skills"
            why = "You're already learning this compulsory skill—a focused mini-exercise will solidify it for interviews."
            est = "3–4 hours"
        else:
            phase = "Phase 3: Competitive Edge (Preferred Skills)"
            why = "Preferred/bonus skill—adding basics here will differentiate your application once compulsory gaps are covered."
            est = "3–5 hours"

        steps.append(
            RoadmapStep(
                id=f"plan-{skill['id']}",
                order=idx,
                phase=phase,
                title=f"{'Master Basics of' if status == 'unknown' else 'Level Up'} {skill['name']}",
                related_skill_id=skill["id"],
                related_skill_name=skill["name"],
                requirement_type=skill["requirement_type"],
                why_this_order=why,
                estimated_hours=est,
                beginner_action_plan=skill["tip"],
                checklist_tasks=[
                    f"Review beginner fundamentals of {skill['name']}",
                    f"Complete one practical exercise applying {skill['name']}",
                    f"Write 2–3 summary notes or add a demo snippet to GitHub",
                ],
                free_search_topics=[f"{skill['name']} beginner guide", f"{skill['name']} mini project"],
            )
        )

    steps.append(
        RoadmapStep(
            id="plan-capstone",
            order=len(steps) + 1,
            phase="Phase 4: Apply & Interview Prep",
            title=f"Build & Explain a Target Mini-Project for {req.job_title}",
            related_skill_id=None,
            related_skill_name="Portfolio & Interview Readiness",
            requirement_type="project",
            why_this_order="Bringing your newly learned skills together into a small demo proves real capability beyond coursework.",
            estimated_hours="4–6 hours",
            beginner_action_plan="Build a small project incorporating the role's compulsory skills, publish it cleanly on GitHub, and rehearse a 2-minute explanation.",
            checklist_tasks=[
                "Build a small working project combining your target skills",
                "Add a clear README and clean folder structure",
                "Practice explaining your project and key decisions out loud",
            ],
            free_search_topics=[f"{req.job_title} interview preparation tips"],
        )
    )

    if not gaps:
        advice = (
            "You marked every listed skill as 'Already Know'! Your personalized plan focuses directly on combining these skills "
            "into a standout portfolio mini-project and practicing clear interview walkthroughs."
        )
    else:
        advice = (
            f"Prioritized {len(compulsory_unknown)} urgent compulsory gap(s) first, followed by "
            f"{len(compulsory_learning)} in-progress compulsory skill(s), then preferred bonus skills and a capstone mini-project."
        )

    return RoadmapRefineResponse(
        mode="demo",
        mode_reason="Personalized ordering computed locally using your skill self-assessment.",
        summary_advice=advice,
        roadmap_steps=steps,
    )
