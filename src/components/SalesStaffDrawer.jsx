import React, { useState } from "react";
import { 
  X, 
  UserCheck, 
  Copy, 
  Check, 
  AlertTriangle, 
  Sparkles, 
  MessageSquare, 
  PhoneCall, 
  TrendingUp, 
  ShieldAlert,
  Clock,
  Layers
} from "lucide-react";

export default function SalesStaffDrawer({ isOpen, onClose, salesBrief }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !salesBrief) return null;

  const handleCopy = () => {
    const briefText = `
=== GLOW CLINICS - INTERNAL SALES CONSULTATION BRIEF ===
Client Profile: ${salesBrief.clientProfile}
Primary Concern: ${salesBrief.primaryConcernDisplay}
Downtime Tolerance: ${salesBrief.downtimeToleranceDisplay}
Timeline Urgency: ${salesBrief.timelineDisplay}
Primary Treatment Recommended: ${salesBrief.primaryRecommended}
Secondary Treatment Recommended: ${salesBrief.secondaryRecommended}
Match Confidence: ${salesBrief.matchScore}

CLIENT NOTES (VERBATIM):
"${salesBrief.patientNoteVerbatim}"

CLINICAL FLAGS:
${salesBrief.flags.length > 0 ? salesBrief.flags.map(f => `- ${f}`).join("\n") : "- None flagged"}

SUGGESTED CALL OPENING:
${salesBrief.salesTalkingPoints[0]}

PRIMARY OBJECTION RISK:
${salesBrief.primaryObjectionRisk}

RECOMMENDED UPSELL / PAIRING:
${salesBrief.suggestedAddonUpsell}
========================================================
`.trim();

    navigator.clipboard.writeText(briefText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-glow-charcoal/50 backdrop-blur-xs animate-fade-in">
      <div 
        className="w-full max-w-xl bg-white h-full overflow-y-auto shadow-2xl border-l border-glow-border flex flex-col animate-slide-up"
        style={{ animationDuration: '0.3s' }}
      >
        
        {/* Drawer Header */}
        <div className="p-6 bg-glow-charcoal text-white flex items-center justify-between sticky top-0 z-20 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-glow-sage flex items-center justify-center text-white">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-wider font-semibold text-glow-gold">
                  Internal Staff Portal
                </span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-mono font-medium">
                  Active Triage Record
                </span>
              </div>
              <h3 className="font-serif text-lg font-medium text-white">
                5-Minute Pre-Call Consultation Brief
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Business Value Sub-bar */}
        <div className="bg-emerald-50 px-6 py-2.5 border-b border-emerald-100 flex items-center justify-between text-xs text-emerald-900">
          <span className="font-medium flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            Estimated Sales Call Time Saved: <strong>5m 15s</strong>
          </span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 hover:text-emerald-900 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy CRM Markdown</span>
              </>
            )}
          </button>
        </div>

        {/* Brief Body */}
        <div className="p-6 space-y-6 flex-1 text-glow-charcoal">
          
          {/* Quick Profile Summary */}
          <div className="p-4 rounded-2xl bg-glow-sand/30 border border-glow-border space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider font-bold text-glow-muted">
                Patient Triage Archetype
              </span>
              <span className="text-xs font-bold text-glow-sage bg-glow-sageLight px-2.5 py-0.5 rounded-full">
                {salesBrief.matchScore}
              </span>
            </div>
            <p className="font-serif text-base font-semibold text-glow-charcoal">
              {salesBrief.clientProfile}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-glow-border text-xs">
              <div>
                <span className="text-glow-muted block">Primary Need:</span>
                <span className="font-medium text-glow-charcoal">{salesBrief.primaryConcernDisplay}</span>
              </div>
              <div>
                <span className="text-glow-muted block">Downtime Constraint:</span>
                <span className="font-medium text-glow-charcoal">{salesBrief.downtimeToleranceDisplay}</span>
              </div>
              <div>
                <span className="text-glow-muted block">Timeline Context:</span>
                <span className="font-medium text-glow-charcoal">{salesBrief.timelineDisplay}</span>
              </div>
              <div>
                <span className="text-glow-muted block">Matched Modality:</span>
                <span className="font-semibold text-glow-goldDark">{salesBrief.primaryRecommended}</span>
              </div>
            </div>
          </div>

          {/* Clinical Flags & Safety Watch-outs */}
          {salesBrief.flags.length > 0 && (
            <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200">
              <div className="flex items-center gap-2 text-amber-900 font-semibold text-xs mb-2">
                <ShieldAlert className="w-4 h-4 text-amber-700" />
                <span>Clinical Flags For Practitioner Attention</span>
              </div>
              <ul className="space-y-1.5 text-xs text-amber-800">
                {salesBrief.flags.map((flag, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="font-bold">•</span>
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Client Verbatim Note */}
          <div>
            <span className="text-xs uppercase tracking-wider font-bold text-glow-muted block mb-1.5">
              Client Free-Form Intake Note (Verbatim)
            </span>
            <div className="p-3.5 rounded-xl bg-glow-bg border border-glow-border text-xs italic text-glow-charcoal leading-relaxed">
              "{salesBrief.patientNoteVerbatim}"
            </div>
          </div>

          {/* Recommended Sales Rep Opening Script */}
          <div className="p-5 rounded-2xl bg-glow-goldLight/40 border border-glow-gold/40">
            <div className="flex items-center gap-2 text-glow-charcoal font-semibold text-xs mb-2">
              <PhoneCall className="w-4 h-4 text-glow-goldDark" />
              <span>Recommended Sales Rep Opening Hook (Skip 5m Discovery)</span>
            </div>
            <p className="text-xs sm:text-sm text-glow-charcoal leading-relaxed font-serif italic mb-3">
              {salesBrief.salesTalkingPoints[0]}
            </p>
            <div className="space-y-1.5 text-xs text-glow-muted pt-2 border-t border-glow-gold/30">
              {salesBrief.salesTalkingPoints.slice(1).map((pt, idx) => (
                <div key={idx} className="flex items-start gap-1.5">
                  <span className="text-glow-goldDark font-bold">→</span>
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Objection Risk & Revenue Expansion */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl border border-glow-border bg-white shadow-xs">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-glow-charcoal mb-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                <span>Primary Objection Risk</span>
              </div>
              <p className="text-xs text-glow-muted leading-relaxed">
                {salesBrief.primaryObjectionRisk}
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-glow-border bg-white shadow-xs">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-glow-charcoal mb-1">
                <TrendingUp className="w-3.5 h-3.5 text-glow-sage" />
                <span>Suggested Clinical Upsell</span>
              </div>
              <p className="text-xs text-glow-charcoal font-medium leading-relaxed">
                {salesBrief.suggestedAddonUpsell}
              </p>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-glow-border bg-glow-sand/20 flex items-center justify-between">
          <span className="text-[11px] text-glow-muted">
            Auto-generated by Glow Triage Heuristic Engine v1.0
          </span>
          <button
            onClick={handleCopy}
            className="px-4 py-2 rounded-full bg-glow-charcoal text-white text-xs font-semibold hover:bg-glow-goldDark transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Brief</span>
          </button>
        </div>

      </div>
    </div>
  );
}
