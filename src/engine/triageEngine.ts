import { TREATMENT_CATALOG } from './catalog';
import type {
  BlockedTreatment,
  ContraindicationId,
  DowntimeTolerance,
  EligibilityStatus,
  PrimaryConcern,
  RuleTrace,
  SalesBrief,
  TimelineUrgency,
  TreatmentId,
  TreatmentProtocol,
  TriageInput,
  TriageResult,
} from './types';

export const ENGINE_VERSION = '2.0.0-deterministic';

interface NoteSignals {
  inferredContraindications: ContraindicationId[];
  escalateToImminentEvent: boolean;
  mentionsEventWithoutNearDate: boolean;
  sensitiveBarrier: boolean;
  procedureAnxiety: boolean;
  mentionsLines: boolean;
  mentionsTexture: boolean;
  detectedLabels: string[];
}

const CONCERN_LABELS: Record<PrimaryConcern, string> = {
  glow_pores: 'Dullness, Congestion & Instant Radiance',
  wrinkles_lines: 'Expression Lines & Dynamic Wrinkles',
  texture_scars: 'Acne Scars, Deep Texture & Skin Laxity',
  preventative_maintenance: 'Preventative Anti-Aging & Balanced Refinement',
};

const DOWNTIME_LABELS: Record<DowntimeTolerance, string> = {
  zero_downtime: 'Zero Downtime (Event-ready immediately)',
  minimal_downtime: 'Minimal Downtime (Under 24 hours)',
  moderate_downtime: 'Moderate Downtime (2 to 3 days)',
};

const TIMELINE_LABELS: Record<TimelineUrgency, string> = {
  imminent_event: 'Imminent Event (Within 7-10 days)',
  near_future: 'Near Future (2-4 weeks)',
  ongoing_wellness: 'Ongoing Skin Health Routine',
};

const CONTRAINDICATION_LABELS: Record<ContraindicationId, string> = {
  pregnancy_nursing: 'Pregnancy or breastfeeding',
  pacemaker_metal_implant: 'Pacemaker or facial electrical implant',
  recent_isotretinoin: 'Recent oral isotretinoin (Accutane)',
  active_skin_infection: 'Active cold sore, open lesion, or skin infection',
  neuromuscular_disorder: 'Neuromuscular disorder',
};

