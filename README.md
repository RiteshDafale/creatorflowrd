# CreatorFlowRD MVP

CreatorFlowRD is a lightweight client-side MVP for beginner Instagram creators. It covers:

- Niche Architect
- Content Engine
- Frictionless Editor
- SEO & Authority Suite
- Signal Tracker
- 30-day roadmap

## Run locally

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the app:

```bash
py -m uvicorn main:app --reload --port 8000
```

Then open `http://localhost:8000`.

## Deploy on Render

The simplest stable deploy for this project is a single Render web service.

- Frontend and backend are served together from the same FastAPI app
- `render.yaml` configures the Render service
- `CREATORFLOW_DB_PATH` points SQLite at a persistent disk path on Render

If you use the Blueprint deploy flow in Render, it will:

- install dependencies with `pip install -r requirements.txt`
- start the app with `uvicorn main:app --host 0.0.0.0 --port $PORT`
- mount a persistent disk at `/var/data`
- store the SQLite file at `/var/data/creatorflow.db`

## Deploy on Railway

Railway can also run this project as a single service that serves both frontend and backend together.

- Frontend and backend are served from the same FastAPI app
- `railway.json` provides the start command for Railway
- Set `CREATORFLOW_DB_PATH=/data/creatorflow.db`
- Attach a Railway volume mounted at `/data`

Recommended Railway setup:

- Repo branch: `codex/render-setup` or whichever branch contains your latest backend/deploy changes
- Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- Volume mount path: `/data`
- Environment variable: `CREATORFLOW_DB_PATH=/data/creatorflow.db`

With that setup:

- `/` serves the frontend
- `/api/*` serves the backend
- SQLite persists on the Railway volume instead of ephemeral container storage

## Files

- `index.html`: app shell and step-by-step dashboard
- `styles.css`: visual design and responsive layout
- `app.js`: frontend logic, API wiring, steps, editing, SEO, tracker, admin UI
- `main.py`: FastAPI backend with SQLite auth and user data APIs
- `render.yaml`: Render deployment config for a combined frontend + backend service
- `railway.json`: Railway deployment config for the combined frontend + backend service
- `CreatorFlowRD_PRD.md`: product requirements document
- `CreatorFlowRD_Investor_Summary.md`: investor-facing product positioning and market analysis

## Current MVP behavior

- Uses FastAPI + SQLite for auth, persistence, and user progress
- Keeps only theme, session, and micro-win cache in localStorage
- Uses deterministic generation logic for niche and content ideas
- Designed as a working MVP foundation for richer AI and Instagram integrations later
