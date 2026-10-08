# Glow Clinics — Med-Spa Appointment Triage Prototype

A consumer-facing clinical discovery and appointment triage web application built for "Glow Clinics."

Designed to eliminate the **first 5 minutes of basic discovery** on consultation calls by helping prospective clients identify their ideal aesthetic treatment, understand recovery downtime, and schedule a consultation with pre-filled clinical notes.

---

## 🌟 Key Features

1. **Warm Minimalist Luxury UI/UX:**
   - Editorial serif typography, calming alabaster & champagne gold tones, and fluid micro-interactions tailored for high-end medical aesthetics.
2. **5-Step Clinical Intake Wizard:**
   - Evaluates primary aesthetic focus, downtime tolerance, procedural experience level, event timeline urgency, and open-ended client notes.
3. **Clinical Safety Guardrails & Heuristics:**
   - Automatically prevents contraindicated recommendations (e.g., blocks RF microneedling and high-dose neuromodulators if an event is within 7–10 days).
   - Recommends 1 primary treatment and 1 secondary/phase 2 treatment with clinical rationale, recovery profiles, and pricing.
4. **Interactive Consultation Booking:**
   - Select date and time slots, enter patient contact information, and receive instant confirmation with celebratory micro-interactions.
5. **Sales Staff Enablement Drawer (The 5-Minute Time Saver):**
   - Click **"Sales Staff View"** to inspect the pre-call clinical briefing note: client archetype, clinical flags, word-for-word opening hook, and 1-click markdown copy for CRM integration.
6. **Built-in Evaluator Case Study Drawer:**
   - Click **"Evaluator Notes"** in the navigation bar to read the full architectural rationale, clinical research, assumptions, and future production roadmap directly on the hosted prototype.

---

## 🚀 Quick Start (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build for production (outputs to dist/)
npm run build
```

---

## 🌐 Deploy to Netlify in 60 Seconds

### Method 1: Netlify Drop (Instant Drag-and-Drop)
1. Run `npm run build` in your terminal.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag and drop the generated `dist` folder onto the page.
4. Your site will be live instantly!

### Method 2: Git Repository Connection
1. Push this folder to a GitHub repository.
2. Connect the repository in your Netlify dashboard.
3. Build settings will automatically be detected via `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

---

## 📂 Project Structure

```
├── dist/                          # Production-ready static output for Netlify
├── public/
│   └── _redirects                 # SPA routing configuration for Netlify
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             # Luxury navigation with reset & modal toggles
│   │   ├── Hero.jsx               # Brand hero with value pillars and menu preview
│   │   ├── TriageWizard.jsx       # 5-step interactive card wizard
│   │   ├── AnalysisLoading.jsx    # Simulated AI clinical synthesis state
│   │   ├── ResultsView.jsx        # Treatment recommendation breakdown & specs
│   │   ├── BookingModal.jsx       # Interactive calendar scheduling & confetti
│   │   ├── SalesStaffDrawer.jsx   # 5-minute sales consultation briefing drawer
│   │   └── EvaluatorNotesModal.jsx# Case study & architecture notes modal
│   ├── data/
│   │   ├── treatments.js          # Top 3 clinical treatments data
│   │   └── questions.js           # 5 intake triage questions
│   ├── services/
│   │   └── triageEngine.js        # Clinical scoring, guardrails, & sales brief builder
│   ├── App.jsx                    # Root application state orchestrator
│   ├── index.css                  # Tailwind styles and luxury scrollbars
│   └── main.jsx                   # React entrypoint
├── DESIGN_AND_TECHNICAL_CHOICES.md# Complete evaluation write-up
├── netlify.toml                   # Netlify automated build configuration
├── tailwind.config.js             # Luxury brand design tokens & animations
└── vite.config.js                 # Vite build tooling configuration
```

---

## 📄 Documentation
For detailed design decisions, clinical research, and technical rationale, see [DESIGN_AND_TECHNICAL_CHOICES.md](./DESIGN_AND_TECHNICAL_CHOICES.md).
