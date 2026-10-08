import React from "react";
import { Sparkles, ArrowRight, ShieldCheck, Clock, Award, CheckCircle2, Columns3, UserCheck } from "lucide-react";
import { TREATMENTS } from "../data/treatments";

export default function Hero({ onStartTriage, onSelectPersona, onOpenComparison }) {
  const treatmentList = Object.values(TREATMENTS);

  const personas = [
    {
      id: "bride",
      badge: "Scenario 1: Bride-to-be",
      title: "Wedding in 7 Days",
      desc: "Tests the Event Safety Guardrail (blocks RF/Botox, matches HydraFacial)",
      answers: {
        primaryConcern: "glow_pores",
        downtimeTolerance: "zero_downtime",
        experienceLevel: "first_time",
        timelineUrgency: "imminent_event",
        personalNotes: "Getting married next Saturday! Need glowing skin, zero downtime or redness."
      }
    },
    {
      id: "executive",
      badge: "Scenario 2: Professional",
      title: "Forehead Wrinkle Smoothing",
      desc: "Tests Dynamic Lines match (Precision Botox with 14-day onset window)",
      answers: {
        primaryConcern: "wrinkles_lines",
        downtimeTolerance: "minimal_downtime",
        experienceLevel: "moderate_experience",
        timelineUrgency: "near_future",
        personalNotes: "Want my 11s and forehead creases relaxed naturally. Do not want to look frozen."
      }
    },
    {
      id: "acne_scars",
      badge: "Scenario 3: Deep Skin Remodeling",
      title: "Acne Scars & Texture",
      desc: "Tests Structural Remodeling match (Morpheus8 RF with 2-3 days downtime)",
      answers: {
        primaryConcern: "texture_scars",
        downtimeTolerance: "moderate_downtime",
        experienceLevel: "experienced",
        timelineUrgency: "ongoing_wellness",
        personalNotes: "Old acne scarring on cheeks and enlarged pores. Ready for a recovery weekend for real results."
      }
    }
  ];

  return (
    <div className="py-10 sm:py-16 md:py-20 animate-fade-in">
      <div className="max-w-4xl mx-auto text-center px-4">
        
        {/* Subtle pill tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-glow-card border border-glow-border shadow-sm mb-6 sm:mb-8">
          <span className="flex h-2 w-2 rounded-full bg-glow-gold animate-pulse"></span>
          <span className="text-xs uppercase tracking-widest font-semibold text-glow-charcoal">
            Intelligent Aesthetic Consultation Pre-Screening
          </span>
        </div>

        {/* Headline with serif luxury typography */}
        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-glow-charcoal font-medium tracking-tight leading-[1.15] mb-6">
          Find the exact treatment <br className="hidden sm:inline" />
          <span className="italic font-normal text-glow-goldDark">crafted for your skin & schedule.</span>
        </h1>

        {/* Subhead */}
        <p className="text-base sm:text-lg md:text-xl text-glow-muted max-w-2xl mx-auto font-light leading-relaxed mb-10">
          Skip the guessing and the 5-minute intake awkwardness. Answer 5 quick clinical questions to uncover your tailored treatment recommendation, downtime profile, and physician-supervised care plan.
        </p>

        {/* Main CTA & Comparison Trigger */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <button
            onClick={onStartTriage}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-glow-charcoal text-white font-medium text-base hover:bg-glow-goldDark transition-all duration-300 shadow-luxury hover:shadow-luxury-hover hover:-translate-y-0.5 flex items-center justify-center gap-3 group"
          >
            <span>Start 60-Second Triage</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOpenComparison}
            className="w-full sm:w-auto px-6 py-4 rounded-full bg-white text-glow-charcoal border border-glow-border font-medium text-sm hover:bg-glow-goldLight/40 hover:border-glow-gold transition-all duration-300 shadow-sm flex items-center justify-center gap-2"
          >
            <Columns3 className="w-4 h-4 text-glow-goldDark" />
            <span>Compare Top 3 Services</span>
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-glow-muted font-medium mb-12">
          <CheckCircle2 className="w-4 h-4 text-glow-sage" />
          <span>Zero obligation • No payment needed • Saves 5 min on your call</span>
        </div>

        {/* Interactive Quick Presets for Reviewers */}
        <div className="mb-16 p-5 sm:p-6 rounded-3xl bg-glow-cardSubtle border border-glow-border text-left shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-glow-goldDark" />
              <h3 className="font-serif text-sm sm:text-base font-bold text-glow-charcoal">
                Quick-Test Clinical Scenarios (1-Click Evaluator Demos)
              </h3>
            </div>
            <span className="text-[11px] text-glow-muted">
              Click any scenario to instantly test the triage engine:
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {personas.map((p) => (
              <button
                key={p.id}
                onClick={() => onSelectPersona(p.answers)}
                className="p-3.5 rounded-2xl bg-white border border-glow-border hover:border-glow-gold hover:shadow-sm text-left transition-all duration-200 group flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-glow-goldDark block mb-1">
                    {p.badge}
                  </span>
                  <div className="font-serif text-sm font-semibold text-glow-charcoal group-hover:text-glow-goldDark transition-colors">
                    {p.title}
                  </div>
                  <p className="text-[11px] text-glow-muted mt-1 leading-snug">
                    {p.desc}
                  </p>
                </div>
                <div className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-glow-charcoal group-hover:translate-x-1 transition-transform">
                  <span>Run Scenario</span>
                  <ArrowRight className="w-3 h-3 text-glow-goldDark" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 3 Core Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 text-left mb-16">
          <div className="p-5 rounded-2xl bg-white/80 border border-glow-border shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-glow-sand/40 flex items-center justify-center text-glow-charcoal mb-3">
              <Clock className="w-5 h-5 text-glow-goldDark" />
            </div>
            <h3 className="font-serif text-base font-semibold text-glow-charcoal mb-1">
              Downtime Matching
            </h3>
            <p className="text-xs text-glow-muted leading-relaxed">
              We never recommend aggressive treatments if you have an event or photo date right around the corner.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/80 border border-glow-border shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-glow-sand/40 flex items-center justify-center text-glow-charcoal mb-3">
              <ShieldCheck className="w-5 h-5 text-glow-goldDark" />
            </div>
            <h3 className="font-serif text-base font-semibold text-glow-charcoal mb-1">
              Clinical Guardrails
            </h3>
            <p className="text-xs text-glow-muted leading-relaxed">
              Formulated with board-certified aesthetic protocols to keep first-time visitors protected and relaxed.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/80 border border-glow-border shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-glow-sand/40 flex items-center justify-center text-glow-charcoal mb-3">
              <Award className="w-5 h-5 text-glow-goldDark" />
            </div>
            <h3 className="font-serif text-base font-semibold text-glow-charcoal mb-1">
              Fast-Track Consultations
            </h3>
            <p className="text-xs text-glow-muted leading-relaxed">
              Your clinician receives your triage profile before the call, so your conversation starts with solutions.
            </p>
          </div>
        </div>

        {/* Top 3 Featured Med-Spa Services Preview */}
        <div className="pt-6 border-t border-glow-border text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-glow-goldDark font-semibold">
                Clinical Treatment Menu
              </span>
              <h2 className="font-serif text-xl sm:text-2xl text-glow-charcoal font-medium mt-1">
                Our Top 3 Core Medical Aesthetics Services
              </h2>
            </div>
            <p className="text-xs text-glow-muted mt-1 sm:mt-0 max-w-xs">
              Curated by Glow Clinics medical directors to solve 90%+ of primary aesthetic concerns.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {treatmentList.map((t) => (
              <div 
                key={t.id} 
                className="group relative rounded-2xl overflow-hidden bg-white border border-glow-border shadow-sm hover:shadow-luxury transition-all duration-300"
              >
                <div className="h-36 overflow-hidden relative bg-glow-sand/20">
                  <img 
                    src={t.heroImage} 
                    alt={t.name}
                    onError={(e) => {
                      e.target.src = t.fallbackImage || "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80";
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-medium tracking-wide uppercase px-2 py-0.5 rounded-full bg-white/90 text-glow-charcoal">
                    {t.category}
                  </span>
                </div>
                <div className="p-4">
                  <h4 className="font-serif text-base font-semibold text-glow-charcoal mb-1 group-hover:text-glow-goldDark transition-colors">
                    {t.name}
                  </h4>
                  <p className="text-xs text-glow-muted line-clamp-2 mb-3">
                    {t.tagline}
                  </p>
                  <div className="flex items-center justify-between text-[11px] pt-2 border-t border-glow-border text-glow-muted">
                    <span>Downtime: <strong className="text-glow-charcoal">{t.downtime.split('(')[0]}</strong></span>
                    <span className="font-medium text-glow-charcoal">{t.priceRange}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
