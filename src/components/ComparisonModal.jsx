import React from "react";
import { X, Check, Clock, Sparkles, Activity, ShieldCheck, ArrowRight } from "lucide-react";
import { TREATMENTS } from "../data/treatments";

export default function ComparisonModal({ isOpen, onClose, onSelectTreatment }) {
  if (!isOpen) return null;

  const treatments = Object.values(TREATMENTS);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-glow-charcoal/65 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl border border-glow-border w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-slide-up">
        
        {/* Header */}
        <div className="p-6 bg-glow-charcoal text-white flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] uppercase tracking-widest text-glow-gold font-bold">
                Clinical Transparency Matrix
              </span>
              <span className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded-full">
                All 3 Core Modalities
              </span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-medium text-white mt-1">
              Side-by-Side Treatment Comparison
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Table / Grid */}
        <div className="p-6 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {treatments.map((t) => (
              <div 
                key={t.id}
                className="rounded-2xl border border-glow-border bg-white p-5 flex flex-col justify-between shadow-sm hover:shadow-luxury hover:border-glow-gold/60 transition-all duration-300"
              >
                <div>
                  {/* Badge & Image */}
                  <div className="h-32 rounded-xl overflow-hidden relative mb-4">
                    <img 
                      src={t.heroImage} 
                      alt={t.name}
                      onError={(e) => {
                        e.target.src = t.fallbackImage || "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80";
                      }}
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <span className="absolute bottom-2 left-2 text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-white/90 text-glow-charcoal">
                      {t.category}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-glow-charcoal mb-1">
                    {t.name}
                  </h3>
                  <p className="text-xs text-glow-goldDark font-medium italic mb-3">
                    "{t.tagline}"
                  </p>

                  {/* Spec List */}
                  <div className="space-y-3 pt-3 border-t border-glow-border text-xs">
                    <div>
                      <span className="text-glow-muted block text-[11px] uppercase font-semibold">Downtime</span>
                      <span className="font-bold text-glow-charcoal">{t.downtime}</span>
                    </div>

                    <div>
                      <span className="text-glow-muted block text-[11px] uppercase font-semibold">Discomfort</span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="font-medium text-glow-charcoal">{t.discomfort}</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-glow-muted block text-[11px] uppercase font-semibold">Results Onset</span>
                      <span className="text-glow-charcoal">{t.resultsOnset}</span>
                    </div>

                    <div>
                      <span className="text-glow-muted block text-[11px] uppercase font-semibold">Longevity</span>
                      <span className="text-glow-charcoal">{t.longevity}</span>
                    </div>

                    <div>
                      <span className="text-glow-muted block text-[11px] uppercase font-semibold">Investment</span>
                      <span className="font-bold text-glow-goldDark text-sm">{t.priceRange}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="pt-5 mt-5 border-t border-glow-border">
                  <button
                    onClick={() => {
                      onClose();
                      onSelectTreatment(t);
                    }}
                    className="w-full py-2.5 rounded-full bg-glow-sand/40 hover:bg-glow-charcoal hover:text-white text-glow-charcoal text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Reserve Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-glow-border bg-glow-sand/20 flex items-center justify-between text-xs text-glow-muted">
          <span>All treatments performed by board-certified practitioners at Glow Clinics.</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-full bg-glow-charcoal text-white font-medium hover:bg-glow-goldDark transition-colors"
          >
            Close Matrix
          </button>
        </div>

      </div>
    </div>
  );
}
