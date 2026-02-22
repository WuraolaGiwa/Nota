export type SectionId = "you" | "lifestyle" | "mood" | "scent";

export interface QuizOption {
  id: string;
  label: string;
  /** Optional: for preview mapping (mood, intensity, color, etc.) */
  meta?: Record<string, unknown>;
}

export interface QuizQuestion {
  id: string;
  section: SectionId;
  title: string;
  subtitle?: string;
  options: QuizOption[];
}

export const QUIZ_SECTIONS: { id: SectionId; label: string }[] = [
  { id: "you", label: "You" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "mood", label: "Mood" },
  { id: "scent", label: "Scent" },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // --- You (3) ---
  {
    id: "personality",
    section: "you",
    title: "How would you describe yourself?",
    options: [
      { id: "dreamer", label: "Dreamer", meta: { mood: "dreamy" } },
      { id: "bold", label: "Bold", meta: { mood: "confident" } },
      { id: "calm", label: "Calm", meta: { mood: "serene" } },
      { id: "curious", label: "Curious", meta: { mood: "adventurous" } },
    ],
  },
  {
    id: "energy",
    section: "you",
    title: "Your energy is...",
    options: [
      { id: "low", label: "Low-key & reflective" },
      { id: "medium", label: "Balanced" },
      { id: "high", label: "High & outgoing" },
    ],
  },
  {
    id: "aesthetic",
    section: "you",
    title: "Your aesthetic leans toward...",
    options: [
      { id: "minimal", label: "Minimal & clean" },
      { id: "romantic", label: "Romantic & soft" },
      { id: "edgy", label: "Edgy & bold" },
      { id: "classic", label: "Classic & timeless" },
    ],
  },
  // --- Lifestyle (3) ---
  {
    id: "moment",
    section: "lifestyle",
    title: "Your perfect moment is...",
    options: [
      { id: "morning", label: "Early morning, first light" },
      { id: "noon", label: "Midday, in motion" },
      { id: "evening", label: "Evening, winding down" },
      { id: "night", label: "Late night, intimate" },
    ],
  },
  {
    id: "place",
    section: "lifestyle",
    title: "Where do you feel most yourself?",
    options: [
      { id: "nature", label: "In nature" },
      { id: "city", label: "In the city" },
      { id: "home", label: "At home" },
      { id: "travel", label: "While traveling" },
    ],
  },
  {
    id: "ritual",
    section: "lifestyle",
    title: "Your daily ritual includes...",
    options: [
      { id: "skincare", label: "Skincare & self-care" },
      { id: "movement", label: "Movement or exercise" },
      { id: "quiet", label: "Quiet reflection" },
      { id: "social", label: "Connection with others" },
    ],
  },
  // --- Mood (3) ---
  {
    id: "feeling",
    section: "mood",
    title: "Right now you're drawn to...",
    options: [
      { id: "peace", label: "Peace", meta: { mood: "serene" } },
      { id: "joy", label: "Joy", meta: { mood: "bright" } },
      { id: "mystery", label: "Mystery", meta: { mood: "mysterious" } },
      { id: "warmth", label: "Warmth", meta: { mood: "warm" } },
    ],
  },
  {
    id: "season",
    section: "mood",
    title: "Your mood today is like...",
    options: [
      { id: "spring", label: "Spring — fresh & hopeful" },
      { id: "summer", label: "Summer — radiant & full" },
      { id: "autumn", label: "Autumn — deep & layered" },
      { id: "winter", label: "Winter — crisp & clear" },
    ],
  },
  {
    id: "intensity",
    section: "mood",
    title: "How do you want to feel when wearing it?",
    options: [
      { id: "subtle", label: "Subtle — a whisper" },
      { id: "noticeable", label: "Noticeable — present" },
      { id: "bold", label: "Bold — unforgettable" },
    ],
  },
  // --- Scent (3) ---
  {
    id: "family",
    section: "scent",
    title: "Which scent family speaks to you?",
    options: [
      { id: "floral", label: "Floral" },
      { id: "woody", label: "Woody" },
      { id: "fresh", label: "Fresh" },
      { id: "oriental", label: "Oriental" },
      { id: "gourmand", label: "Gourmand" },
    ],
  },
  {
    id: "note",
    section: "scent",
    title: "A note you love?",
    options: [
      { id: "rose", label: "Rose" },
      { id: "vanilla", label: "Vanilla" },
      { id: "cedar", label: "Cedar" },
      { id: "citrus", label: "Citrus" },
      { id: "musk", label: "Musk" },
    ],
  },
  {
    id: "memory",
    section: "scent",
    title: "Scent is tied to...",
    options: [
      { id: "place", label: "A place" },
      { id: "person", label: "A person" },
      { id: "moment", label: "A moment" },
      { id: "fantasy", label: "A fantasy" },
    ],
  },
];

export const TOTAL_QUESTIONS = QUIZ_QUESTIONS.length;
