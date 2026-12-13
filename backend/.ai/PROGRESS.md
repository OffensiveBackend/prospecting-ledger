# Prospecting Ledger Progress

## Current state

- FastAPI backend is in `backend/app.py`; it uses SQLAlchemy with PostgreSQL, verifies Firebase ID tokens, scopes records by Firebase user, and supports prospect CRUD, filters/search, CSV export, and configurable custom fields.
- Local PostgreSQL was used for initial Insomnia endpoint tests. Neon is now configured in `backend/.env`; the backend successfully connected to Neon, created its tables, and returned `200 OK` from `/health` when run on port 8001.
- Neon credentials are stored locally only. `backend/.env` is ignored by `backend/.gitignore`; do not commit or paste its contents.
- Firebase project ID is `prospecting-ledger`.
- The prior Insomnia CRUD/filter/duplicate/export checks passed against the local setup. Re-run them against Neon if you need to verify the hosted database contains the records; local PostgreSQL data does not automatically transfer to Neon.
- Koyeb deployment has not been done.

## Files changed for backend setup

- `backend/app.py` — loads the local `.env` before reading environment variables.
- `backend/requirements.txt` — pins `python-dotenv==1.2.1`.
- `backend/.gitignore` — excludes `.env`, `.venv/`, and Python cache files.
- `backend/.env` — contains the local Neon `DATABASE_URL` and Firebase project ID; secret values intentionally omitted here.

The repository worktree contains other unrelated staged/unstaged changes. Leave them untouched.

## Exact next step

From PowerShell, start the API from the backend directory so it loads `backend/.env`:

```powershell
cd C:\Emmanuel_Heroe\freelance-launch\prospecting_ledger\backend
.\.venv\Scripts\python.exe -m uvicorn app:app --host 127.0.0.1 --port 8000 --reload
```

Keep that terminal open, then send `GET http://127.0.0.1:8000/health` in Insomnia. Confirm `200 OK` with `{"status":"ok"}`. This confirms the API process on the usual port is using the Neon settings before deployment.

After that, deploy the backend to Koyeb with repository root directory `prospecting_ledger/backend`, build command `pip install -r requirements.txt`, and run command `uvicorn app:app --host 0.0.0.0 --port $PORT`. Configure Koyeb environment variables `DATABASE_URL` (Neon connection string), `FIREBASE_PROJECT_ID=prospecting-ledger`, and `FRONTEND_ORIGINS` (the eventual frontend origin). Koyeb will not receive the local `.env`; enter secrets through its environment-variable settings.
