# Glow Clinics | Deterministic Clinical Pre-Consultation & Sales Handoff

A zero-hallucination clinical intake and agency sales handoff application built with **React, TypeScript, Tailwind CSS, and Vitest**.

## The Problem

Medical aesthetics sales teams spend the opening minutes of every consultation call asking the same basic discovery questions: primary concern, recovery tolerance, prior experience, event deadlines, and medical contraindications. When clinics try to automate this with open-ended AI chatbots, generative models can hallucinate unsafe treatment advice (such as recommending radiofrequency microneedling to a pregnant guest or neuromodulators days before a wedding).

## Why Deterministic Rules Beat LLMs Here

Glow Clinics replaces generative guessing with a pure, auditable TypeScript finite-state rule engine (`src/engine/triageEngine.ts`):

1. **Free-Text Signal Parser**: Scans optional client notes for near-term event cues (`"wedding is in 5 days"`) and medical safety keywords (`"pregnant"`, `"pacemaker"`, `"Accutane"`, `"cold sore"`), even if checkboxes were missed.
2. **Hard Contraindication Gate**: Excludes medically unsafe modalities before any ranking occurs. Active skin infections escalate all treatments to `Physician Clearance Required`.
3. **Timeline & Downtime Filter**: Enforces 7-10 day event protection and zero-downtime constraints.
4. **Auditable Rule Trace + Sales Handoff**: Every recommendation outputs the exact `RuleTrace[]` IDs that produced it, a pre-answered sales brief, a Markdown summary for Slack/notes, a CRM webhook JSON payload, and a downloadable `.ics` calendar invite.

## Key Features

- **6-Step Client Pre-Screen**: Covers Primary Focus, Downtime Comfort, Clinical Experience, Target Timeline, Clinical Safety Checklist, and Optional Notes (with 1-click edge-case presets).
- **Deterministic Rule Trace Drawer**: Lets practitioners and reviewers inspect the exact rule IDs (`RULE-EVENT-01`, `GATE-CONTRA-PREG`, `RULE-NOTE-EVENT-ESCALATE`) behind every decision.
- **Agency Sales Handoff Console**: Persistent `localStorage` lead queue with status filters (`New`, `Reviewed`, `Booked`), recommended opening call hooks, safety exclusions, objection prep, Markdown copy, and CRM JSON export.
- **Shareable URL State & `.ics` Scheduling**: Encodes intake state into `?c=...` query parameters and generates valid RFC 5545 calendar invites with dynamic upcoming clinic dates.

## Verification & Local Setup

```bash
npm install
npm run typecheck
npm test
npm run build
```

The Vitest suite exhaustively tests all **108 structured intake combinations** (`4 concerns x 3 downtimes x 3 experience levels x 3 timelines`) alongside adversarial contraindication and free-text safety scenarios.

## Deployment

Includes `public/_redirects` and `netlify.toml` for single-page app routing on Netlify, Vercel, or any static host.
