import { ArrowLeft, ArrowRight, Check, ShieldAlert, Sparkles } from 'lucide-react';
import {
  CONTRAINDICATION_OPTIONS,
  QUICK_SCENARIO_PRESETS,
  WIZARD_CONCERN_OPTIONS,
  WIZARD_DOWNTIME_OPTIONS,
  WIZARD_EXPERIENCE_OPTIONS,
  WIZARD_TIMELINE_OPTIONS,
} from '../engine/catalog';
import type { ContraindicationId, TriageInput } from '../engine/types';

interface TriageWizardProps {
  currentStepIndex: number;
  answers: TriageInput;
  onUpdateAnswers: (patch: Partial<TriageInput>) => void;
  onLoadPreset: (input: TriageInput) => void;
  onNext: () => void;
  onBack: () => void;
  onSubmit: () => void;
}

const STEP_META = [
  {
    id: 'primaryConcern',
    title: 'What is your primary aesthetic focus today?',
    subtitle: 'Select the main goal bringing you to Glow Clinics.',
  },
  {
    id: 'downtimeTolerance',
    title: 'What is your comfort level with recovery and downtime?',
    subtitle: 'Different clinical modalities require different healing windows.',
  },
  {
    id: 'experienceLevel',
    title: 'How experienced are you with medical aesthetic treatments?',
    subtitle: 'Helps calibrate comfort, pacing, and practitioner education.',
  },
  {
    id: 'timelineUrgency',
    title: 'When do you need your skin to look its best?',
    subtitle: 'Timing rules protect you from bruising or mid-onset results before events.',
  },
  {
    id: 'contraindications',
    title: 'Quick clinical safety screening',
    subtitle:
      'Select any that apply today so unsafe treatments are automatically filtered out.',
  },
  {
    id: 'personalNotes',
    title: 'Anything specific in your own words? (Optional)',
    subtitle:
      'Deterministic keyword rules check for upcoming events, skin sensitivity, or safety cues.',
  },
];

