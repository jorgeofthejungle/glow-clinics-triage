import type { LeadRecord } from './types';

export function formatBriefAsMarkdown(lead: LeadRecord): string {
  const { result } = lead;
  const { salesBrief } = result;

  const lines: string[] = [
    `# Glow Clinics Consultation Brief: ${lead.clientName}`,
    `- **Status**: ${lead.status.toUpperCase()} (${salesBrief.eligibilityLabel})`,
    `- **Requested Slot**: ${lead.appointmentDate} at ${lead.appointmentTime}`,
    `- **Contact**: ${lead.clientEmail} | ${lead.clientPhone}`,
    `- **Primary Recommendation**: ${salesBrief.primaryRecommended}`,
    salesBrief.secondaryRecommended
      ? `- **Phase 2 Follow-Up**: ${salesBrief.secondaryRecommended}`
      : '- **Phase 2 Follow-Up**: None (filtered by clinical screening)',
    '',
    '## Pre-Answered Discovery',
    ...salesBrief.discoverySummary.map((item) => `- ${item}`),
    '',
    '## Recommended Call Opener',
    `> "${salesBrief.openingHook}"`,
    '',
    '## Primary Objection Risk',
    `- ${salesBrief.primaryObjectionRisk}`,
  ];

  if (salesBrief.blockedSummary.length > 0) {
    lines.push('', '## Safety Exclusions', ...salesBrief.blockedSummary.map((b) => `- ${b}`));
  }

  if (salesBrief.flags.length > 0) {
    lines.push('', '## Clinical Flags', ...salesBrief.flags.map((f) => `- ${f}`));
  }

  lines.push(
    '',
    '## Practitioner Confirmations',
    ...salesBrief.practitionerConfirmations.map((c) => `- [ ] ${c}`),
    '',
    `## Verbatim Client Notes`,
    `> "${salesBrief.patientNoteVerbatim}"`,
    '',
    `Rules Fired: ${salesBrief.ruleIdsFired.join(', ')}`
  );

  return lines.join('\n');
}

export function formatLeadAsCrmPayload(lead: LeadRecord): Record<string, unknown> {
  return {
    schemaVersion: '2026-01',
    source: 'glow-clinics-deterministic-triage',
    engineVersion: lead.result.engineVersion,
    leadId: lead.id,
    createdAt: lead.createdAt,
    status: lead.status,
    contact: {
      name: lead.clientName,
      email: lead.clientEmail,
      phone: lead.clientPhone,
    },
    appointment: {
      dateLabel: lead.appointmentDate,
      timeSlot: lead.appointmentTime,
      shareTriageWithClinician: lead.includeTriageNotes,
    },
    intake: lead.input,
    triageOutcome: {
      eligibilityStatus: lead.result.eligibilityStatus,
      primaryTreatment: lead.result.primaryTreatment?.id ?? null,
      secondaryTreatment: lead.result.secondaryTreatment?.id ?? null,
      blockedTreatments: lead.result.blockedTreatments,
      ruleIdsFired: lead.result.salesBrief.ruleIdsFired,
      clinicalFlags: lead.result.clinicalFlags,
    },
    salesHandoff: {
      openingHook: lead.result.salesBrief.openingHook,
      primaryObjectionRisk: lead.result.salesBrief.primaryObjectionRisk,
      suggestedAddonUpsell: lead.result.salesBrief.suggestedAddonUpsell,
    },
  };
}
