import type {
  ContraindicationId,
  DowntimeTolerance,
  ExperienceLevel,
  PrimaryConcern,
  TimelineUrgency,
  TreatmentId,
  TreatmentProtocol,
  TriageInput,
} from './types';

export const TREATMENT_CATALOG: Record<TreatmentId, TreatmentProtocol> = {
  hydrafacial: {
    id: 'hydrafacial',
    name: 'HydraFacial Deluxe + Glow Infusion',
    shortName: 'HydraFacial Deluxe',
    tagline: 'Instant glass skin with zero recovery time',
    category: 'Hydration & Radiance',
    badge: 'Zero-Downtime Gateway',
    description:
      'A medical-grade 3-step hydradermabrasion protocol combining gentle vortex extraction, mild exfoliation, and targeted infusion of hyaluronic acid, peptides, and antioxidants.',
    duration: '45-60 mins',
    downtime: '0 hours (Event-ready immediately)',
    downtimeSummary: 'Zero downtime',
    discomfort: '1 / 5 (Soothing & non-invasive)',
    resultsOnset: 'Immediate radiance after session',
    longevity: '3 to 4 weeks',
    priceRange: '$225 - $295',
    idealFor: [
      'Congested pores and surface dullness',
      'Dehydrated or reactive skin barriers',
      'Milestone events or photography within 1 to 7 days',
      'First-time med-spa guests seeking a gentle entry point',
    ],
    contraindicationsSummary:
      'Defer if active open lesions, cold sores, or cystic skin infection are present in the treatment area; modify booster acids during pregnancy.',
    complementaryAddon: {
      name: 'Dermaplaning Surface Smoothing',
      price: '+$65',
      reason:
        'Clears surface vellus hair and dry corneocytes so hydrating serums absorb evenly.',
    },
  },
  botox: {
    id: 'botox',
    name: 'Precision Neuromodulators (Botox / Dysport)',
    shortName: 'Precision Neuromodulators',
    tagline: 'Natural expression-line softening without a frozen look',
    category: 'Expression Lines & Smoothing',
    badge: 'Dynamic Line Standard',
    description:
      'Targeted micro-dosed neuromodulator placement by licensed medical practitioners to relax hyperactive facial muscles, softening forehead creases, glabella 11s, and crow’s feet.',
    duration: '20-30 mins',
    downtime: 'Under 2 hours (minor pinpoint bumps settle quickly)',
    downtimeSummary: 'Under 2 hours',
    discomfort: '2 / 5 (Brief pinch, ice or topical numbing available)',
    resultsOnset: 'Begins day 3-5; full settlement at day 14',
    longevity: '3 to 4 months',
    priceRange: '$14 / unit (Avg. $280 - $520)',
    idealFor: [
      'Dynamic forehead lines and frown creases (11s)',
      'Crow’s feet around the outer eye',
      'Preventative softening before lines etch at rest',
      'Clients with at least 14 days before major photography',
    ],
    contraindicationsSummary:
      'Excluded during pregnancy or breastfeeding, with neuromuscular disorders, active local skin infection, or events within 7-10 days.',
    complementaryAddon: {
      name: 'Targeted Lip Flip / Glabella Balancing',
      price: '+$120',
      reason:
        'Subtle micro-unit balancing for harmonious upper-face and lip-border proportion.',
    },
  },
  morpheus8: {
    id: 'morpheus8',
    name: 'Morpheus8 RF Microneedling & Remodeling',
    shortName: 'Morpheus8 RF Microneedling',
    tagline: 'Subdermal collagen remodeling and structural tightening',
    category: 'Texture, Scars & Tightening',
    badge: 'Deep Collagen Remodeling',
    description:
      'Fractional radiofrequency microneedling delivering controlled thermal energy up to 4mm below the surface to remodel acne scarring, refine coarse pores, and firm lower-face laxity.',
    duration: '75-90 mins (includes 45-min topical numbing)',
    downtime: '2 to 3 days (mild sunburn pinkness and micro-grid texture)',
    downtimeSummary: '2-3 days recovery',
    discomfort: '3.5 / 5 (Managed with prescription-strength topical numbing)',
    resultsOnset: 'Collagen remodeling begins week 3; peaks at months 2-3',
    longevity: '12 to 18+ months',
    priceRange: '$850 - $1,150 / session',
    idealFor: [
      'Atrophic acne scarring and deep textural irregularity',
      'Enlarged pores and mild-to-moderate skin laxity',
      'Lower-face and jawline firmness',
      'Clients able to schedule a quiet recovery weekend',
    ],
    contraindicationsSummary:
      'Excluded with pacemakers or electrical implants, pregnancy/nursing, recent isotretinoin use, active cystic infection, or imminent events.',
    complementaryAddon: {
      name: 'Exosome Regenerative Recovery Serum',
      price: '+$195',
      reason:
        'Post-procedure cellular recovery complex designed to calm erythema faster and support collagen synthesis.',
    },
  },
};

