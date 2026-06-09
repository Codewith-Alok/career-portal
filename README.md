# AI Powered Smart Career Portal

This repository contains a production-ready full-stack project (Flask backend + React frontend) implementing an AI Powered Smart Career Portal.

Folders:
- `backend/` - Flask API, SQLAlchemy models, resume parsing, job recommendations
- `frontend/` - Vite + React app, Tailwind CSS, React Three Fiber and Framer Motion

Quick setup (Windows):

1. Backend

```powershell
cd "c:/Users/alokr/Desktop/neew p/backend"
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
# edit .env to set DATABASE_URL and secrets
python app.py
```

2. Frontend

```powershell
cd "c:/Users/alokr/Desktop/neew p/frontend"
npm install
set VITE_API_URL=http://localhost:5000/api
npm run dev
```

3. Docker (optional) — runs Postgres, backend and frontend together

```powershell
cd "c:/Users/alokr/Desktop/neew p"
docker-compose up --build
# in another shell, seed DB
docker-compose exec backend python seed.py
```

Database schema (summary):
- `users` (id, email, password_hash, full_name, created_at)
- `roles` (id, name)
- `roles_users` (user_id, role_id)
- `resumes` (id, filename, text, parsed_at, user_id)
- `jobs` (id, title, company, location, description, created_at)

API routes (summary):
- `POST /api/auth/register` - register
- `POST /api/auth/login` - login
- `GET /api/users/me` - profile (JWT)
- `PUT /api/users/update` - update profile (JWT)
- `POST /api/resume/upload` - upload resume (JWT)
- `GET /api/jobs/list` - list jobs
- `GET /api/jobs/recommend/<resume_id>` - recommend jobs (JWT)
- `GET /api/analytics/summary` - analytics (JWT)
- `GET /api/admin/users` - admin only

Deployment guide and detailed docs in `DEPLOYMENT.md`.
