import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TriageWizard from "./components/TriageWizard";
import AnalysisLoading from "./components/AnalysisLoading";
import ResultsView from "./components/ResultsView";
import BookingModal from "./components/BookingModal";
import SalesStaffDrawer from "./components/SalesStaffDrawer";
import EvaluatorNotesModal from "./components/EvaluatorNotesModal";
import ComparisonModal from "./components/ComparisonModal";
import { evaluateTriage } from "./services/triageEngine";
import { Sparkles, MapPin, Phone, ShieldCheck, Heart, Columns3 } from "lucide-react";

export default function App() {
  const [viewState, setViewState] = useState("hero"); // 'hero' | 'wizard' | 'analyzing' | 'results'
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  
  // Triage user answers state
  const [answers, setAnswers] = useState({
    primaryConcern: "glow_pores",
    downtimeTolerance: "zero_downtime",
    experienceLevel: "first_time",
    timelineUrgency: "imminent_event",
    personalNotes: ""
  });

  // Generated results
  const [triageResult, setTriageResult] = useState(null);

  // Modals & Drawers state
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedBookingTreatment, setSelectedBookingTreatment] = useState(null);
  const [isStaffDrawerOpen, setIsStaffDrawerOpen] = useState(false);
  const [isEvaluatorModalOpen, setIsEvaluatorModalOpen] = useState(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);

  // Handlers
  const handleStartTriage = () => {
    setViewState("wizard");
    setCurrentStepIndex(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectPersona = (presetAnswers) => {
    setAnswers(presetAnswers);
    setViewState("analyzing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleNextStep = () => {
    setCurrentStepIndex((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePrevStep = () => {
    if (currentStepIndex === 0) {
      setViewState("hero");
    } else {
      setCurrentStepIndex((prev) => prev - 1);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmitTriage = () => {
    setViewState("analyzing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAnalysisComplete = () => {
    const result = evaluateTriage(answers);
    setTriageResult(result);
    setViewState("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setViewState("hero");
    setCurrentStepIndex(0);
    setAnswers({
      primaryConcern: "glow_pores",
      downtimeTolerance: "zero_downtime",
      experienceLevel: "first_time",
      timelineUrgency: "imminent_event",
      personalNotes: ""
    });
    setTriageResult(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBookTreatment = (treatment) => {
    setSelectedBookingTreatment(treatment);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-glow-bg flex flex-col font-sans selection:bg-glow-gold/20 selection:text-glow-charcoal">
      
      {/* Sticky Top Navigation */}
      <Navbar
        onReset={handleReset}
        onViewStaffBrief={() => setIsStaffDrawerOpen(true)}
        onViewEvaluatorNotes={() => setIsEvaluatorModalOpen(true)}
        currentStep={currentStepIndex}
        hasResults={Boolean(triageResult && viewState === "results")}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {viewState === "hero" && (
          <Hero 
            onStartTriage={handleStartTriage}
            onSelectPersona={handleSelectPersona}
            onOpenComparison={() => setIsComparisonOpen(true)}
          />
        )}

        {viewState === "wizard" && (
          <TriageWizard
            currentStepIndex={currentStepIndex}
            answers={answers}
            onAnswerChange={handleAnswerChange}
            onNext={handleNextStep}
            onBack={handlePrevStep}
            onSubmit={handleSubmitTriage}
          />
        )}

        {viewState === "analyzing" && (
          <AnalysisLoading onComplete={handleAnalysisComplete} />
        )}

        {viewState === "results" && triageResult && (
          <ResultsView
            result={triageResult}
            onBookTreatment={handleBookTreatment}
            onViewStaffBrief={() => setIsStaffDrawerOpen(true)}
            onOpenComparison={() => setIsComparisonOpen(true)}
            onRetake={handleReset}
          />
        )}
      </main>

      {/* Booking Calendar Modal */}
      {isBookingOpen && selectedBookingTreatment && (
        <BookingModal
          treatment={selectedBookingTreatment}
          onClose={() => setIsBookingOpen(false)}
        />
      )}

      {/* Sales Team Brief Drawer */}
      <SalesStaffDrawer
        isOpen={isStaffDrawerOpen}
        onClose={() => setIsStaffDrawerOpen(false)}
        salesBrief={triageResult?.salesBrief}
      />

      {/* Evaluator Notes & Design Choices Modal */}
      <EvaluatorNotesModal
        isOpen={isEvaluatorModalOpen}
        onClose={() => setIsEvaluatorModalOpen(false)}
      />

      {/* Side-by-Side Treatment Comparison Matrix Modal */}
      <ComparisonModal
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        onSelectTreatment={handleBookTreatment}
      />

      {/* Luxury Footer */}
      <footer className="bg-white border-t border-glow-border py-12 px-4 sm:px-6 mt-16 print:hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-1.5">
              <span className="font-serif text-lg tracking-widest uppercase font-bold text-glow-charcoal">
                GLOW CLINICS
              </span>
              <span className="text-[10px] bg-glow-sand/70 text-glow-charcoal px-2 py-0.5 rounded-full font-medium">
                Prototype v1.1
              </span>
            </div>
            <p className="text-xs text-glow-muted max-w-sm">
              SoHo, New York • Beverly Hills, Los Angeles • Dedicated to bespoke, physician-supervised aesthetic medicine.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-glow-muted">
            <button
              onClick={() => setIsComparisonOpen(true)}
              className="text-glow-charcoal hover:text-glow-goldDark font-semibold flex items-center gap-1"
            >
              <Columns3 className="w-3.5 h-3.5 text-glow-goldDark" />
              <span>Comparison Matrix</span>
            </button>
            <span>•</span>
            <button
              onClick={() => setIsEvaluatorModalOpen(true)}
              className="text-glow-goldDark hover:underline font-semibold"
            >
              Evaluator Case Study Notes
            </button>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-glow-sage" /> HIPAA-Compliant Concept
            </span>
          </div>

        </div>

        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-glow-border/60 text-center text-[11px] text-glow-muted/70">
          Medical Disclaimer: This triage tool is an intelligent pre-consultation guide and does not constitute formal medical diagnosis. Formal treatment decisions are confirmed during in-person clinical examination by a licensed medical practitioner.
        </div>
      </footer>

    </div>
  );
}
