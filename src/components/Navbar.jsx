import React from "react";
import { Sparkles, FileText, UserCheck, RotateCcw } from "lucide-react";

export default function Navbar({ onReset, onViewStaffBrief, onViewEvaluatorNotes, currentStep, hasResults }) {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-glow-border transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo & Tagline */}
        <div 
          onClick={onReset}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-glow-gold to-[#E2CEB2] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-xl sm:text-2xl tracking-widest uppercase font-bold text-glow-charcoal">
                GLOW CLINICS
              </span>
              <span className="hidden sm:inline-block text-[10px] tracking-wider uppercase font-semibold bg-glow-sand/70 text-glow-charcoal px-2 py-0.5 rounded-full border border-glow-border">
                Medical Aesthetics
              </span>
            </div>
            <p className="text-xs text-glow-muted tracking-tight hidden sm:block">
              Clinical Triage & Appointment Intelligence
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {hasResults && (
            <button
              onClick={onViewStaffBrief}
              className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium bg-glow-sageLight text-glow-sage border border-glow-sage/30 hover:bg-glow-sage hover:text-white transition-all shadow-sm"
              title="View the 5-minute pre-call sales briefing"
            >
              <UserCheck className="w-4 h-4" />
              <span className="font-semibold">Sales Staff View</span>
              <span className="hidden md:inline-block text-[10px] bg-white/70 text-glow-sage px-1.5 py-0.2 rounded-full font-bold ml-1">
                Saves 5 min
              </span>
            </button>
          )}

          <button
            onClick={onViewEvaluatorNotes}
            className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium bg-glow-goldLight text-glow-goldDark border border-glow-gold/40 hover:bg-glow-gold hover:text-white transition-all shadow-sm"
            title="Read design & technical architecture choices for reviewers"
          >
            <FileText className="w-4 h-4" />
            <span className="font-semibold">Evaluator Notes</span>
          </button>

          {(currentStep > 0 || hasResults) && (
            <button
              onClick={onReset}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium text-glow-muted hover:text-glow-charcoal hover:bg-glow-sand/40 transition-colors"
              title="Start over"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
}
