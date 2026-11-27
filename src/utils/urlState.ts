import type {
  ContraindicationId,
  DowntimeTolerance,
  ExperienceLevel,
  PrimaryConcern,
  TimelineUrgency,
  TriageInput,
} from '../engine/types';

const VALID_CONCERNS: PrimaryConcern[] = [
  'glow_pores',
  'wrinkles_lines',
  'texture_scars',
  'preventative_maintenance',
];

const VALID_DOWNTIMES: DowntimeTolerance[] = [
  'zero_downtime',
  'minimal_downtime',
  'moderate_downtime',
];

const VALID_EXPERIENCES: ExperienceLevel[] = [
  'first_time',
  'moderate_experience',
  'experienced',
];

const VALID_TIMELINES: TimelineUrgency[] = [
  'imminent_event',
  'near_future',
  'ongoing_wellness',
];

const VALID_CONTRAINDICATIONS: ContraindicationId[] = [
  'pregnancy_nursing',
  'pacemaker_metal_implant',
  'recent_isotretinoin',
  'active_skin_infection',
  'neuromuscular_disorder',
];

export function encodeTriageInputToQuery(input: TriageInput): string {
  const params = new URLSearchParams();
  params.set('c', input.primaryConcern);
  params.set('d', input.downtimeTolerance);
  params.set('e', input.experienceLevel);
  params.set('t', input.timelineUrgency);
  if (input.contraindications.length > 0) {
    params.set('x', input.contraindications.join(','));
  }
  if (input.personalNotes.trim()) {
    params.set('n', input.personalNotes.trim().slice(0, 280));
  }
  return `?${params.toString()}`;
}

export function decodeTriageInputFromSearch(search: string): TriageInput | null {
  if (!search) return null;
  const params = new URLSearchParams(search);
  const c = params.get('c') as PrimaryConcern | null;
  const d = params.get('d') as DowntimeTolerance | null;
  const e = params.get('e') as ExperienceLevel | null;
  const t = params.get('t') as TimelineUrgency | null;

  if (
    !c ||
    !d ||
    !e ||
    !t ||
    !VALID_CONCERNS.includes(c) ||
    !VALID_DOWNTIMES.includes(d) ||
    !VALID_EXPERIENCES.includes(e) ||
    !VALID_TIMELINES.includes(t)
  ) {
    return null;
  }

  const rawX = params.get('x');
  const contraindications: ContraindicationId[] = rawX
    ? rawX
        .split(',')
        .filter((item): item is ContraindicationId =>
          VALID_CONTRAINDICATIONS.includes(item as ContraindicationId)
        )
    : [];

  return {
    primaryConcern: c,
    downtimeTolerance: d,
    experienceLevel: e,
    timelineUrgency: t,
    contraindications,
    personalNotes: params.get('n') ?? '',
  };
}
