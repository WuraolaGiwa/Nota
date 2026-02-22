import type { PreviewState } from "../types";

interface LivePreviewProps {
  preview: PreviewState;
  className?: string;
}

function BottleSilhouette({ shape }: { shape: PreviewState["bottleShape"] }) {
  const common = "fill-current text-ink/20";
  if (shape === "angular") {
    return (
      <svg viewBox="0 0 80 140" className="w-full max-w-[80px] mx-auto" aria-hidden>
        <path
          className={common}
          d="M20 20 L60 20 L55 120 L25 120 Z M30 30 L50 30 L48 110 L32 110 Z"
        />
      </svg>
    );
  }
  if (shape === "rounded") {
    return (
      <svg viewBox="0 0 80 140" className="w-full max-w-[80px] mx-auto" aria-hidden>
        <path
          className={common}
          d="M40 15 Q60 15 58 25 L55 115 Q54 125 40 128 Q26 125 25 115 L22 25 Q20 15 40 15 Z M35 28 L45 28 L44 112 Q40 115 40 115 Q40 115 36 112 Z"
        />
      </svg>
    );
  }
  // classic
  return (
    <svg viewBox="0 0 80 140" className="w-full max-w-[80px] mx-auto" aria-hidden>
      <path
        className={common}
        d="M28 18 L52 18 L50 22 L48 118 L32 118 L30 22 Z M32 28 L46 28 L45 112 L33 112 Z"
      />
    </svg>
  );
}

export function LivePreview({ preview, className = "" }: LivePreviewProps) {
  const {
    moodLabel,
    scentDirection,
    intensityLevel,
    colorSwatches,
    bottleShape,
  } = preview;

  return (
    <div
      className={`rounded-lg border border-stone-200/80 bg-white/60 backdrop-blur-sm p-6 shadow-sm animate-fade-in ${className}`}
      role="complementary"
      aria-label="Live fragrance preview"
    >
      <p className="text-[10px] uppercase tracking-widest text-inkMuted mb-4 font-medium">
        Live preview
      </p>

      <div className="space-y-5">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-inkMuted mb-0.5">Mood</p>
          <p className="font-serif text-lg text-ink">{moodLabel}</p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-wider text-inkMuted mb-0.5">Scent direction</p>
          <p className="font-serif text-lg text-ink">{scentDirection}</p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-wider text-inkMuted mb-1.5">Intensity</p>
          <div className="h-1.5 w-full rounded-full bg-stone-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-accent/70 transition-[width] duration-400 ease-out"
              style={{ width: `${intensityLevel}%` }}
            />
          </div>
          <p className="text-xs text-inkMuted mt-1">{intensityLevel}%</p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-wider text-inkMuted mb-2">Palette</p>
          <div className="flex gap-1.5 flex-wrap">
            {colorSwatches.map((hex) => (
              <div
                key={hex}
                className="h-8 flex-1 min-w-[28px] rounded-md border border-white/50 shadow-inner"
                style={{ backgroundColor: hex }}
                title={hex}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-wider text-inkMuted mb-2">Bottle</p>
          <div className="flex justify-center py-2">
            <BottleSilhouette shape={bottleShape} />
          </div>
        </div>
      </div>
    </div>
  );
}
