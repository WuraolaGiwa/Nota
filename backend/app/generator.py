"""
Deterministic mock AI generator for fragrance profiles.
Maps quiz answers to coherent family, notes, name, and story.
"""

import hashlib
from typing import Any

from app.models import FragranceProfile, ScentPyramid

# --- Curated word banks and lists ---

FAMILIES = [
    "Floral",
    "Woody",
    "Fresh",
    "Oriental",
    "Aromatic",
    "Chypre",
    "Citrus",
    "Gourmand",
]

INTENSITIES = ["Light", "Medium", "Intense", "Parfum"]

TOP_NOTES = [
    "Bergamot", "Lemon", "Neroli", "Lavender", "Mint", "Green Tea",
    "Pink Pepper", "Cardamom", "Ginger", "Mandarin", "Orange Blossom",
    "Fig", "Apple", "Pear", "Blackcurrant", "Rose", "Iris",
]

HEART_NOTES = [
    "Jasmine", "Rose", "Ylang-Ylang", "Tuberose", "Peony", "Iris",
    "Sandalwood", "Cedar", "Violet", "Lily", "Magnolia", "Osmanthus",
    "Cinnamon", "Clove", "Nutmeg", "Tonka", "Heliotrope",
]

BASE_NOTES = [
    "Musk", "Amber", "Vanilla", "Patchouli", "Vetiver", "Oud",
    "Sandalwood", "Cedar", "Tonka Bean", "Benzoin", "Labdanum",
    "Leather", "Cashmeran", "White Musk", "Oakmoss",
]

NAME_PREFIXES = [
    "Nuit", "Lumière", "Éclat", "Voile", "Sillage", "Rêve",
    "Aurore", "Mirage", "Éther", "Sève", "Brume", "Évasion",
]

NAME_SUFFIXES = [
    "Noir", "Blanc", "Rose", "Bois", "Mer", "Jardin",
    "Secret", "Absolu", "Intense", "Éternel", "Pur", "Doux",
]

TAGS_BY_FAMILY = {
    "Floral": ["romantic", "feminine", "elegant", "delicate"],
    "Woody": ["grounded", "warm", "sophisticated", "timeless"],
    "Fresh": ["clean", "energizing", "modern", "crisp"],
    "Oriental": ["opulent", "sensual", "exotic", "warm"],
    "Aromatic": ["herbal", "refined", "natural", "green"],
    "Chypre": ["complex", "mossy", "classic", "layered"],
    "Citrus": ["bright", "uplifting", "zesty", "sunny"],
    "Gourmand": ["sweet", "comforting", "indulgent", "cozy"],
}

STORY_TEMPLATES = [
    "A fragrance that captures {mood}. {family} at its heart, with {top} opening into {heart} and settling into {base}. For those who {lifestyle}.",
    "Inspired by {mood} moments. {name} weaves {top} with {heart} and {base}—a {family} creation for the one who {lifestyle}.",
    "{name} tells a story of {mood}: a {family} blend where {top} meets {heart} and rests on {base}. For souls who {lifestyle}.",
]


def _hash_to_index(s: str, max_val: int) -> int:
    """Deterministic index from string hash."""
    h = hashlib.sha256(s.encode()).hexdigest()
    return int(h[:8], 16) % max_val


def _pick(lst: list[str], seed: str, count: int = 1) -> list[str]:
    """Pick one or more items from list using seed for reproducibility."""
    if count >= len(lst):
        return lst[:]
    indices = set()
    base = _hash_to_index(seed, len(lst))
    for i in range(count):
        idx = (base + i * 7) % len(lst)
        indices.add(idx)
    return [lst[i] for i in sorted(indices)]


def _pick_one(lst: list[str], seed: str) -> str:
    return _pick(lst, seed, 1)[0]


def _build_seed(answers: dict[str, Any]) -> str:
    """Build a deterministic seed from all quiz answers."""
    parts = []
    for section in ["you", "lifestyle", "mood", "scent"]:
        section_data = answers.get(section, {})
        if isinstance(section_data, dict):
            for k, v in sorted(section_data.items()):
                parts.append(f"{k}:{v}")
        else:
            parts.append(str(section_data))
    return "|".join(parts)


def generate_profile(answers: dict[str, Any]) -> FragranceProfile:
    """
    Generate a coherent fragrance profile from quiz answers.
    Uses deterministic hashing so same answers => same profile.
    """
    seed = _build_seed(answers)

    # Family from scent + mood
    family_seed = str(answers.get("scent", {})) + str(answers.get("mood", {}))
    family = _pick_one(FAMILIES, family_seed)

    # Intensity from lifestyle + you
    intensity_seed = str(answers.get("lifestyle", {})) + str(answers.get("you", {}))
    intensity = _pick_one(INTENSITIES, intensity_seed)

    # Notes: 2 top, 2–3 heart, 2 base
    top = _pick(TOP_NOTES, seed + "top", 2)
    heart = _pick(HEART_NOTES, seed + "heart", 3)
    base = _pick(BASE_NOTES, seed + "base", 2)

    # Name
    name_pre = _pick_one(NAME_PREFIXES, seed + "pre")
    name_suf = _pick_one(NAME_SUFFIXES, seed + "suf")
    name = f"{name_pre} {name_suf}"

    # Tags from family + mood
    tags_base = TAGS_BY_FAMILY.get(family, ["elegant", "unique"])
    mood_str = str(answers.get("mood", {}))
    extra_tag = _pick_one(["sophisticated", "bold", "subtle", "dreamy"], mood_str)
    tags = list(dict.fromkeys(tags_base[:3] + [extra_tag]))[:4]

    # Short story from template
    mood_label = _pick_one(
        ["serenity", "adventure", "intimacy", "confidence", "wonder", "grace"],
        str(answers.get("mood", {}))
    )
    lifestyle_label = _pick_one(
        ["seek beauty in the everyday", "dare to stand out", "cherish quiet moments", "live with intention"],
        str(answers.get("lifestyle", {}))
    )
    story = STORY_TEMPLATES[_hash_to_index(seed + "story", len(STORY_TEMPLATES))].format(
        mood=mood_label,
        family=family,
        top=" & ".join(top),
        heart=" & ".join(heart),
        base=" & ".join(base),
        name=name,
        lifestyle=lifestyle_label,
    )

    # Stub bottle URL (static for now)
    bottle_image_url = "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400"

    return FragranceProfile(
        name=name,
        family=family,
        pyramid=ScentPyramid(top=top, heart=heart, base=base),
        intensity=intensity,
        tags=tags,
        short_story=story,
        bottle_image_url=bottle_image_url,
    )


def get_stub_bottle_url(profile: FragranceProfile) -> str:
    """Return a stub bottle image URL (same or variant by profile hash)."""
    seed = profile.name + profile.family
    # Use different placeholder images for variety
    urls = [
        "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400",
        "https://images.unsplash.com/photo-1619994121345-228e49e5a1e2?w=400",
        "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400",
    ]
    idx = _hash_to_index(seed, len(urls))
    return urls[idx]
