import { ArrowLeft, BookOpen, RotateCcw, Sparkles } from 'lucide-react';

export type ActiveWorkspaceView = 'client' | 'sales';

interface HeaderProps {
  activeView: ActiveWorkspaceView;
  onNavigateClient: () => void;
  onStartAssessment: () => void;
  onExploreTreatments: () => void;
  showReset: boolean;
  onReset: () => void;
  onOpenArchitecture: () => void;
}

export function Header({
  activeView,
  onNavigateClient,
  onStartAssessment,
  onExploreTreatments,
  showReset,
  onReset,
  onOpenArchitecture,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-glow-bg/90 backdrop-blur-md border-b border-glow-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            onNavigateClient();
            onReset();
          }}
          className="flex items-center gap-2.5 text-left group"
        >
          <span className="w-8 h-8 rounded-xl bg-glow-charcoal text-glow-gold flex items-center justify-center font-serif font-bold text-base shadow-sm group-hover:bg-glow-goldDark group-hover:text-white transition-colors">
            G
          </span>
          <div>
            <span className="font-serif text-base sm:text-lg tracking-widest uppercase font-bold text-glow-charcoal block leading-none">
              GLOW CLINICS
            </span>
            <span className="text-[10px] uppercase tracking-wider text-glow-muted font-medium">
              {activeView === 'sales' ? 'Clinic Staff Portal' : 'Aesthetic Medicine'}
            </span>
          </div>
        </button>

        {activeView === 'sales' ? (
          <nav className="flex items-center gap-2" aria-label="Staff navigation">
            <button
              type="button"
              onClick={onOpenArchitecture}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-glow-border bg-white text-xs font-medium text-glow-muted hover:text-glow-charcoal hover:border-glow-gold transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-glow-goldDark" />
              <span>Rule Architecture</span>
            </button>
            <button
              type="button"
              onClick={onNavigateClient}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-glow-charcoal text-white text-xs font-semibold hover:bg-glow-goldDark transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Client Site</span>
            </button>
          </nav>
        ) : (
          <nav className="flex items-center gap-2 sm:gap-3" aria-label="Client navigation">
            <button
              type="button"
              onClick={onExploreTreatments}
              className="hidden sm:inline-flex px-3 py-1.5 text-xs font-medium text-glow-muted hover:text-glow-charcoal transition-colors"
            >
              Treatments
            </button>

            {showReset ? (
              <button
                type="button"
                onClick={onReset}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-glow-border bg-white text-xs font-medium text-glow-muted hover:text-glow-charcoal hover:bg-glow-sand/30 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Start Over</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onStartAssessment}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-glow-charcoal text-white text-xs font-semibold hover:bg-glow-goldDark transition-colors shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-glow-gold" />
                <span>Start Assessment</span>
              </button>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
