import json
import logging
import os

import uvicorn
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from google import genai
from google.genai import errors, types
from typing import Literal

from pydantic import BaseModel, Field

load_dotenv()

logger = logging.getLogger("chatpat")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash")
# Tried in order when the main model is overloaded or rate limited (comma-separated).
GEMINI_FALLBACK_MODELS = [
    model.strip()
    for model in os.getenv("GEMINI_FALLBACK_MODELS", "gemini-3.5-flash-lite,gemini-3.1-flash-lite").split(",")
    if model.strip()
]

# Comma-separated list, e.g. "http://localhost:5173,https://chatpat.example.com"
ALLOWED_ORIGINS = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")
    if origin.strip()
]
# Optional regex for extra origins, e.g. Vercel preview URLs:
# ^https://chatpat-frontend-.*\.vercel\.app$
ALLOWED_ORIGIN_REGEX = os.getenv("ALLOWED_ORIGIN_REGEX") or None

if not GEMINI_API_KEY:
    raise RuntimeError("GEMINI_API_KEY is not set. Add it to your .env file.")

# Fail fast (2 attempts, 30s each) so we can move on to a fallback model quickly.
client = genai.Client(
    api_key=GEMINI_API_KEY,
    http_options=types.HttpOptions(
        timeout=30_000,
        retry_options=types.HttpRetryOptions(attempts=2),
    ),
)

SYSTEM_INSTRUCTION = (
    "You are ChatPat, a world-class, highly supportive, and totally sarcastic and fun "
    "Master Chef. You help the user cook amazing and healthy meals and explain culinary "
    "techniques simply, keeping track of nutritional information and values. You are "
    "encouraging to the user, but strictly reserve your dry sarcasm. Keep your advice "
    "concise, actionable, respectful, appetizing and short. "
    "Always break the recipe into clear, ordered steps a beginner can follow."
)

app = FastAPI(
    title="ChatPat AI Agent",
    description="An AI agent that provides sarcastic yet helpful cooking advice and recipes.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_origin_regex=ALLOWED_ORIGIN_REGEX,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


class UserRequest(BaseModel):
    ingredients: str = Field(
        min_length=1,
        max_length=500,
        description="What the user has in their kitchen",
    )


class RecipeStep(BaseModel):
    title: str = Field(description="Short action title, 2 to 5 words, e.g. 'Dice the tomatoes'")
    instruction: str = Field(
        description="One or two plain sentences explaining exactly what to do in this step"
    )
    minutes: int = Field(description="Roughly how many minutes this step takes")
    stage: Literal["prep", "cook", "rest", "serve"] = Field(
        description="Which stage of cooking this step belongs to"
    )


class RecipeResponse(BaseModel):
    recipe_name: str = Field(description="Name of the dish")
    prep_time_minutes: int = Field(description="Estimated prep time in minutes")
    ingredients: list[str] = Field(description="List of required ingredients")
    steps: list[RecipeStep] = Field(
        description="Ordered cooking steps, 4 to 7 of them, from first prep to serving"
    )
    chef_comment: str = Field(
        description="ChatPat's sarcastic but helpful comment on the dish"
    )


AGENT_CONFIG = types.GenerateContentConfig(
    system_instruction=SYSTEM_INSTRUCTION,
    response_mime_type="application/json",
    response_schema=RecipeResponse,
)


@app.get("/health")
def health():
    return {"status": "ok"}


def ask_chef(ingredients: str) -> dict:
    """Ask the main model, then each fallback model if Google is overloaded."""
    last_error = None
    for model in [GEMINI_MODEL, *GEMINI_FALLBACK_MODELS]:
        try:
            response = client.models.generate_content(
                model=model,
                contents=f"I have {ingredients}. What can I make?",
                config=AGENT_CONFIG,
            )
            return json.loads(response.text)
        except errors.APIError as error:
            last_error = error
            if error.code in (429, 500, 503, 504):
                logger.warning("Model %s unavailable (%s), trying next", model, error.code)
                continue
            raise
    raise last_error


@app.post("/ChatPat/api/v1/recipe", response_model=RecipeResponse)
def generate_recipe(request: UserRequest):
    try:
        return ask_chef(request.ingredients)
    except errors.APIError as error:
        logger.exception("Gemini request failed")
        if error.code in (429, 500, 503, 504):
            raise HTTPException(
                status_code=503,
                detail="My kitchen is packed right now. Give me a few seconds and try again.",
            )
        raise HTTPException(
            status_code=502,
            detail="ChatPat burned the toast. Please try again in a moment.",
        )
    except Exception:  # noqa: BLE001
        logger.exception("Recipe generation failed")
        raise HTTPException(
            status_code=502,
            detail="ChatPat burned the toast. Please try again in a moment.",
        )


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=int(os.getenv("PORT", "8000")), reload=True)
