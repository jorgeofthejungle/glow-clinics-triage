import { useMemo, useState } from 'react';
import { CalendarPlus, CheckCircle2, X } from 'lucide-react';
import type { LeadRecord, TriageInput, TriageResult } from '../engine/types';
import { downloadIcsFile } from '../utils/icsGenerator';
import { CLINIC_TIME_SLOTS, getUpcomingClinicDates } from '../utils/scheduling';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  input: TriageInput;
  result: TriageResult;
  onCreateLead: (lead: LeadRecord) => void;
  onOpenSalesConsole: () => void;
}

export function BookingModal({
  isOpen,
  onClose,
  input,
  result,
  onCreateLead,
  onOpenSalesConsole,
}: BookingModalProps) {
  const upcomingDates = useMemo(() => getUpcomingClinicDates(), []);
  const [selectedDateIso, setSelectedDateIso] = useState(upcomingDates[0]?.isoDate ?? '');
  const [selectedTime, setSelectedTime] = useState('11:30 AM');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [includeTriageNotes, setIncludeTriageNotes] = useState(true);
  const [confirmedLead, setConfirmedLead] = useState<LeadRecord | null>(null);

  if (!isOpen) return null;

  const selectedDateObj =
    upcomingDates.find((d) => d.isoDate === selectedDateIso) ?? upcomingDates[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLead: LeadRecord = {
      id: `lead-${Date.now().toString(36)}`,
      createdAt: new Date().toISOString(),
      status: 'new',
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim(),
      clientPhone: clientPhone.trim(),
      appointmentDate: selectedDateObj.label,
      appointmentTime: selectedTime,
      includeTriageNotes,
      input,
      result,
    };
    onCreateLead(newLead);
    setConfirmedLead(newLead);
  };

  const handleClose = () => {
    setConfirmedLead(null);
    onClose();
  };

  const titleLabel =
    result.primaryTreatment?.name ?? 'Physician Clearance Consultation';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-glow-charcoal/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl border border-glow-border w-full max-w-xl overflow-hidden shadow-2xl relative animate-slide-up">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close booking modal"
          className="absolute top-5 right-5 p-2 rounded-full text-glow-muted hover:text-glow-charcoal hover:bg-glow-sand/30 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!confirmedLead ? (
          <div>
            <div className="bg-glow-goldLight/50 p-6 sm:p-7 border-b border-glow-border">
              <span className="text-[11px] uppercase tracking-wider font-bold text-glow-goldDark block mb-1">
                Priority Consultation Scheduling
              </span>
              <h2 className="font-serif text-2xl font-semibold text-glow-charcoal">
                Reserve Your 15-Minute Consultation
              </h2>
              <p className="text-xs sm:text-sm text-glow-muted mt-1">
                Pre-matched plan: <strong className="text-glow-charcoal">{titleLabel}</strong>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-5">
              <div>
                <span className="block text-xs uppercase tracking-wider font-semibold text-glow-muted mb-2">
                  1. Choose Upcoming Clinic Date
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {upcomingDates.map((dateObj) => (
                    <button
                      key={dateObj.isoDate}
                      type="button"
                      onClick={() => setSelectedDateIso(dateObj.isoDate)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        selectedDateObj.isoDate === dateObj.isoDate
                          ? 'bg-glow-goldLight/40 border-glow-gold ring-1 ring-glow-gold'
                          : 'bg-white border-glow-border hover:border-glow-gold/40'
                      }`}
                    >
                      <div className="text-xs font-semibold text-glow-charcoal">
                        {dateObj.label}
                      </div>
                      <div className="text-[11px] text-glow-muted">{dateObj.availability}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs uppercase tracking-wider font-semibold text-glow-muted mb-2">
                  2. Select Time
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {CLINIC_TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`py-2 px-3 rounded-xl border text-xs font-medium text-center transition-all ${
                        selectedTime === slot
                          ? 'bg-glow-charcoal text-white border-glow-charcoal'
                          : 'bg-white border-glow-border text-glow-charcoal hover:border-glow-gold'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-glow-border">
                <span className="block text-xs uppercase tracking-wider font-semibold text-glow-muted">
                  3. Contact Details
                </span>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full px-4 py-2.5 rounded-xl border border-glow-border text-xs sm:text-sm"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="email"
                    required
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full px-4 py-2.5 rounded-xl border border-glow-border text-xs sm:text-sm"
                  />
                  <input
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="w-full px-4 py-2.5 rounded-xl border border-glow-border text-xs sm:text-sm"
                  />
                </div>
                <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeTriageNotes}
                    onChange={(e) => setIncludeTriageNotes(e.target.checked)}
                    className="w-4 h-4 rounded border-glow-border text-glow-goldDark"
                  />
                  <span className="text-xs text-glow-charcoal font-medium">
                    Send my completed clinical pre-screen directly to my specialist
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-glow-charcoal text-white text-xs sm:text-sm font-semibold hover:bg-glow-goldDark transition-colors shadow-luxury"
              >
                Confirm Consultation &amp; Generate Sales Brief
              </button>
            </form>
          </div>
        ) : (
          <div className="p-7 sm:p-8 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-glow-sageLight text-glow-sage mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-glow-charcoal mb-1">
                Consultation Brief Queued
              </h2>
              <p className="text-xs sm:text-sm text-glow-muted">
                Reserved for <strong>{confirmedLead.clientName}</strong> on{' '}
                <strong>{confirmedLead.appointmentDate}</strong> at{' '}
                <strong>{confirmedLead.appointmentTime}</strong>.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-glow-bg border border-glow-border text-left text-xs space-y-1.5">
              <div className="font-semibold text-glow-charcoal">
                Included in Sales Handoff Console:
              </div>
              <p className="text-glow-muted">
                Matched Plan: {confirmedLead.result.salesBrief.primaryRecommended}
              </p>
              <p className="text-glow-muted">
                Rules Audited: {confirmedLead.result.salesBrief.ruleIdsFired.join(', ')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => downloadIcsFile(confirmedLead, selectedDateObj.isoDate)}
                className="flex-1 py-3 px-4 rounded-full border border-glow-border bg-white text-xs font-semibold text-glow-charcoal hover:border-glow-gold flex items-center justify-center gap-2"
              >
                <CalendarPlus className="w-4 h-4 text-glow-goldDark" />
                <span>Download Calendar Invite (.ics)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  onOpenSalesConsole();
                }}
                className="flex-1 py-3 px-4 rounded-full bg-glow-charcoal text-white text-xs font-semibold hover:bg-glow-goldDark"
              >
                Inspect in Sales Console
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
