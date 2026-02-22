import { Link } from "react-router-dom";
import { Layout } from "../components/Layout";
import { GenericBottleConcept } from "../components/GenericBottleConcept";

/* =========================================================
   FLOATING SCENT INGREDIENTS (emoji orbiting bottle)
========================================================= */

const SCENT_NOTES = [
  { label: "Vanilla", emoji: "🍦", startDeg: 15, orbit: 150, speed: 14 },
  { label: "Wood", emoji: "🪵", startDeg: 120, orbit: 165, speed: 18 },
  { label: "Floral", emoji: "🌸", startDeg: 230, orbit: 145, speed: 16 },
  { label: "Citrus", emoji: "🍋", startDeg: 315, orbit: 175, speed: 20 },
  { label: "Rose", emoji: "🌹", startDeg: 250, orbit: 170, speed: 17 },
  { label: "Mint", emoji: "🌿", startDeg: 310, orbit: 200, speed: 24 },
  { label: "Amber", emoji: "✨", startDeg: 40, orbit: 210, speed: 28 },
  { label: "Spice", emoji: "🌶️", startDeg: 220, orbit: 205, speed: 26 },
];

function ScentNote({
  label,
  emoji,
  startDeg,
  orbit,
  speed,
}: {
  label: string;
  emoji: string;
  startDeg: number;
  orbit: number;
  speed: number;
}) {
  return (
    <div
      className="noteOrbit"
      style={
        {
          ["--start" as any]: `${startDeg}deg`,
          ["--orbit" as any]: `${orbit}px`,
          ["--speed" as any]: `${speed}s`,
        } as React.CSSProperties
      }
      aria-hidden
    >
      <div className="notePill" title={label}>
        <span className="text-[30px] leading-none flex items-center justify-center">
          {emoji}
        </span>
      </div>
    </div>
  );
}

/* =========================================================
   HERO SECTION
========================================================= */

function HeroSection() {
  return (
    <section className="min-h-[calc(100vh-65px)] bg-offwhite grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-0">

      {/* LEFT TEXT */}
      <div className="order-2 lg:order-1 flex flex-col justify-center">
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-tight tracking-tight">
          Design Your Signature Scent
        </h1>

        <p className="mt-6 text-body-lg text-charcoal/80 font-sans font-light leading-relaxed max-w-lg">
          An AI-guided experience that creates a fragrance shaped by your
          personality, mood, and lifestyle.
        </p>

        <div className="mt-10">
          <Link
            to="/quiz"
            className="inline-block px-8 py-4 bg-transparent text-charcoal font-sans text-sm font-medium tracking-[0.2em] uppercase rounded-lg border border-charcoal/40 hover:border-charcoal hover:bg-white/40 transition-all duration-300"
          >
            Design My Fragrance
          </Link>
        </div>
      </div>

      {/* RIGHT BOTTLE + FLOATING NOTES */}
      <div className="order-1 lg:order-2 relative flex items-center justify-center min-h-[320px] lg:min-h-[480px]">

        {/* soft glow */}
        <div
          className="absolute inset-0 rounded-full opacity-30 blur-3xl pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(201,191,176,0.4) 0%, transparent 65%)",
          }}
        />

        <div className="relative w-full max-w-[280px] lg:max-w-[320px] flex items-center justify-center">

          {/* Floating ingredients */}
          {SCENT_NOTES.map((note) => (
            <ScentNote key={note.label} {...note} />
          ))}

          {/* Bottle */}
          <div className="relative animate-float">
            <GenericBottleConcept
              size="lg"
              className="drop-shadow-[0_20px_50px_rgba(26,26,26,0.08)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   HOW IT WORKS
========================================================= */

function HowItWorksSection() {
  const cards = [
    {
      title: "Discover Yourself",
      description: "Take a short personality quiz.",
    },
    {
      title: "AI Composition",
      description: "We generate scent notes & bottle concept.",
    },
    {
      title: "Your Signature",
      description: "Reveal your unique fragrance identity.",
    },
  ];

  return (
    <section className="bg-offwhite border-t border-beige/50 py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="font-serif text-3xl text-charcoal text-center mb-14">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-shadow duration-300 border border-beige/20"
            >
              <h3 className="font-serif text-xl text-charcoal mb-3">
                {card.title}
              </h3>
              <p className="text-body text-charcoal/70 font-sans font-light leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   EXPERIENCE SECTION
========================================================= */

function ExperienceSection() {
  return (
    <section className="border-t border-beige/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          <div>
            <div className="h-px w-12 bg-beige/60 mb-8" />
            <p className="font-serif text-2xl sm:text-3xl text-charcoal leading-snug">
              Fragrance is personal. Technology makes it yours.
            </p>
            <div className="h-px w-24 bg-beige/60 mt-10" />
          </div>

          <div className="relative flex items-center justify-center min-h-[240px] lg:min-h-[320px]">
            <div
              className="absolute inset-0 max-w-md mx-auto rounded-2xl opacity-90"
              style={{
                background:
                  "linear-gradient(135deg, rgba(201,191,176,0.25) 0%, rgba(247,246,243,0.8) 50%, rgba(201,191,176,0.2) 100%)",
              }}
            />
            <GenericBottleConcept size="md" className="relative opacity-90" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   PAGE EXPORT
========================================================= */

export function Landing() {
  return (
    <Layout>
      <HeroSection />
      <HowItWorksSection />
      <ExperienceSection />
    </Layout>
  );
}