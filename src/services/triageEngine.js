import { TREATMENTS } from "../data/treatments";

/**
 * Glow Clinics Clinical Triage Engine
 * Multi-vector heuristic scoring + safety guardrails + sales enablement synthesis
 */
export function evaluateTriage(answers) {
  const {
    primaryConcern = "glow_pores",
    downtimeTolerance = "zero_downtime",
    experienceLevel = "first_time",
    timelineUrgency = "ongoing_wellness",
    personalNotes = ""
  } = answers;

  let primaryId = "hydrafacial";
  let secondaryId = "botox";
  let matchConfidence = 94;
  let safetyNotice = null;
  const clinicalFlags = [];

  // Parse notes for contextual hints
  const notesLower = (personalNotes || "").toLowerCase();
  const mentionsEvent = notesLower.includes("wedding") || notesLower.includes("party") || notesLower.includes("photoshoot") || notesLower.includes("event") || notesLower.includes("trip");
  const mentionsSensitivity = notesLower.includes("sensit") || notesLower.includes("rosacea") || notesLower.includes("redness") || notesLower.includes("eczema");
  const mentionsNervous = notesLower.includes("nervous") || notesLower.includes("scared") || notesLower.includes("first time") || notesLower.includes("needle");
  const mentionsForehead = notesLower.includes("forehead") || notesLower.includes("11") || notesLower.includes("frown") || notesLower.includes("eyes") || notesLower.includes("crow");
  const mentionsScars = notesLower.includes("scar") || notesLower.includes("pore") || notesLower.includes("texture") || notesLower.includes("sag");

  if (mentionsSensitivity) {
    clinicalFlags.push("Reactive / Sensitive skin barrier noted in free-form intake.");
  }
  if (mentionsNervous) {
    clinicalFlags.push("Needle / procedure apprehension identified; practitioner bedside empathy recommended.");
  }

  // --- Clinical Guardrail 1: Imminent Event Constraint (< 7-10 Days) ---
  if (timelineUrgency === "imminent_event") {
    // Injectables and RF microneedling have onset lag and swelling/bruising risk
    primaryId = "hydrafacial";
    matchConfidence = 98;
    safetyNotice = "Event Safety Protocol Activated: Deep RF and high-dose neuromodulators were intentionally deprioritized to eliminate any risk of bruising or flaking before your event.";

    if (primaryConcern === "wrinkles_lines" || mentionsForehead) {
      secondaryId = "botox";
      clinicalFlags.push("Expressed interest in wrinkle reduction; recommended reserving post-event Botox consultation.");
    } else {
      secondaryId = "morpheus8";
    }
  }
  // --- Clinical Guardrail 2: First-Timer Needle Apprehension + Zero Downtime ---
  else if (experienceLevel === "first_time" && downtimeTolerance === "zero_downtime") {
    primaryId = "hydrafacial";
    matchConfidence = 96;

    if (primaryConcern === "wrinkles_lines") {
      secondaryId = "botox";
      clinicalFlags.push("Patient interested in wrinkle softening but requested 0 downtime; recommend gentle HydraFacial now + educational physician consultation.");
    } else if (primaryConcern === "texture_scars") {
      secondaryId = "morpheus8";
      clinicalFlags.push("Patient wants texture remodeling; introduce non-invasive HydraFacial first to build trust, then discuss Morpheus8 roadmap.");
    } else {
      secondaryId = "botox";
    }
  }
  // --- Clinical Branch 3: Acne Scars / Texture / Deep Remodeling ---
  else if (primaryConcern === "texture_scars" || (mentionsScars && downtimeTolerance === "moderate_downtime")) {
    if (downtimeTolerance === "zero_downtime") {
      // Cannot do Morpheus8 with 0 downtime
      primaryId = "hydrafacial";
      secondaryId = "morpheus8";
      safetyNotice = "Downtime Preference Calibration: Morpheus8 provides the deepest acne scar remodeling but requires 2–3 days recovery. We've selected HydraFacial for immediate refinement and paired it with a Morpheus8 consultation.";
      matchConfidence = 92;
    } else {
      primaryId = "morpheus8";
      secondaryId = "hydrafacial";
      matchConfidence = 97;
    }
  }
  // --- Clinical Branch 4: Wrinkles & Dynamic Expression Lines ---
  else if (primaryConcern === "wrinkles_lines" || mentionsForehead) {
    if (experienceLevel === "first_time") {
      primaryId = "botox";
      secondaryId = "hydrafacial";
      matchConfidence = 93;
    } else {
      primaryId = "botox";
      secondaryId = "hydrafacial";
      matchConfidence = 99;
    }
  }
  // --- Clinical Branch 5: Preventative Maintenance / Mixed Goals ---
  else if (primaryConcern === "preventative_maintenance") {
    if (downtimeTolerance === "moderate_downtime" && experienceLevel === "experienced") {
      primaryId = "morpheus8";
      secondaryId = "botox";
      matchConfidence = 94;
    } else {
      primaryId = "hydrafacial";
      secondaryId = "botox";
      matchConfidence = 95;
    }
  }
  // --- Default Fallback: Glow & Pores ---
  else {
    primaryId = "hydrafacial";
    secondaryId = "botox";
    matchConfidence = 98;
  }

  const primaryTreatment = TREATMENTS[primaryId];
  const secondaryTreatment = TREATMENTS[secondaryId];

  // Dynamic AI rationale synthesis
  const personalizedRationale = generateRationale({
    primaryTreatment,
    answers,
    timelineUrgency,
    downtimeTolerance,
    experienceLevel,
    notesLower
  });

  // Sales Staff Consultation Brief (The 5-Minute Time Saver)
  const salesBrief = generateSalesBrief({
    answers,
    primaryTreatment,
    secondaryTreatment,
    clinicalFlags,
    matchConfidence,
    notesLower
  });

  return {
    primaryTreatment,
    secondaryTreatment,
    matchConfidence,
    safetyNotice,
    clinicalFlags,
    personalizedRationale,
    salesBrief,
    timestamp: new Date().toISOString()
  };
}

