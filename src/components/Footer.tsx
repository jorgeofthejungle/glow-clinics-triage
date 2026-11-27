import { ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenArchitecture: () => void;
}

export function Footer({ onOpenArchitecture }: FooterProps) {
  return (
    <footer className="bg-white border-t border-glow-border py-10 px-4 sm:px-6 mt-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <div>
          <span className="font-serif text-base tracking-widest uppercase font-bold text-glow-charcoal block mb-1">
            GLOW CLINICS
          </span>
          <p className="text-xs text-glow-muted">
            SoHo, New York | Beverly Hills, Los Angeles | Deterministic Aesthetic Triage
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-glow-muted">
          <button
            type="button"
            onClick={onOpenArchitecture}
            className="text-glow-goldDark hover:underline font-semibold"
          >
            Clinical Rule Architecture
          </button>
          <span className="flex items-center gap-1.5 text-glow-sage">
            <ShieldCheck className="w-3.5 h-3.5" />
            Zero-Hallucination Rule Engine
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-6 pt-5 border-t border-glow-border/60 text-center text-[11px] text-glow-muted">
        Medical Notice: This pre-consultation tool organizes clinical preferences and safety
        screening for your specialist. Final treatment eligibility is always confirmed in person by a
        licensed medical practitioner.
      </div>
    </footer>
  );
}
