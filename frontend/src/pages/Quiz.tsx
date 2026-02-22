import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "../components/Layout";
import { LivePreview } from "../components/LivePreview";
import {
  QUIZ_QUESTIONS,
  TOTAL_QUESTIONS,
  type QuizQuestion,
  type SectionId,
} from "../data/quiz";
import { previewFromAnswers } from "../utils/previewFromAnswers";
import type { QuizAnswersPayload } from "../types";

const emptyAnswers = (): QuizAnswersPayload => ({
  you: {},
  lifestyle: {},
  mood: {},
  scent: {},
});

function getAnswersBySection(answers: QuizAnswersPayload): Record<string, Record<string, string>> {
  return {
    you: answers.you,
    lifestyle: answers.lifestyle,
    mood: answers.mood,
    scent: answers.scent,
  };
}

function QuestionCard({
  question,
  selectedId,
  onSelect,
}: {
  question: QuizQuestion;
  selectedId: string | null;
  onSelect: (optionId: string) => void;
}) {
  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl sm:text-3xl text-ink leading-tight">
        {question.title}
      </h2>
      {question.subtitle && (
        <p className="text-inkMuted text-sm">{question.subtitle}</p>
      )}
      <ul className="grid gap-3 sm:grid-cols-2" role="listbox" aria-label={question.title}>
        {question.options.map((opt) => {
          const isSelected = selectedId === opt.id;
          return (
            <li key={opt.id} role="option" aria-selected={isSelected}>
              <button
                type="button"
                onClick={() => onSelect(opt.id)}
                className={`w-full text-left px-5 py-4 rounded-md border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
                  isSelected
                    ? "border-accent bg-accent/5 text-ink"
                    : "border-stone-200 bg-white/80 text-ink hover:border-stone-300 hover:bg-stone-50/80"
                }`}
              >
                <span className="font-medium">{opt.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Quiz() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswersPayload>(emptyAnswers());
  const [previewOpen, setPreviewOpen] = useState(true);

  const question = QUIZ_QUESTIONS[currentIndex];
  const selectedId = question
    ? (answers[question.section as SectionId]?.[question.id] ?? null)
    : null;

  const setAnswer = useCallback((optionId: string) => {
    if (!question) return;
    setAnswers((prev) => ({
      ...prev,
      [question.section]: {
        ...prev[question.section as SectionId],
        [question.id]: optionId,
      },
    }));
  }, [question]);

  const goNext = useCallback(() => {
    if (currentIndex >= TOTAL_QUESTIONS - 1) {
      navigate("/generating", { state: { answers } });
      return;
    }
    setCurrentIndex((i) => i + 1);
  }, [currentIndex, answers, navigate]);

  const goBack = useCallback(() => {
    if (currentIndex === 0) {
      navigate("/");
      return;
    }
    setCurrentIndex((i) => i - 1);
  }, [currentIndex, navigate]);

  const preview = previewFromAnswers(getAnswersBySection(answers), QUIZ_QUESTIONS);
  const canProceed = selectedId != null;
  const progress = ((currentIndex + 1) / TOTAL_QUESTIONS) * 100;

  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
        {/* Progress */}
        <div className="mb-8 sm:mb-10">
          <div className="flex justify-between text-sm text-inkMuted mb-2">
            <span>
              {currentIndex + 1} / {TOTAL_QUESTIONS}
            </span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-0.5 w-full bg-stone-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-accent/60 rounded-full transition-[width] duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Question area */}
          <div className="flex-1 min-w-0">
            <div key={currentIndex} className="animate-fade-in">
              <QuestionCard
                question={question}
                selectedId={selectedId}
                onSelect={setAnswer}
              />
            </div>

            {/* Back / Next */}
            <div className="flex justify-between mt-10">
              <button
                type="button"
                onClick={goBack}
                className="text-inkMuted hover:text-ink text-sm font-medium uppercase tracking-wide"
              >
                {currentIndex === 0 ? "Home" : "Back"}
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={!canProceed}
                className="px-5 py-2.5 bg-ink text-cream text-sm font-medium uppercase tracking-wide disabled:opacity-40 disabled:cursor-not-allowed hover:bg-ink/90 transition-colors rounded-sm"
              >
                {currentIndex >= TOTAL_QUESTIONS - 1 ? "Create" : "Next"}
              </button>
            </div>
          </div>

          {/* Live preview — collapsible on mobile */}
          <div className="lg:w-80 flex-shrink-0">
            <button
              type="button"
              onClick={() => setPreviewOpen((o) => !o)}
              className="lg:hidden w-full text-left text-sm text-inkMuted uppercase tracking-wider mb-3"
            >
              {previewOpen ? "Hide preview" : "Show preview"}
            </button>
            <div className="hidden lg:block">
              <LivePreview preview={preview} className="sticky top-8" />
            </div>
            <div className="lg:hidden">
              {previewOpen && <LivePreview preview={preview} />}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
