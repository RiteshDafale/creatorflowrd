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

## Files

- `index.html`: app shell and step-by-step dashboard
- `styles.css`: visual design and responsive layout
- `app.js`: frontend logic, API wiring, steps, editing, SEO, tracker, admin UI
- `main.py`: FastAPI backend with SQLite auth and user data APIs
- `CreatorFlowRD_PRD.md`: product requirements document
- `CreatorFlowRD_Investor_Summary.md`: investor-facing product positioning and market analysis

## Current MVP behavior

- Uses FastAPI + SQLite for auth, persistence, and user progress
- Keeps only theme, session, and micro-win cache in localStorage
- Uses deterministic generation logic for niche and content ideas
- Designed as a working MVP foundation for richer AI and Instagram integrations later