function generateRationale({ primaryTreatment, answers, timelineUrgency, downtimeTolerance, experienceLevel, notesLower }) {
  const parts = [];

  if (primaryTreatment.id === "hydrafacial") {
    parts.push(
      `Based on your goal of radiant, healthy skin and your preference for ${
        downtimeTolerance === "zero_downtime" ? "zero downtime" : "gentle non-invasive treatments"
      }, the **HydraFacial Deluxe** is your optimal clinical match.`
    );
    if (timelineUrgency === "imminent_event") {
      parts.push(
        "Because you have an event or important milestone approaching within the next 7–10 days, this medical-grade treatment gives you instant 'glass-skin' radiance without risk of peeling, pinpoint marks, or swelling."
      );
    } else {
      parts.push(
        "It deeply decongests pores via vortex-fusion extraction while infusing intensive hyaluronic acid and peptides, restoring immediate moisture barrier radiance."
      );
    }
  } else if (primaryTreatment.id === "botox") {
    parts.push(
      "Your intake indicates a focus on smoothing dynamic facial expression lines (such as forehead creases, frown lines, or crow's feet) while maintaining a natural, refreshed aesthetic."
    );
    parts.push(
      `With your timeline and ${
        downtimeTolerance === "zero_downtime" ? "low downtime need" : "comfortable recovery expectations"
      }, **Precision Neuromodulators (Botox® / Dysport®)** provide targeted relaxation of hyperactive muscle contractions with virtually no recovery time.`
    );
    if (timelineUrgency === "near_future") {
      parts.push(
        "Booking now gives your facial muscles the ideal 10–14 day window to achieve smooth, photo-ready peak results before your upcoming plans."
      );
    }
  } else if (primaryTreatment.id === "morpheus8") {
    parts.push(
      "Because you are seeking substantive textural remodeling, pore refinement, and structural collagen tightening—and your schedule accommodates 2 to 3 days of mild recovery—**Morpheus8 RF Microneedling** is the definitive clinical recommendation."
    );
    parts.push(
      "By combining medical microneedling with radiofrequency thermal coagulation at targeted subdermal depths, it reorganizes the skin's building blocks, repairing acne scars and restoring youthful elasticity far beyond surface treatments."
    );
  }

  if (notesLower && (notesLower.includes("dry") || notesLower.includes("sensitive"))) {
    parts.push(
      "We've also flagged your mention of sensitive or dry skin in your intake notes; our aesthetician will select soothing barrier-repair serums specifically formulated for your complexion."
    );
  }

  return parts.join(" ");
}

