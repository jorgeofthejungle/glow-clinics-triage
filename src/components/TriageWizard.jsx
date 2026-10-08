import React, { useState } from "react";
import { 
  Sparkles, 
  Clock, 
  UserCheck, 
  Calendar, 
  FileEdit, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  ShieldAlert, 
  Droplets, 
  Smile, 
  Layers, 
  Shield, 
  Heart, 
  Award 
} from "lucide-react";
import { TRIAGE_QUESTIONS } from "../data/questions";

// Dynamic Icon map for UI cards
const ICON_COMPONENTS = {
  Sparkles,
  Clock,
  UserCheck,
  Calendar,
  FileEdit,
  Droplets,
  Smile,
  Layers,
  Shield,
  Heart,
  Award
};

export default function TriageWizard({ 
  currentStepIndex, 
  answers, 
  onAnswerChange, 
  onNext, 
  onBack, 
  onSubmit 
}) {
  const currentQuestion = TRIAGE_QUESTIONS[currentStepIndex];
  const totalQuestions = TRIAGE_QUESTIONS.length;
  const progressPercent = Math.round(((currentStepIndex + 1) / totalQuestions) * 100);

  const selectedValue = answers[currentQuestion.id] || "";
  const isLastQuestion = currentStepIndex === totalQuestions - 1;

  // Preset chips to help prospective patients in free-form note
  const sampleNotes = [
    "Attending sister's wedding in 10 days",
    "Sensitive skin / prone to redness",
    "First time at a med spa; nervous about pain",
    "Looking for natural look, don't want to look frozen"
  ];

  const handleChipClick = (noteText) => {
    const current = answers.personalNotes || "";
    if (current.includes(noteText)) return;
    const updated = current ? `${current}. ${noteText}` : noteText;
    onAnswerChange("personalNotes", updated);
  };

  const QuestionIcon = ICON_COMPONENTS[currentQuestion.icon] || Sparkles;

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 animate-slide-up">
      
      {/* Step Indicator & Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs tracking-wider uppercase font-semibold text-glow-muted mb-2.5">
          <span className="flex items-center gap-1.5 text-glow-charcoal">
            <span className="w-5 h-5 rounded-full bg-glow-sand flex items-center justify-center text-[10px] font-bold">
              {currentStepIndex + 1}
            </span>
            <span>Question {currentStepIndex + 1} of {totalQuestions}</span>
          </span>
          <span className="text-glow-goldDark font-bold">{progressPercent}% Completed</span>
        </div>
        
        {/* Animated Progress Track */}
        <div className="w-full h-2 rounded-full bg-glow-sand/60 overflow-hidden relative">
          <div 
            className="h-full bg-gradient-to-r from-glow-gold to-glow-goldDark transition-all duration-500 ease-out rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main Card Container */}
      <div className="bg-white rounded-3xl border border-glow-border p-6 sm:p-10 shadow-luxury">
        
        {/* Question Header */}
        <div className="mb-8">
          <div className="w-12 h-12 rounded-2xl bg-glow-goldLight border border-glow-gold/30 flex items-center justify-center text-glow-goldDark mb-4">
            <QuestionIcon className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-glow-charcoal leading-snug mb-2">
            {currentQuestion.title}
          </h2>
          <p className="text-sm text-glow-muted">
            {currentQuestion.subtitle}
          </p>
        </div>

        {/* Options Body */}
        {currentQuestion.isFreeForm ? (
          /* Step 5: Free-form intake with AI-ready guidance */
          <div className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-glow-muted mb-2">
                Personalized Notes & Specific Desires (Optional)
              </label>
              <textarea
                rows={4}
                value={answers.personalNotes || ""}
                onChange={(e) => onAnswerChange("personalNotes", e.target.value)}
                placeholder={currentQuestion.placeholder}
                className="w-full p-4 rounded-2xl border border-glow-border bg-glow-bg/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-glow-gold/40 focus:border-glow-gold text-sm text-glow-charcoal placeholder:text-glow-muted/60 transition-all resize-none"
              />
            </div>

            {/* Quick Inspiration Chips */}
            <div>
              <span className="block text-xs font-medium text-glow-muted mb-2">
                Click to add common priorities:
              </span>
              <div className="flex flex-wrap gap-2">
                {sampleNotes.map((chip, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleChipClick(chip)}
                    className="text-xs px-3 py-1.5 rounded-full bg-glow-sand/40 hover:bg-glow-goldLight hover:text-glow-goldDark border border-glow-border transition-colors text-glow-charcoal text-left"
                  >
                    + {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Clinical Guidance Box */}
            <div className="p-4 rounded-2xl bg-glow-sand/30 border border-glow-border text-xs text-glow-muted space-y-1.5">
              <span className="font-semibold text-glow-charcoal block">
                What our clinical engine analyzes from this note:
              </span>
              {currentQuestion.guidanceBullets.map((bullet, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-glow-goldDark" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Steps 1-4: Structured Choice Cards */
          <div className="space-y-3.5">
            {currentQuestion.options.map((option) => {
              const isSelected = selectedValue === option.id;
              const OptionIcon = option.iconName ? ICON_COMPONENTS[option.iconName] || Sparkles : null;

              return (
                <div
                  key={option.id}
                  onClick={() => onAnswerChange(currentQuestion.id, option.id)}
                  className={`group relative p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? "bg-glow-goldLight/30 border-glow-gold shadow-sm ring-1 ring-glow-gold"
                      : "bg-white border-glow-border hover:border-glow-gold/50 hover:bg-glow-bg/40"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Custom Radio / Check Indicator */}
                    <div className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                      isSelected 
                        ? "bg-glow-goldDark text-white shadow-sm" 
                        : "border border-glow-border group-hover:border-glow-gold/60 text-transparent"
                    }`}>
                      <Check className="w-3.5 h-3.5" />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span className={`text-sm sm:text-base font-semibold transition-colors ${
                          isSelected ? "text-glow-charcoal" : "text-glow-charcoal group-hover:text-glow-goldDark"
                        }`}>
                          {option.label}
                        </span>
                        
                        {/* Highlights & Badges */}
                        {option.badge && (
                          <span className="text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-full bg-glow-sand/60 text-glow-charcoal border border-glow-border">
                            {option.badge}
                          </span>
                        )}
                        {option.highlightTag && (
                          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-glow-sageLight text-glow-sage border border-glow-sage/30">
                            {option.highlightTag}
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-glow-muted leading-relaxed">
                        {option.description}
                      </p>

                      {/* Safety Alerts / Clinical Guardrail Tag */}
                      {option.safetyAlert && (
                        <div className="mt-2.5 flex items-center gap-1.5 text-xs text-amber-800 bg-amber-50/80 px-2.5 py-1 rounded-lg border border-amber-200">
                          <ShieldAlert className="w-3.5 h-3.5 flex-shrink-0" />
                          <span className="text-[11px] font-medium">{option.safetyAlert}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Action Controls Footer */}
        <div className="mt-10 pt-6 border-t border-glow-border flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium text-glow-muted hover:text-glow-charcoal hover:bg-glow-sand/30 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{currentStepIndex === 0 ? "Return to Overview" : "Previous"}</span>
          </button>

          {isLastQuestion ? (
            <button
              type="button"
              onClick={onSubmit}
              className="px-6 py-3 rounded-full bg-glow-charcoal text-white text-xs sm:text-sm font-medium hover:bg-glow-goldDark transition-all duration-300 shadow-luxury hover:shadow-luxury-hover flex items-center gap-2 group"
            >
              <span>Analyze & Match Treatments</span>
              <Sparkles className="w-4 h-4 text-glow-gold group-hover:rotate-12 transition-transform" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!selectedValue}
              onClick={onNext}
              className={`px-6 py-3 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 flex items-center gap-2 shadow-sm ${
                selectedValue
                  ? "bg-glow-charcoal text-white hover:bg-glow-goldDark shadow-luxury hover:shadow-luxury-hover"
                  : "bg-glow-sand/60 text-glow-muted cursor-not-allowed"
              }`}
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
