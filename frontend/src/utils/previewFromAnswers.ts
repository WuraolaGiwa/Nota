import type { PreviewState } from "../types";
import type { QuizQuestion } from "../data/quiz";

/** Map section id + question id + option id -> preview hints. */
function getAnswersFlat(
  answers: Record<string, Record<string, string>>
): Array<{ section: string; q: string; option: string }> {
  const out: Array<{ section: string; q: string; option: string }> = [];
  for (const [section, sectionAnswers] of Object.entries(answers)) {
    for (const [q, option] of Object.entries(sectionAnswers)) {
      out.push({ section, q, option });
    }
  }
  return out;
}

const MOOD_LABELS: Record<string, string> = {
  dreamy: "Dreamy",
  confident: "Confident",
  serene: "Serene",
  adventurous: "Adventurous",
  peace: "Peaceful",
  joy: "Joyful",
  mystery: "Mysterious",
  warmth: "Warm",
};

const FAMILY_LABELS: Record<string, string> = {
  floral: "Floral",
  woody: "Woody",
  fresh: "Fresh",
  oriental: "Oriental",
  gourmand: "Gourmand",
};

const INTENSITY_OPTIONS: Record<string, number> = {
  subtle: 25,
  low: 30,
  medium: 55,
  noticeable: 60,
  high: 75,
  bold: 90,
};

/** Luxury palette swatches (hex). */
const PALETTES: Record<string, string[]> = {
  floral: ["#f5e6e8", "#e8d4d8", "#d4b8c0", "#b8959e", "#8b6f7a"],
  woody: ["#e8dfd4", "#d4c4b0", "#b8a090", "#8b7355", "#5c4a3a"],
  fresh: ["#e0ede8", "#c4ddd4", "#a0c8b8", "#6b9b8b", "#4a7a6b"],
  oriental: ["#ede0d4", "#d4c0a8", "#b89570", "#8b6b4a", "#5c452a"],
  default: ["#f0ebe4", "#ddd6cc", "#c4b8a8", "#8b7d6b", "#5c5348"],
};

const BOTTLE_SHAPES: Record<string, PreviewState["bottleShape"]> = {
  minimal: "angular",
  classic: "classic",
  romantic: "rounded",
  edgy: "angular",
  dreamer: "rounded",
  bold: "angular",
};

/**
 * Compute live preview state from current quiz answers (and question list for labels).
 */
export function previewFromAnswers(
  answers: Record<string, Record<string, string>>,
  questions: QuizQuestion[]
): PreviewState {
  const flat = getAnswersFlat(answers);
  const optionIds = new Set(flat.map((a) => a.option));

  // Mood: from "You" / "Mood" options that have meta.mood or known ids
  let moodLabel = "Refined";
  for (const a of flat) {
    if (MOOD_LABELS[a.option]) {
      moodLabel = MOOD_LABELS[a.option];
      break;
    }
    const q = questions.find((x) => x.id === a.q && x.section === a.section);
    const opt = q?.options.find((o) => o.id === a.option);
    if (opt?.meta?.mood) {
      moodLabel = MOOD_LABELS[opt.meta.mood as string] ?? (opt.meta.mood as string);
      break;
    }
  }

  // Scent direction: from "Scent" section
  let scentDirection = "Exploring";
  for (const a of flat) {
    if (FAMILY_LABELS[a.option]) {
      scentDirection = FAMILY_LABELS[a.option];
      break;
    }
  }

  // Intensity: from "intensity" question or energy
  let intensityLevel = 50;
  for (const a of flat) {
    if (INTENSITY_OPTIONS[a.option] !== undefined) {
      intensityLevel = INTENSITY_OPTIONS[a.option];
      break;
    }
    if (a.q === "energy" && a.option === "low") intensityLevel = 35;
    if (a.q === "energy" && a.option === "high") intensityLevel = 75;
  }

  // Colors: from family or aesthetic
  let palette = PALETTES.default;
  for (const a of flat) {
    if (PALETTES[a.option]) {
      palette = PALETTES[a.option];
      break;
    }
    if (a.q === "aesthetic") {
      palette = BOTTLE_SHAPES[a.option] ? PALETTES.default : palette;
    }
  }
  const colorSwatches = palette;

  // Bottle shape: from aesthetic
  let bottleShape: PreviewState["bottleShape"] = "classic";
  for (const a of flat) {
    if (BOTTLE_SHAPES[a.option]) {
      bottleShape = BOTTLE_SHAPES[a.option];
      break;
    }
  }

  return {
    moodLabel,
    scentDirection,
    intensityLevel,
    colorSwatches,
    bottleShape,
  };
}
