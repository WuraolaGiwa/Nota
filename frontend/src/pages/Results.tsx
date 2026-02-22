import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Layout } from "../components/Layout";
import { GenericBottleConcept } from "../components/GenericBottleConcept";
import { regenerateBottle } from "../api";
import { getRelatedConcepts } from "../utils/relatedConcepts";
import type { GenerateAllResponse } from "../types";

const SAVED_KEY = "nota-saved-result";

function getSaved(): GenerateAllResponse | null {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    return raw ? (JSON.parse(raw) as GenerateAllResponse) : null;
  } catch {
    return null;
  }
}

function saveToStorage(data: GenerateAllResponse) {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const stateResult = (location.state as { result?: GenerateAllResponse })?.result;
  const [saved, setSavedState] = useState(false);
  const [regenerating, setRegenerating] = useState(false);

  const result = stateResult ?? getSaved();
  const profile = result?.profile;

  if (!profile) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
          <p className="font-serif text-title text-ink mb-4">No result yet</p>
          <button
            type="button"
            onClick={() => navigate("/quiz")}
            className="px-6 py-3 bg-ink text-cream text-sm font-medium uppercase tracking-wide rounded-sm hover:bg-ink/90 transition-colors"
          >
            Start the quiz
          </button>
        </div>
      </Layout>
    );
  }

  const handleSave = () => {
    if (!result) return;
    saveToStorage(result);
    setSavedState(true);
  };

  const handleRegenerateBottle = async () => {
    if (!profile) return;
    setRegenerating(true);
    try {
      await regenerateBottle(profile);
      // Backend may return a new concept URL; we display only our generic concept
      // bottle to avoid showing real product imagery. Regenerate still refreshes
      // server-side state for when API serves true AI concept images later.
    } catch {
      // keep current display
    } finally {
      setRegenerating(false);
    }
  };

  const relatedConcepts = getRelatedConcepts(profile);

  return (
    <Layout>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16">
        <article>
          {/* 1. Concept bottle — always our generic asset (no real product imagery) */}
          <section className="flex flex-col items-center mb-10 sm:mb-14">
            <div className="relative inline-block animate-slide-up">
              <div className="drop-shadow-[0_8px_24px_rgba(26,25,24,0.08)]">
                <GenericBottleConcept size="md" />
              </div>
              {regenerating && (
                <div className="absolute inset-0 flex items-center justify-center bg-cream/80 rounded">
                  <div className="w-10 h-10 border-2 border-accent/40 border-t-accent rounded-full animate-spin" />
                </div>
              )}
            </div>
            <p className="text-caption text-inkMuted mt-4 text-center max-w-sm animate-slide-up delay-1 opacity-0 [animation-fill-mode:forwards]">
              Concept bottle generated for your profile (not an existing product).
            </p>
          </section>

          {/* 2. Name / title + family + tags */}
          <section className="text-center mb-10 animate-slide-up delay-2 opacity-0 [animation-fill-mode:forwards]">
            <h1 className="font-serif text-display text-ink">{profile.name}</h1>
            <p className="text-overline text-accent mt-2 tracking-widest uppercase">{profile.family}</p>
            <div className="flex flex-wrap justify-center gap-2 mt-5">
              {profile.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 text-caption uppercase tracking-wider border border-stone-200 rounded-full text-inkMuted bg-creamDark/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>

          {/* 3. Your story */}
          <section className="mb-12 animate-slide-up delay-3 opacity-0 [animation-fill-mode:forwards]">
            <h2 className="font-serif text-title text-ink mb-4">Your story</h2>
            <p className="text-body-lg text-inkMuted leading-relaxed max-w-2xl">
              {profile.short_story}
            </p>
          </section>

          {/* 4. Scent pyramid */}
          <section className="mb-12 animate-slide-up delay-4 opacity-0 [animation-fill-mode:forwards]">
            <h2 className="font-serif text-title text-ink mb-5">Scent pyramid</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <div className="border border-stone-200/80 rounded-xl p-5 sm:p-6 bg-white/50 shadow-sm">
                <p className="text-overline text-inkMuted mb-2">Top</p>
                <p className="font-serif text-body text-ink">{profile.pyramid.top.join(", ")}</p>
              </div>
              <div className="border border-stone-200/80 rounded-xl p-5 sm:p-6 bg-white/50 shadow-sm">
                <p className="text-overline text-inkMuted mb-2">Heart</p>
                <p className="font-serif text-body text-ink">{profile.pyramid.heart.join(", ")}</p>
              </div>
              <div className="border border-stone-200/80 rounded-xl p-5 sm:p-6 bg-white/50 shadow-sm">
                <p className="text-overline text-inkMuted mb-2">Base</p>
                <p className="font-serif text-body text-ink">{profile.pyramid.base.join(", ")}</p>
              </div>
            </div>
            <p className="text-caption text-inkMuted mt-4">Intensity — {profile.intensity}</p>
          </section>

          {/* 5. Actions */}
          <section className="flex flex-wrap gap-4 justify-center sm:justify-start mb-16 animate-slide-up delay-5 opacity-0 [animation-fill-mode:forwards]">
            <button
              type="button"
              onClick={handleRegenerateBottle}
              disabled={regenerating}
              className="px-6 py-3 border border-ink text-ink text-caption font-medium uppercase tracking-wider hover:bg-ink hover:text-cream transition-colors rounded-sm disabled:opacity-50"
            >
              Regenerate bottle
            </button>
            <button
              type="button"
              onClick={() => navigate("/quiz")}
              className="px-6 py-3 border border-stone-300 text-ink text-caption font-medium uppercase tracking-wider hover:bg-stone-100 transition-colors rounded-sm"
            >
              Start over
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-6 py-3 bg-ink text-cream text-caption font-medium uppercase tracking-wider hover:bg-ink/90 transition-colors rounded-sm"
            >
              {saved ? "Saved" : "Save"}
            </button>
          </section>

          {/* 6. Related concepts (from profile, same family) */}
          <section className="animate-slide-up delay-6 opacity-0 [animation-fill-mode:forwards]">
            <h2 className="font-serif text-title text-ink mb-6">Related concepts</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              {relatedConcepts.map((concept, idx) => (
                <div
                  key={`${concept.name}-${idx}`}
                  className="border border-stone-200/80 rounded-xl p-5 bg-creamDark/40 shadow-sm"
                >
                  <div className="flex justify-center mb-4">
                    <GenericBottleConcept size="sm" className="opacity-80" />
                  </div>
                  <p className="font-serif text-body text-ink">{concept.name}</p>
                  <p className="text-caption text-inkMuted mt-0.5 uppercase tracking-wider">{concept.family}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {concept.tags.slice(0, 3).map((t) => (
                      <span key={t} className="text-caption text-inkMuted border border-stone-200 rounded px-2 py-0.5">
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="text-caption text-inkMuted mt-3 italic">{concept.vibe}</p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </Layout>
  );
}
