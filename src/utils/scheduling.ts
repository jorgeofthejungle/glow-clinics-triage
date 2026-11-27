export interface ClinicDateOption {
  isoDate: string;
  label: string;
  availability: string;
}

export const CLINIC_TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '1:15 PM',
  '2:45 PM',
  '4:00 PM',
  '5:30 PM',
];

const AVAILABILITY_NOTES = [
  '3 slots open',
  '5 slots open',
  'Morning & afternoon',
  'Priority availability',
];

export function getUpcomingClinicDates(referenceDate: Date = new Date()): ClinicDateOption[] {
  const results: ClinicDateOption[] = [];
  const cursor = new Date(referenceDate);
  cursor.setHours(12, 0, 0, 0);

  let dayOffset = 1;
  while (results.length < 4 && dayOffset < 14) {
    const candidate = new Date(cursor);
    candidate.setDate(cursor.getDate() + dayOffset);

    // Skip Sundays (0)
    if (candidate.getDay() !== 0) {
      const isoDate = candidate.toISOString().slice(0, 10);
      const monthDay = candidate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });
      const weekday = candidate.toLocaleDateString('en-US', { weekday: 'short' });
      const label = dayOffset === 1 ? `Tomorrow, ${monthDay}` : `${weekday}, ${monthDay}`;

      results.push({
        isoDate,
        label,
        availability: AVAILABILITY_NOTES[results.length] ?? 'Open slots',
      });
    }
    dayOffset += 1;
  }

  return results;
}
