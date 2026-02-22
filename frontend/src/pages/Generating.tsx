import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Layout } from "../components/Layout";
import { generateAll } from "../api";
import type { QuizAnswersPayload } from "../types";

const LOADING_PHRASES = [
  "Composing notes...",
  "Designing your bottle...",
  "Weaving your story...",
];

export function Generating() {
  const location = useLocation();
  const navigate = useNavigate();
  const answers = (location.state as { answers?: QuizAnswersPayload })?.answers;
  const [phase, setPhase] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!answers) {
      navigate("/quiz", { replace: true });
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const res = await generateAll(answers);
        if (!cancelled) {
          navigate("/results", { state: { result: res }, replace: true });
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Something went wrong");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [answers, navigate]);

  useEffect(() => {
    const t = setInterval(() => {
      setPhase((p) => (p + 1) % LOADING_PHRASES.length);
    }, 2200);
    return () => clearInterval(t);
  }, []);

  if (error) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center animate-fade-in">
          <p className="text-ink font-serif text-xl mb-2">
            We couldn't reach the server
          </p>
          <p className="text-inkMuted text-sm max-w-sm mb-6">
            {error}. Please check that the backend is running and try again.
          </p>
          <button
            type="button"
            onClick={() => navigate("/quiz", { state: { answers } })}
            className="px-5 py-2.5 bg-ink text-cream text-sm font-medium uppercase tracking-wide hover:bg-ink/90 rounded-sm"
          >
            Try again
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="text-center animate-fade-in">
          <div className="inline-block w-10 h-10 border-2 border-accent/40 border-t-accent rounded-full animate-spin mb-8" />
          <p className="font-serif text-xl text-ink">
            {LOADING_PHRASES[phase]}
          </p>
          <p className="text-inkMuted text-sm mt-2">
            This usually takes a few seconds.
          </p>
        </div>
      </div>
    </Layout>
  );
}
