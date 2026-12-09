# Bipin.dev – Personal Portfolio

A modern, responsive, full-stack personal developer portfolio built for **Bipin Pusuluri**, a 2nd-year B.Tech Computer Science and Engineering (AI & ML) student at **Vardhaman College of Engineering**.

---

## Project Overview

**Bipin.dev** combines a clean, light-themed React developer portfolio with a Python **FastAPI** backend for contact form validation. Visitors and recruiters can explore Bipin's education, categorized technical skills, projects, internship timeline, certifications, and reach out through a validated contact form.

---

## Features

- **Modern Light UI & Developer Aesthetic**: White surfaces, dark navy typography (`#0F172A`), blue-to-purple gradients, `Inter` & `Poppins` typography, subtle dot-grid background, and smooth Framer Motion transitions.
- **Sticky Navigation & Scroll Spy**: Smooth section scrolling (`Home`, `About`, `Skills`, `Projects`, `Experience`, `Certifications`, `Contact`), active underline indicators, and a responsive mobile navigation drawer.
- **Hero & Starter Resume Download**: Prominent introduction, `Explore My Work` action, downloadable starter PDF resume (`Bipin_Pusuluri_Resume.pdf`), social links, and a developer terminal profile card.
- **Progress-Free Skills Grid**: Categorized across Programming Languages, Frontend Development, Backend Development (*Learning Spring Boot & FastAPI*), AI & Machine Learning, and Tools & Technologies—with zero invented proficiency percentages.
- **Interactive Projects Showcase**: Category filtering (`All`, `Full-Stack`, `AI & ML`), custom SVG project thumbnails, `GitHub`, `Live Demo`, and `View Details` modal, plus an extensible slot for upcoming AI/ML projects.
- **Experience & Certifications**: Vertical timeline featuring the **InAmigos Foundation AI & ML Internship** and academic foundation, plus **Cisco Networking Academy – Python Essentials 2** and modular placeholder cards for future certifications.
- **Validated Contact Section**: Click-to-copy email placeholder, GitHub/LinkedIn links, and a full-stack contact form validated on both the React client and FastAPI Pydantic backend (`/api/contact`).

---

## Technologies Used

### Frontend
- **React 19** + **Vite** (JavaScript)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (animations & modal transitions)
- **Lucide React** + custom vector social icons

### Backend
- **Python 3** + **FastAPI**
- **Pydantic** & **Pydantic Settings** (request/response & environment validation)
- **Uvicorn** (ASGI web server)
- **pytest** & **httpx** (automated API test suite)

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
│   │   ├── hooks/                  # useScrollSpy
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
│   │   ├── routes/
│   │   │   ├── contact.py          # POST /api/contact
│   │   │   └── health.py           # GET /api/health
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

Vite automatically proxies all `/api/*` requests from `http://localhost:5173` to `http://127.0.0.1:8000`, so the Contact Form connects cleanly during local development.

---

## Environment Variable Configuration

### Backend (`backend/.env`)

| Variable | Default | Purpose |
| --- | --- | --- |
| `APP_ENV` | `development` | Environment label (`development` or `production`) |
| `CORS_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | Comma-separated frontend origins permitted by CORS |
| `RESEND_API_KEY` | *(blank)* | Resend API key stored strictly on the backend for contact form emails |
| `RESEND_FROM_EMAIL` | `Bipin.dev Portfolio <onboarding@resend.dev>` | Verified Resend sender address (or Resend onboarding sender) |
| `CONTACT_TO_EMAIL` | `pusuluribipin@gmail.com` | Destination email address receiving contact form inquiries |
| `EMAIL_TIMEOUT_SECONDS` | `15` | Timeout for Resend API HTTP requests |

### Frontend (`frontend/.env`, optional for production)

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | *(blank locally)* | Public URL of deployed FastAPI API (e.g., `https://bipin-api.onrender.com/api`). |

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

- **Social & Contact Links**: Edit `frontend/src/data/profile.js`.
- **Add AI/ML or Full-Stack Projects**: Append a new project object to `PROJECTS` inside `frontend/src/data/projects.js` (a copy-paste template is included in the comments).
- **Certifications & Dates**: Update `frontend/src/data/certifications.js` and `frontend/src/data/experience.js`.
- **Final Resume PDF**: Replace `frontend/public/Bipin_Pusuluri_Resume.pdf` with your updated resume file using the same filename.

---

## Deployment Instructions

1. **Deploy the Backend (Render / Railway / Fly.io)**:
   - Root directory: `backend`
   - Build command: `pip install -r requirements.txt`
   - Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - Add `CORS_ORIGINS=https://your-frontend-domain.vercel.app` in your host environment variables.
2. **Deploy the Frontend (Vercel / Netlify)**:
   - Root directory: `frontend`
   - Build command: `npm run build`
   - Output directory: `dist`
   - Set environment variable `VITE_API_BASE_URL=https://your-backend-service.onrender.com/api`.
