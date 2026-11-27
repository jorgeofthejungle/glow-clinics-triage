# Glow Clinics | Personalized Aesthetic Consultation & Staff Handoff

A zero-hallucination clinical intake and agency sales handoff application built with **React, TypeScript, Tailwind CSS, and Vitest**.

## Architecture: Clean Separation of Customer & Staff Views

- **`/` (Customer-Facing Clinic Site)**: A luxury med-spa pre-consultation experience. Guests complete a 6-step clinical intake, receive a tailored treatment plan with plain-English safety guidance, share their plan URL, and book a consultation with a `.ics` calendar invite. Zero internal sales jargon or developer tooling appears in the patient flow.
- **`/staff` (Internal Staff Portal, linked discreetly in the footer)**: The agency Sales Handoff Console. Shows every booked lead with pre-answered discovery notes, automated safety exclusions, recommended call opening scripts, deterministic rule traces, Markdown briefs, and CRM webhook JSON exports.

## Why Deterministic Rules Beat LLMs Here

Glow Clinics replaces generative guessing with a pure, auditable TypeScript finite-state rule engine (`src/engine/triageEngine.ts`):

1. **Free-Text Signal Parser**: Scans optional client notes for near-term event cues (`"wedding is in 5 days"`) and medical safety keywords (`"pregnant"`, `"pacemaker"`, `"Accutane"`, `"cold sore"`), even if checkboxes were missed.
2. **Hard Contraindication Gate**: Excludes medically unsafe modalities before any ranking occurs. Active skin infections escalate all treatments to `Physician Clearance Required`.
3. **Timeline & Downtime Filter**: Enforces 7-10 day event protection and zero-downtime constraints.
4. **Auditable Rule Trace + Sales Handoff**: Every recommendation emits `RuleTrace[]` IDs, practitioner confirmations, Markdown briefs, and CRM webhook JSON payloads.

## Verification & Local Setup

```bash
npm install
npm run typecheck
npm test
npm run build
```

The Vitest suite exhaustively tests all **108 structured intake combinations** (`4 concerns x 3 downtimes x 3 experience levels x 3 timelines`) alongside adversarial contraindication and free-text safety scenarios.

## Deployment

Includes `public/_redirects` and `netlify.toml` for single-page app routing (`/` and `/staff`) on Netlify, Vercel, or any static host.
