# Nota — Luxury AI Fragrance Co-Creation

A prototype web app for **L'Oréal Brandstorm 2026**: a multi-step quiz that leads to an AI-generated fragrance profile and bottle concept. Editorial minimal design, live preview during the quiz, and optional localStorage save.

## Stack

- **Frontend:** React (Vite), TypeScript, Tailwind CSS, React Router (no Redux, minimal deps)
- **Backend:** Python FastAPI, Pydantic
- **No database.** Optional “Save” stores the latest result in `localStorage`.
- **No auth.** Environment variables used for any future API keys (none required for the mock).

---

## Quick start

### 1. Backend (Python)

```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API: **http://localhost:8000**  
Docs: http://localhost:8000/docs

### 2. Frontend (Node)

```bash
cd frontend
npm install
npm run dev
```

App: **http://localhost:5173**

### 3. Use the app

1. Open http://localhost:5173  
2. Click **Begin** → complete the quiz (live preview updates as you answer)  
3. On **Create**, the app calls the backend and shows a generating screen, then the **Results** page with profile and bottle image  
4. Use **Save** to store the result in `localStorage`, **Regenerate bottle** to get a new stub image, **Start over** to go back to the quiz  

---

## Environment variables

### Backend (`backend/`)

| Variable | Description | Required for mock |
|----------|-------------|--------------------|
| *(none yet)* | Future: image-generation API key | No |

### Frontend (`frontend/`)

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend base URL | `http://localhost:8000` |

Create `frontend/.env` if you need to override:

```env
VITE_API_URL=http://localhost:8000
```

---

## API

### Health

- **GET** `/health`  
  Returns `{"status": "ok"}`.

### Generate full profile

- **POST** `/api/generate-all`  
  **Body:** Quiz answers (see sample below).  
  **Response:** Fragrance profile + `bottle_image_url` (stub image for now).

### Regenerate bottle image

- **POST** `/api/regenerate-bottle`  
  **Body:** The same `FragranceProfile` object returned in the generate response (or a subset with required fields).  
  **Response:** `{ "bottle_image_url": "..." }` (stub; can be swapped for a real image API later).

---

## Sample request / response

### POST /api/generate-all

**Request body:**

```json
{
  "you": {
    "personality": "dreamer",
    "energy": "medium",
    "aesthetic": "minimal"
  },
  "lifestyle": {
    "moment": "evening",
    "place": "home",
    "ritual": "quiet"
  },
  "mood": {
    "feeling": "peace",
    "season": "autumn",
    "intensity": "subtle"
  },
  "scent": {
    "family": "woody",
    "note": "cedar",
    "memory": "moment"
  }
}
```

**Response (200):**

```json
{
  "profile": {
    "name": "Nuit Bois",
    "family": "Woody",
    "pyramid": {
      "top": ["Bergamot", "Lavender"],
      "heart": ["Sandalwood", "Cedar", "Violet"],
      "base": ["Musk", "Vetiver"]
    },
    "intensity": "Medium",
    "tags": ["grounded", "warm", "sophisticated", "subtle"],
    "short_story": "A fragrance that captures serenity. Woody at its heart, with Bergamot & Lavender opening into Sandalwood & Cedar & Violet and settling into Musk & Vetiver. For those who cherish quiet moments.",
    "bottle_image_url": "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400"
  },
  "bottle_image_url": "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400"
}
```

*(Exact values depend on the deterministic mock generator; same inputs produce the same output.)*

---

## Project structure

```
nove/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py      # FastAPI app, CORS, routes
│   │   ├── models.py    # Pydantic request/response
│   │   └── generator.py # Mock AI: profile from quiz
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api.ts           # API client
│   │   ├── types.ts         # TS types
│   │   ├── data/quiz.ts     # Quiz questions
│   │   ├── utils/previewFromAnswers.ts
│   │   ├── components/      # Layout, LivePreview
│   │   └── pages/           # Landing, Quiz, Generating, Results
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
└── README.md
```

---

## Design notes

- **Luxury editorial:** Lots of whitespace, soft gradients, subtle grain overlay, serif + sans typography (Cormorant Garamond + Inter).
- **Quiz:** 12 questions in 4 sections (You, Lifestyle, Mood, Scent); one per screen, progress bar, back/next, option cards with keyboard-friendly semantics.
- **Live preview:** Mood label, scent direction, intensity meter, color swatches, bottle silhouette (SVG) — all derived from current answers, no WebSockets.
- **Bottle image:** Backend returns a static URL (placeholder). The `regenerate-bottle` endpoint and frontend “Regenerate bottle” button are structured so you can replace the stub with a real image-generation API later.

---

## Running without the backend

If the backend is not running, the **Generating** step will fail. The app shows a friendly error and a “Try again” button that returns to the quiz so the user can retry once the API is up.