function generateSalesBrief({ answers, primaryTreatment, secondaryTreatment, clinicalFlags, matchConfidence, notesLower }) {
  const concernLabels = {
    glow_pores: "Dehydration, Congestion & Radiance",
    wrinkles_lines: "Dynamic Expression Lines & Forehead Wrinkles",
    texture_scars: "Acne Scars, Deep Textural Irregularity & Laxity",
    preventative_maintenance: "Preventative Anti-Aging & Balanced Refinement"
  };

  const timelineLabels = {
    imminent_event: "Imminent (Within 7–10 days) — TIME CRITICAL",
    near_future: "2–4 Weeks — Ideal Treatment Settlement Window",
    ongoing_wellness: "Ongoing / Flexible Maintenance Routine"
  };

  const downtimeLabels = {
    zero_downtime: "Strict Zero Downtime (Must look normal immediately)",
    minimal_downtime: "Under 24 Hours (Minor pinkness ok)",
    moderate_downtime: "2–3 Days (Can take a recovery weekend)"
  };

  let primaryObjection = "Downtime or fear of looking artificial/frozen.";
  let openingHook = `“Hi there! I reviewed your Glow Triage assessment. I see you're prioritizing ${concernLabels[answers.primaryConcern] || "radiant skin"}—let's walk through how we customize this for you.”`;
  let suggestedUpsell = `${primaryTreatment.complementaryAddon.name} (${primaryTreatment.complementaryAddon.price})`;

  if (answers.experienceLevel === "first_time") {
    primaryObjection = "Procedure anxiety, pain apprehension, fear of overtreatment.";
    openingHook = `“Welcome to Glow Clinics! I noticed this might be your first visit with us. Our top priority is making sure you feel completely comfortable and educated before touching a single tool.”`;
  } else if (answers.timelineUrgency === "imminent_event") {
    primaryObjection = "Risk of bruising or red flaking right before their big event.";
    openingHook = `“I see you have an important event coming up very soon! You're in safe hands—we've filtered your plan specifically for zero-downtime glow so you look flawless on the day.”`;
  }

  return {
    clientProfile: `${answers.experienceLevel === "first_time" ? "First-Time Med-Spa Guest" : "Experienced Aesthetic Client"} • ${answers.timelineUrgency === "imminent_event" ? "Event Focused" : "Routine Focused"}`,
    primaryConcernDisplay: concernLabels[answers.primaryConcern] || answers.primaryConcern,
    downtimeToleranceDisplay: downtimeLabels[answers.downtimeTolerance] || answers.downtimeTolerance,
    timelineDisplay: timelineLabels[answers.timelineUrgency] || answers.timelineUrgency,
    primaryRecommended: primaryTreatment.name,
    secondaryRecommended: secondaryTreatment.name,
    matchScore: `${matchConfidence}% Match`,
    flags: clinicalFlags,
    patientNoteVerbatim: answers.personalNotes || "None provided by client.",
    salesTalkingPoints: [
      openingHook,
      `Validate their downtime constraint: Reassure client that ${primaryTreatment.name} requires ${primaryTreatment.downtime}.`,
      `Educate on pairing: Mention how ${secondaryTreatment.name} can serve as Phase 2 after initial results.`
    ],
    primaryObjectionRisk: primaryObjection,
    suggestedAddonUpsell: suggestedUpsell
  };
}