export interface WizardOption<T extends string> {
  id: T;
  label: string;
  description: string;
  badge?: string;
  highlightTag?: string;
  safetyNote?: string;
}

export const WIZARD_CONCERN_OPTIONS: WizardOption<PrimaryConcern>[] = [
  {
    id: 'glow_pores',
    label: 'Dullness, Congestion & Instant Radiance',
    description:
      'Deep pore cleansing, intense barrier hydration, and immediate luminous finish.',
    highlightTag: 'Skin Health',
  },
  {
    id: 'wrinkles_lines',
    label: 'Expression Lines & Dynamic Wrinkles',
    description:
      'Soften forehead lines, 11s frown creases, or crow’s feet around the eyes.',
    highlightTag: 'Facial Smoothing',
  },
  {
    id: 'texture_scars',
    label: 'Acne Scars, Deep Texture & Skin Laxity',
    description:
      'Remodel uneven scarring, tighten laxity, and stimulate deep structural collagen.',
    highlightTag: 'Deep Collagen',
  },
  {
    id: 'preventative_maintenance',
    label: 'Preventative Anti-Aging & Balanced Refinement',
    description:
      'Maintain elasticity, refresh overall tone, and build a long-term clinical plan.',
    highlightTag: 'Preventative',
  },
];

export const WIZARD_DOWNTIME_OPTIONS: WizardOption<DowntimeTolerance>[] = [
  {
    id: 'zero_downtime',
    label: 'Zero Downtime: Event-Ready Immediately',
    description:
      'Need to walk out glowing with no redness, peeling, or recovery window.',
    badge: '0 Days Recovery',
  },
  {
    id: 'minimal_downtime',
    label: 'Minimal: Quick Recovery Under 24 Hours',
    description:
      'Minor pinpoint marks or slight flush that settles by the next morning is fine.',
    badge: '< 24 Hours',
  },
  {
    id: 'moderate_downtime',
    label: 'Moderate: 2 to 3 Days for Deeper Remodeling',
    description:
      'Comfortable taking a quiet weekend of mild pinkness for stronger collagen results.',
    badge: '2-3 Days',
  },
];

export const WIZARD_EXPERIENCE_OPTIONS: WizardOption<ExperienceLevel>[] = [
  {
    id: 'first_time',
    label: 'First-Time Guest / Prefer Non-Invasive',
    description:
      'New to medical aesthetics or hesitant about needles and heat devices; prefer a calm entry point.',
  },
  {
    id: 'moderate_experience',
    label: 'Open to Light Injectables & Active Facials',
    description:
      'Comfortable with clinical facials and open to conservative, natural-looking injectables.',
  },
  {
    id: 'experienced',
    label: 'Experienced Aesthetic Patient',
    description:
      'Familiar with neuromodulators, RF microneedling, and staged clinical protocols.',
  },
];

