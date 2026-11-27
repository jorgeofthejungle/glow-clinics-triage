import { describe, expect, it } from 'vitest';
import { formatBriefAsMarkdown, formatLeadAsCrmPayload } from './crmExport';
import { evaluateTriage } from './triageEngine';
import type {
  ContraindicationId,
  DowntimeTolerance,
  ExperienceLevel,
  LeadRecord,
  PrimaryConcern,
  TimelineUrgency,
  TriageInput,
} from './types';
import { buildConsultationIcs } from '../utils/icsGenerator';
import { decodeTriageInputFromSearch, encodeTriageInputToQuery } from '../utils/urlState';

const CONCERNS: PrimaryConcern[] = [
  'glow_pores',
  'wrinkles_lines',
  'texture_scars',
  'preventative_maintenance',
];

const DOWNTIMES: DowntimeTolerance[] = [
  'zero_downtime',
  'minimal_downtime',
  'moderate_downtime',
];

const EXPERIENCES: ExperienceLevel[] = [
  'first_time',
  'moderate_experience',
  'experienced',
];

const TIMELINES: TimelineUrgency[] = [
  'imminent_event',
  'near_future',
  'ongoing_wellness',
];

const ALL_CONTRAINDICATIONS: ContraindicationId[] = [
  'pregnancy_nursing',
  'pacemaker_metal_implant',
  'recent_isotretinoin',
  'active_skin_infection',
  'neuromuscular_disorder',
];

describe('evaluateTriage - exhaustive 108-path structured matrix', () => {
  it('evaluates all 108 structured combinations with valid eligible plans and zero safety violations', () => {
    let count = 0;

    for (const primaryConcern of CONCERNS) {
      for (const downtimeTolerance of DOWNTIMES) {
        for (const experienceLevel of EXPERIENCES) {
          for (const timelineUrgency of TIMELINES) {
            count += 1;
            const input: TriageInput = {
              primaryConcern,
              downtimeTolerance,
              experienceLevel,
              timelineUrgency,
              contraindications: [],
              personalNotes: '',
            };

            const result = evaluateTriage(input);

            expect(result.primaryTreatment).not.toBeNull();
            expect(result.ruleTrace.length).toBeGreaterThan(0);
            expect(result.personalizedRationale.length).toBeGreaterThan(0);
            expect(result.salesBrief.openingHook.length).toBeGreaterThan(20);
            expect(result.salesBrief.ruleIdsFired.length).toBe(result.ruleTrace.length);

            if (timelineUrgency === 'imminent_event') {
              expect(result.primaryTreatment?.id).toBe('hydrafacial');
              expect(result.safetyNotice).toBeTruthy();
            }

            if (downtimeTolerance === 'zero_downtime') {
              expect(result.primaryTreatment?.id).not.toBe('morpheus8');
            }

            if (result.secondaryTreatment) {
              expect(result.secondaryTreatment.id).not.toBe(result.primaryTreatment?.id);
            }
          }
        }
      }
    }

    expect(count).toBe(108);
  });
});

