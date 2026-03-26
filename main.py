import json
import os
import sqlite3
import uuid
from datetime import datetime
from pathlib import Path
from typing import Any

import bcrypt
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, EmailStr

BASE_DIR = Path(__file__).parent
DB_PATH = Path(os.getenv("CREATORFLOW_DB_PATH", str(BASE_DIR / "creatorflow.db")))
STATIC_DIR = BASE_DIR

app = FastAPI(title="CreatorFlowRD API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def now_iso() -> str:
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def db() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def ensure_db() -> None:
    conn = db()
    conn.executescript(
        """
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            role TEXT NOT NULL,
            answers_json TEXT NOT NULL,
            niche_json TEXT NOT NULL,
            niche_options_json TEXT NOT NULL,
            daily3_json TEXT NOT NULL,
            seo_ideas_json TEXT NOT NULL,
            tracker_json TEXT NOT NULL,
            progress INTEGER NOT NULL,
            micro_wins_json TEXT NOT NULL,
            created_at TEXT NOT NULL,
            last_login_at TEXT
        );
        CREATE TABLE IF NOT EXISTS sessions (
            token TEXT PRIMARY KEY,
            user_id TEXT NOT NULL,
            created_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS login_events (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT NOT NULL,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            time TEXT NOT NULL
        );
        """
    )

    admin = conn.execute("SELECT id FROM users WHERE email = ?", ("admin@creatorflowrd.local",)).fetchone()
    if not admin:
        user_id = str(uuid.uuid4())
        password_hash = bcrypt.hashpw("admin123".encode(), bcrypt.gensalt()).decode()
        conn.execute(
            """
            INSERT INTO users (
                id, name, email, password_hash, role, answers_json, niche_json, niche_options_json,
                daily3_json, seo_ideas_json, tracker_json, progress, micro_wins_json, created_at, last_login_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                user_id,
                "Admin",
                "admin@creatorflowrd.local",
                password_hash,
                "admin",
                json.dumps([""] * 7),
                json.dumps({"selected": "", "demandScore": 0, "title": "", "rationale": ""}),
                json.dumps([]),
                json.dumps([]),
                json.dumps([]),
                json.dumps({"ideaStatuses": [], "dailyStats": []}),
                0,
                json.dumps([]),
                now_iso(),
                None,
            ),
        )
    conn.commit()
    conn.close()


def to_user_payload(row: sqlite3.Row) -> dict[str, Any]:
    return {
        "id": row["id"],
        "name": row["name"],
        "email": row["email"],
        "role": row["role"],
        "niche": json.loads(row["niche_json"]),
        "nicheOptions": json.loads(row["niche_options_json"]),
        "answers": json.loads(row["answers_json"]),
        "daily3": json.loads(row["daily3_json"]),
        "seoIdeas": json.loads(row["seo_ideas_json"]),
        "tracker": json.loads(row["tracker_json"]),
        "progress": row["progress"],
        "microWins": json.loads(row["micro_wins_json"]),
        "createdAt": row["created_at"],
        "lastLoginAt": row["last_login_at"],
    }


def natural_topic(answers: list[str]) -> tuple[str, str]:
    text = " ".join(answers).lower()
    if "nutrition" in text or "meal" in text or "food" in text:
      topic = "Healthy Eating"
    elif "productivity" in text or "routine" in text:
      topic = "Simple Routines"
    else:
      topic = "Practical Growth"

    if "shift" in text:
      audience = "Busy Shift Workers"
    elif "busy" in text:
      audience = "Busy Professionals"
    elif "beginner" in text:
      audience = "Beginners"
    else:
      audience = "Everyday Beginners"
    return topic, audience


def build_niche_suggestions(answers: list[str]) -> list[dict[str, Any]]:
    cleaned_answers = [answer.strip() for answer in answers if answer.strip()]
    text = " ".join(cleaned_answers).lower()

    audience_map = [
        ("shift workers", "shift workers"),
        ("busy workers", "busy workers"),
        ("busy professionals", "busy professionals"),
        ("busy people", "busy people"),
        ("beginners", "beginners"),
        ("creators", "new creators"),
        ("freelancers", "freelancers"),
        ("students", "students"),
        ("moms", "busy moms"),
        ("parents", "parents")
    ]
    problem_map = [
        ("meal prep", "meal prep"),
        ("energy", "energy and food routines"),
        ("nutrition", "realistic nutrition"),
        ("healthy food", "healthy eating"),
        ("routine", "simple routines"),
        ("productivity", "better routines"),
        ("posting", "consistent posting"),
        ("content", "content consistency"),
        ("editing", "faster editing"),
        ("growth", "practical growth")
    ]
    tone_map = [
        ("trial and error", "trial-and-error lessons"),
        ("hard way", "hard-earned lessons"),
        ("real life", "real-life advice"),
        ("discipline", "low-pressure systems"),
        ("overthinking", "simple systems"),
        ("tired", "low-energy routines")
    ]

    audience = next((label for phrase, label in audience_map if phrase in text), None)
    if not audience:
        audience = natural_topic(answers)[1].lower()

    problem = next((label for phrase, label in problem_map if phrase in text), None)
    if not problem:
        problem = natural_topic(answers)[0].lower()

    tone = next((label for phrase, label in tone_map if phrase in text), None)
    if not tone:
        tone = "practical advice"

    lived_experience = cleaned_answers[1] if len(cleaned_answers) > 1 else ""
    contrarian_belief = cleaned_answers[2] if len(cleaned_answers) > 2 else ""
    repeated_help = cleaned_answers[3] if len(cleaned_answers) > 3 else ""

    suggestions = [
        {
            "title": f"{problem.title()} for {audience.title()}",
            "description": f"Teach {audience} how to improve {problem} with simple, repeatable actions that feel realistic in daily life.",
            "demandScore": 8.8,
            "rationale": f"This fits because your answers point to lived experience around {problem} and a clear audience: {audience}."
        },
        {
            "title": f"Real-Life {problem.title()} Systems for {audience.title()}",
            "description": f"Build content around routines, checklists, and no-fluff systems that help {audience} stay consistent without burning out.",
            "demandScore": 8.4,
            "rationale": f"Your strongest angle is {tone}, which gives this niche a more believable and differentiated voice."
        },
        {
            "title": f"{problem.title()} Without Overwhelm",
            "description": f"Create beginner-friendly content that makes {problem} feel easier, lighter, and more doable for people who need practical help fast.",
            "demandScore": 7.9,
            "rationale": "This option is slightly broader, but it still works well if you want a more flexible content lane."
        }
    ]

    if lived_experience:
        suggestions[0]["rationale"] = f"Your own experience stands out here: {lived_experience[:120].rstrip('.')}."
    if contrarian_belief:
        suggestions[1]["rationale"] = f"This angle is strong because you push back on generic advice: {contrarian_belief[:120].rstrip('.')}."
    if repeated_help:
        suggestions[2]["rationale"] = f"People already ask you about this, which is a good sign of audience pull: {repeated_help[:120].rstrip('.')}."

    return suggestions


class SignupPayload(BaseModel):
    name: str
    email: EmailStr
    password: str


class LoginPayload(BaseModel):
    email: EmailStr
    password: str


class AnswersPayload(BaseModel):
    answers: list[str]


class ContentPayload(BaseModel):
    niche: str
    creatorLevel: str
    postingPattern: str


class UserUpdatePayload(BaseModel):
    id: str
    name: str
    email: EmailStr
    role: str | None = "user"
    niche: dict[str, Any]
    nicheOptions: list[dict[str, Any]] = []
    answers: list[str]
    daily3: list[dict[str, Any]]
    seoIdeas: list[dict[str, Any]] = []
    tracker: dict[str, Any]
    progress: int = 0
    microWins: list[dict[str, Any]] = []
    createdAt: str


class MicroWinPayload(BaseModel):
    userId: str
    text: str
    icon: str = "✨"


@app.on_event("startup")
def startup() -> None:
    ensure_db()


@app.post("/api/auth/signup")
def signup(payload: SignupPayload) -> dict[str, Any]:
    conn = db()
    existing = conn.execute("SELECT id FROM users WHERE email = ?", (payload.email.lower(),)).fetchone()
    if existing:
        raise HTTPException(status_code=400, detail="Email already exists")

    user_id = str(uuid.uuid4())
    token = str(uuid.uuid4())
    password_hash = bcrypt.hashpw(payload.password.encode(), bcrypt.gensalt()).decode()
    created_at = now_iso()
    conn.execute(
        """
        INSERT INTO users (
            id, name, email, password_hash, role, answers_json, niche_json, niche_options_json,
            daily3_json, seo_ideas_json, tracker_json, progress, micro_wins_json, created_at, last_login_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            user_id,
            payload.name,
            payload.email.lower(),
            password_hash,
            "user",
            json.dumps([""] * 7),
            json.dumps({"selected": "", "demandScore": 0, "title": "", "rationale": ""}),
            json.dumps([]),
            json.dumps([]),
            json.dumps([]),
            json.dumps({"ideaStatuses": [], "dailyStats": []}),
            0,
            json.dumps([]),
            created_at,
            created_at,
        ),
    )
    conn.execute("INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)", (token, user_id, created_at))
    conn.execute("INSERT INTO login_events (user_id, name, email, time) VALUES (?, ?, ?, ?)", (user_id, payload.name, payload.email.lower(), created_at))
    conn.commit()
    row = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
    conn.close()
    return {"success": True, "userId": user_id, "token": token, "user": to_user_payload(row)}


@app.post("/api/auth/login")
def login(payload: LoginPayload) -> dict[str, Any]:
    conn = db()
    row = conn.execute("SELECT * FROM users WHERE email = ?", (payload.email.lower(),)).fetchone()
    if not row or not bcrypt.checkpw(payload.password.encode(), row["password_hash"].encode()):
        raise HTTPException(status_code=401, detail="Wrong email or password")

    token = str(uuid.uuid4())
    timestamp = now_iso()
    conn.execute("INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)", (token, row["id"], timestamp))
    conn.execute("UPDATE users SET last_login_at = ? WHERE id = ?", (timestamp, row["id"]))
    conn.execute("INSERT INTO login_events (user_id, name, email, time) VALUES (?, ?, ?, ?)", (row["id"], row["name"], row["email"], timestamp))
    conn.commit()
    updated = conn.execute("SELECT * FROM users WHERE id = ?", (row["id"],)).fetchone()
    conn.close()
    return {"success": True, "token": token, "user": to_user_payload(updated)}


@app.post("/api/niche/generate")
def generate_niche(payload: AnswersPayload) -> dict[str, Any]:
    suggestions = build_niche_suggestions(payload.answers)
    return {"suggestions": suggestions}


@app.post("/api/content/generate")
def generate_content(payload: ContentPayload) -> dict[str, Any]:
    ideas = [
        {
            "format": "Talking head",
            "title": f"{payload.niche}: the easy version",
            "whyNow": "Short practical advice is getting more saves right now.",
            "hook": f"If {payload.niche.lower()} feels too hard, start here instead.",
            "angle": f"Show one simple change a {payload.creatorLevel.lower()} creator can try this week.",
            "cta": "Save this so you can use it before your next post.",
            "onScreenText": f"{payload.niche} made simple"
        },
        {
            "format": "List reel",
            "title": f"3 mistakes in {payload.niche}",
            "whyNow": "Mistake-based posts are strong for retention and shares.",
            "hook": f"Most people make {payload.niche.lower()} harder than it needs to be.",
            "angle": "Break down three small mistakes and one fix for each.",
            "cta": "Send this to someone who keeps overthinking content.",
            "onScreenText": f"Stop these {payload.niche.lower()} mistakes"
        },
        {
            "format": "Voiceover",
            "title": f"A simple system for {payload.niche}",
            "whyNow": "System-style posts are easy to save and revisit.",
            "hook": f"Save this if you want a simpler system for {payload.niche.lower()}.",
            "angle": f"Walk through one repeatable system for a creator with a {payload.postingPattern.lower()} pattern.",
            "cta": "Save this and use it when your next post feels stuck.",
            "onScreenText": f"{payload.niche} system"
        }
    ]
    return {"ideas": ideas}


@app.get("/api/user/{user_id}")
def get_user(user_id: str) -> dict[str, Any]:
    conn = db()
    row = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
    conn.close()
    if not row:
        raise HTTPException(status_code=404, detail="User not found")
    return {"user": to_user_payload(row)}


@app.put("/api/user/{user_id}")
def update_user(user_id: str, payload: UserUpdatePayload) -> dict[str, Any]:
    conn = db()
    conn.execute(
        """
        UPDATE users
        SET name = ?, email = ?, role = ?, answers_json = ?, niche_json = ?, niche_options_json = ?,
            daily3_json = ?, seo_ideas_json = ?, tracker_json = ?, progress = ?, micro_wins_json = ?
        WHERE id = ?
        """,
        (
            payload.name,
            payload.email.lower(),
            payload.role or "user",
            json.dumps(payload.answers),
            json.dumps(payload.niche),
            json.dumps(payload.nicheOptions),
            json.dumps(payload.daily3),
            json.dumps(payload.seoIdeas),
            json.dumps(payload.tracker),
            payload.progress,
            json.dumps(payload.microWins),
            user_id,
        ),
    )
    conn.commit()
    row = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
    conn.close()
    if not row:
        raise HTTPException(status_code=404, detail="User not found")
    return {"user": to_user_payload(row)}


@app.post("/api/micro-win")
def add_micro_win(payload: MicroWinPayload) -> dict[str, Any]:
    conn = db()
    row = conn.execute("SELECT micro_wins_json FROM users WHERE id = ?", (payload.userId,)).fetchone()
    if not row:
        conn.close()
        raise HTTPException(status_code=404, detail="User not found")
    micro_wins = json.loads(row["micro_wins_json"])
    micro_wins.append({"text": payload.text, "timestamp": now_iso(), "icon": payload.icon})
    conn.execute("UPDATE users SET micro_wins_json = ? WHERE id = ?", (json.dumps(micro_wins), payload.userId))
    conn.commit()
    conn.close()
    return {"microWins": micro_wins}


@app.get("/api/admin/users")
def admin_users() -> dict[str, Any]:
    conn = db()
    rows = conn.execute(
        "SELECT id, name, email, created_at, last_login_at FROM users ORDER BY created_at DESC"
    ).fetchall()
    conn.close()
    return {"users": [dict(row) for row in rows]}


@app.get("/api/admin/login-events")
def admin_login_events() -> dict[str, Any]:
    conn = db()
    rows = conn.execute(
        """
        SELECT user_id, name, email, time
        FROM login_events
        ORDER BY time DESC, id DESC
        LIMIT 100
        """
    ).fetchall()
    conn.close()
    return {"login_events": [dict(row) for row in rows]}


@app.delete("/api/admin/users/{user_id}")
def delete_user(user_id: str) -> dict[str, Any]:
    conn = db()
    row = conn.execute("SELECT email FROM users WHERE id = ?", (user_id,)).fetchone()
    if not row:
        conn.close()
        raise HTTPException(status_code=404, detail="User not found")
    if row["email"] == "admin@creatorflowrd.local":
        conn.close()
        raise HTTPException(status_code=400, detail="Cannot delete admin")
    conn.execute("DELETE FROM users WHERE id = ?", (user_id,))
    conn.execute("DELETE FROM sessions WHERE user_id = ?", (user_id,))
    conn.execute("DELETE FROM login_events WHERE user_id = ?", (user_id,))
    conn.commit()
    conn.close()
    return {"success": True}


app.mount("/", StaticFiles(directory=STATIC_DIR, html=True), name="static")
