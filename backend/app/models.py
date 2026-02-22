"""Pydantic models for Nota API."""

from typing import Optional

from pydantic import BaseModel, Field


# --- Quiz / Request ---

class QuizAnswers(BaseModel):
    """Payload sent from frontend after quiz completion."""

    you: dict[str, str] = Field(..., description="Answers from 'You' section")
    lifestyle: dict[str, str] = Field(..., description="Answers from 'Lifestyle' section")
    mood: dict[str, str] = Field(..., description="Answers from 'Mood' section")
    scent: dict[str, str] = Field(..., description="Answers from 'Scent' section")


# --- Fragrance profile (used in response and for regenerate) ---

class ScentPyramid(BaseModel):
    top: list[str] = Field(..., description="Top notes")
    heart: list[str] = Field(..., description="Heart notes")
    base: list[str] = Field(..., description="Base notes")


class FragranceProfile(BaseModel):
    name: str = Field(..., description="Generated fragrance name")
    family: str = Field(..., description="Olfactory family")
    pyramid: ScentPyramid = Field(..., description="Top / heart / base notes")
    intensity: str = Field(..., description="e.g. Light, Medium, Intense")
    tags: list[str] = Field(..., description="Mood and style tags")
    short_story: str = Field(..., description="Narrative description")
    bottle_image_url: Optional[str] = Field(None, description="URL to bottle concept image")


# --- API responses ---

class GenerateAllResponse(BaseModel):
    """Response from POST /api/generate-all."""

    profile: FragranceProfile = Field(..., description="Full fragrance profile")
    bottle_image_url: str = Field(..., description="URL for bottle concept image")


class RegenerateBottleResponse(BaseModel):
    """Response from POST /api/regenerate-bottle."""

    bottle_image_url: str = Field(..., description="New bottle concept image URL")
