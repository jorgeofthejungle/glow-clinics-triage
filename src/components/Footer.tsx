import { ShieldCheck } from 'lucide-react';
import type { ActiveWorkspaceView } from './Header';

interface FooterProps {
  activeView: ActiveWorkspaceView;
  onOpenStaffPortal: () => void;
  onReturnClient: () => void;
}

export function Footer({ activeView, onOpenStaffPortal, onReturnClient }: FooterProps) {
  return (
    <footer className="bg-white border-t border-glow-border py-10 px-4 sm:px-6 mt-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <div>
          <span className="font-serif text-base tracking-widest uppercase font-bold text-glow-charcoal block mb-1">
            GLOW CLINICS
          </span>
          <p className="text-xs text-glow-muted">
            SoHo, New York | Beverly Hills, Los Angeles | Physician-Supervised Aesthetic Medicine
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-glow-muted">
          <span className="flex items-center gap-1.5 text-glow-sage">
            <ShieldCheck className="w-3.5 h-3.5" />
            Licensed Medical Practitioners
          </span>
          <span className="text-glow-border">|</span>
          {activeView === 'sales' ? (
            <button
              type="button"
              onClick={onReturnClient}
              className="text-glow-muted hover:text-glow-charcoal transition-colors"
            >
              Client Site
            </button>
          ) : (
            <a
              href="/staff"
              onClick={(e) => {
                e.preventDefault();
                onOpenStaffPortal();
              }}
              className="text-glow-muted/70 hover:text-glow-charcoal transition-colors"
            >
              Staff Portal
            </a>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-6 pt-5 border-t border-glow-border/60 text-center text-[11px] text-glow-muted">
        Medical Notice: This pre-consultation guide helps organize your aesthetic goals and safety
        considerations before your visit. Final treatment plans are always confirmed in person by a
        licensed medical practitioner.
      </div>
    </footer>
  );
}
