import { ShieldCheck, X } from 'lucide-react';

interface ArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ArchitectureModal({ isOpen, onClose }: ArchitectureModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-glow-charcoal/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl border border-glow-border w-full max-w-2xl max-h-[88vh] flex flex-col shadow-2xl overflow-hidden animate-slide-up">
        <div className="p-5 sm:p-6 bg-glow-charcoal text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-glow-goldDark flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-widest text-glow-gold font-semibold block">
                Deterministic Architecture
              </span>
              <h2 className="font-serif text-xl font-medium">
                Why Rules Beat LLMs for Clinical Pre-Screening
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close architecture modal"
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-xs sm:text-sm text-glow-charcoal leading-relaxed">
          <div className="p-4 rounded-2xl bg-glow-sageLight/60 border border-glow-sage/30">
            <h3 className="font-semibold text-glow-sage mb-1">Zero Hallucination Guarantee</h3>
            <p className="text-glow-charcoal">
              In aesthetic medicine, an LLM chatbot can accidentally recommend radiofrequency
              microneedling to a pregnant guest or neuromodulators days before a wedding. Glow
              Clinics replaces generative guessing with a pure TypeScript finite-state rule engine.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-2">4-Stage Evaluation Pipeline</h3>
            <ol className="space-y-2 list-decimal pl-5 text-glow-muted">
              <li>
                <strong className="text-glow-charcoal">Free-Text Signal Parser:</strong> Scans
                optional notes for imminent event cues (wedding in 5 days) and safety disclosures
                (Accutane, pacemaker, pregnancy, cold sores).
              </li>
              <li>
                <strong className="text-glow-charcoal">Hard Contraindication Gate:</strong>{' '}
                Removes medically ineligible modalities before any ranking occurs. Active skin
                infections escalate to Physician Clearance Required.
              </li>
              <li>
                <strong className="text-glow-charcoal">Timeline &amp; Downtime Filter:</strong>{' '}
                Enforces 7-10 day event protection and zero-downtime constraints.
              </li>
              <li>
                <strong className="text-glow-charcoal">Sales Brief &amp; Rule Trace:</strong>{' '}
                Emits every fired Rule ID, practitioner confirmation checklist, Markdown brief, and
                CRM webhook JSON payload.
              </li>
            </ol>
          </div>

          <div className="p-4 rounded-2xl bg-glow-bg border border-glow-border">
            <h3 className="font-semibold text-glow-charcoal mb-1">Exhaustive Test Verification</h3>
            <p className="text-xs text-glow-muted">
              Verified by Vitest across all 108 structured intake combinations (4 concerns x 3
              downtime levels x 3 experience tiers x 3 timelines) plus adversarial contraindication
              and free-text safety suites.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
