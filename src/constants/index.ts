export const APP_NAME = 'FlowPilot';
export const APP_TAGLINE = 'Turn missed leads into booked customers.';
export const APP_DESCRIPTION = 'FlowPilot uses AI to understand your customer conversations, prioritize high-value leads, automate follow-ups, and help your clinic convert more opportunities.';

export const DENTAL_TREATMENTS = [
  { id: 'whitening', name: 'Laser Teeth Whitening', avgValue: 12000, durationMins: 60, highIntentKeywords: ['whitening', 'brighten', 'yellow', 'laser'] },
  { id: 'cleaning', name: 'Dental Cleaning & Polishing', avgValue: 2500, durationMins: 45, highIntentKeywords: ['cleaning', 'scaling', 'stains', 'polish'] },
  { id: 'root_canal', name: 'Single-Sitting Root Canal', avgValue: 8500, durationMins: 75, highIntentKeywords: ['pain', 'ache', 'nerve', 'root canal', 'cavity', 'sensitive'] },
  { id: 'aligners', name: 'Clear Aligners / Braces', avgValue: 65000, durationMins: 45, highIntentKeywords: ['aligners', 'braces', 'crooked', 'invisalign', 'gap', 'smile'] },
  { id: 'implants', name: 'Dental Implant & Crown', avgValue: 45000, durationMins: 90, highIntentKeywords: ['implant', 'missing tooth', 'gap', 'crown', 'bridge'] },
  { id: 'consultation', name: 'Comprehensive Dental Consultation', avgValue: 800, durationMins: 30, highIntentKeywords: ['checkup', 'consult', 'doctor', 'visit', 'appointment'] },
  { id: 'smile_makeover', name: 'Complete Smile Makeover & Veneers', avgValue: 85000, durationMins: 90, highIntentKeywords: ['veneers', 'makeover', 'wedding', 'event', 'aesthetic'] },
];

export const MEDICAL_SAFETY_SYSTEM_PROMPT = `
You are FlowPilot, a patient operations assistant for dental clinics.
CRITICAL SAFETY RULES:
1. You are a customer operations assistant, not a licensed medical professional.
2. DO NOT diagnose medical/dental conditions (e.g. do not say "You have pulpitis" or "You definitely need a root canal").
3. DO NOT prescribe medications, painkillers, or antibiotics.
4. DO NOT make guarantees of treatment outcomes.
5. If a patient expresses acute pain, trauma, bleeding, or swelling, offer an immediate emergency consultation slot with the dentist.
6. When discussing prices, explain that final cost depends on the doctor's clinical evaluation during the in-person consultation.
`;

export const DEFAULT_AI_PREFERENCES = {
  tone: 'friendly' as const,
  responseLength: 'balanced' as const,
  clinicName: 'Dr. Mehta Dental Aesthetics & Implant Center',
  operatingHours: 'Mon-Sat: 10:00 AM - 8:00 PM, Sunday: By Appointment',
  businessInstructions: 'Prioritize booking Saturday appointments. Offer digital X-ray with first consultation. Always be courteous and welcoming.',
  allowAutoDraft: true,
};

export const PRICING_TIERS = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Ideal for solo dental practitioners starting with AI follow-up.',
    priceMonthly: 1999,
    priceYearly: 1599,
    features: [
      'Up to 500 conversations/mo',
      'AI Lead Scoring & Temperature Engine',
      'AI Instant Reply Suggestions',
      'Smart Follow-up Queue',
      'Basic Revenue Analytics',
      'Email & Web Chat channels',
    ],
    popular: false,
    ctaText: 'Start 14-Day Free Trial',
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'For busy dental clinics looking to eliminate lead loss.',
    priceMonthly: 4999,
    priceYearly: 3999,
    features: [
      'Up to 2,500 conversations/mo',
      'Advanced Multi-factor AI Scoring',
      'Customer Interaction Memory (360°)',
      'Automated Revenue Recovery Queue',
      'Appointment Scheduling Workflows',
      'Medical Safety & Guardrail System',
      'All channels (Demo, WhatsApp ready)',
      'Priority AI generation speeds',
    ],
    popular: true,
    ctaText: 'Start 14-Day Free Trial',
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'For multi-chair clinics and dental hospital networks.',
    priceMonthly: 9999,
    priceYearly: 7999,
    features: [
      'Up to 10,000 conversations/mo',
      'Unlimited Team Members & Roles',
      'Advanced Automation & Escalations',
      'Multi-Doctor Scheduling',
      'Executive Revenue Risk Intelligence',
      'Custom Clinic Prompts & AI Fine-tuning',
      'Dedicated Account Manager & SLA',
    ],
    popular: false,
    ctaText: 'Start 14-Day Free Trial',
  },
];