describe('evaluateTriage - determinism & adversarial safety gates', () => {
  it('is strictly deterministic across repeated invocations', () => {
    const input: TriageInput = {
      primaryConcern: 'texture_scars',
      downtimeTolerance: 'moderate_downtime',
      experienceLevel: 'experienced',
      timelineUrgency: 'near_future',
      contraindications: [],
      personalNotes: 'Sensitive cheeks, hoping for acne scar remodeling.',
    };

    const first = evaluateTriage(input);
    const second = evaluateTriage(input);
    expect(first).toEqual(second);
  });

  it('escalates near-term wedding in free-text notes even when ongoing_wellness is selected', () => {
    const result = evaluateTriage({
      primaryConcern: 'texture_scars',
      downtimeTolerance: 'moderate_downtime',
      experienceLevel: 'experienced',
      timelineUrgency: 'ongoing_wellness',
      contraindications: [],
      personalNotes: 'My wedding is in 5 days and I want my acne scars treated fast.',
    });

    expect(result.primaryTreatment?.id).toBe('hydrafacial');
    expect(result.eligibilityStatus).toBe('conditional_fit');
    expect(result.ruleTrace.some((r) => r.ruleId === 'RULE-NOTE-EVENT-ESCALATE')).toBe(true);
    expect(result.ruleTrace.some((r) => r.ruleId === 'RULE-EVENT-01')).toBe(true);
  });

  it('flags event mention without near date so sales rep confirms exact date', () => {
    const result = evaluateTriage({
      primaryConcern: 'wrinkles_lines',
      downtimeTolerance: 'minimal_downtime',
      experienceLevel: 'moderate_experience',
      timelineUrgency: 'near_future',
      contraindications: [],
      personalNotes: 'Preparing for my daughter’s wedding later this year.',
    });

    expect(result.ruleTrace.some((r) => r.ruleId === 'FLAG-NOTE-EVENT-DATE')).toBe(true);
    expect(
      result.salesBrief.practitionerConfirmations.some((c) => c.includes('exact date'))
    ).toBe(true);
  });

  it('blocks botox and morpheus8 when pregnancy_nursing is selected', () => {
    const result = evaluateTriage({
      primaryConcern: 'wrinkles_lines',
      downtimeTolerance: 'moderate_downtime',
      experienceLevel: 'experienced',
      timelineUrgency: 'near_future',
      contraindications: ['pregnancy_nursing'],
      personalNotes: '',
    });

    expect(result.primaryTreatment?.id).toBe('hydrafacial');
    expect(result.secondaryTreatment).toBeNull();
    expect(result.blockedTreatments.map((b) => b.treatmentId)).toEqual(
      expect.arrayContaining(['botox', 'morpheus8'])
    );
  });

  it('detects pregnancy in free-text notes even if checkbox is left unchecked', () => {
    const result = evaluateTriage({
      primaryConcern: 'texture_scars',
      downtimeTolerance: 'moderate_downtime',
      experienceLevel: 'experienced',
      timelineUrgency: 'ongoing_wellness',
      contraindications: [],
      personalNotes: 'I am 5 months pregnant and want smoother skin.',
    });

    expect(result.primaryTreatment?.id).toBe('hydrafacial');
    expect(result.blockedTreatments.map((b) => b.treatmentId)).toEqual(
      expect.arrayContaining(['botox', 'morpheus8'])
    );
    expect(result.ruleTrace.some((r) => r.ruleId === 'RULE-NOTE-CONTRA-DETECT')).toBe(true);
  });

  it('blocks morpheus8 when pacemaker_metal_implant is present', () => {
    const result = evaluateTriage({
      primaryConcern: 'texture_scars',
      downtimeTolerance: 'moderate_downtime',
      experienceLevel: 'experienced',
      timelineUrgency: 'ongoing_wellness',
      contraindications: ['pacemaker_metal_implant'],
      personalNotes: '',
    });

    expect(result.primaryTreatment?.id).not.toBe('morpheus8');
    expect(result.secondaryTreatment?.id).not.toBe('morpheus8');
    expect(result.blockedTreatments.some((b) => b.treatmentId === 'morpheus8')).toBe(true);
  });

  it('blocks morpheus8 when recent_isotretinoin or Accutane is disclosed', () => {
    const result = evaluateTriage({
      primaryConcern: 'texture_scars',
      downtimeTolerance: 'moderate_downtime',
      experienceLevel: 'experienced',
      timelineUrgency: 'ongoing_wellness',
      contraindications: [],
      personalNotes: 'Finished Accutane 2 months ago.',
    });

    expect(result.primaryTreatment?.id).not.toBe('morpheus8');
    expect(result.blockedTreatments.some((b) => b.treatmentId === 'morpheus8')).toBe(true);
  });

  it('blocks botox when neuromuscular_disorder is disclosed', () => {
    const result = evaluateTriage({
      primaryConcern: 'wrinkles_lines',
      downtimeTolerance: 'minimal_downtime',
      experienceLevel: 'moderate_experience',
      timelineUrgency: 'near_future',
      contraindications: ['neuromuscular_disorder'],
      personalNotes: '',
    });

    expect(result.primaryTreatment?.id).not.toBe('botox');
    expect(result.secondaryTreatment?.id).not.toBe('botox');
    expect(result.blockedTreatments.some((b) => b.treatmentId === 'botox')).toBe(true);
  });

  it('routes to physician_review_required with null treatments when active_skin_infection is present', () => {
    const result = evaluateTriage({
      primaryConcern: 'glow_pores',
      downtimeTolerance: 'zero_downtime',
      experienceLevel: 'first_time',
      timelineUrgency: 'near_future',
      contraindications: ['active_skin_infection'],
      personalNotes: '',
    });

    expect(result.eligibilityStatus).toBe('physician_review_required');
    expect(result.primaryTreatment).toBeNull();
    expect(result.secondaryTreatment).toBeNull();
    expect(result.blockedTreatments).toHaveLength(3);
  });

  it('detects cold sore in free-text notes and escalates to physician_review_required', () => {
    const result = evaluateTriage({
      primaryConcern: 'glow_pores',
      downtimeTolerance: 'zero_downtime',
      experienceLevel: 'first_time',
      timelineUrgency: 'near_future',
      contraindications: [],
      personalNotes: 'I have an active cold sore on my upper lip.',
    });

    expect(result.eligibilityStatus).toBe('physician_review_required');
    expect(result.primaryTreatment).toBeNull();
  });

  it('never recommends a blocked treatment across any single contraindication and concern pair', () => {
    for (const contra of ALL_CONTRAINDICATIONS) {
      for (const concern of CONCERNS) {
        const result = evaluateTriage({
          primaryConcern: concern,
          downtimeTolerance: 'moderate_downtime',
          experienceLevel: 'experienced',
          timelineUrgency: 'ongoing_wellness',
          contraindications: [contra],
          personalNotes: '',
        });

        const blockedIds = new Set(result.blockedTreatments.map((b) => b.treatmentId));
        if (result.primaryTreatment) {
          expect(blockedIds.has(result.primaryTreatment.id)).toBe(false);
        }
        if (result.secondaryTreatment) {
          expect(blockedIds.has(result.secondaryTreatment.id)).toBe(false);
        }
      }
    }
  });
});

