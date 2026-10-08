import React, { useState } from "react";
import { 
  X, 
  Calendar, 
  Clock, 
  User, 
  Mail, 
  Phone, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight,
  MapPin
} from "lucide-react";
import confetti from "canvas-confetti";

export default function BookingModal({ treatment, onClose, onBookingSuccess }) {
  const [step, setStep] = useState(1); // 1 = select slot & info, 2 = confirmed
  const [selectedDate, setSelectedDate] = useState("Tomorrow, Oct 9");
  const [selectedTime, setSelectedTime] = useState("11:30 AM");
  const [formData, setFormData] = useState({
    name: "Sarah Jenkins",
    email: "sarah.jenkins@example.com",
    phone: "(555) 382-9401",
    includeTriageNotes: true
  });

  const dates = [
    { label: "Tomorrow, Oct 9", sub: "3 slots available" },
    { label: "Friday, Oct 10", sub: "5 slots available" },
    { label: "Saturday, Oct 11", sub: "Prime weekend" },
    { label: "Monday, Oct 13", sub: "Morning open" }
  ];

  const times = [
    "10:00 AM",
    "11:30 AM",
    "1:15 PM",
    "2:45 PM",
    "4:00 PM",
    "5:30 PM"
  ];

  const handleConfirm = (e) => {
    e.preventDefault();
    setStep(2);

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#C5A880", "#A6875C", "#4A6B5D", "#FAF8F5"]
      });
    } catch (err) {
      // safe fallback if canvas is restricted
    }

    if (onBookingSuccess) {
      onBookingSuccess({
        treatment: treatment.name,
        date: selectedDate,
        time: selectedTime,
        ...formData
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-glow-charcoal/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl border border-glow-border w-full max-w-xl overflow-hidden shadow-2xl relative animate-slide-up">
        
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-glow-muted hover:text-glow-charcoal hover:bg-glow-sand/30 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 1 ? (
          <div>
            {/* Header */}
            <div className="bg-glow-goldLight/50 p-6 sm:p-8 border-b border-glow-border">
              <span className="text-[11px] uppercase tracking-wider font-bold text-glow-goldDark block mb-1">
                Glow Priority Scheduling
              </span>
              <h3 className="font-serif text-2xl font-semibold text-glow-charcoal">
                Reserve Your Consultation Call
              </h3>
              <p className="text-xs sm:text-sm text-glow-muted mt-1">
                Pre-selected Treatment: <strong className="text-glow-charcoal">{treatment.name}</strong> ({treatment.duration})
              </p>
            </div>

            {/* Form Content */}
            <form onSubmit={handleConfirm} className="p-6 sm:p-8 space-y-6">
              
              {/* Date selection */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-glow-muted mb-2">
                  1. Choose Consultation Date
                </label>
                <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                  {dates.map((d, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedDate(d.label)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        selectedDate === d.label
                          ? "bg-glow-goldLight/40 border-glow-gold ring-1 ring-glow-gold text-glow-charcoal"
                          : "bg-white border-glow-border text-glow-muted hover:border-glow-gold/40"
                      }`}
                    >
                      <div className="text-xs font-semibold text-glow-charcoal">{d.label}</div>
                      <div className="text-[10px] text-glow-muted">{d.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time selection */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-glow-muted mb-2">
                  2. Select Time (EDT)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {times.map((t, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedTime(t)}
                      className={`py-2 px-3 rounded-xl border text-xs font-medium text-center transition-all ${
                        selectedTime === t
                          ? "bg-glow-charcoal text-white border-glow-charcoal shadow-sm"
                          : "bg-white border-glow-border text-glow-charcoal hover:border-glow-gold"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact info inputs */}
              <div className="space-y-3 pt-2 border-t border-glow-border">
                <label className="block text-xs uppercase tracking-wider font-semibold text-glow-muted">
                  3. Your Contact Details
                </label>
                
                <div>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Full Name"
                    className="w-full px-4 py-2.5 rounded-xl border border-glow-border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-glow-gold/40"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Email Address"
                    className="w-full px-4 py-2.5 rounded-xl border border-glow-border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-glow-gold/40"
                  />
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Phone Number"
                    className="w-full px-4 py-2.5 rounded-xl border border-glow-border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-glow-gold/40"
                  />
                </div>

                {/* Pre-checked triage handoff */}
                <label className="flex items-center gap-2.5 pt-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.includeTriageNotes}
                    onChange={(e) => setFormData({ ...formData, includeTriageNotes: e.target.checked })}
                    className="w-4 h-4 rounded text-glow-goldDark border-glow-border focus:ring-glow-gold"
                  />
                  <span className="text-xs text-glow-charcoal font-medium">
                    Transmit my completed clinical triage brief to my clinician prior to the call
                  </span>
                </label>
              </div>

              {/* Submit CTA */}
              <div className="pt-4 border-t border-glow-border">
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-glow-charcoal text-white font-semibold text-sm hover:bg-glow-goldDark transition-all duration-300 shadow-luxury hover:shadow-luxury-hover flex items-center justify-center gap-2"
                >
                  <span>Confirm Consultation Reservation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[11px] text-center text-glow-muted mt-2">
                  Complimentary 15-minute physician-supervised consultation. No charge today.
                </p>
              </div>

            </form>
          </div>
        ) : (
          /* Step 2: Confirmation Screen */
          <div className="p-8 sm:p-10 text-center animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-glow-sageLight text-glow-sage flex items-center justify-center mx-auto mb-5 shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <span className="text-xs uppercase tracking-wider font-bold text-glow-sage block mb-1">
              Consultation Confirmed
            </span>
            <h3 className="font-serif text-3xl font-semibold text-glow-charcoal mb-2">
              We Look Forward to Seeing You, {formData.name.split(" ")[0]}!
            </h3>
            <p className="text-xs sm:text-sm text-glow-muted max-w-sm mx-auto mb-6">
              A calendar invitation and pre-consultation confirmation have been dispatched to <strong className="text-glow-charcoal">{formData.email}</strong>.
            </p>

            {/* Confirmed Details Card */}
            <div className="p-5 rounded-2xl bg-glow-sand/30 border border-glow-border text-left space-y-3 mb-6">
              <div className="flex items-center justify-between text-xs">
                <span className="text-glow-muted">Treatment Focus:</span>
                <span className="font-semibold text-glow-charcoal">{treatment.name}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-glow-muted">Appointment Date:</span>
                <span className="font-semibold text-glow-charcoal">{selectedDate} at {selectedTime}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-glow-muted">Location / Mode:</span>
                <span className="font-semibold text-glow-charcoal">Glow Clinics SoHo or Tele-Consult</span>
              </div>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-glow-border">
                <span className="text-glow-muted">Triage Transmission:</span>
                <span className="font-semibold text-glow-sage flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Synchronized with clinician
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={onClose}
                className="flex-1 py-3.5 rounded-full bg-glow-charcoal text-white text-xs sm:text-sm font-semibold hover:bg-glow-goldDark transition-colors shadow-sm"
              >
                Back to Treatment Summary
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
