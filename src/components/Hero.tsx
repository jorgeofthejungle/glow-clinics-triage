import { ArrowRight, CalendarCheck2, Clock, ShieldCheck } from 'lucide-react';
import { TREATMENT_CATALOG } from '../engine/catalog';
import { TreatmentArtwork } from './TreatmentArtwork';

interface HeroProps {
  onStartTriage: () => void;
  onOpenSalesConsole: () => void;
}

export function Hero({ onStartTriage, onOpenSalesConsole }: HeroProps) {
  const treatments = Object.values(TREATMENT_CATALOG);

  return (
    <section className="py-10 sm:py-16 md:py-20 animate-fade-in">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-glow-border shadow-sm mb-6 sm:mb-8">
          <span className="flex h-2 w-2 rounded-full bg-glow-sage" />
          <span className="text-[11px] uppercase tracking-widest font-semibold text-glow-charcoal">
            Deterministic Clinical Pre-Consultation
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-glow-charcoal font-medium tracking-tight leading-[1.15] mb-6">
          Find the right treatment{' '}
          <br className="hidden sm:inline" />
          <span className="italic font-normal text-glow-goldDark">
            matched to your skin &amp; calendar.
          </span>
        </h1>

        <p className="text-base sm:text-lg text-glow-muted max-w-2xl mx-auto font-light leading-relaxed mb-8">
          Answer 6 structured clinical questions in under a minute. Every recommendation follows
          strict medical safety rules with zero guesswork, and prepares a complete pre-call brief
          for your specialist.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14">
          <button
            type="button"
            onClick={onStartTriage}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-glow-charcoal text-white text-sm font-semibold hover:bg-glow-goldDark transition-all duration-300 shadow-luxury hover:shadow-luxury-hover flex items-center justify-center gap-2 group"
          >
            <span>Start 60-Second Clinical Pre-Screen</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            type="button"
            onClick={onOpenSalesConsole}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white border border-glow-border text-glow-charcoal text-sm font-medium hover:border-glow-gold hover:bg-glow-goldLight/30 transition-colors"
          >
            Inspect Agency Sales Console
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left mb-14">
          <div className="p-5 rounded-2xl bg-white/90 border border-glow-border shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-glow-sand/40 flex items-center justify-center mb-3">
              <Clock className="w-5 h-5 text-glow-goldDark" />
            </div>
            <h2 className="font-serif text-base font-semibold text-glow-charcoal mb-1">
              Event &amp; Downtime Safety
            </h2>
            <p className="text-xs text-glow-muted leading-relaxed">
              Imminent weddings or shoots automatically filter out treatments that risk redness,
              peeling, or delayed settlement.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/90 border border-glow-border shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-glow-sand/40 flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5 text-glow-sage" />
            </div>
            <h2 className="font-serif text-base font-semibold text-glow-charcoal mb-1">
              Rule-Based Contraindications
            </h2>
            <p className="text-xs text-glow-muted leading-relaxed">
              Pregnancy, implanted electronics, isotretinoin, and active lesions are gated by
              auditable rules that never hallucinate.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/90 border border-glow-border shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-glow-sand/40 flex items-center justify-center mb-3">
              <CalendarCheck2 className="w-5 h-5 text-glow-goldDark" />
            </div>
            <h2 className="font-serif text-base font-semibold text-glow-charcoal mb-1">
              Zero Repetitive Intake
            </h2>
            <p className="text-xs text-glow-muted leading-relaxed">
              Your specialist receives your goals, safety flags, and timeline before the call so
              your conversation starts with solutions.
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-glow-border text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-glow-goldDark font-semibold">
                Core Clinical Menu
              </span>
              <h2 className="font-serif text-xl sm:text-2xl text-glow-charcoal font-medium mt-1">
                Three Physician-Supervised Modalities
              </h2>
            </div>
            <p className="text-xs text-glow-muted max-w-xs">
              Each protocol carries explicit recovery, timeline, and medical eligibility rules.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {treatments.map((treatment) => (
              <div
                key={treatment.id}
                className="group rounded-2xl overflow-hidden bg-white border border-glow-border shadow-sm hover:shadow-luxury transition-all duration-300"
              >
                <div className="h-36 relative overflow-hidden">
                  <TreatmentArtwork
                    treatmentId={treatment.id}
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-semibold tracking-wide uppercase px-2.5 py-0.5 rounded-full bg-white/95 text-glow-charcoal shadow-xs">
                    {treatment.category}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-base font-semibold text-glow-charcoal mb-1">
                    {treatment.shortName}
                  </h3>
                  <p className="text-xs text-glow-muted mb-3 leading-relaxed">
                    {treatment.tagline}
                  </p>
                  <div className="flex items-center justify-between text-[11px] pt-2.5 border-t border-glow-border text-glow-muted">
                    <span>
                      Recovery: <strong className="text-glow-charcoal">{treatment.downtimeSummary}</strong>
                    </span>
                    <span className="font-semibold text-glow-charcoal">{treatment.priceRange}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
