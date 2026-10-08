import React from "react";
import { 
  Sparkles, 
  Clock, 
  Calendar, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  RotateCcw, 
  UserCheck, 
  Info,
  DollarSign,
  HeartHandshake,
  Activity,
  Printer,
  Columns3
} from "lucide-react";

export default function ResultsView({ 
  result, 
  onBookTreatment, 
  onViewStaffBrief, 
  onOpenComparison,
  onRetake 
}) {
  const { 
    primaryTreatment, 
    secondaryTreatment, 
    matchConfidence, 
    safetyNotice, 
    clinicalFlags,
    personalizedRationale 
  } = result;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto py-8 sm:py-12 px-4 sm:px-6 animate-fade-in">
      
      {/* Top Banner & Match Metric */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-glow-border">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-glow-sageLight text-glow-sage text-xs font-semibold uppercase tracking-wider mb-2 border border-glow-sage/30">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Triage Completed • Clinical Recommendation Ready</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-glow-charcoal font-medium">
            Your Bespoke Aesthetic Treatment Plan
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="block text-[11px] uppercase tracking-wider text-glow-muted font-bold">
              Protocol Match
            </span>
            <span className="font-serif text-2xl font-bold text-glow-goldDark">
              {matchConfidence}% Score
            </span>
          </div>
          
          <button
            onClick={handlePrint}
            className="p-2.5 rounded-full border border-glow-border bg-white text-glow-muted hover:text-glow-charcoal hover:bg-glow-sand/30 transition-colors shadow-sm hidden sm:inline-flex"
            title="Print or save treatment plan"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            onClick={onRetake}
            className="p-2.5 rounded-full border border-glow-border bg-white text-glow-muted hover:text-glow-charcoal hover:bg-glow-sand/30 transition-colors shadow-sm"
            title="Retake triage assessment"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Clinical Safety Protocol Alert (if triggered) */}
      {safetyNotice && (
        <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-amber-50/90 border border-amber-200/80 flex items-start gap-3.5 shadow-sm">
          <AlertCircle className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-semibold text-amber-900 mb-0.5">
              Clinical Guardrail Enforced
            </h4>
            <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
              {safetyNotice}
            </p>
          </div>
        </div>
      )}

      {/* Primary Recommended Treatment (Hero Card) */}
      <div className="bg-white rounded-3xl border border-glow-border overflow-hidden shadow-luxury mb-10 group">
        
        {/* Card Header Tag */}
        <div className="bg-glow-goldLight/70 px-6 sm:px-8 py-3.5 border-b border-glow-border flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-glow-goldDark" />
            <span className="text-xs uppercase tracking-wider font-bold text-glow-charcoal">
              Primary Recommendation • {primaryTreatment.category}
            </span>
          </div>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white text-glow-goldDark border border-glow-border shadow-xs">
            {primaryTreatment.badge}
          </span>
        </div>

        <div className="p-6 sm:p-8 md:p-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Visual Column */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] relative shadow-sm border border-glow-border bg-glow-sand/20">
                <img 
                  src={primaryTreatment.heroImage} 
                  alt={primaryTreatment.name} 
                  onError={(e) => {
                    e.target.src = primaryTreatment.fallbackImage || "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80";
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[11px] font-medium tracking-wide uppercase px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md">
                    Estimated Investment: {primaryTreatment.priceRange}
                  </span>
                </div>
              </div>

              {/* Quick Specs Grid with Visual Meters */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="p-3 rounded-xl bg-glow-sand/20 border border-glow-border text-left">
                  <div className="flex items-center gap-1.5 text-glow-muted text-[11px] uppercase font-semibold mb-1">
                    <Clock className="w-3.5 h-3.5 text-glow-goldDark" />
                    <span>Downtime</span>
                  </div>
                  <span className="text-xs font-bold text-glow-charcoal block">
                    {primaryTreatment.downtime}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-glow-sand/20 border border-glow-border text-left">
                  <div className="flex items-center gap-1.5 text-glow-muted text-[11px] uppercase font-semibold mb-1">
                    <Activity className="w-3.5 h-3.5 text-glow-goldDark" />
                    <span>Comfort Level</span>
                  </div>
                  <span className="text-xs font-bold text-glow-charcoal block">
                    {primaryTreatment.discomfort}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-glow-sand/20 border border-glow-border text-left">
                  <div className="flex items-center gap-1.5 text-glow-muted text-[11px] uppercase font-semibold mb-1">
                    <Calendar className="w-3.5 h-3.5 text-glow-goldDark" />
                    <span>Session Time</span>
                  </div>
                  <span className="text-xs font-bold text-glow-charcoal block">
                    {primaryTreatment.duration}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-glow-sand/20 border border-glow-border text-left">
                  <div className="flex items-center gap-1.5 text-glow-muted text-[11px] uppercase font-semibold mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-glow-goldDark" />
                    <span>Longevity</span>
                  </div>
                  <span className="text-xs font-bold text-glow-charcoal block">
                    {primaryTreatment.longevity}
                  </span>
                </div>
              </div>
            </div>

            {/* Description & Clinical Rationale Column */}
            <div className="lg:col-span-7 space-y-6">
              
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl text-glow-charcoal font-semibold mb-2">
                  {primaryTreatment.name}
                </h2>
                <p className="text-sm font-medium text-glow-goldDark italic">
                  "{primaryTreatment.tagline}"
                </p>
                <p className="text-xs sm:text-sm text-glow-muted mt-3 leading-relaxed">
                  {primaryTreatment.description}
                </p>
              </div>

              {/* Personalized AI Rationale Box */}
              <div className="p-4 sm:p-5 rounded-2xl bg-glow-goldLight/40 border border-glow-gold/40">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-glow-goldDark" />
                  <h4 className="text-xs uppercase tracking-wider font-bold text-glow-charcoal">
                    Why Glow AI Calibrated This For You
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-glow-charcoal/90 leading-relaxed">
                  {personalizedRationale}
                </p>
              </div>

              {/* What It Addresses */}
              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-glow-charcoal mb-2.5">
                  Target Clinical Outcomes:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {primaryTreatment.idealFor.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-glow-charcoal">
                      <CheckCircle2 className="w-3.5 h-3.5 text-glow-sage flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Complementary Add-On */}
              {primaryTreatment.complementaryAddon && (
                <div className="p-3.5 rounded-xl bg-glow-sand/30 border border-glow-border flex items-start gap-3 text-xs">
                  <div className="mt-0.5 p-1 rounded-md bg-white text-glow-goldDark shadow-xs">
                    <HeartHandshake className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="font-semibold text-glow-charcoal">
                      Recommended Pairing: {primaryTreatment.complementaryAddon.name} ({primaryTreatment.complementaryAddon.price})
                    </span>
                    <p className="text-glow-muted text-[11px] mt-0.5 leading-snug">
                      {primaryTreatment.complementaryAddon.reason}
                    </p>
                  </div>
                </div>
              )}

              {/* Action Booking Bar */}
              <div className="pt-4 border-t border-glow-border flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  onClick={() => onBookTreatment(primaryTreatment)}
                  className="flex-1 px-6 py-4 rounded-full bg-glow-charcoal text-white text-sm font-semibold hover:bg-glow-goldDark transition-all duration-300 shadow-luxury hover:shadow-luxury-hover flex items-center justify-center gap-2 group"
                >
                  <span>Book Consultation for this Plan</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={onViewStaffBrief}
                  className="px-4 py-4 rounded-full border border-glow-border bg-white text-xs font-semibold text-glow-charcoal hover:bg-glow-sand/40 transition-colors flex items-center justify-center gap-1.5"
                >
                  <UserCheck className="w-4 h-4 text-glow-sage" />
                  <span className="hidden sm:inline">Sales Rep Brief</span>
                </button>

                {onOpenComparison && (
                  <button
                    onClick={onOpenComparison}
                    className="p-4 rounded-full border border-glow-border bg-white text-xs font-semibold text-glow-charcoal hover:bg-glow-sand/40 transition-colors flex items-center justify-center"
                    title="Compare all 3 modalities side-by-side"
                  >
                    <Columns3 className="w-4 h-4 text-glow-goldDark" />
                  </button>
                )}
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Secondary Complementary Treatment Card */}
      {secondaryTreatment && (
        <div className="bg-white rounded-3xl border border-glow-border p-6 sm:p-8 shadow-sm mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-glow-border">
            <div>
              <span className="text-[11px] uppercase tracking-wider font-bold text-glow-muted block">
                Complementary Modality / Phase 2 Roadmap
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-glow-charcoal font-semibold mt-1">
                {secondaryTreatment.name}
              </h3>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-glow-sand/60 text-glow-charcoal border border-glow-border self-start sm:self-auto">
              {secondaryTreatment.category}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-glow-muted leading-relaxed mb-4">
            {secondaryTreatment.description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-glow-border text-xs">
            <div className="flex items-center gap-4 text-glow-muted">
              <span>Downtime: <strong className="text-glow-charcoal">{secondaryTreatment.downtime.split('(')[0]}</strong></span>
              <span>•</span>
              <span>Session: <strong className="text-glow-charcoal">{secondaryTreatment.duration}</strong></span>
              <span>•</span>
              <span>Investment: <strong className="text-glow-charcoal">{secondaryTreatment.priceRange}</strong></span>
            </div>

            <button
              onClick={() => onBookTreatment(secondaryTreatment)}
              className="px-4 py-2 rounded-full border border-glow-border bg-glow-bg text-glow-charcoal font-medium hover:border-glow-gold hover:bg-glow-goldLight/40 transition-colors"
            >
              Consult On This Instead →
            </button>
          </div>
        </div>
      )}

      {/* Sales Team 5-Minute Time-Saver Highlight Box */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-glow-sageLight/50 to-glow-sand/40 border border-glow-sage/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white border border-glow-sage/40 flex items-center justify-center text-glow-sage shadow-sm flex-shrink-0">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-serif text-lg font-semibold text-glow-charcoal">
              Staff Handoff Activated: 5-Minute Triage Saved
            </h4>
            <p className="text-xs sm:text-sm text-glow-muted max-w-xl mt-1 leading-relaxed">
              When this client books, their clinical flags, downtime tolerances, and personalized talking points are automatically routed to the sales specialist before the consultation call begins.
            </p>
          </div>
        </div>

        <button
          onClick={onViewStaffBrief}
          className="px-5 py-3 rounded-full bg-glow-sage text-white text-xs sm:text-sm font-semibold hover:bg-glow-charcoal transition-colors shadow-sm flex-shrink-0 w-full md:w-auto text-center"
        >
          Open Staff Consultation Brief
        </button>
      </div>

    </div>
  );
}
