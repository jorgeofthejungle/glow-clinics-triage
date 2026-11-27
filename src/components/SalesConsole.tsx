import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Code2,
  Copy,
  MessageSquareQuote,
  RefreshCw,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import { formatBriefAsMarkdown, formatLeadAsCrmPayload } from '../engine/crmExport';
import type { LeadRecord, LeadStatus } from '../engine/types';

interface SalesConsoleProps {
  leads: LeadRecord[];
  onUpdateStatus: (id: string, status: LeadStatus) => void;
  onResetDemoQueue: () => void;
}

type QueueFilter = 'all' | 'ready' | 'review';

export function SalesConsole({
  leads,
  onUpdateStatus,
  onResetDemoQueue,
}: SalesConsoleProps) {
  const [selectedId, setSelectedId] = useState<string>(leads[0]?.id ?? '');
  const [filter, setFilter] = useState<QueueFilter>('all');
  const [copiedMode, setCopiedMode] = useState<'markdown' | 'json' | null>(null);
  const [showJsonPreview, setShowJsonPreview] = useState(false);

  const filteredLeads = useMemo(() => {
    if (filter === 'review') {
      return leads.filter(
        (l) => l.result.eligibilityStatus === 'physician_review_required' || l.result.blockedTreatments.length > 0
      );
    }
    if (filter === 'ready') {
      return leads.filter((l) => l.result.eligibilityStatus === 'primary_fit');
    }
    return leads;
  }, [leads, filter]);

  const activeLead =
    filteredLeads.find((l) => l.id === selectedId) ?? filteredLeads[0] ?? leads[0];

  const handleCopy = async (mode: 'markdown' | 'json') => {
    if (!activeLead) return;
    const content =
      mode === 'markdown'
        ? formatBriefAsMarkdown(activeLead)
        : JSON.stringify(formatLeadAsCrmPayload(activeLead), null, 2);
    await navigator.clipboard.writeText(content);
    setCopiedMode(mode);
    setTimeout(() => setCopiedMode(null), 2000);
  };

  const reviewCount = leads.filter(
    (l) => l.result.blockedTreatments.length > 0
  ).length;
  const readyCount = leads.filter(
    (l) => l.result.eligibilityStatus === 'primary_fit'
  ).length;

  return (
    <div className="max-w-6xl mx-auto py-8 sm:py-10 px-4 sm:px-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-[11px] uppercase tracking-widest font-bold text-glow-goldDark block mb-1">
            Agency Sales Operations View
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl text-glow-charcoal font-medium">
            Pre-Consultation Sales Handoff Console
          </h1>
          <p className="text-xs sm:text-sm text-glow-muted mt-1">
            Every lead arrives with 6 structured questions answered, contraindications screened,
            and a copy-ready call brief.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetDemoQueue}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-glow-border bg-white text-xs font-medium text-glow-muted hover:text-glow-charcoal self-start md:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Demo Queue</span>
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="p-4 rounded-2xl bg-white border border-glow-border">
          <span className="text-[11px] uppercase tracking-wider font-semibold text-glow-muted block">
            Queued Leads
          </span>
          <span className="font-serif text-2xl font-bold text-glow-charcoal">
            {leads.length}
          </span>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-glow-border">
          <span className="text-[11px] uppercase tracking-wider font-semibold text-glow-muted block">
            Direct Primary Fit
          </span>
          <span className="font-serif text-2xl font-bold text-glow-sage">{readyCount}</span>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-glow-border">
          <span className="text-[11px] uppercase tracking-wider font-semibold text-glow-muted block">
            Safety Gated Leads
          </span>
          <span className="font-serif text-2xl font-bold text-amber-700">{reviewCount}</span>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-glow-border">
          <span className="text-[11px] uppercase tracking-wider font-semibold text-glow-muted block">
            Pre-Answered Fields
          </span>
          <span className="font-serif text-2xl font-bold text-glow-charcoal">6 / 6</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center gap-1.5 bg-white p-1.5 rounded-full border border-glow-border">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'ready', label: 'Primary Fit' },
                { id: 'review', label: 'Safety Gated' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`flex-1 py-1.5 px-2.5 rounded-full text-xs font-semibold transition-colors ${
                  filter === tab.id
                    ? 'bg-glow-charcoal text-white'
                    : 'text-glow-muted hover:text-glow-charcoal'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {filteredLeads.map((lead) => {
              const isSelected = activeLead?.id === lead.id;
              return (
                <button
                  key={lead.id}
                  type="button"
                  onClick={() => setSelectedId(lead.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    isSelected
                      ? 'bg-white border-glow-gold ring-1 ring-glow-gold shadow-luxury'
                      : 'bg-white/80 border-glow-border hover:border-glow-gold/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-semibold text-sm text-glow-charcoal">
                      {lead.clientName}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-glow-sand/50 text-glow-charcoal">
                      {lead.status}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-glow-goldDark mb-1">
                    {lead.result.salesBrief.primaryRecommended}
                  </div>
                  <div className="text-[11px] text-glow-muted flex items-center justify-between">
                    <span>
                      {lead.appointmentDate} | {lead.appointmentTime}
                    </span>
                    {lead.result.blockedTreatments.length > 0 && (
                      <span className="text-amber-700 font-semibold">Safety Gate</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {activeLead && (
          <div className="lg:col-span-8 bg-white rounded-3xl border border-glow-border shadow-luxury overflow-hidden">
            <div className="bg-glow-charcoal text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-glow-gold font-semibold block">
                  {activeLead.result.salesBrief.clientProfile}
                </span>
                <h2 className="font-serif text-2xl font-medium">{activeLead.clientName}</h2>
                <p className="text-xs text-zinc-300 mt-0.5">
                  {activeLead.clientEmail} | {activeLead.clientPhone} | Requested:{' '}
                  {activeLead.appointmentDate} at {activeLead.appointmentTime}
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                {(['new', 'reviewed', 'booked'] as const).map((statusOption) => (
                  <button
                    key={statusOption}
                    type="button"
                    onClick={() => onUpdateStatus(activeLead.id, statusOption)}
                    className={`px-3 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-bold transition-colors ${
                      activeLead.status === statusOption
                        ? 'bg-glow-gold text-glow-charcoal'
                        : 'bg-zinc-800 text-zinc-300 hover:text-white'
                    }`}
                  >
                    {statusOption}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 space-y-5 text-xs sm:text-sm">
              {activeLead.result.blockedTreatments.length > 0 && (
                <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-200">
                  <div className="flex items-center gap-2 font-semibold text-amber-950 text-xs mb-2">
                    <ShieldAlert className="w-4 h-4 text-amber-700" />
                    <span>Automated Safety Exclusions (Do Not Pitch These on Call)</span>
                  </div>
                  <ul className="space-y-1 text-xs text-amber-900">
                    {activeLead.result.blockedTreatments.map((b) => (
                      <li key={b.treatmentId}>
                        <strong>{b.treatmentName}</strong> ({b.ruleId}): {b.reason}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="p-4 rounded-2xl bg-glow-goldLight/40 border border-glow-gold/40">
                <div className="flex items-center gap-2 font-semibold text-glow-charcoal text-xs mb-1.5">
                  <MessageSquareQuote className="w-4 h-4 text-glow-goldDark" />
                  <span>Recommended Rep Opening Script (Skip Repetitive Discovery)</span>
                </div>
                <p className="font-serif italic text-sm text-glow-charcoal leading-relaxed">
                  &ldquo;{activeLead.result.salesBrief.openingHook}&rdquo;
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-glow-bg border border-glow-border">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-glow-muted block mb-2">
                    Pre-Answered Intake Summary
                  </span>
                  <ul className="space-y-1.5 text-xs text-glow-charcoal">
                    {activeLead.result.salesBrief.discoverySummary.map((line, i) => (
                      <li key={i}>• {line}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-glow-bg border border-glow-border">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-glow-muted block mb-2">
                    Clinician Confirmations Before Room Entry
                  </span>
                  <ul className="space-y-1.5 text-xs text-glow-charcoal">
                    {activeLead.result.salesBrief.practitionerConfirmations.map((line, i) => (
                      <li key={i}>• {line}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl border border-glow-border">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-glow-charcoal mb-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    <span>Primary Objection Risk</span>
                  </div>
                  <p className="text-xs text-glow-muted leading-relaxed">
                    {activeLead.result.salesBrief.primaryObjectionRisk}
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-glow-border">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-glow-charcoal mb-1">
                    <TrendingUp className="w-3.5 h-3.5 text-glow-sage" />
                    <span>Relevant Clinical Add-On</span>
                  </div>
                  <p className="text-xs text-glow-charcoal font-medium">
                    {activeLead.result.salesBrief.suggestedAddonUpsell ??
                      'Hold add-ons pending physician clearance.'}
                  </p>
                </div>
              </div>

              <div>
                <span className="text-[11px] uppercase tracking-wider font-bold text-glow-muted block mb-1.5">
                  Client Verbatim Notes &amp; Rule IDs
                </span>
                <div className="p-3.5 rounded-xl bg-glow-bg border border-glow-border text-xs text-glow-charcoal space-y-1.5">
                  <p className="italic">&ldquo;{activeLead.result.salesBrief.patientNoteVerbatim}&rdquo;</p>
                  <p className="font-mono text-[11px] text-glow-muted">
                    Rules Fired: {activeLead.result.salesBrief.ruleIdsFired.join(', ')}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-glow-border flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopy('markdown')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-glow-charcoal text-white text-xs font-semibold hover:bg-glow-goldDark transition-colors"
                >
                  {copiedMode === 'markdown' ? (
                    <Check className="w-3.5 h-3.5 text-glow-gold" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {copiedMode === 'markdown' ? 'Copied Markdown' : 'Copy Markdown Brief'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy('json')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-glow-border bg-white text-xs font-semibold text-glow-charcoal hover:border-glow-gold transition-colors"
                >
                  {copiedMode === 'json' ? (
                    <Check className="w-3.5 h-3.5 text-glow-sage" />
                  ) : (
                    <Code2 className="w-3.5 h-3.5 text-glow-goldDark" />
                  )}
                  <span>
                    {copiedMode === 'json' ? 'Copied CRM JSON' : 'Copy CRM Webhook JSON'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowJsonPreview((prev) => !prev)}
                  className="text-xs font-medium text-glow-muted hover:text-glow-charcoal underline ml-auto"
                >
                  {showJsonPreview ? 'Hide JSON Payload' : 'Inspect Webhook Payload'}
                </button>
              </div>

              {showJsonPreview && (
                <pre className="p-4 rounded-2xl bg-glow-charcoal text-zinc-100 text-[11px] overflow-x-auto leading-relaxed">
                  {JSON.stringify(formatLeadAsCrmPayload(activeLead), null, 2)}
                </pre>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
