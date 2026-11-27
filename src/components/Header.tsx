import { BookOpen, BriefcaseMedical, RotateCcw, Sparkles } from 'lucide-react';

export type ActiveWorkspaceView = 'client' | 'sales';

interface HeaderProps {
  activeView: ActiveWorkspaceView;
  onSwitchView: (view: ActiveWorkspaceView) => void;
  leadCount: number;
  newLeadCount: number;
  showReset: boolean;
  onReset: () => void;
  onOpenArchitecture: () => void;
}

export function Header({
  activeView,
  onSwitchView,
  leadCount,
  newLeadCount,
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
            onSwitchView('client');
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
              Clinical Triage & Sales Handoff
            </span>
          </div>
        </button>

        <nav className="flex items-center gap-2" aria-label="Workspace mode">
          <div className="inline-flex rounded-full bg-white border border-glow-border p-1 shadow-xs">
            <button
              type="button"
              onClick={() => onSwitchView('client')}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeView === 'client'
                  ? 'bg-glow-charcoal text-white shadow-sm'
                  : 'text-glow-muted hover:text-glow-charcoal'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Client Intake</span>
            </button>
            <button
              type="button"
              onClick={() => onSwitchView('sales')}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeView === 'sales'
                  ? 'bg-glow-charcoal text-white shadow-sm'
                  : 'text-glow-muted hover:text-glow-charcoal'
              }`}
            >
              <BriefcaseMedical className="w-3.5 h-3.5" />
              <span>Sales Console</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                  activeView === 'sales'
                    ? 'bg-glow-gold text-glow-charcoal'
                    : newLeadCount > 0
                      ? 'bg-glow-sageLight text-glow-sage'
                      : 'bg-glow-sand/60 text-glow-charcoal'
                }`}
              >
                {leadCount}
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenArchitecture}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-glow-border bg-white text-xs font-medium text-glow-muted hover:text-glow-charcoal hover:border-glow-gold transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 text-glow-goldDark" />
            <span>How Rules Work</span>
          </button>

          {showReset && activeView === 'client' && (
            <button
              type="button"
              onClick={onReset}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-glow-border bg-white text-xs font-medium text-glow-muted hover:text-glow-charcoal hover:bg-glow-sand/30 transition-colors"
              title="Start assessment over"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