export function parsePersonalNotes(rawNotes: string): NoteSignals {
  const text = rawNotes.trim();
  const lower = text.toLowerCase();

  const inferredContraindications: ContraindicationId[] = [];
  const detectedLabels: string[] = [];

  if (!lower) {
    return {
      inferredContraindications,
      escalateToImminentEvent: false,
      mentionsEventWithoutNearDate: false,
      sensitiveBarrier: false,
      procedureAnxiety: false,
      mentionsLines: false,
      mentionsTexture: false,
      detectedLabels,
    };
  }

  const hasEventWord =
    /\b(wedding|bridal|gala|photoshoot|photo shoot|reunion|party|event|trip|red carpet|engagement)\b/.test(
      lower
    );
  const hasImminentTiming =
    /\b(tomorrow|tonight|this week|next week|this weekend|friday|saturday|sunday|soon|[1-9]\s*days?|10\s*days?|1\s*week)\b/.test(
      lower
    );

  const escalateToImminentEvent = hasEventWord && hasImminentTiming;
  const mentionsEventWithoutNearDate = hasEventWord && !hasImminentTiming;

  if (escalateToImminentEvent) {
    detectedLabels.push('Near-term event detected in intake notes');
  } else if (mentionsEventWithoutNearDate) {
    detectedLabels.push('Upcoming event mentioned (confirm exact date on call)');
  }

  if (/\b(pregnan\w*|expecting|breastfeed\w*|nursing)\b/.test(lower)) {
    inferredContraindications.push('pregnancy_nursing');
    detectedLabels.push('Pregnancy or nursing mentioned in notes');
  }
  if (/\b(pacemaker|defibrillator|electrical implant|metal implant)\b/.test(lower)) {
    inferredContraindications.push('pacemaker_metal_implant');
    detectedLabels.push('Electrical or metal implant mentioned in notes');
  }
  if (/\b(accutane|isotretinoin|roaccutane)\b/.test(lower)) {
    inferredContraindications.push('recent_isotretinoin');
    detectedLabels.push('Isotretinoin history mentioned in notes');
  }
  if (
    /\b(open lesion|cold sore|herpes|active infection|open wound|infected|severe cystic)\b/.test(
      lower
    )
  ) {
    inferredContraindications.push('active_skin_infection');
    detectedLabels.push('Active lesion or infection cue in notes');
  }
  if (/\b(myasthenia|lambert[- ]eaton|neuromuscular)\b/.test(lower)) {
    inferredContraindications.push('neuromuscular_disorder');
    detectedLabels.push('Neuromuscular condition mentioned in notes');
  }

  const sensitiveBarrier = /\b(sensit\w*|rosacea|redness|eczema|dry\w*|reactive)\b/.test(lower);
  if (sensitiveBarrier) {
    detectedLabels.push('Sensitive or dry skin barrier cue');
  }

  const procedureAnxiety = /\b(nervous|scared|anxious|anxiety|afraid|needle\w*|pain)\b/.test(
    lower
  );
  if (procedureAnxiety) {
    detectedLabels.push('Needle or procedure apprehension cue');
  }

  const mentionsLines = /\b(forehead|11s|frown|crow'?s?\s*feet|wrinkle\w*)\b/.test(lower);
  const mentionsTexture = /\b(scar\w*|pore\w*|texture|laxity|sag\w*)\b/.test(lower);

  return {
    inferredContraindications,
    escalateToImminentEvent,
    mentionsEventWithoutNearDate,
    sensitiveBarrier,
    procedureAnxiety,
    mentionsLines,
    mentionsTexture,
    detectedLabels,
  };
}

function addBlocked(
  blockedMap: Map<TreatmentId, BlockedTreatment>,
  treatmentId: TreatmentId,
  reason: string,
  ruleId: string
): void {
  if (!blockedMap.has(treatmentId)) {
    blockedMap.set(treatmentId, {
      treatmentId,
      treatmentName: TREATMENT_CATALOG[treatmentId].shortName,
      reason,
      ruleId,
    });
  }
}

function buildSalesBrief(params: {
  input: TriageInput;
  effectiveTimeline: TimelineUrgency;
  eligibilityStatus: EligibilityStatus;
  fitLabel: string;
  primary: TreatmentProtocol | null;
  secondary: TreatmentProtocol | null;
  blockedTreatments: BlockedTreatment[];
  ruleTrace: RuleTrace[];
  flags: string[];
  noteSignals: NoteSignals;
}): SalesBrief {
  const {
    input,
    effectiveTimeline,
    eligibilityStatus,
    fitLabel,
    primary,
    secondary,
    blockedTreatments,
    ruleTrace,
    flags,
    noteSignals,
  } = params;

  const expTag =
    input.experienceLevel === 'first_time'
      ? 'First-Time Med-Spa Guest'
      : input.experienceLevel === 'moderate_experience'
        ? 'Moderate Aesthetic Experience'
        : 'Experienced Aesthetic Patient';

  const focusTag =
    effectiveTimeline === 'imminent_event' ? 'Time-Critical Event' : 'Planned Care';

  let openingHook = `Hi! I reviewed your Glow Clinics clinical pre-screen for ${CONCERN_LABELS[input.primaryConcern].toLowerCase()}. Everything is pre-mapped so we can skip basic intake and tailor your plan directly.`;

  if (eligibilityStatus === 'physician_review_required') {
    openingHook =
      'Thank you for sharing your safety notes ahead of time. Before scheduling an active aesthetic procedure, our clinical director will review your skin barrier status so we keep you completely safe.';
  } else if (effectiveTimeline === 'imminent_event') {
    openingHook =
      'I see you have an event coming up soon! We automatically filtered out downtime-heavy treatments so you only see options that leave you photo-ready immediately.';
  } else if (input.experienceLevel === 'first_time') {
    openingHook =
      'Welcome to Glow Clinics! Since this may be your first medical aesthetics visit, our priority is walking you through comfort, expectations, and zero-pressure pacing.';
  }

  let primaryObjectionRisk = 'Fear of looking overdone or uncertain about treatment longevity.';
  if (eligibilityStatus === 'physician_review_required') {
    primaryObjectionRisk = 'Frustration over delaying treatment until active skin symptoms resolve.';
  } else if (effectiveTimeline === 'imminent_event') {
    primaryObjectionRisk = 'Concern about redness, bruising, or flaking right before the event.';
  } else if (input.experienceLevel === 'first_time') {
    primaryObjectionRisk = 'Procedure anxiety, discomfort concerns, or fear of looking artificial.';
  } else if (primary?.id === 'morpheus8') {
    primaryObjectionRisk = 'Recovery weekend planning and multi-session investment commitment.';
  }

  const practitionerConfirmations: string[] = [
    `Confirm ${DOWNTIME_LABELS[input.downtimeTolerance].toLowerCase()} fits client's calendar.`,
  ];

  if (noteSignals.mentionsEventWithoutNearDate) {
    practitionerConfirmations.push('Ask for the exact date of the upcoming event mentioned in notes.');
  }
  if (input.contraindications.length > 0 || noteSignals.inferredContraindications.length > 0) {
    practitionerConfirmations.push(
      'Verify disclosed medical screening items in chart before treatment room entry.'
    );
  }
  if (primary?.id === 'botox') {
    practitionerConfirmations.push('Confirm no aspirin/blood-thinner sensitivity or recent facial trauma.');
  }
  if (primary?.id === 'morpheus8') {
    practitionerConfirmations.push('Confirm no recent sunburn and 45-minute topical numbing window.');
  }

  const discoverySummary = [
    `Primary goal: ${CONCERN_LABELS[input.primaryConcern]}`,
    `Recovery limit: ${DOWNTIME_LABELS[input.downtimeTolerance]}`,
    `Timeline: ${TIMELINE_LABELS[effectiveTimeline]}${
      effectiveTimeline !== input.timelineUrgency ? ' (escalated from intake notes)' : ''
    }`,
    `Experience: ${expTag}`,
  ];

  return {
    clientProfile: `${expTag} | ${focusTag}`,
    eligibilityLabel: fitLabel,
    primaryConcernDisplay: CONCERN_LABELS[input.primaryConcern],
    downtimeToleranceDisplay: DOWNTIME_LABELS[input.downtimeTolerance],
    timelineDisplay: TIMELINE_LABELS[effectiveTimeline],
    primaryRecommended: primary ? primary.name : 'Physician Clearance Consultation Only',
    secondaryRecommended: secondary ? secondary.name : null,
    blockedSummary: blockedTreatments.map((b) => `${b.treatmentName}: ${b.reason}`),
    ruleIdsFired: ruleTrace.map((r) => r.ruleId),
    flags,
    patientNoteVerbatim: input.personalNotes.trim() || 'None provided by client.',
    openingHook,
    discoverySummary,
    practitionerConfirmations,
    primaryObjectionRisk,
    suggestedAddonUpsell: primary
      ? `${primary.complementaryAddon.name} (${primary.complementaryAddon.price})`
      : null,
  };
}

export function evaluateTriage(input: TriageInput): TriageResult {
  const ruleTrace: RuleTrace[] = [];
  const clinicalFlags: string[] = [];
  const hardBlocked = new Map<TreatmentId, BlockedTreatment>();

  // Stage 1: Parse free-form personal notes deterministically
  const noteSignals = parsePersonalNotes(input.personalNotes);

  if (noteSignals.escalateToImminentEvent) {
    ruleTrace.push({
      ruleId: 'RULE-NOTE-EVENT-ESCALATE',
      stage: 'note_parser',
      outcome: 'overridden',
      summary: 'Near-term event detected in personal notes',
      detail:
        'Free-form note references an upcoming event within days, escalating timeline safety to Imminent Event.',
    });
  } else if (noteSignals.mentionsEventWithoutNearDate) {
    clinicalFlags.push(
      'Client mentioned an upcoming event in notes; confirm exact event date before booking.'
    );
    ruleTrace.push({
      ruleId: 'FLAG-NOTE-EVENT-DATE',
      stage: 'note_parser',
      outcome: 'flagged',
      summary: 'Event mentioned without specific timeframe',
      detail: 'Flagged for sales rep to verify exact event date before finalizing modality.',
    });
  }

  if (noteSignals.sensitiveBarrier) {
    clinicalFlags.push(
      'Reactive, dry, or sensitive skin barrier noted; prioritize gentle soothing formulations.'
    );
    ruleTrace.push({
      ruleId: 'FLAG-SENSITIVE-SKIN',
      stage: 'note_parser',
      outcome: 'flagged',
      summary: 'Sensitive or dry skin barrier signal',
      detail: 'Aesthetician should select barrier-repair serums and avoid aggressive exfoliation.',
    });
  }

  if (noteSignals.procedureAnxiety) {
    clinicalFlags.push(
      'Needle or procedure apprehension noted; allocate extra pre-procedure reassurance.'
    );
    ruleTrace.push({
      ruleId: 'FLAG-PROCEDURE-ANXIETY',
      stage: 'note_parser',
      outcome: 'flagged',
      summary: 'Procedure apprehension cue detected',
      detail: 'Practitioner briefed to review comfort options and pacing before treatment.',
    });
  }

  // Merge explicit contraindication checkboxes with free-text clinical detections
  const activeContraindications = new Set<ContraindicationId>([
    ...input.contraindications,
    ...noteSignals.inferredContraindications,
  ]);

  if (noteSignals.inferredContraindications.length > 0) {
    ruleTrace.push({
      ruleId: 'RULE-NOTE-CONTRA-DETECT',
      stage: 'note_parser',
      outcome: 'flagged',
      summary: 'Safety keyword detected in free-text notes',
      detail: `Activated clinical screening for: ${noteSignals.inferredContraindications
        .map((c) => CONTRAINDICATION_LABELS[c])
        .join(', ')}.`,
    });
  }

  // Stage 2: Hard Clinical Contraindication Gates
  if (activeContraindications.has('active_skin_infection')) {
    const reason =
      'Active cold sore, open lesion, or skin infection requires physician clearance before any aesthetic procedure.';
    addBlocked(hardBlocked, 'hydrafacial', reason, 'GATE-CONTRA-INFECTION');
    addBlocked(hardBlocked, 'botox', reason, 'GATE-CONTRA-INFECTION');
    addBlocked(hardBlocked, 'morpheus8', reason, 'GATE-CONTRA-INFECTION');
    clinicalFlags.push(reason);
    ruleTrace.push({
      ruleId: 'GATE-CONTRA-INFECTION',
      stage: 'contraindication_gate',
      outcome: 'blocked',
      summary: 'All active treatments paused for skin barrier clearance',
      detail: reason,
    });
  }

  if (activeContraindications.has('pregnancy_nursing')) {
    const botoxReason = 'Neuromodulators are excluded during pregnancy or breastfeeding.';
    const rfReason = 'Radiofrequency microneedling is excluded during pregnancy or breastfeeding.';
    addBlocked(hardBlocked, 'botox', botoxReason, 'GATE-CONTRA-PREG-BOTOX');
    addBlocked(hardBlocked, 'morpheus8', rfReason, 'GATE-CONTRA-PREG-RF');
    clinicalFlags.push(
      'Pregnancy or breastfeeding disclosed: use pregnancy-safe HydraFacial boosters without salicylic acid or retinoids.'
    );
    ruleTrace.push({
      ruleId: 'GATE-CONTRA-PREG',
      stage: 'contraindication_gate',
      outcome: 'blocked',
      summary: 'Pregnancy/nursing safety gate applied',
      detail:
        'Excluded Precision Neuromodulators and Morpheus8 RF Microneedling; modified HydraFacial to pregnancy-safe serums.',
    });
  }

  if (activeContraindications.has('pacemaker_metal_implant')) {
    const reason =
      'Radiofrequency energy is contraindicated for guests with pacemakers or electrical implants.';
    addBlocked(hardBlocked, 'morpheus8', reason, 'GATE-CONTRA-PACEMAKER');
    clinicalFlags.push(reason);
    ruleTrace.push({
      ruleId: 'GATE-CONTRA-PACEMAKER',
      stage: 'contraindication_gate',
      outcome: 'blocked',
      summary: 'Implanted electronics safety gate applied',
      detail: reason,
    });
  }

  if (activeContraindications.has('recent_isotretinoin')) {
    const reason =
      'Recent oral isotretinoin (Accutane) within 6 months requires deferring RF microneedling.';
    addBlocked(hardBlocked, 'morpheus8', reason, 'GATE-CONTRA-ISO-RF');
    clinicalFlags.push(
      'Recent isotretinoin disclosed: restrict care to gentle barrier hydration until physician clears resurfacing.'
    );
    ruleTrace.push({
      ruleId: 'GATE-CONTRA-ISO-RF',
      stage: 'contraindication_gate',
      outcome: 'blocked',
      summary: 'Isotretinoin barrier protection gate applied',
      detail: reason,
    });
  }

  if (activeContraindications.has('neuromuscular_disorder')) {
    const reason =
      'Diagnosed neuromuscular disorders require specialist medical clearance before neuromodulators.';
    addBlocked(hardBlocked, 'botox', reason, 'GATE-CONTRA-NEURO');
    clinicalFlags.push(reason);
    ruleTrace.push({
      ruleId: 'GATE-CONTRA-NEURO',
      stage: 'contraindication_gate',
      outcome: 'blocked',
      summary: 'Neuromuscular disorder safety gate applied',
      detail: reason,
    });
  }

  const effectiveTimeline: TimelineUrgency =
    input.timelineUrgency === 'imminent_event' || noteSignals.escalateToImminentEvent
      ? 'imminent_event'
      : input.timelineUrgency;

  const allBlocked = Array.from(hardBlocked.values());

  // If all 3 modalities are medically blocked, return Physician Review Required immediately
  if (hardBlocked.size === 3) {
    const safetyNotice =
      'Physician Clearance Required: Because active skin infection or open lesions were flagged, active aesthetic treatments are paused pending in-person medical evaluation.';
    const salesBrief = buildSalesBrief({
      input,
      effectiveTimeline,
      eligibilityStatus: 'physician_review_required',
      fitLabel: 'Physician Clearance Required',
      primary: null,
      secondary: null,
      blockedTreatments: allBlocked,
      ruleTrace,
      flags: clinicalFlags,
      noteSignals,
    });

    return {
      engineVersion: ENGINE_VERSION,
      eligibilityStatus: 'physician_review_required',
      fitLabel: 'Physician Clearance Required',
      primaryTreatment: null,
      secondaryTreatment: null,
      blockedTreatments: allBlocked,
      safetyNotice,
      clinicalFlags,
      detectedSignals: noteSignals.detectedLabels,
      personalizedRationale: [
        'Your safety screening indicates an active skin lesion, cold sore, or localized skin flare.',
        'To protect your skin barrier and avoid spreading irritation, our deterministic clinical protocol pauses all facial devices and injectables until a licensed medical practitioner clears the area.',
        'You can still reserve a complimentary 15-minute clinical consultation so our medical team can plan your safest start date.',
      ],
      ruleTrace,
      salesBrief,
    };
  }

  // Stage 3: Timeline & Downtime Primary Eligibility Gates
  const primaryIneligible = new Set<TreatmentId>(hardBlocked.keys());
  let safetyNotice: string | null = null;
  let wasOverridden = hardBlocked.size > 0;

  if (effectiveTimeline === 'imminent_event') {
    primaryIneligible.add('morpheus8');
    primaryIneligible.add('botox');
    safetyNotice =
      'Event Safety Gate Active: Neuromodulators (14-day settlement window) and Morpheus8 RF (2-3 day erythema recovery) are excluded so you have zero risk of bruising or redness before your event.';
    ruleTrace.push({
      ruleId: 'RULE-EVENT-01',
      stage: 'timeline_gate',
      outcome: 'overridden',
      summary: 'Imminent event window enforced zero-downtime priority',
      detail:
        'Excluded Morpheus8 and Precision Neuromodulators as primary recommendations within 7-10 days of an event.',
    });
    if (input.primaryConcern !== 'glow_pores') {
      wasOverridden = true;
    }
  }

  if (input.downtimeTolerance === 'zero_downtime') {
    primaryIneligible.add('morpheus8');
    ruleTrace.push({
      ruleId: 'RULE-DOWNTIME-01',
      stage: 'downtime_gate',
      outcome: input.primaryConcern === 'texture_scars' ? 'overridden' : 'flagged',
      summary: 'Zero-downtime constraint enforced',
      detail:
        'Excluded Morpheus8 RF Microneedling from primary selection because it requires 2-3 days of recovery.',
    });
    if (input.primaryConcern === 'texture_scars' && !safetyNotice) {
      safetyNotice =
        'Downtime Calibration: Morpheus8 delivers the deepest remodeling for acne scars and laxity, but requires 2-3 days of recovery. We matched a zero-downtime option first and paired Morpheus8 for future planning if medically eligible.';
      wasOverridden = true;
    }
  }

  if (input.experienceLevel === 'first_time' && input.downtimeTolerance === 'zero_downtime') {
    ruleTrace.push({
      ruleId: 'RULE-EXP-FIRST-TIME',
      stage: 'experience_calibration',
      outcome: 'flagged',
      summary: 'First-time guest comfort calibration',
      detail:
        'Prioritized gentle non-invasive entry point first while keeping physician-guided education available for Phase 2.',
    });
  }

  // Stage 4: Deterministic Concern Routing over Eligible Primary Candidates
  const isPrimaryEligible = (id: TreatmentId) => !primaryIneligible.has(id);

  let desiredOrder: TreatmentId[];
  if (input.primaryConcern === 'texture_scars' || (noteSignals.mentionsTexture && input.primaryConcern === 'preventative_maintenance')) {
    desiredOrder =
      input.downtimeTolerance === 'moderate_downtime'
        ? ['morpheus8', 'hydrafacial', 'botox']
        : ['hydrafacial', 'morpheus8', 'botox'];
  } else if (
    input.primaryConcern === 'wrinkles_lines' ||
    (noteSignals.mentionsLines && input.primaryConcern === 'preventative_maintenance')
  ) {
    desiredOrder =
      input.experienceLevel === 'first_time' && input.downtimeTolerance === 'zero_downtime'
        ? ['hydrafacial', 'botox', 'morpheus8']
        : ['botox', 'hydrafacial', 'morpheus8'];
  } else {
    desiredOrder = ['hydrafacial', 'botox', 'morpheus8'];
  }

  const primaryId = desiredOrder.find(isPrimaryEligible) ?? 'hydrafacial';

  // Pick secondary treatment from treatments NOT medically blocked and !== primaryId
  const secondaryOrder: TreatmentId[] =
    primaryId === 'hydrafacial'
      ? input.primaryConcern === 'texture_scars' || noteSignals.mentionsTexture
        ? ['morpheus8', 'botox']
        : ['botox', 'morpheus8']
      : primaryId === 'botox'
        ? ['hydrafacial', 'morpheus8']
        : ['hydrafacial', 'botox'];

  const secondaryId =
    secondaryOrder.find((id) => id !== primaryId && !hardBlocked.has(id)) ?? null;

  const primaryTreatment = TREATMENT_CATALOG[primaryId];
  const secondaryTreatment = secondaryId ? TREATMENT_CATALOG[secondaryId] : null;

  ruleTrace.push({
    ruleId: `ROUTE-${input.primaryConcern.toUpperCase()}-${primaryId.toUpperCase()}`,
    stage: 'concern_routing',
    outcome: 'matched',
    summary: `Matched ${primaryTreatment.shortName} as primary protocol`,
    detail: secondaryTreatment
      ? `Paired ${secondaryTreatment.shortName} as Phase 2 follow-up option.`
      : 'No secondary modality eligible due to medical contraindication screening.',
  });

  if (
    hardBlocked.size > 0 &&
    !safetyNotice
  ) {
    safetyNotice = `Clinical Contraindication Gate: ${allBlocked
      .map((b) => `${b.treatmentName} excluded`)
      .join('; ')}. Only medically eligible options are shown below.`;
  }

  const eligibilityStatus: EligibilityStatus = wasOverridden
    ? 'conditional_fit'
    : 'primary_fit';
  const fitLabel =
    eligibilityStatus === 'primary_fit' ? 'Primary Clinical Fit' : 'Conditional Fit (Safety Adjusted)';

  // Plain-English rationale (no raw markdown tokens)
  const personalizedRationale: string[] = [];
  if (primaryTreatment.id === 'hydrafacial') {
    personalizedRationale.push(
      `HydraFacial Deluxe is your safest, highest-clarity match for ${CONCERN_LABELS[
        input.primaryConcern
      ].toLowerCase()} with ${DOWNTIME_LABELS[input.downtimeTolerance].toLowerCase()}.`
    );
    if (effectiveTimeline === 'imminent_event') {
      personalizedRationale.push(
        'Because you have an event approaching within 7-10 days, this non-invasive protocol delivers immediate hydration and pore clarity without risk of bruising or peeling.'
      );
    } else if (hardBlocked.size > 0) {
      personalizedRationale.push(
        'Based on your medical safety screening, higher-energy or injectable modalities were automatically filtered out so your care remains strictly within safe clinical boundaries.'
      );
    } else {
      personalizedRationale.push(
        'Vortex extraction clears congestion while infusing peptides and hyaluronic acid to restore luminous skin barrier balance.'
      );
    }
  } else if (primaryTreatment.id === 'botox') {
    personalizedRationale.push(
      'Precision Neuromodulators directly target dynamic expression lines across the forehead, glabella, and crow’s feet while preserving natural facial movement.'
    );
    personalizedRationale.push(
      effectiveTimeline === 'near_future'
        ? 'Your 2-4 week window gives the treatment the full 14 days needed to settle evenly before your upcoming plans.'
        : 'With under 2 hours of minor pinpoint settling, this aligns cleanly with your recovery preference and experience level.'
    );
  } else {
    personalizedRationale.push(
      'Morpheus8 RF Microneedling is the strongest non-surgical option for acne scarring, coarse texture, and subdermal collagen tightening.'
    );
    personalizedRationale.push(
      'Because your schedule accommodates 2-3 days of mild sunburn-like pinkness and you have no contraindications, your skin can safely undergo deep fractional remodeling.'
    );
  }

  if (noteSignals.sensitiveBarrier) {
    personalizedRationale.push(
      'We noted your mention of sensitive or dry skin and flagged barrier-calming serums for your practitioner.'
    );
  }

  const salesBrief = buildSalesBrief({
    input,
    effectiveTimeline,
    eligibilityStatus,
    fitLabel,
    primary: primaryTreatment,
    secondary: secondaryTreatment,
    blockedTreatments: allBlocked,
    ruleTrace,
    flags: clinicalFlags,
    noteSignals,
  });

  return {
    engineVersion: ENGINE_VERSION,
    eligibilityStatus,
    fitLabel,
    primaryTreatment,
    secondaryTreatment,
    blockedTreatments: allBlocked,
    safetyNotice,
    clinicalFlags,
    detectedSignals: noteSignals.detectedLabels,
    personalizedRationale,
    ruleTrace,
    salesBrief,
  };
}