export function TriageWizard({
  currentStepIndex,
  answers,
  onUpdateAnswers,
  onLoadPreset,
  onNext,
  onBack,
  onSubmit,
}: TriageWizardProps) {
  const totalSteps = STEP_META.length;
  const step = STEP_META[currentStepIndex];
  const isLastStep = currentStepIndex === totalSteps - 1;
  const progressPct = Math.round(((currentStepIndex + 1) / totalSteps) * 100);

  const toggleContraindication = (id: ContraindicationId) => {
    const exists = answers.contraindications.includes(id);
    const next = exists
      ? answers.contraindications.filter((item) => item !== id)
      : [...answers.contraindications, id];
    onUpdateAnswers({ contraindications: next });
  };

  return (
    <div className="max-w-3xl mx-auto py-8 sm:py-12 px-4 sm:px-6 animate-fade-in">
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs font-semibold text-glow-muted mb-2">
          <span>
            Step {currentStepIndex + 1} of {totalSteps}
          </span>
          <span>{progressPct}% Complete</span>
        </div>
        <div className="h-2 w-full rounded-full bg-glow-sand/60 overflow-hidden">
          <div
            className="h-full bg-glow-goldDark rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-glow-border p-6 sm:p-10 shadow-luxury">
        <div className="mb-8">
          <h1 className="font-serif text-2xl sm:text-3xl text-glow-charcoal font-medium mb-2">
            {step.title}
          </h1>
          <p className="text-sm text-glow-muted">{step.subtitle}</p>
        </div>

        {currentStepIndex === 0 && (
          <div className="space-y-3">
            {WIZARD_CONCERN_OPTIONS.map((opt) => {
              const selected = answers.primaryConcern === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdateAnswers({ primaryConcern: opt.id })}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all ${
                    selected
                      ? 'bg-glow-goldLight/50 border-glow-gold ring-1 ring-glow-gold shadow-sm'
                      : 'bg-white border-glow-border hover:border-glow-gold/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-semibold text-sm sm:text-base text-glow-charcoal block">
                        {opt.label}
                      </span>
                      <span className="text-xs sm:text-sm text-glow-muted mt-1 block">
                        {opt.description}
                      </span>
                    </div>
                    {opt.highlightTag && (
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-glow-sand/50 text-glow-charcoal whitespace-nowrap">
                        {opt.highlightTag}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {currentStepIndex === 1 && (
          <div className="space-y-3">
            {WIZARD_DOWNTIME_OPTIONS.map((opt) => {
              const selected = answers.downtimeTolerance === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdateAnswers({ downtimeTolerance: opt.id })}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all ${
                    selected
                      ? 'bg-glow-goldLight/50 border-glow-gold ring-1 ring-glow-gold shadow-sm'
                      : 'bg-white border-glow-border hover:border-glow-gold/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-semibold text-sm sm:text-base text-glow-charcoal block">
                        {opt.label}
                      </span>
                      <span className="text-xs sm:text-sm text-glow-muted mt-1 block">
                        {opt.description}
                      </span>
                    </div>
                    {opt.badge && (
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-glow-sageLight text-glow-sage whitespace-nowrap">
                        {opt.badge}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {currentStepIndex === 2 && (
          <div className="space-y-3">
            {WIZARD_EXPERIENCE_OPTIONS.map((opt) => {
              const selected = answers.experienceLevel === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdateAnswers({ experienceLevel: opt.id })}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all ${
                    selected
                      ? 'bg-glow-goldLight/50 border-glow-gold ring-1 ring-glow-gold shadow-sm'
                      : 'bg-white border-glow-border hover:border-glow-gold/50'
                  }`}
                >
                  <span className="font-semibold text-sm sm:text-base text-glow-charcoal block">
                    {opt.label}
                  </span>
                  <span className="text-xs sm:text-sm text-glow-muted mt-1 block">
                    {opt.description}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {currentStepIndex === 3 && (
          <div className="space-y-3">
            {WIZARD_TIMELINE_OPTIONS.map((opt) => {
              const selected = answers.timelineUrgency === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdateAnswers({ timelineUrgency: opt.id })}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all ${
                    selected
                      ? 'bg-glow-goldLight/50 border-glow-gold ring-1 ring-glow-gold shadow-sm'
                      : 'bg-white border-glow-border hover:border-glow-gold/50'
                  }`}
                >
                  <span className="font-semibold text-sm sm:text-base text-glow-charcoal block">
                    {opt.label}
                  </span>
                  <span className="text-xs sm:text-sm text-glow-muted mt-1 block">
                    {opt.description}
                  </span>
                  {opt.safetyNote && (
                    <div className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-glow-goldDark bg-glow-goldLight/70 px-2.5 py-1 rounded-lg">
                      <ShieldAlert className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{opt.safetyNote}</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {currentStepIndex === 4 && (
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => onUpdateAnswers({ contraindications: [] })}
              className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                answers.contraindications.length === 0
                  ? 'bg-glow-sageLight/70 border-glow-sage ring-1 ring-glow-sage'
                  : 'bg-white border-glow-border hover:border-glow-sage/50'
              }`}
            >
              <div>
                <span className="font-semibold text-sm text-glow-charcoal block">
                  None of these apply to me
                </span>
                <span className="text-xs text-glow-muted">
                  Proceed with standard clinical eligibility screening.
                </span>
              </div>
              <span
                className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                  answers.contraindications.length === 0
                    ? 'bg-glow-sage border-glow-sage text-white'
                    : 'border-glow-border'
                }`}
              >
                {answers.contraindications.length === 0 && <Check className="w-3.5 h-3.5" />}
              </span>
            </button>

            <div className="pt-2 space-y-2.5">
              {CONTRAINDICATION_OPTIONS.map((item) => {
                const checked = answers.contraindications.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleContraindication(item.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                      checked
                        ? 'bg-amber-50/90 border-amber-400 ring-1 ring-amber-400'
                        : 'bg-white border-glow-border hover:border-glow-gold/50'
                    }`}
                  >
                    <div>
                      <span className="font-semibold text-sm text-glow-charcoal block">
                        {item.label}
                      </span>
                      <span className="text-xs text-glow-muted block mt-0.5">{item.detail}</span>
                    </div>
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 ${
                        checked
                          ? 'bg-amber-600 border-amber-600 text-white'
                          : 'border-glow-border bg-white'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {currentStepIndex === 5 && (
          <div className="space-y-5">
            <div>
              <label htmlFor="personal-notes" className="sr-only">
                Personal clinical notes
              </label>
              <textarea
                id="personal-notes"
                rows={4}
                value={answers.personalNotes}
                onChange={(e) => onUpdateAnswers({ personalNotes: e.target.value })}
                placeholder="Example: I have sensitive cheeks and my sister's wedding is in 5 days. Hoping to look fresh without peeling."
                className="w-full p-4 rounded-2xl border border-glow-border text-sm text-glow-charcoal placeholder:text-glow-muted/70 focus:outline-none focus:ring-2 focus:ring-glow-gold/50"
              />
            </div>

            <div className="p-4 rounded-2xl bg-glow-bg border border-glow-border">
              <span className="text-[11px] uppercase tracking-wider font-bold text-glow-muted block mb-2.5">
                Quick Edge-Case Presets (Test Deterministic Safety Gates)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {QUICK_SCENARIO_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onLoadPreset(preset.input)}
                    className="p-3 rounded-xl bg-white border border-glow-border text-left hover:border-glow-gold transition-colors"
                  >
                    <span className="text-xs font-semibold text-glow-charcoal block">
                      {preset.label}
                    </span>
                    <span className="text-[11px] text-glow-muted block mt-1 leading-snug">
                      {preset.description}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="mt-10 pt-6 border-t border-glow-border flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium text-glow-muted hover:text-glow-charcoal hover:bg-glow-sand/30 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{currentStepIndex === 0 ? 'Overview' : 'Previous'}</span>
          </button>

          {isLastStep ? (
            <button
              type="button"
              onClick={onSubmit}
              className="px-6 py-3 rounded-full bg-glow-charcoal text-white text-xs sm:text-sm font-semibold hover:bg-glow-goldDark transition-all shadow-luxury hover:shadow-luxury-hover flex items-center gap-2"
            >
              <span>Generate Deterministic Plan</span>
              <Sparkles className="w-4 h-4 text-glow-gold" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onNext}
              className="px-6 py-3 rounded-full bg-glow-charcoal text-white text-xs sm:text-sm font-semibold hover:bg-glow-goldDark transition-all shadow-sm flex items-center gap-2"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
