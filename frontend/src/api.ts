import type {
  GenerateAllResponse,
  QuizAnswersPayload,
  RegenerateBottleResponse,
  FragranceProfile,
} from "./types";

const API_BASE =
  import.meta.env.VITE_API_URL ?? "http://localhost:8000";

async function fetchApi<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = path.startsWith("http") ? path : `${API_BASE}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function generateAll(
  answers: QuizAnswersPayload
): Promise<GenerateAllResponse> {
  return fetchApi<GenerateAllResponse>("/api/generate-all", {
    method: "POST",
    body: JSON.stringify(answers),
  });
}

export async function regenerateBottle(
  profile: FragranceProfile
): Promise<RegenerateBottleResponse> {
  return fetchApi<RegenerateBottleResponse>("/api/regenerate-bottle", {
    method: "POST",
    body: JSON.stringify(profile),
  });
}

export function getHealthUrl(): string {
  return `${API_BASE}/health`;
}
