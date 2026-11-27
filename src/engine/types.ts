export type PrimaryConcern =
  | 'glow_pores'
  | 'wrinkles_lines'
  | 'texture_scars'
  | 'preventative_maintenance';

export type DowntimeTolerance =
  | 'zero_downtime'
  | 'minimal_downtime'
  | 'moderate_downtime';

export type ExperienceLevel =
  | 'first_time'
  | 'moderate_experience'
  | 'experienced';

export type TimelineUrgency =
  | 'imminent_event'
  | 'near_future'
  | 'ongoing_wellness';

export type ContraindicationId =
  | 'pregnancy_nursing'
  | 'pacemaker_metal_implant'
  | 'recent_isotretinoin'
  | 'active_skin_infection'
  | 'neuromuscular_disorder';

export type TreatmentId = 'hydrafacial' | 'botox' | 'morpheus8';

export type EligibilityStatus =
  | 'primary_fit'
  | 'conditional_fit'
  | 'physician_review_required';

export type RuleStage =
  | 'note_parser'
  | 'contraindication_gate'
  | 'timeline_gate'
  | 'downtime_gate'
  | 'experience_calibration'
  | 'concern_routing';

export interface RuleTrace {
  ruleId: string;
  stage: RuleStage;
  outcome: 'blocked' | 'overridden' | 'matched' | 'flagged';
  summary: string;
  detail: string;
}

export interface BlockedTreatment {
  treatmentId: TreatmentId;
  treatmentName: string;
  reason: string;
  ruleId: string;
}

export interface TreatmentAddon {
  name: string;
  price: string;
  reason: string;
}

export interface TreatmentProtocol {
  id: TreatmentId;
  name: string;
  shortName: string;
  tagline: string;
  category: string;
  badge: string;
  description: string;
  duration: string;
  downtime: string;
  downtimeSummary: string;
  discomfort: string;
  resultsOnset: string;
  longevity: string;
  priceRange: string;
  idealFor: string[];
  contraindicationsSummary: string;
  complementaryAddon: TreatmentAddon;
}

export interface TriageInput {
  primaryConcern: PrimaryConcern;
  downtimeTolerance: DowntimeTolerance;
  experienceLevel: ExperienceLevel;
  timelineUrgency: TimelineUrgency;
  contraindications: ContraindicationId[];
  personalNotes: string;
}

export interface SalesBrief {
  clientProfile: string;
  eligibilityLabel: string;
  primaryConcernDisplay: string;
  downtimeToleranceDisplay: string;
  timelineDisplay: string;
  primaryRecommended: string;
  secondaryRecommended: string | null;
  blockedSummary: string[];
  ruleIdsFired: string[];
  flags: string[];
  patientNoteVerbatim: string;
  openingHook: string;
  discoverySummary: string[];
  practitionerConfirmations: string[];
  primaryObjectionRisk: string;
  suggestedAddonUpsell: string | null;
}

export interface TriageResult {
  engineVersion: string;
  eligibilityStatus: EligibilityStatus;
  fitLabel: string;
  primaryTreatment: TreatmentProtocol | null;
  secondaryTreatment: TreatmentProtocol | null;
  blockedTreatments: BlockedTreatment[];
  safetyNotice: string | null;
  clinicalFlags: string[];
  detectedSignals: string[];
  personalizedRationale: string[];
  ruleTrace: RuleTrace[];
  salesBrief: SalesBrief;
}

export type LeadStatus = 'new' | 'reviewed' | 'booked';

export interface LeadRecord {
  id: string;
  createdAt: string;
  status: LeadStatus;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  appointmentDate: string;
  appointmentTime: string;
  includeTriageNotes: boolean;
  input: TriageInput;
  result: TriageResult;
  isSeededDemo?: boolean;
}
