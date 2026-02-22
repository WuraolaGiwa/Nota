import { ReactNode } from "react";
import { Link } from "react-router-dom";

interface LayoutProps {
  children: ReactNode;
  /** Hide grain overlay on specific pages if needed */
  showGrain?: boolean;
}

export function Layout({ children, showGrain = true }: LayoutProps) {
  return (
    <div className="min-h-screen bg-offwhite relative">
      {showGrain && <div className="grain-overlay" aria-hidden />}
      <header className="relative z-10 border-b border-beige/40 bg-offwhite/95 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="font-serif text-xl text-charcoal hover:text-beige transition-colors"
          >
            Nota
          </Link>
          <nav className="text-sm">
            <Link
              to="/"
              className="text-charcoal/70 hover:text-charcoal transition-colors uppercase tracking-wider text-[0.7rem]"
            >
              Home
            </Link>
          </nav>
        </div>
      </header>
      <main className="relative z-10">{children}</main>
    </div>
  );
}
