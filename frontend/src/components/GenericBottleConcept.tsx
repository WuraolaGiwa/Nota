/**
 * Generic concept bottle visual — minimal, no logos or brand marks.
 * Used for: results page (concept/fallback), landing hero.
 * Ensures we never display real-brand perfume imagery.
 */

interface GenericBottleConceptProps {
  className?: string;
  /** Size variant for layout */
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "w-20 sm:w-24",
  md: "w-28 sm:w-40",
  lg: "w-40 sm:w-56 lg:w-72",
};

export function GenericBottleConcept({ className = "", size = "md" }: GenericBottleConceptProps) {
  return (
    <svg
      viewBox="0 0 120 200"
      className={`${sizeClasses[size]} h-auto ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="concept-bottle-body" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e8e4dc" />
          <stop offset="35%" stopColor="#f5f3f0" />
          <stop offset="100%" stopColor="#d8d4cc" />
        </linearGradient>
        <linearGradient id="concept-bottle-highlight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>
      {/* Main body — simple symmetrical bottle */}
      <path
        d="M60 16v-4c0-2-4-4-10-4S40 10 40 12v4h-6l-4 12v156c0 6 10 12 30 12s30-6 30-12V28l-4-12H60z"
        fill="url(#concept-bottle-body)"
      />
      {/* Center highlight */}
      <path
        d="M52 28h16v160H52z"
        fill="url(#concept-bottle-highlight)"
        opacity="0.6"
      />
    </svg>
  );
}
