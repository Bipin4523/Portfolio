# Bipin.dev – Personal Portfolio

A modern, responsive, full-stack personal developer portfolio built for **Bipin Pusuluri**, a 2nd-year B.Tech Computer Science and Engineering (AI & ML) student at **Vardhaman College of Engineering, Hyderabad**.

- **GitHub**: [github.com/Bipin4523](https://github.com/Bipin4523)
- **LinkedIn**: [linkedin.com/in/bipin-pusuluri-18870b382](https://www.linkedin.com/in/bipin-pusuluri-18870b382/)

---

## Project Overview

**Bipin.dev** combines a clean, light-themed React developer portfolio with a Python **FastAPI** backend integrated with the **Resend** transactional email API. Visitors and recruiters can explore Bipin's education, categorized technical skills, projects, internship timeline, downloadable PDF resume, interactive certificate previews, and send messages directly to Bipin's inbox.

---

## Features

- **Modern Light UI & Developer Aesthetic**: White surfaces, dark navy typography (`#0F172A`), blue-to-purple gradients, `Inter` & `Poppins` typography, subtle dot-grid background, and smooth Framer Motion transitions.
- **Sticky Navigation & Scroll Spy**: Smooth section scrolling (`Home`, `About`, `Skills`, `Projects`, `Experience`, `Certifications`, `Contact`), active underline indicators, and a responsive mobile navigation drawer.
- **Hero, Direct Social Links & Resume Download**: Prominent introduction, `Explore My Work` action, direct download of Bipin's resume PDF (`Bipin_Pusuluri_Resume.pdf`), direct GitHub & LinkedIn links, and a developer terminal profile card.
- **About & Academic Foundation**: Details Bipin's B.Tech CSE (AI & ML) degree at Vardhaman College of Engineering (`2025 – 2029`, `CGPA: 8.83`), technical interests, learning journey, and career goal (AI/ML Engineer & higher studies at an IIT).
- **Progress-Free Skills Grid**: Categorized across Programming Languages (`Python`, `Java`, `C++`, `JavaScript`), Frontend Development (`HTML5`, `CSS3`, `React.js`), Backend & Databases (`Java`, `Spring Boot`, `REST APIs`, `MySQL`, `PostgreSQL`, `Python FastAPI`), AI & Machine Learning, and Tools & Technologies—with zero invented proficiency percentages.
- **Interactive Projects Showcase**: Category filtering (`All`, `Full-Stack`, `AI & ML`), custom SVG project thumbnails, `GitHub`, `Live Demo`, and `View Details` modal, featuring **TalentHub – Digital Showcase Platform**, **Placement Preparation Portal**, and an extensible **AI/ML Projects** track.
- **Experience Timeline with Certificate Viewer**: Vertical timeline featuring the **InAmigos Foundation AI & ML Internship** (`04 Sep 2026 – 19 Sep 2026`) with an inline **View Internship Certificate** modal alongside Bipin's B.Tech milestone.
- **Certifications with Inline PDF & Image Preview (`CertificateModal`)**:
  - **Cisco Networking Academy – Python Essentials 2** (`25 Oct 2026`, `ID: 7afe18f4-3237-4c2a-b891-225f35301644`)
  - **Cisco Networking Academy – Python Essentials 1** (`01 Oct 2026`, `ID: 4b11cc58-382c-44f3-82cf-4a143399227f`)
  - **InAmigos Foundation – AI Machine Learning Internship** (`04 Sep – 19 Sep 2026`)
  - **TCS iON Career Edge – Young Professional** (`04 Aug 2026`, image preview + modal)
  - **NPTEL (IIT Bombay) – Understanding Incubation and Entrepreneurship (Elite — 75%)** (`Jan – Apr 2026`)
  - Plus a modular placeholder slot for future certifications.
- **Contact Form with Resend Email Delivery**: Click-to-copy email (`pusuluribipin@gmail.com`), direct GitHub/LinkedIn cards, client-side & Pydantic server validation, and live email delivery via FastAPI (`/api/contact`) + Resend with `reply_to` set to the sender's address.
- **Single-Command Local Dev**: Running `npm run dev` in `frontend/` automatically proxies `/api/*` to port `8000` and auto-starts the FastAPI backend (`uvicorn`) if port `8000` is not already listening.

---

## Technologies Used

### Frontend
- **React 19** + **Vite 8** (JavaScript)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (animations & modal transitions)
- **Lucide React** + custom vector social icons

### Backend
- **Python 3** + **FastAPI**
- **Pydantic** & **Pydantic Settings** (request/response & `.env` validation)
- **httpx** (async Resend REST API email delivery & `TestClient`)
- **Uvicorn** (ASGI web server)
- **pytest** (automated API test suite)

---

## Folder Structure

```text
Portfolio/
├── frontend/
│   ├── api/                        # Vercel Serverless Functions (/api/contact & /api/health)
│   │   ├── contact.js
│   │   └── health.js
│   ├── public/
│   │   ├── certificates/
│   │   │   ├── inamigos-internship.pdf
│   │   │   ├── nptel-incubation-entrepreneurship.pdf
│   │   │   ├── python-essentials-1.pdf
│   │   │   ├── python-essentials-2.pdf
│   │   │   └── tcs-ion-career-edge.jpg
│   │   └── Bipin_Pusuluri_Resume.pdf
│   ├── src/
│   │   ├── assets/                 # Custom SVG thumbnails for projects
│   │   ├── components/             # Modular UI sections, CertificateModal, ProjectModal, Navbar, Footer
│   │   ├── data/                   # Editable profile, skills, projects, experience, certifications
│   │   ├── hooks/                  # useScrollSpy
│   │   ├── pages/                  # HomePage
│   │   ├── services/               # Backend API client (api.js)
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js              # Proxies /api & auto-starts FastAPI during local dev
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   │   ├── contact.py          # POST /api/contact (validates & sends email via Resend)
│   │   │   └── health.py           # GET /api/health
│   │   ├── services/
│   │   │   └── email_service.py    # Async Resend API integration & HTML escaping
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

Create your local `.env` file from the example template and add your Resend API key:

```bash
cp .env.example .env
```

### 2. Frontend Setup (React + Vite)

Open a terminal inside the `frontend` directory:

```bash
cd frontend
npm install
```

---

## Running Locally

### Recommended — Single-Command Startup
Because [vite.config.js](frontend/vite.config.js) automatically detects whether port `8000` is active and starts `backend/venv/bin/uvicorn` during `npm run dev`, you can launch both frontend and backend with:

```bash
cd frontend
npm run dev
```

- Portfolio Website: `http://localhost:5173`
- FastAPI Backend (proxied via `/api`): `http://127.0.0.1:8000`

### Optional — Running in Two Separate Terminals
If you prefer running the backend independently (for `--reload` while editing Python files):

**Terminal 1 — Backend (`http://127.0.0.1:8000`)**
```bash
cd backend
source venv/bin/activate
uvicorn app.main:app --reload --port 8000
```

**Terminal 2 — Frontend (`http://localhost:5173`)**
```bash
cd frontend
npm run dev
```

- Interactive FastAPI Swagger Docs: `http://127.0.0.1:8000/docs`
- Health Check Endpoint: `http://127.0.0.1:8000/api/health`

---

## Environment Variable Configuration

### Backend (`backend/.env` — never commit this file)

| Variable | Default | Purpose |
| --- | --- | --- |
| `APP_ENV` | `development` | Environment label (`development` or `production`) |
| `CORS_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | Comma-separated frontend origins permitted by CORS |
| `RESEND_API_KEY` | *(blank in `.env.example`)* | Resend API key stored strictly on the backend for contact form emails |
| `RESEND_FROM_EMAIL` | `Bipin.dev Portfolio <onboarding@resend.dev>` | Verified Resend sender address (or Resend onboarding sender) |
| `CONTACT_TO_EMAIL` | `pusuluribipin@gmail.com` | Destination email address receiving contact form inquiries |
| `EMAIL_TIMEOUT_SECONDS` | `15` | Timeout (seconds) for Resend API HTTP requests |

### Frontend (`frontend/.env`, optional for production)

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | *(blank locally)* | Public URL of deployed FastAPI API (e.g., `https://bipin-api.onrender.com/api`). Never place secret keys here. |

---

## Running Automated Tests & Production Build

### Backend Tests (`pytest`)

```bash
cd backend
source venv/bin/activate
pytest -v
```

### Frontend Tests & Production Build

```bash
cd frontend
npm test
npm run build
```

---

## How to Update Projects, Links & Certifications

- **Social & Contact Links**: Edit `frontend/src/data/profile.js`.
- **Add AI/ML or Full-Stack Projects**: Append a new project object to `PROJECTS` inside `frontend/src/data/projects.js` (a copy-paste template is included in the comments) and add your `githubUrl` / `demoUrl`.
- **Certifications & Certificate PDFs/Images**: Place your `.pdf` or `.jpg`/`.png` inside `frontend/public/certificates/`, then add or update the entry in `frontend/src/data/certifications.js` with `certificateFile: '/certificates/your-file.pdf'`.
- **Experience Timeline**: Update `frontend/src/data/experience.js`.
- **Resume PDF**: Replace `frontend/public/Bipin_Pusuluri_Resume.pdf` with your updated resume using the same filename.

---

## Deployment Instructions

### Recommended — Single-Project Deploy on Vercel (Frontend + Serverless `/api/contact`)
1. Import the GitHub repository into **Vercel**.
2. Set **Root Directory** to `frontend` (Framework Preset: `Vite`, Build Command: `npm run build`, Output Directory: `dist`).
3. Add Environment Variables in **Vercel → Project Settings → Environment Variables**:
   - `RESEND_API_KEY` = your Resend API key (`re_...`)
   - `CONTACT_TO_EMAIL` = `pusuluribipin@gmail.com`
   - `RESEND_FROM_EMAIL` = `Bipin.dev Portfolio <onboarding@resend.dev>`
4. Deploy! Vercel automatically serves `frontend/api/contact.js` at `/api/contact` and `frontend/api/health.js` at `/api/health`.

### Optional — Separate FastAPI Backend (Render / Railway / Fly.io)
If you prefer running the Python FastAPI backend separately:
1. Deploy `backend/` with Build Command `pip install -r requirements.txt` and Start Command `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
2. Add `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_TO_EMAIL`, and `CORS_ORIGINS=https://your-frontend-domain.vercel.app`.
3. In Vercel, set `VITE_API_BASE_URL=https://your-backend-service.onrender.com/api`.
