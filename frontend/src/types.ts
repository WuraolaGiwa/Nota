/** Quiz answers by section (keys = question ids, values = selected option ids). */
export interface QuizAnswersPayload {
  you: Record<string, string>;
  lifestyle: Record<string, string>;
  mood: Record<string, string>;
  scent: Record<string, string>;
}

export interface ScentPyramid {
  top: string[];
  heart: string[];
  base: string[];
}

export interface FragranceProfile {
  name: string;
  family: string;
  pyramid: ScentPyramid;
  intensity: string;
  tags: string[];
  short_story: string;
  bottle_image_url?: string | null;
}

export interface GenerateAllResponse {
  profile: FragranceProfile;
  bottle_image_url: string;
}

export interface RegenerateBottleResponse {
  bottle_image_url: string;
}

/** For live preview: derived state from current answers. */
export interface PreviewState {
  moodLabel: string;
  scentDirection: string;
  intensityLevel: number; // 0–100
  colorSwatches: string[];
  bottleShape: "rounded" | "angular" | "classic";
}
