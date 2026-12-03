# Critica

A full-stack critical reading and literacy platform built with **Next.js** for the frontend and **Django REST Framework** for the backend.

## Overview

- **Frontend:** Next.js 16 (React 19, TypeScript, Tailwind CSS) running on `http://localhost:3000`
- **Backend:** Django 5 & Django REST Framework running on `http://localhost:8000`
- **Databases:** MongoDB (via MongoEngine) for accounts, progression, training modules, AI sessions, and lexical decks, plus SQLite for local Django metadata and telemetry backup
- **AI & Email (Optional locally):** Google Gemini (`GEMINI_API_KEY`) for dynamic case generation and Socratic hints; Brevo, Resend, or Gmail SMTP for verification and password-reset emails (when unset in development, verification codes and reset links print to the backend console, and exercises fall back to the curated local pool)

## Prerequisites

Before you begin, make sure you have the following installed:

- [Node.js](https://nodejs.org/) 18 or later
- [npm](https://docs.npmjs.com/) 9 or later
- [Python](https://www.python.org/) 3.11 or later
- A [MongoDB](https://www.mongodb.com/) instance (MongoDB Atlas or local MongoDB)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Etherealite769/Critica.git
cd Critica
```

### 2. Configure environment variables

#### Backend (`backend/.env`)

Copy the example file and fill in your values:

```bash
# Windows (PowerShell)
Copy-Item backend\.env.example backend\.env

# macOS / Linux
cp backend/.env.example backend/.env
```

Key variables in `backend/.env`:

- `MONGO_URI` — MongoDB connection string (**required**)
- `SECRET_KEY` — Django secret key (recommended to set a random string)
- `DEBUG` — Set to `True` for local development
- `FRONTEND_URL` — `http://localhost:3000` (used for links in verification and reset emails)
- `GEMINI_API_KEY` — *(Optional)* Enables AI-generated sessions and live Socratic hints
- `BREVO_API_KEY` / `RESEND_API_KEY` / `EMAIL_SERVER_USER` & `EMAIL_SERVER_PASSWORD` — *(Optional)* Email delivery; leave blank locally to log verification codes to the terminal

#### Frontend (`frontend/.env.local`) *(Optional)*

By default, the frontend connects to `http://127.0.0.1:8000/api`. To point it at a different backend URL, copy `frontend/.env.example` to `frontend/.env.local` and set:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

### 3. Start the backend

```bash
cd backend
python -m venv venv
```

Activate the virtual environment:

```bash
# Windows (PowerShell)
.\venv\Scripts\Activate.ps1

# Windows (Command Prompt)
venv\Scripts\activate.bat

# macOS / Linux
source venv/bin/activate
```

Install dependencies, run migrations, and start the Django server:

```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The Django API will be available at `http://localhost:8000`.

### 4. Start the frontend

Open a new terminal window and run:

```bash
cd frontend
npm install
npm run dev
```

The Next.js app will be available at `http://localhost:3000`.

## Running Tests & Verification

### Backend tests

From the `backend/` directory (with the virtual environment activated):

```bash
python manage.py test api.progression api.ai api.modules.tap_clues api.test_email_transport api.test_password_reset api.test_auth_verification api.scaffold
```

### Frontend type-check & production build

From the `frontend/` directory:

```bash
npx tsc --noEmit
npm run build
```

## Project Structure

```text
Critica/
├── backend/
│   ├── api/
│   │   ├── ai/             # Dynamic session generation, prompts & fallback pool
│   │   ├── lexical/        # Vocabulary clipboard & spaced-repetition flashcards
│   │   ├── modules/        # Logic Thread, Snap-in Gap, Tap the Clues, Fact Scanner
│   │   ├── progression/    # XP, levels, streaks, node unlocks & metrics
│   │   └── scaffold/       # Telemetry logging & scaffolding engine
│   ├── config/             # Django settings & URL routing
│   ├── scripts/            # Seeding & maintenance utilities
│   ├── .env.example
│   ├── requirements.txt
│   └── manage.py
├── frontend/
│   ├── src/
│   │   ├── app/            # Next.js App Router pages & module routes
│   │   ├── components/     # Dashboard, auth, module UI & shared components
│   │   └── lib/            # API client, session helpers & realtime sync
│   ├── .env.example
│   ├── package.json
│   └── next.config.ts
└── README.md
```

## Development Notes

- The frontend defaults to `http://127.0.0.1:8000/api` when `NEXT_PUBLIC_API_URL` is not set.
- Django CORS is pre-configured for `http://localhost:3000` and `http://127.0.0.1:3000`.
- If you change Django SQLite models, run:

```bash
python manage.py makemigrations
python manage.py migrate
```

## Troubleshooting

- **Backend fails to start or connect to MongoDB:** Verify `MONGO_URI` in `backend/.env` is valid and your IP is whitelisted in MongoDB Atlas.
- **`ModuleNotFoundError` when running Django:** Make sure your virtual environment is activated and you ran `pip install -r requirements.txt`.
- **Verification / password-reset emails not arriving locally:** When no email provider key is configured in `backend/.env`, codes and links are printed directly in the Django server terminal.
- **AI sessions using fallback questions:** If `GEMINI_API_KEY` is missing or rate-limited, Critica automatically falls back to its curated local exercise pool.
- **Frontend cannot reach the backend:** Confirm Django is running on port `8000` and `NEXT_PUBLIC_API_URL` (if set in `frontend/.env.local`) includes the `/api` suffix.
