# JOB SKILL DECODER

**Decode the Job. Discover Your Skills. Build Your Future.**

An AI-powered career-tech web application built for college students, fresh graduates, and first-time internship seekers. Paste any job or internship description to get:

- **Plain-English Role Explanation** (what the job actually involves, typical daily work, jargon glossary)
- **Technical & Soft Skill Extraction** with **Compulsory vs. Preferred** classification
- **Interactive Skill Self-Assessment** (`Already Know` / `Learning` / `Don't Know`)
- **Transparent Skill-Gap Analysis** with an explicit, explainable compulsory coverage calculation (no arbitrary hiring guarantees)
- **Ordered Beginner Learning Roadmap & Interactive Checklist** saved locally in `localStorage`

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, Lucide React icons, Browser `localStorage`
- **Backend:** Python, FastAPI, Pydantic v2, Google Gemini SDK (`google-genai`)
- **Demo Mode:** Automatic clearly-labelled fallback when `GEMINI_API_KEY` is not set

## Local Development

### 1. Backend (FastAPI)

```powershell
cd C:\Users\User\Desktop\job-skill-decoder\backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```

To enable live Google Gemini AI analysis, edit `backend/.env` (never commit `.env`):

```env
GEMINI_API_KEY=your_real_gemini_api_key
GEMINI_MODEL=gemini-3.1-flash-lite
```

### 2. Frontend (React + Vite)

```powershell
cd C:\Users\User\Desktop\job-skill-decoder\frontend
npm.cmd run dev
```

Open `http://localhost:5173`. Vite proxies `/api/*` requests directly to `http://127.0.0.1:8000`.

## Public Deployment (Render + Vercel)

### Step A — Push to GitHub (`.env` is gitignored)
Verify `backend/.env` does not appear in `git status`, then push this repository to GitHub.

### Step B — Deploy Backend on Render (Free Tier)
1. Go to Render Dashboard -> **New +** -> **Blueprint** (uses `render.yaml` automatically) or **Web Service**.
2. Connect your GitHub repository.
3. Confirm settings:
   - **Root Directory:** `backend`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - **Health Check Path:** `/api/health`
4. Add environment variables in Render:
   - `GEMINI_API_KEY` = your Google Gemini API key
   - `GEMINI_MODEL` = `gemini-3.1-flash-lite`
   - `ALLOWED_ORIGIN_REGEX` = `https://.*\.vercel\.app`
   - `ALLOWED_ORIGINS` = your production Vercel URL once created (e.g. `https://job-skill-decoder.vercel.app`)
5. Copy the resulting public Render URL (e.g., `https://job-skill-decoder-api.onrender.com`).

### Step C — Deploy Frontend on Vercel (Free Tier)
1. Import the same GitHub repository in Vercel (or deploy from `frontend/` via Vercel CLI/plugin).
2. Set **Root Directory** to `frontend` (Framework: **Vite**, Build: `npm run build`, Output: `dist`).
3. Add Environment Variable in Vercel:
   - `VITE_API_BASE_URL` = your Render backend URL (e.g., `https://job-skill-decoder-api.onrender.com`)
4. Deploy and test the live public Vercel URL end-to-end.

## Running Tests

```powershell
cd C:\Users\User\Desktop\job-skill-decoder\backend
.\.venv\Scripts\python.exe -m pytest -v
```
