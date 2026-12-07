# Bipin.dev – Personal Portfolio & AI Assistant

A modern, responsive, full-stack developer portfolio and grounded AI assistant built for **Bipin Pusuluri**, a 2nd-year B.Tech Computer Science and Engineering (AI & ML) student at **Vardhaman College of Engineering**.

---

## Project Overview

**Bipin.dev** combines a clean, light-themed React developer portfolio with an interactive **AI Portfolio Assistant** powered by **Python** and **FastAPI**. Visitors and recruiters can browse Bipin's education, categorized technical skills, projects, internship timeline, and certifications—or chat directly with an AI assistant strictly grounded in Bipin's verified knowledge base.

---

## Features

- **Modern Light UI & Developer Aesthetic**: White surfaces, dark navy typography (`#0F172A`), blue-to-purple gradients, `Inter` & `Poppins` typography, subtle dot-grid background, and smooth Framer Motion transitions.
- **Sticky Navigation & Scroll Spy**: Smooth section scrolling (`Home`, `About`, `Skills`, `Projects`, `Experience`, `Certifications`, `Contact`), active underline indicators, and a responsive mobile navigation drawer.
- **Hero & Starter Resume Download**: Prominent introduction, `Explore My Work` action, downloadable starter PDF resume (`Bipin_Pusuluri_Resume.pdf`), social links, and a developer terminal profile card.
- **Progress-Free Skills Grid**: Categorized across Programming Languages, Frontend Development, Backend Development (*Learning Spring Boot & FastAPI*), AI & Machine Learning, and Tools & Technologies—with zero invented proficiency percentages.
- **Interactive Projects Showcase**: Category filtering (`All`, `Full-Stack`, `Core CS & Systems`, `AI & ML`), custom SVG project thumbnails, `GitHub`, `Live Demo`, and `View Details` modal, plus an extensible slot for upcoming AI/ML projects.
- **Experience & Certifications**: Vertical timeline featuring the **InAmigos Foundation AI & ML Internship** and academic foundation, plus **Cisco Networking Academy – Python Essentials 2** and modular placeholder cards for future certifications.
- **Validated Contact Section**: Click-to-copy email placeholder, GitHub/LinkedIn links, and a full-stack contact form validated on both the React client and FastAPI Pydantic backend (`/api/contact`).
- **Strictly Grounded AI Portfolio Assistant**:
  - Answers questions about Bipin's education, skills, projects, internship, certifications, career goals, and public contact placeholders.
  - Never fabricates qualifications, dates, or achievements.
  - Automatically runs in **Knowledge-Base Fallback Mode** when no LLM API key is configured or when an external AI provider returns an error—so the app works reliably out of the box.

---

## Technologies Used

### Frontend
- **React 19** + **Vite** (JavaScript)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (animations & modal transitions)
- **Lucide React** + custom vector social icons

### Backend & AI Assistant
- **Python 3** + **FastAPI**
- **Pydantic** & **Pydantic Settings** (request/response & environment validation)
- **Uvicorn** (ASGI web server)
- **httpx** (async REST integration for Google Gemini or OpenAI-compatible APIs)
- **pytest** (automated API & AI agent test suite)

---

## Folder Structure

```text
Portfolio/
├── frontend/
│   ├── public/
│   │   └── Bipin_Pusuluri_Resume.pdf
│   ├── src/
│   │   ├── assets/                 # Custom SVG thumbnails for projects
│   │   ├── components/             # Modular UI sections, modals, navbar, footer
│   │   ├── data/                   # Editable profile, skills, projects, experience, certifications
│   │   ├── hooks/                  # useScrollSpy, useChatAssistant
│   │   ├── pages/                  # HomePage
│   │   ├── services/               # Backend API client (api.js)
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── app/
│   │   ├── agents/
│   │   │   └── portfolio_agent.py  # Grounded prompt builder & fallback orchestrator
│   │   ├── knowledge_base/
│   │   │   └── profile_data.json   # Single verified source of truth for the AI
│   │   ├── routes/
│   │   │   ├── chat.py             # POST /api/chat, GET /api/chat/suggestions
│   │   │   ├── contact.py          # POST /api/contact
│   │   │   └── health.py           # GET /api/health
│   │   ├── services/
│   │   │   ├── knowledge_service.py
│   │   │   └── llm_service.py
│   │   ├── config.py
│   │   ├── main.py
│   │   └── models.py
│   ├── tests/
│   │   └── test_api.py
│   ├── .env.example
│   ├── pytest.ini
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

---

## Prerequisites

Make sure the following tools are installed on your machine:
- **Node.js** (v18 or newer) and **npm**
- **Python** (3.10 or newer) and `pip` / `venv`

---

## Installation Instructions

### 1. Backend Setup (Python + FastAPI)

Open a terminal inside the `backend` directory:

```bash
cd backend
```

Create and activate a Python virtual environment:

```bash
# Linux / macOS
python3 -m venv venv
source venv/bin/activate

