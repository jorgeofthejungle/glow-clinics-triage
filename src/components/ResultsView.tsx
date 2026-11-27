import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Clock,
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
  onRetake: () => void;
}

export function ResultsView({
  result,
  onReserveClick,
  onCopyShareLink,
  shareCopied,
  onRetake,
}: ResultsViewProps) {
  const {
    eligibilityStatus,
    primaryTreatment,
    secondaryTreatment,
    blockedTreatments,
    safetyNotice,
    clinicalFlags,
    personalizedRationale,
  } = result;

  const badgeTone =
    eligibilityStatus === 'physician_review_required'
      ? 'bg-rose-50 text-rose-800 border-rose-200'
      : eligibilityStatus === 'conditional_fit'
        ? 'bg-amber-50 text-amber-900 border-amber-200'
        : 'bg-glow-sageLight text-glow-sage border-glow-sage/30';

  const patientBadgeLabel =
    eligibilityStatus === 'physician_review_required'
      ? 'Clinician Review Recommended'
      : eligibilityStatus === 'conditional_fit'
        ? 'Tailored Safety Plan'
        : 'Recommended Treatment Plan';

  return (
    <div className="max-w-5xl mx-auto py-8 sm:py-12 px-4 sm:px-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-glow-border">
        <div>
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-2 border ${badgeTone}`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{patientBadgeLabel}</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-glow-charcoal font-medium">
            {primaryTreatment
              ? 'Your Bespoke Aesthetic Treatment Plan'
              : 'In-Person Clinician Review First'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onCopyShareLink}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-glow-border bg-white text-xs font-semibold text-glow-charcoal hover:border-glow-gold transition-colors"
          >
            <Link2 className="w-3.5 h-3.5 text-glow-goldDark" />
            <span>{shareCopied ? 'Link Copied' : 'Share Plan'}</span>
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
            <h2 className="text-sm font-semibold mb-0.5">Personalized Safety Note</h2>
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
                  Why This Matches Your Skin &amp; Timeline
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
                    Notes Shared With Your Specialist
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

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onReserveClick}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-glow-charcoal text-white text-xs sm:text-sm font-semibold hover:bg-glow-goldDark transition-colors shadow-luxury flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-glow-gold" />
                  <span>Reserve Consultation With This Plan</span>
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
          <div className="pt-2">
            <button
              type="button"
              onClick={onReserveClick}
              className="px-7 py-3.5 rounded-full bg-glow-charcoal text-white text-xs sm:text-sm font-semibold hover:bg-glow-goldDark transition-colors flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4 text-glow-gold" />
              <span>Book Physician Clearance Call</span>
            </button>
          </div>
        </div>
      )}

      {(secondaryTreatment || blockedTreatments.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryTreatment && (
            <div className="bg-white rounded-2xl border border-glow-border p-5 sm:p-6 shadow-sm">
              <span className="text-[11px] uppercase tracking-wider font-bold text-glow-goldDark block mb-1">
                Phase 2 Future Option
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
                  Excluded for Your Safety
                </span>
              </div>
              <ul className="space-y-2.5">
                {blockedTreatments.map((item) => (
                  <li
                    key={item.treatmentId}
                    className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs"
                  >
                    <div className="font-semibold text-amber-950 mb-0.5">
                      {item.treatmentName}
                    </div>
                    <p className="text-amber-900/90 leading-snug">{item.reason}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
