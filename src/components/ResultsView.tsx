import { useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  Link2,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { TriageResult } from '../engine/types';
import { TreatmentArtwork } from './TreatmentArtwork';

interface ResultsViewProps {
  result: TriageResult;
  onReserveClick: () => void;
  onCopyShareLink: () => void;
  shareCopied: boolean;
  onOpenSalesConsole: () => void;
  onRetake: () => void;
}

export function ResultsView({
  result,
  onReserveClick,
  onCopyShareLink,
  shareCopied,
  onOpenSalesConsole,
  onRetake,
}: ResultsViewProps) {
  const [traceExpanded, setTraceExpanded] = useState(true);

  const {
    eligibilityStatus,
    fitLabel,
    primaryTreatment,
    secondaryTreatment,
    blockedTreatments,
    safetyNotice,
    clinicalFlags,
    personalizedRationale,
    ruleTrace,
  } = result;

  const badgeTone =
    eligibilityStatus === 'physician_review_required'
      ? 'bg-rose-50 text-rose-800 border-rose-200'
      : eligibilityStatus === 'conditional_fit'
        ? 'bg-amber-50 text-amber-900 border-amber-200'
        : 'bg-glow-sageLight text-glow-sage border-glow-sage/30';

  return (
    <div className="max-w-5xl mx-auto py-8 sm:py-12 px-4 sm:px-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-glow-border">
        <div>
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-2 border ${badgeTone}`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{fitLabel}</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-glow-charcoal font-medium">
            {primaryTreatment
              ? 'Your Deterministic Clinical Care Plan'
              : 'Physician Clearance Recommended'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onCopyShareLink}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-glow-border bg-white text-xs font-semibold text-glow-charcoal hover:border-glow-gold transition-colors"
          >
            <Link2 className="w-3.5 h-3.5 text-glow-goldDark" />
            <span>{shareCopied ? 'Link Copied' : 'Share Plan URL'}</span>
          </button>
          <button
            type="button"
            onClick={onRetake}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-glow-border bg-white text-xs font-medium text-glow-muted hover:text-glow-charcoal transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retake</span>
          </button>
        </div>
      </div>

      {safetyNotice && (
        <div
          className={`mb-8 p-4 sm:p-5 rounded-2xl border flex items-start gap-3.5 shadow-sm ${
            eligibilityStatus === 'physician_review_required'
              ? 'bg-rose-50/90 border-rose-200 text-rose-900'
              : 'bg-amber-50/90 border-amber-200 text-amber-900'
          }`}
        >
          <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-semibold mb-0.5">Clinical Safety Gate Applied</h2>
            <p className="text-xs sm:text-sm leading-relaxed">{safetyNotice}</p>
          </div>
        </div>
      )}

      {primaryTreatment ? (
        <div className="bg-white rounded-3xl border border-glow-border overflow-hidden shadow-luxury mb-8">
          <div className="bg-glow-goldLight/70 px-6 sm:px-8 py-3.5 border-b border-glow-border flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-glow-goldDark" />
              <span className="text-xs uppercase tracking-wider font-bold text-glow-charcoal">
                Primary Recommendation | {primaryTreatment.category}
              </span>
            </div>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white text-glow-goldDark border border-glow-border">
              {primaryTreatment.badge}
            </span>
          </div>

          <div className="p-6 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] relative border border-glow-border shadow-sm">
                <TreatmentArtwork treatmentId={primaryTreatment.id} className="w-full h-full" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full bg-white/95 text-glow-charcoal shadow-xs">
                    Typical Investment: {primaryTreatment.priceRange}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="p-3 rounded-xl bg-glow-sand/20 border border-glow-border">
                  <div className="flex items-center gap-1.5 text-glow-muted text-[11px] uppercase font-semibold mb-1">
                    <Clock className="w-3.5 h-3.5 text-glow-goldDark" />
                    <span>Downtime</span>
                  </div>
                  <span className="text-xs font-bold text-glow-charcoal block">
                    {primaryTreatment.downtimeSummary}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-glow-sand/20 border border-glow-border">
                  <div className="flex items-center gap-1.5 text-glow-muted text-[11px] uppercase font-semibold mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-glow-goldDark" />
                    <span>Session Time</span>
                  </div>
                  <span className="text-xs font-bold text-glow-charcoal block">
                    {primaryTreatment.duration}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-glow-sand/20 border border-glow-border">
                  <span className="text-glow-muted text-[11px] uppercase font-semibold block mb-1">
                    Results Onset
                  </span>
                  <span className="text-xs font-bold text-glow-charcoal block">
                    {primaryTreatment.resultsOnset}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-glow-sand/20 border border-glow-border">
                  <span className="text-glow-muted text-[11px] uppercase font-semibold block mb-1">
                    Longevity
                  </span>
                  <span className="text-xs font-bold text-glow-charcoal block">
                    {primaryTreatment.longevity}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl text-glow-charcoal font-semibold mb-1.5">
                  {primaryTreatment.name}
                </h2>
                <p className="text-sm font-medium text-glow-goldDark italic">
                  &ldquo;{primaryTreatment.tagline}&rdquo;
                </p>
                <p className="text-xs sm:text-sm text-glow-muted mt-3 leading-relaxed">
                  {primaryTreatment.description}
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-glow-goldLight/40 border border-glow-gold/40 space-y-2">
                <h3 className="text-xs uppercase tracking-wider font-bold text-glow-charcoal">
                  Why This Protocol Matches Your Screening
                </h3>
                {personalizedRationale.map((paragraph, idx) => (
                  <p key={idx} className="text-xs sm:text-sm text-glow-charcoal leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              {clinicalFlags.length > 0 && (
                <div className="p-4 rounded-2xl bg-glow-bg border border-glow-border">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-glow-muted block mb-2">
                    Practitioner Notes Flagged
                  </span>
                  <ul className="space-y-1 text-xs text-glow-charcoal">
                    {clinicalFlags.map((flag, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-glow-sage mt-0.5 flex-shrink-0" />
                        <span>{flag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={onReserveClick}
                  className="px-6 py-3.5 rounded-full bg-glow-charcoal text-white text-xs sm:text-sm font-semibold hover:bg-glow-goldDark transition-colors shadow-luxury flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-glow-gold" />
                  <span>Reserve Consultation With This Plan</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenSalesConsole}
                  className="px-5 py-3.5 rounded-full border border-glow-border bg-white text-xs sm:text-sm font-semibold text-glow-charcoal hover:border-glow-gold transition-colors flex items-center justify-center gap-2"
                >
                  <FileText className="w-4 h-4 text-glow-goldDark" />
                  <span>Open Agency Sales Console</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-rose-200 p-6 sm:p-8 shadow-luxury mb-8 space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-glow-charcoal">
            In-Person Medical Clearance Before Treatment
          </h2>
          <div className="space-y-2 text-sm text-glow-charcoal leading-relaxed">
            {personalizedRationale.map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onReserveClick}
              className="px-6 py-3.5 rounded-full bg-glow-charcoal text-white text-xs sm:text-sm font-semibold hover:bg-glow-goldDark transition-colors flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4 text-glow-gold" />
              <span>Book Physician Clearance Call</span>
            </button>
            <button
              type="button"
              onClick={onOpenSalesConsole}
              className="px-5 py-3.5 rounded-full border border-glow-border bg-white text-xs sm:text-sm font-semibold text-glow-charcoal hover:border-glow-gold transition-colors"
            >
              View Escalation in Sales Console
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {secondaryTreatment && (
          <div className="bg-white rounded-2xl border border-glow-border p-5 sm:p-6 shadow-sm">
            <span className="text-[11px] uppercase tracking-wider font-bold text-glow-goldDark block mb-1">
              Phase 2 Roadmap Option
            </span>
            <h3 className="font-serif text-lg font-semibold text-glow-charcoal mb-1">
              {secondaryTreatment.name}
            </h3>
            <p className="text-xs text-glow-muted leading-relaxed mb-3">
              {secondaryTreatment.description}
            </p>
            <div className="text-[11px] text-glow-charcoal font-medium pt-2 border-t border-glow-border flex justify-between">
              <span>Recovery: {secondaryTreatment.downtimeSummary}</span>
              <span>{secondaryTreatment.priceRange}</span>
            </div>
          </div>
        )}

        {blockedTreatments.length > 0 && (
          <div className="bg-white rounded-2xl border border-glow-border p-5 sm:p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <ShieldAlert className="w-4 h-4 text-amber-700" />
              <span className="text-[11px] uppercase tracking-wider font-bold text-glow-charcoal">
                Excluded by Medical Screening
              </span>
            </div>
            <ul className="space-y-2.5">
              {blockedTreatments.map((item) => (
                <li
                  key={item.treatmentId}
                  className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs"
                >
                  <div className="flex items-center justify-between font-semibold text-amber-950 mb-0.5">
                    <span>{item.treatmentName}</span>
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white border border-amber-200">
                      {item.ruleId}
                    </span>
                  </div>
                  <p className="text-amber-900/90 leading-snug">{item.reason}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-glow-border overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => setTraceExpanded((prev) => !prev)}
          className="w-full px-5 sm:px-6 py-4 flex items-center justify-between text-left hover:bg-glow-bg/60 transition-colors"
        >
          <div>
            <span className="text-[11px] uppercase tracking-wider font-bold text-glow-goldDark block">
              Auditable Decision Log ({ruleTrace.length} rules evaluated)
            </span>
            <span className="text-sm font-semibold text-glow-charcoal">
              Deterministic Rule Trace: Zero AI Guesswork
            </span>
          </div>
          {traceExpanded ? (
            <ChevronUp className="w-4 h-4 text-glow-muted" />
          ) : (
            <ChevronDown className="w-4 h-4 text-glow-muted" />
          )}
        </button>

        {traceExpanded && (
          <div className="px-5 sm:px-6 pb-5 pt-2 border-t border-glow-border space-y-2.5">
            {ruleTrace.map((trace, idx) => (
              <div
                key={`${trace.ruleId}-${idx}`}
                className="p-3 rounded-xl bg-glow-bg/70 border border-glow-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-mono text-[11px] font-bold text-glow-charcoal">
                      {trace.ruleId}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white border border-glow-border text-glow-muted font-semibold">
                      {trace.outcome}
                    </span>
                  </div>
                  <p className="font-semibold text-glow-charcoal">{trace.summary}</p>
                  <p className="text-glow-muted">{trace.detail}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
