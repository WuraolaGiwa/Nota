"""
Nota — Luxury AI fragrance co-creation API.
FastAPI backend for L'Oréal Brandstorm 2026.
"""

from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.generator import generate_profile, get_stub_bottle_url
from app.models import (
    FragranceProfile,
    GenerateAllResponse,
    QuizAnswers,
    RegenerateBottleResponse,
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    yield


app = FastAPI(
    title="Nota API",
    description="AI-powered fragrance co-creation for L'Oréal Brandstorm 2026",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS for local frontend (Vite default port)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/api/generate-all", response_model=GenerateAllResponse)
def api_generate_all(answers: QuizAnswers):
    """
    Generate full fragrance profile + bottle image URL from quiz answers.
    """
    try:
        payload = answers.model_dump()
        profile = generate_profile(payload)
        url = profile.bottle_image_url or get_stub_bottle_url(profile)
        return GenerateAllResponse(profile=profile, bottle_image_url=url)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/regenerate-bottle", response_model=RegenerateBottleResponse)
def api_regenerate_bottle(profile: FragranceProfile):
    """
    Regenerate bottle concept image (stub: returns new static URL).
    """
    url = get_stub_bottle_url(profile)
    return RegenerateBottleResponse(bottle_image_url=url)
