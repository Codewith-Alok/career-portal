# Deployment Guide

This guide gives simple deployment options for production.

Backend (Render / Heroku / any container):

- Use `DATABASE_URL` pointing to a managed Postgres instance.
- Ensure `JWT_SECRET_KEY` and `SECRET_KEY` are set in environment.
- Create `Procfile` (example: `web: python app.py`) or use Docker container.

Frontend (Vercel):

- Connect the `frontend` folder to Vercel.
- Set environment variable `VITE_API_URL` to the backend base URL.
- Build command: `npm run build`
- Output directory: `dist`

Notes:
- For secure production, use HTTPS, rotate secrets, enable CORS appropriately and set up a reverse proxy.
