export const TREATMENTS = {
  hydrafacial: {
    id: "hydrafacial",
    name: "HydraFacial Deluxe + Glow Infusion",
    tagline: "Instant glass skin, zero downtime",
    category: "Hydration & Radiance",
    badge: "Ideal for Beginners & Immediate Events",
    heroImage: "/images/hydrafacial.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
    description:
      "A clinical-grade, 3-step hydradermabrasion treatment combining deep pore vacuum extraction, gentle glycolic exfoliation, and targeted vortex infusion of personalized peptides, antioxidants, and hyaluronic acid.",
    whyRecommend:
      "Because you want immediate skin radiance with absolute zero recovery time, HydraFacial cleanses congested pores and floods the barrier with hydration without causing inflammation or redness.",
    duration: "45–60 mins",
    downtime: "0 hours (Zero downtime)",
    discomfort: "1 / 5 (Soothing & painless)",
    discomfortLevel: 1,
    downtimeLevel: 0,
    resultsOnset: "Instant glow immediately after treatment",
    longevity: "3 to 4 weeks of radiant skin",
    priceRange: "$225 – $295",
    idealFor: [
      "Congested pores & stubborn blackheads",
      "Dehydrated, dull, or stressed skin",
      "Events or photography within 1 to 7 days",
      "First-time med-spa visitors looking for a relaxing entry"
    ],
    contraindications: "Active open skin lesions or cystic infection on the treatment area.",
    complementaryAddon: {
      name: "Dermaplaning Surface Smoothing",
      price: "+$65",
      reason: "Removes peach fuzz and surface dead cells so HydraFacial serums penetrate 2x deeper."
    }
  },
  botox: {
    id: "botox",
    name: "Precision Neuromodulators (Botox® / Dysport®)",
    tagline: "Natural wrinkle softening without the frozen look",
    category: "Expression Lines & Smoothing",
    badge: "Gold Standard for Dynamic Lines",
    heroImage: "/images/botox.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80",
    description:
      "Precision micro-injections administered by licensed medical practitioners that temporarily relax specific hyperactive facial muscle contractions, smoothing existing expression lines and preventing deeper dermal creases.",
    whyRecommend:
      "Because your primary priority is softening expression lines (forehead, 11s, or crow's feet) and you have at least 10–14 days before any key event, neuromodulators deliver targeted, natural-looking smoothing.",
    duration: "20–30 mins",
    downtime: "Under 2 hours (tiny pinpoint bumps disappear quickly)",
    discomfort: "2 / 5 (Quick pinch, topical numbing or ice applied)",
    discomfortLevel: 2,
    downtimeLevel: 1,
    resultsOnset: "Softening starts day 3–5; full peak results at day 14",
    longevity: "3 to 4 months",
    priceRange: "$14 / unit (Avg. $280 – $520)",
    idealFor: [
      "Dynamic forehead lines & frown furrow lines ('11s')",
      "Crow's feet around eyes",
      "Preventative anti-aging before lines etch permanently",
      "Natural brow elevation and relaxed, rested facial appearance"
    ],
    contraindications: "Pregnancy/breastfeeding, neuromuscular disorders, event in <7 days (onset delay).",
    complementaryAddon: {
      name: "Targeted Lip Flip / Glabella Balancing",
      price: "+$120",
      reason: "Subtle 4-unit micro-lift for fuller upper lip curvature and harmonious facial balance."
    }
  },
  morpheus8: {
    id: "morpheus8",
    name: "Morpheus8 RF Microneedling & Remodeling",
    tagline: "Deep subdermal collagen remodeling & tightening",
    category: "Texture, Scars & Tightening",
    badge: "Maximum Structural Transformation",
    heroImage: "/images/morpheus8.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    description:
      "A breakthrough medical device combining medical-grade microneedling with radiofrequency energy that penetrates up to 4mm deep into the dermis and adipose layer to stimulate unprecedented collagen and elastin synthesis.",
    whyRecommend:
      "Because you are targeting textural irregularity, acne scarring, or firmness, and your schedule accommodates 2–3 days of mild recovery, Morpheus8 provides the deepest cellular regeneration and structural lifting available without surgery.",
    duration: "75–90 mins (includes 45 min topical numbing)",
    downtime: "2 to 3 days (Mild sunburn pinkness & microscopic dotting)",
    discomfort: "3.5 / 5 (Fully managed with clinical topical numbing cream)",
    discomfortLevel: 3.5,
    downtimeLevel: 3,
    resultsOnset: "Collagen remodeling starts week 3; peaks between months 2 and 3",
    longevity: "12 to 18+ months",
    priceRange: "$850 – $1,150 / session",
    idealFor: [
      "Stubborn acne scarring & textural unevenness",
      "Enlarged pores and loss of skin elasticity",
      "Subtle lower face contouring and jawline tightening",
      "Clients seeking long-term structural remodeling"
    ],
    contraindications: "Active cystic breakouts, cardiac pacemakers, pregnancy, upcoming sun vacation <14 days.",
    complementaryAddon: {
      name: "Exosome Regenerative Healing Infusion",
      price: "+$195",
      reason: "Billion-factor cellular peptides that cut post-RF redness in half and boost collagen output."
    }
  }
};
