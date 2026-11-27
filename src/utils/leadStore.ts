import { evaluateTriage } from '../engine/triageEngine';
import type { LeadRecord, LeadStatus, TriageInput } from '../engine/types';
import { getUpcomingClinicDates } from './scheduling';

const STORAGE_KEY = 'glow_clinics_leads_v2';

function createSeededLead(params: {
  id: string;
  status: LeadStatus;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  dateIndex: number;
  appointmentTime: string;
  input: TriageInput;
}): LeadRecord {
  const dates = getUpcomingClinicDates();
  const dateOption = dates[params.dateIndex] ?? dates[0];

  return {
    id: params.id,
    createdAt: new Date(Date.now() - params.dateIndex * 3600_000).toISOString(),
    status: params.status,
    clientName: params.clientName,
    clientEmail: params.clientEmail,
    clientPhone: params.clientPhone,
    appointmentDate: dateOption.label,
    appointmentTime: params.appointmentTime,
    includeTriageNotes: true,
    input: params.input,
    result: evaluateTriage(params.input),
    isSeededDemo: true,
  };
}

export function buildSeededDemoLeads(): LeadRecord[] {
  return [
    createSeededLead({
      id: 'demo-elena-event',
      status: 'new',
      clientName: 'Elena Vasquez',
      clientEmail: 'elena.vasquez@example.com',
      clientPhone: '(212) 555-0148',
      dateIndex: 0,
      appointmentTime: '11:30 AM',
      input: {
        primaryConcern: 'texture_scars',
        downtimeTolerance: 'moderate_downtime',
        experienceLevel: 'moderate_experience',
        timelineUrgency: 'ongoing_wellness',
        contraindications: [],
        personalNotes:
          'My wedding is in 5 days and I want my acne scars and pores smoother for photos.',
      },
    }),
    createSeededLead({
      id: 'demo-marcus-rf',
      status: 'reviewed',
      clientName: 'Marcus Chen',
      clientEmail: 'marcus.chen@example.com',
      clientPhone: '(310) 555-0192',
      dateIndex: 1,
      appointmentTime: '2:45 PM',
      input: {
        primaryConcern: 'texture_scars',
        downtimeTolerance: 'moderate_downtime',
        experienceLevel: 'experienced',
        timelineUrgency: 'ongoing_wellness',
        contraindications: [],
        personalNotes:
          'Interested in jawline tightening and old acne scarring; can take Friday through Sunday at home.',
      },
    }),
    createSeededLead({
      id: 'demo-priya-safety',
      status: 'new',
      clientName: 'Priya Nair',
      clientEmail: 'priya.nair@example.com',
      clientPhone: '(646) 555-0173',
      dateIndex: 2,
      appointmentTime: '10:00 AM',
      input: {
        primaryConcern: 'wrinkles_lines',
        downtimeTolerance: 'minimal_downtime',
        experienceLevel: 'first_time',
        timelineUrgency: 'near_future',
        contraindications: ['pregnancy_nursing'],
        personalNotes:
          'Currently breastfeeding; looking for safe skin brightening without harsh actives.',
      },
    }),
  ];
}

export function loadLeads(): LeadRecord[] {
  if (typeof window === 'undefined') {
    return buildSeededDemoLeads();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = buildSeededDemoLeads();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw) as LeadRecord[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : buildSeededDemoLeads();
  } catch {
    return buildSeededDemoLeads();
  }
}

export function saveLead(lead: LeadRecord): LeadRecord[] {
  const current = loadLeads().filter((item) => item.id !== lead.id);
  const updated = [lead, ...current];
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
  return updated;
}

export function updateLeadStatus(id: string, status: LeadStatus): LeadRecord[] {
  const updated = loadLeads().map((item) =>
    item.id === id ? { ...item, status } : item
  );
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
  return updated;
}

export function resetDemoLeads(): LeadRecord[] {
  const seeded = buildSeededDemoLeads();
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
  }
  return seeded;
}