export const WIZARD_TIMELINE_OPTIONS: WizardOption<TimelineUrgency>[] = [
  {
    id: 'imminent_event',
    label: 'Within 7 to 10 Days (Upcoming Event or Shoot)',
    description:
      'A wedding, gala, or photography date is right around the corner.',
    safetyNote:
      'Hard Safety Gate: Excludes RF microneedling and neuromodulators to prevent bruising or mid-onset asymmetry.',
  },
  {
    id: 'near_future',
    label: 'In 2 to 4 Weeks (Strategic Preparation)',
    description:
      'Allows neuromodulators to settle cleanly or starts an initial collagen plan.',
    safetyNote: 'Full treatment menu eligible unless contraindicated.',
  },
  {
    id: 'ongoing_wellness',
    label: 'Ongoing Skin Health & Maintenance',
    description:
      'No urgent deadline; focused on steady, high-value skin longevity.',
    safetyNote: 'Supports phased multi-modality planning.',
  },
];

export interface ContraindicationOption {
  id: ContraindicationId;
  label: string;
  detail: string;
  clinicalImpact: string;
}

export const CONTRAINDICATION_OPTIONS: ContraindicationOption[] = [
  {
    id: 'pregnancy_nursing',
    label: 'Currently pregnant or breastfeeding',
    detail: 'Excludes neuromodulators and radiofrequency energy.',
    clinicalImpact: 'Blocks Botox and Morpheus8; flags pregnancy-safe HydraFacial boosters.',
  },
  {
    id: 'pacemaker_metal_implant',
    label: 'Pacemaker, defibrillator, or facial electrical implant',
    detail: 'Radiofrequency current is contraindicated with implanted electronics.',
    clinicalImpact: 'Blocks Morpheus8 RF Microneedling.',
  },
  {
    id: 'recent_isotretinoin',
    label: 'Oral isotretinoin (Accutane) within the past 6 months',
    detail: 'Thinned skin barrier requires gentle non-ablative care.',
    clinicalImpact: 'Blocks Morpheus8 RF Microneedling; flags barrier-first protocol.',
  },
  {
    id: 'active_skin_infection',
    label: 'Active cold sore, open skin lesion, or cystic infection',
    detail: 'All active aesthetic procedures must wait until skin barrier clears.',
    clinicalImpact: 'Triggers Physician Clearance Required across all modalities.',
  },
  {
    id: 'neuromuscular_disorder',
    label: 'Diagnosed neuromuscular disorder (e.g., myasthenia gravis)',
    detail: 'Neuromodulator injections require specialist medical clearance.',
    clinicalImpact: 'Blocks Precision Neuromodulators.',
  },
];

export interface QuickScenarioPreset {
  id: string;
  label: string;
  description: string;
  input: TriageInput;
}

export const QUICK_SCENARIO_PRESETS: QuickScenarioPreset[] = [
  {
    id: 'bride_override',
    label: 'Wedding in 5 Days (Note Override)',
    description:
      'Selects acne scars + moderate downtime, but mentions an imminent wedding in free-text notes.',
    input: {
      primaryConcern: 'texture_scars',
      downtimeTolerance: 'moderate_downtime',
      experienceLevel: 'moderate_experience',
      timelineUrgency: 'ongoing_wellness',
      contraindications: [],
      personalNotes:
        'My sister’s wedding is in 5 days and I want my acne scars and pores smoother for photos.',
    },
  },
  {
    id: 'pregnancy_gate',
    label: 'Pregnancy Safety Gate',
    description:
      'Requests expression-line smoothing while pregnant; blocks Botox and Morpheus8 safely.',
    input: {
      primaryConcern: 'wrinkles_lines',
      downtimeTolerance: 'minimal_downtime',
      experienceLevel: 'moderate_experience',
      timelineUrgency: 'near_future',
      contraindications: ['pregnancy_nursing'],
      personalNotes:
        'Second trimester, looking to soften forehead tension safely.',
    },
  },
  {
    id: 'physician_clear',
    label: 'Active Flare Escalation',
    description:
      'Reports an active skin infection / cold sore in notes; routes to Physician Clearance.',
    input: {
      primaryConcern: 'glow_pores',
      downtimeTolerance: 'zero_downtime',
      experienceLevel: 'first_time',
      timelineUrgency: 'near_future',
      contraindications: ['active_skin_infection'],
      personalNotes:
        'I currently have a cold sore near my lip and am nervous about irritation.',
    },
  },
];