describe('CRM export, URL state, and ICS calendar generation', () => {
  it('round-trips valid TriageInput through URL query string and rejects invalid params', () => {
    const input: TriageInput = {
      primaryConcern: 'wrinkles_lines',
      downtimeTolerance: 'minimal_downtime',
      experienceLevel: 'moderate_experience',
      timelineUrgency: 'near_future',
      contraindications: ['recent_isotretinoin'],
      personalNotes: 'Sensitive forehead skin.',
    };

    const query = encodeTriageInputToQuery(input);
    expect(decodeTriageInputFromSearch(query)).toEqual(input);
    expect(decodeTriageInputFromSearch('?c=invalid_concern&d=zero_downtime')).toBeNull();
  });

  it('generates valid RFC 5545 ICS content and structured CRM payloads', () => {
    const input: TriageInput = {
      primaryConcern: 'glow_pores',
      downtimeTolerance: 'zero_downtime',
      experienceLevel: 'first_time',
      timelineUrgency: 'imminent_event',
      contraindications: [],
      personalNotes: 'Photoshoot in 4 days.',
    };
    const result = evaluateTriage(input);
    const lead: LeadRecord = {
      id: 'lead-test-01',
      createdAt: '2026-11-27T18:00:00.000Z',
      status: 'new',
      clientName: 'Taylor Brooks',
      clientEmail: 'taylor@example.com',
      clientPhone: '(212) 555-0111',
      appointmentDate: 'Tomorrow, Nov 28',
      appointmentTime: '11:30 AM',
      includeTriageNotes: true,
      input,
      result,
    };

    const ics = buildConsultationIcs(lead, '2026-11-28');
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('DTSTART:20261128T113000');
    expect(ics).toContain('DTEND:20261128T114500');
    expect(ics).toContain('END:VCALENDAR');

    const md = formatBriefAsMarkdown(lead);
    expect(md).toContain('Taylor Brooks');
    expect(md).toContain('HydraFacial Deluxe');

    const json = formatLeadAsCrmPayload(lead);
    expect(json.leadId).toBe('lead-test-01');
  });
});
