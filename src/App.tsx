import { useEffect, useState } from 'react';
import { ArchitectureModal } from './components/ArchitectureModal';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { Header, type ActiveWorkspaceView } from './components/Header';
import { Hero } from './components/Hero';
import { ResultsView } from './components/ResultsView';
import { SalesConsole } from './components/SalesConsole';
import { TriageWizard } from './components/TriageWizard';
import { evaluateTriage } from './engine/triageEngine';
import type { LeadRecord, LeadStatus, TriageInput, TriageResult } from './engine/types';
import { loadLeads, resetDemoLeads, saveLead, updateLeadStatus } from './utils/leadStore';
import { decodeTriageInputFromSearch, encodeTriageInputToQuery } from './utils/urlState';

type ClientStage = 'hero' | 'wizard' | 'results';

const DEFAULT_INPUT: TriageInput = {
  primaryConcern: 'glow_pores',
  downtimeTolerance: 'zero_downtime',
  experienceLevel: 'first_time',
  timelineUrgency: 'imminent_event',
  contraindications: [],
  personalNotes: '',
};

function viewFromPath(pathname: string): ActiveWorkspaceView {
  return pathname.startsWith('/staff') ? 'sales' : 'client';
}

export function App() {
  const [activeView, setActiveView] = useState<ActiveWorkspaceView>(() =>
    typeof window !== 'undefined' ? viewFromPath(window.location.pathname) : 'client'
  );
  const [clientStage, setClientStage] = useState<ClientStage>('hero');
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<TriageInput>(DEFAULT_INPUT);
  const [result, setResult] = useState<TriageResult | null>(null);
  const [leads, setLeads] = useState<LeadRecord[]>(() => loadLeads());
  const [bookingOpen, setBookingOpen] = useState(false);
  const [architectureOpen, setArchitectureOpen] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  useEffect(() => {
    const restored = decodeTriageInputFromSearch(window.location.search);
    if (restored && viewFromPath(window.location.pathname) === 'client') {
      setAnswers(restored);
      setResult(evaluateTriage(restored));
      setClientStage('results');
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setActiveView(viewFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToClient = (nextStage?: ClientStage) => {
    if (window.location.pathname.startsWith('/staff')) {
      window.history.pushState({}, '', '/');
    }
    setActiveView('client');
    if (nextStage) {
      setClientStage(nextStage);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToStaff = () => {
    if (!window.location.pathname.startsWith('/staff')) {
      window.history.pushState({}, '', '/staff');
    }
    setActiveView('sales');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateAnswers = (patch: Partial<TriageInput>) => {
    setAnswers((prev) => ({ ...prev, ...patch }));
  };

  const handleStartAssessment = () => {
    setStepIndex(0);
    navigateToClient('wizard');
  };

  const handleExploreTreatments = () => {
    navigateToClient('hero');
    setTimeout(() => {
      document.getElementById('treatments')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleSubmitWizard = () => {
    const evaluated = evaluateTriage(answers);
    setResult(evaluated);
    setClientStage('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers(DEFAULT_INPUT);
    setResult(null);
    setStepIndex(0);
    setClientStage('hero');
    if (window.location.search || window.location.pathname.startsWith('/staff')) {
      window.history.replaceState({}, '', '/');
    }
    setActiveView('client');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyShareLink = async () => {
    const query = encodeTriageInputToQuery(answers);
    const fullUrl = `${window.location.origin}/${query}`;
    window.history.replaceState({}, '', `/${query}`);
    await navigator.clipboard.writeText(fullUrl);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  const handleCreateLead = (lead: LeadRecord) => {
    setLeads(saveLead(lead));
  };

  const handleUpdateLeadStatus = (id: string, status: LeadStatus) => {
    setLeads(updateLeadStatus(id, status));
  };

  const handleResetDemoQueue = () => {
    setLeads(resetDemoLeads());
  };

  return (
    <div className="min-h-screen bg-glow-bg flex flex-col font-sans">
      <Header
        activeView={activeView}
        onNavigateClient={() => navigateToClient('hero')}
        onStartAssessment={handleStartAssessment}
        onExploreTreatments={handleExploreTreatments}
        showReset={clientStage !== 'hero'}
        onReset={handleReset}
        onOpenArchitecture={() => setArchitectureOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'sales' ? (
          <SalesConsole
            leads={leads}
            onUpdateStatus={handleUpdateLeadStatus}
            onResetDemoQueue={handleResetDemoQueue}
          />
        ) : (
          <>
            {clientStage === 'hero' && (
              <Hero
                onStartTriage={handleStartAssessment}
                onExploreTreatments={handleExploreTreatments}
              />
            )}

            {clientStage === 'wizard' && (
              <TriageWizard
                currentStepIndex={stepIndex}
                answers={answers}
                onUpdateAnswers={handleUpdateAnswers}
                onNext={() => {
                  setStepIndex((i) => Math.min(5, i + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onBack={() => {
                  if (stepIndex === 0) {
                    setClientStage('hero');
                  } else {
                    setStepIndex((i) => Math.max(0, i - 1));
                  }
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onSubmit={handleSubmitWizard}
              />
            )}

            {clientStage === 'results' && result && (
              <ResultsView
                result={result}
                onReserveClick={() => setBookingOpen(true)}
                onCopyShareLink={handleCopyShareLink}
                shareCopied={shareCopied}
                onRetake={handleReset}
              />
            )}
          </>
        )}
      </main>

      {result && (
        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          input={answers}
          result={result}
          onCreateLead={handleCreateLead}
        />
      )}

      <ArchitectureModal
        isOpen={architectureOpen}
        onClose={() => setArchitectureOpen(false)}
      />

      <Footer
        activeView={activeView}
        onOpenStaffPortal={navigateToStaff}
        onReturnClient={() => navigateToClient('hero')}
      />
    </div>
  );
}

export default App;
