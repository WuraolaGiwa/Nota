/**
 * Frontend-only: derive 3 "Related Concepts" from the current fragrance profile
 * (same family, coherent names/tags/vibes). No backend required.
 */

import type { FragranceProfile } from "../types";

export interface RelatedConcept {
  name: string;
  family: string;
  tags: string[];
  vibe: string;
}

const VIBES_BY_FAMILY: Record<string, string[]> = {
  Floral: ["A delicate bloom in morning light.", "Romance distilled.", "Soft petals on skin."],
  Woody: ["Forest stillness at dusk.", "Warmth without weight.", "Roots and earth."],
  Fresh: ["First breath of morning.", "Clean lines, clear skies.", "Crisp and alive."],
  Oriental: ["Spice and silk.", "Evening warmth.", "Opulent and intimate."],
  Aromatic: ["Herbs after rain.", "Refined and natural.", "Green and serene."],
  Chypre: ["Classic depth, modern soul.", "Layered and lasting.", "Moss and mystery."],
  Citrus: ["Sun on skin.", "Bright and effortless.", "Zest and clarity."],
  Gourmand: ["Sweet without guilt.", "Comfort in a bottle.", "Indulgent warmth."],
};

const NAMES_BY_FAMILY: Record<string, string[]> = {
  Floral: ["Veil of Petals", "First Bloom", "Nocturne Rose"],
  Woody: ["Amber Wood", "Silent Forest", "Ember"],
  Fresh: ["Morning Dew", "Clear Sky", "Alba"],
  Oriental: ["Velvet Spice", "Golden Hour", "Saffron"],
  Aromatic: ["Green Haven", "Meadow", "Herbarium"],
  Chypre: ["Deep Moss", "Legacy", "Shadow"],
  Citrus: ["Solar", "Bright", "Citrus No. 1"],
  Gourmand: ["Soft Vanilla", "Honeyed", "Comfort"],
};

const FALLBACK_VIBES = ["A refined interpretation.", "Elegant and timeless.", "For the discerning."];
const FALLBACK_NAMES = ["Related Concept One", "Related Concept Two", "Related Concept Three"];

function pickThree<T>(arr: T[], seed: number): T[] {
  const len = arr.length;
  if (len <= 3) return [...arr];
  const indices = [(seed % len), ((seed + 5) % len), ((seed + 11) % len)];
  return indices.map((i) => arr[i]);
}

/** Generate 3 related concepts from the profile (same family, no backend). */
export function getRelatedConcepts(profile: FragranceProfile): RelatedConcept[] {
  const family = profile.family || "Floral";
  const vibes = VIBES_BY_FAMILY[family] ?? FALLBACK_VIBES;
  const names = NAMES_BY_FAMILY[family] ?? FALLBACK_NAMES;
  const seed = profile.name.length + profile.tags.length;
  const selectedVibes = pickThree(vibes, seed);
  const selectedNames = pickThree(names, seed + 7);
  const tagPool = [...profile.tags];
  while (tagPool.length < 6) tagPool.push(profile.tags[tagPool.length % profile.tags.length] ?? "elegant");

  return [0, 1, 2].map((i) => ({
    name: selectedNames[i],
    family,
    tags: tagPool.slice(i * 2, i * 2 + 3),
    vibe: selectedVibes[i],
  }));
}
