# ChatPat

ChatPat is an AI Master Chef. Tell it what ingredients you have, and it returns a structured recipe with a sarcastic but helpful comment. The backend is FastAPI with Google Gemini. The frontend is React, Vite and Tailwind.

## Run locally

### Backend

```bash
python -m venv venv
venv\Scripts\activate          # macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env           # then add your GEMINI_API_KEY
python main.py                 # http://localhost:8000
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env.development
npm run dev                    # http://localhost:5173
```

## Environment variables

| Where | Name | Purpose |
| --- | --- | --- |
| Backend | `GEMINI_API_KEY` | Google Gemini API key (required) |
| Backend | `GEMINI_MODEL` | Gemini model name (default `gemini-3.5-flash`) |
| Backend | `GEMINI_FALLBACK_MODELS` | Backup models tried when the main model is busy |
| Backend | `ALLOWED_ORIGINS` | Comma-separated frontend URLs allowed by CORS |
| Backend | `ALLOWED_ORIGIN_REGEX` | Optional regex for extra origins, such as Vercel preview URLs |
| Frontend | `VITE_BASE_URL` | Backend URL the frontend calls |

## API

- `GET /health` returns `{"status": "ok"}`.
- `POST /ChatPat/api/v1/recipe` with body `{"ingredients": "eggs, spinach"}` returns a recipe.
