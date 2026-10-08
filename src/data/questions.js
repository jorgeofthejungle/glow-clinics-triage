export const TRIAGE_QUESTIONS = [
  {
    id: "primaryConcern",
    stepNumber: 1,
    title: "What is your primary aesthetic focus today?",
    subtitle: "Select the main goal that brought you to Glow Clinics.",
    icon: "Sparkles",
    options: [
      {
        id: "glow_pores",
        label: "Dullness, Congestion & Instant Radiance",
        description: "Looking for deep pore cleansing, intense hydration, and immediate glowing glass skin.",
        iconName: "Droplets",
        highlightTag: "Skin Health"
      },
      {
        id: "wrinkles_lines",
        label: "Expression Lines & Dynamic Wrinkles",
        description: "Looking to soften forehead lines, 11s frown creases, or crow's feet around eyes.",
        iconName: "Smile",
        highlightTag: "Facial Smoothing"
      },
      {
        id: "texture_scars",
        label: "Acne Scars, Deep Texture & Skin Laxity",
        description: "Looking to remodel rough texture, tighten loose skin, and stimulate deep structural collagen.",
        iconName: "Layers",
        highlightTag: "Deep Collagen"
      },
      {
        id: "preventative_maintenance",
        label: "Preventative Anti-Aging & Balanced Refinement",
        description: "Looking to refresh overall facial tone, maintain elasticity, and preserve natural youthfulness.",
        iconName: "Shield",
        highlightTag: "Preventative"
      }
    ]
  },
  {
    id: "downtimeTolerance",
    stepNumber: 2,
    title: "What is your comfort level with recovery & downtime?",
    subtitle: "Different modalities have different post-treatment healing timelines.",
    icon: "Clock",
    options: [
      {
        id: "zero_downtime",
        label: "Zero Downtime — Event Ready Immediately",
        description: "I want to walk out glowing with zero redness, peeling, or recovery time.",
        badge: "0 Days Recovery",
        recommendedFor: "HydraFacial"
      },
      {
        id: "minimal_downtime",
        label: "Minimal — Quick recovery under 24 hours",
        description: "Tiny pinpoint marks or slight flush that disappears by tomorrow morning is fine.",
        badge: "< 24 Hours",
        recommendedFor: "Botox / Peels"
      },
      {
        id: "moderate_downtime",
        label: "Moderate — 2 to 3 days of mild pinkness for deeper results",
        description: "Willing to take a weekend of mild sunburn-like erythema to get transformative collagen results.",
        badge: "2–3 Days",
        recommendedFor: "RF Microneedling"
      }
    ]
  },
  {
    id: "experienceLevel",
    stepNumber: 3,
    title: "How experienced are you with clinical aesthetic treatments?",
    subtitle: "Helps us calibrate comfort levels and practitioner technique.",
    icon: "UserCheck",
    options: [
      {
        id: "first_time",
        label: "First-Time Visitor / Prefer Non-Invasive",
        description: "New to med spas; hesitant about needles or high heat devices. Want a calming, gentle start.",
        iconName: "Heart"
      },
      {
        id: "moderate_experience",
        label: "Open to Light Injectables & Active Facials",
        description: "Have done facials and chemical peels; curious or comfortable with conservative micro-dosed Botox.",
        iconName: "Sparkle"
      },
      {
        id: "experienced",
        label: "Experienced Aesthetic Patient",
        description: "Regularly receive injectables, laser skin resurfacing, or advanced medical skincare.",
        iconName: "Award"
      }
    ]
  },
  {
    id: "timelineUrgency",
    stepNumber: 4,
    title: "When do you need your skin to look its absolute best?",
    subtitle: "Safety timing is critical: certain treatments require days to settle.",
    icon: "Calendar",
    options: [
      {
        id: "imminent_event",
        label: "Within 7 to 10 Days (Upcoming Event / Photoshoot)",
        description: "A wedding, gala, or important date is right around the corner. Safety is top priority.",
        safetyAlert: "Clinical Guardrail: Excludes deep RF or high-dose injectables to avoid event bruising."
      },
      {
        id: "near_future",
        label: "In 2 to 4 Weeks (Strategic Preparation)",
        description: "Ideal window allowing injectables to settle or initial collagen to awaken beautifully.",
        safetyAlert: "Optimal Window: Full treatment menu safely eligible."
      },
      {
        id: "ongoing_wellness",
        label: "Ongoing Long-Term Skin Health Routine",
        description: "No urgent deadline. Focused on high-ROI preventative maintenance and skin longevity.",
        safetyAlert: "Continuous Plan: Tailored for seasonal clinical maintenance."
      }
    ]
  },
  {
    id: "personalNotes",
    stepNumber: 5,
    title: "In your own words: Is there anything specific we should know?",
    subtitle: "Our AI clinical engine will analyze your note for personalized consultation talking points.",
    icon: "FileEdit",
    isFreeForm: true,
    placeholder: "Example: 'I have dry skin and sensitive cheeks. I'm attending my sister's wedding in two weeks and want my forehead lines softened without looking stiff.'",
    guidanceBullets: [
      "Skin sensitivities or allergies (e.g. rosacea, aspirin allergy)",
      "Specific zones you care about most (eyes, forehead, jawline)",
      "Past experiences with other clinics"
    ]
  }
];
