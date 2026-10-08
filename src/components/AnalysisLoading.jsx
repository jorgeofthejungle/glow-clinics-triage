import React, { useState, useEffect } from "react";
import { Sparkles, CheckCircle2, ShieldCheck, Stethoscope } from "lucide-react";

export default function AnalysisLoading({ onComplete }) {
  const [currentStage, setCurrentStage] = useState(0);

  const stages = [
    {
      title: "Cross-referencing aesthetic goals with clinical protocols",
      subtitle: "Evaluating skin tone, cellular turnover, and treatment efficacy matrix...",
      icon: Stethoscope
    },
    {
      title: "Auditing safety timeline & downtime restrictions",
      subtitle: "Enforcing clinical guardrails to ensure zero risk before milestone events...",
      icon: ShieldCheck
    },
    {
      title: "Synthesizing bespoke care plan & consultation brief",
      subtitle: "Structuring physician-calibrated rationale and sales handoff notes...",
      icon: Sparkles
    }
  ];

  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStage(1), 600);
    const timer2 = setTimeout(() => setCurrentStage(2), 1200);
    const timer3 = setTimeout(() => onComplete(), 1900);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <div className="max-w-md mx-auto py-16 px-4 text-center animate-fade-in">
      <div className="bg-white rounded-3xl border border-glow-border p-8 sm:p-10 shadow-luxury">
        
        {/* Animated Glow Halo Spinner */}
        <div className="relative w-20 h-20 mx-auto mb-8 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-glow-sand animate-ping opacity-25" />
          <div className="absolute inset-0 rounded-full border-2 border-t-glow-goldDark border-r-glow-gold border-b-transparent border-l-transparent animate-spin" />
          <div className="w-14 h-14 rounded-full bg-glow-goldLight/70 flex items-center justify-center text-glow-goldDark shadow-inner">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
        </div>

        <h3 className="font-serif text-2xl font-medium text-glow-charcoal mb-2">
          Curating Your Aesthetic Plan
        </h3>
        <p className="text-xs text-glow-muted mb-8">
          Glow Clinical Engine is personalizing your treatment recommendations...
        </p>

        {/* Step-by-step verified criteria */}
        <div className="space-y-4 text-left border-t border-glow-border pt-6">
          {stages.map((stage, idx) => {
            const isDone = currentStage > idx;
            const isCurrent = currentStage === idx;

            return (
              <div 
                key={idx} 
                className={`flex items-start gap-3 transition-opacity duration-300 ${
                  isDone || isCurrent ? "opacity-100" : "opacity-35"
                }`}
              >
                <div className="mt-0.5">
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-glow-sage" />
                  ) : isCurrent ? (
                    <div className="w-4 h-4 rounded-full border-2 border-glow-goldDark border-t-transparent animate-spin" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-glow-border" />
                  )}
                </div>
                <div>
                  <p className="text-xs font-semibold text-glow-charcoal">
                    {stage.title}
                  </p>
                  <p className="text-[11px] text-glow-muted leading-tight mt-0.5">
                    {stage.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
