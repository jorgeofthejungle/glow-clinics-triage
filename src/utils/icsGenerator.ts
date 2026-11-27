import type { LeadRecord } from '../engine/types';

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

function parseTime12h(timeStr: string): { hours: number; minutes: number } {
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) {
    return { hours: 10, minutes: 0 };
  }
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3].toUpperCase();

  if (meridiem === 'PM' && hours < 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;

  return { hours, minutes };
}

function formatIcsLocalDateTime(isoDate: string, hours: number, minutes: number): string {
  const cleanDate = isoDate.replace(/-/g, '');
  return `${cleanDate}T${pad2(hours)}${pad2(minutes)}00`;
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function buildConsultationIcs(lead: LeadRecord, isoDate: string): string {
  const { hours, minutes } = parseTime12h(lead.appointmentTime);
  const startLocal = formatIcsLocalDateTime(isoDate, hours, minutes);

  const endTotalMinutes = hours * 60 + minutes + 15;
  const endHours = Math.floor(endTotalMinutes / 60) % 24;
  const endMinutes = endTotalMinutes % 60;
  const endLocal = formatIcsLocalDateTime(isoDate, endHours, endMinutes);

  const treatmentTitle =
    lead.result.primaryTreatment?.shortName ?? 'Physician Clearance Consultation';

  const summary = `Glow Clinics Consultation: ${treatmentTitle}`;
  const description = [
    `Client: ${lead.clientName}`,
    `Recommendation: ${lead.result.salesBrief.primaryRecommended}`,
    `Fit Status: ${lead.result.fitLabel}`,
    `Rules Fired: ${lead.result.salesBrief.ruleIdsFired.join(', ')}`,
    'Pre-screened with Glow Clinics Deterministic Triage.',
  ].join('\n');

  const dtStamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Glow Clinics//Deterministic Triage//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${lead.id}@glowclinics.local`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${startLocal}`,
    `DTEND:${endLocal}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    'LOCATION:Glow Clinics - SoHo / Beverly Hills / Virtual Pre-Consult',
    `DESCRIPTION:${escapeIcsText(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function downloadIcsFile(lead: LeadRecord, isoDate: string): void {
  const icsContent = buildConsultationIcs(lead, isoDate);
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `glow-clinics-consultation-${lead.id}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