# Windows (PowerShell)
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Install backend dependencies:

```bash
pip install -r requirements.txt
```

Create your local `.env` file from the example template:

```bash
cp .env.example .env
```

### 2. Frontend Setup (React + Vite)

Open a second terminal inside the `frontend` directory:

```bash
cd frontend
npm install
```

---

## Running Locally

You will run **two terminals** locally (one for FastAPI, one for React/Vite):

### Terminal 1 — Start the Backend (`http://127.0.0.1:8000`)

```bash
cd backend
source venv/bin/activate
uvicorn app.main:app --reload --port 8000
```

- Interactive FastAPI Swagger Docs: `http://127.0.0.1:8000/docs`
- Health Check Endpoint: `http://127.0.0.1:8000/api/health`

### Terminal 2 — Start the Frontend (`http://localhost:5173`)

```bash
cd frontend
npm run dev
```

Vite automatically proxies all `/api/*` requests from `http://localhost:5173` to `http://127.0.0.1:8000`, so the AI Assistant and Contact Form work seamlessly during local development.

---

## Environment Variable Configuration

### Backend (`backend/.env`)

| Variable | Default | Purpose |
| --- | --- | --- |
| `APP_ENV` | `development` | Environment label (`development` or `production`) |
| `CORS_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | Comma-separated frontend origins permitted by CORS |
| `LLM_PROVIDER` | `gemini` | Active LLM provider (`gemini` or `openai`) |
| `GEMINI_API_KEY` | *(blank)* | Google Gemini API key (optional; keeps secret on backend) |
| `GEMINI_MODEL` | `gemini-2.5-flash` | Gemini model identifier |
| `OPENAI_API_KEY` | *(blank)* | OpenAI or OpenAI-compatible API key (e.g., Groq/OpenRouter) |
| `OPENAI_BASE_URL` | `https://api.openai.com/v1` | Base URL for OpenAI-compatible APIs |
| `OPENAI_MODEL` | `gpt-4o-mini` | Model name for OpenAI-compatible provider |
| `REQUEST_TIMEOUT_SECONDS` | `20` | HTTP timeout for external LLM API calls |

### Frontend (`frontend/.env`, optional for production)

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | *(blank locally)* | Public URL of deployed FastAPI API (e.g., `https://bipin-api.onrender.com/api`). Never store API keys in frontend `.env` files! |

---

## AI Assistant Setup

1. **Works Immediately Without an API Key**:
   If `GEMINI_API_KEY` and `OPENAI_API_KEY` are left blank in `backend/.env`, the assistant runs in **Knowledge-Base Fallback Mode**, answering accurately from `backend/app/knowledge_base/profile_data.json`.
2. **Enabling Live LLM Responses (Recommended — Google Gemini)**:
   - Obtain a Gemini API key from Google AI Studio.
   - Set `LLM_PROVIDER=gemini` and paste your key into `GEMINI_API_KEY=...` inside `backend/.env`.
   - Restart `uvicorn`. The assistant badge in the UI will switch to **Live AI Mode**.
3. **Using OpenAI / Groq / OpenRouter Instead**:
   - Set `LLM_PROVIDER=openai`, `OPENAI_API_KEY=...`, `OPENAI_BASE_URL=...`, and `OPENAI_MODEL=...` in `backend/.env`.

---

## Running Automated Tests & Production Build

### Backend Tests (`pytest`)

```bash
cd backend
source venv/bin/activate
pytest -v
```

### Frontend Production Build (`vite build`)

```bash
cd frontend
npm run build
```

---

## How to Update Projects, Links & Certifications

- **Social & Contact Links**: Edit `frontend/src/data/profile.js` and `backend/app/knowledge_base/profile_data.json`.
- **Add AI/ML or Full-Stack Projects**: Append a new project object to `PROJECTS` inside `frontend/src/data/projects.js` (a copy-paste template is included in the comments) and add the same summary to `backend/app/knowledge_base/profile_data.json`.
- **Certifications & Dates**: Update `frontend/src/data/certifications.js` and `frontend/src/data/experience.js`.
- **Final Resume PDF**: Replace `frontend/public/Bipin_Pusuluri_Resume.pdf` with your updated resume file using the same filename.

---

## Deployment Instructions

1. **Deploy the Backend (Render / Railway / Fly.io)**:
   - Root directory: `backend`
   - Build command: `pip install -r requirements.txt`
   - Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - Add environment variables in your host dashboard (`GEMINI_API_KEY`, `LLM_PROVIDER`, and `CORS_ORIGINS=https://your-frontend-domain.vercel.app`).
2. **Deploy the Frontend (Vercel / Netlify)**:
   - Root directory: `frontend`
   - Build command: `npm run build`
   - Output directory: `dist`
   - Set environment variable `VITE_API_BASE_URL=https://your-backend-service.onrender.com/api`.
# Portfolio
