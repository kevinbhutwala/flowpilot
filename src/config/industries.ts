import type { IndustryConfig } from "@/types/industry";
import {
  SEED_ORGANIZATION,
  SEED_CUSTOMERS,
  SEED_CONVERSATIONS,
  SEED_MESSAGES,
  SEED_LEADS,
  SEED_FOLLOWUPS,
  SEED_APPOINTMENTS,
  SEED_ANALYTICS,
} from "@/services/data/seedData";

// Group initial messages by conversation ID for dental
const initialDentalMessagesMap: Record<string, any[]> = {};
SEED_MESSAGES.forEach((msg) => {
  if (!initialDentalMessagesMap[msg.conversation_id]) {
    initialDentalMessagesMap[msg.conversation_id] = [];
  }
  initialDentalMessagesMap[msg.conversation_id].push(msg);
});

export const ALL_INDUSTRIES: IndustryConfig[] = [
  // 1. DENTAL CLINICS
  {
    id: "dental-clinics",
    name: "Dental clinics",
    businessName: "Dr. Mehta Dental Aesthetics & Implant Center",
    tagline: "Turn patient inquiries into booked appointments.",
    description: "Automate appointment bookings, lead scoring for whitening & implants, and revenue recovery.",
    iconName: "Smile",
    badgeText: "Medical Ethics Guardrail",
    heroStats: {
      leadsNeedAttention: 8,
      appointmentsToday: 3,
      atRiskRevenue: 72000,
      attentionSubtext: "High-intent procedure inquiries",
      appointmentSubtext: "Next chair visit at 11:00 AM",
      revenueSubtext: "Recoverable via 1-click reminders",
    },
    terminology: {
      customer: "Patient",
      customers: "Patients",
      customerSingularLower: "patient",
      customerPluralLower: "patients",
      appointment: "Consultation",
      appointments: "Consultations",
      appointmentAction: "Book Consultation",
      conversion: "Treatment Booked",
      conversions: "Treatments",
      valueLabel: "Treatment Value",
      serviceLabel: "Procedure",
      servicesLabel: "Procedures",
      opportunityLabel: "Patient Inquiries",
      guardrailBadge: "Medical Safety Active",
      unit: "₹",
    },
    services: [
      { id: "srv-whitening", name: "Laser Teeth Whitening", category: "Cosmetic Dentistry", avgValue: 12000, durationMins: 60, highIntentKeywords: ["whitening", "white", "bleaching", "yellow", "brighten"] },
      { id: "srv-aligners", name: "Clear Invisible Aligners", category: "Orthodontics", avgValue: 65000, durationMins: 45, highIntentKeywords: ["aligner", "invisalign", "braces", "gap", "crooked", "straighten"] },
      { id: "srv-rct", name: "Single-Visit Root Canal", category: "Endodontics", avgValue: 8500, durationMins: 60, highIntentKeywords: ["root canal", "rct", "toothache", "pain", "nerve", "severe ache"] },
      { id: "srv-implant", name: "Titanium Dental Implant", category: "Implantology", avgValue: 45000, durationMins: 90, highIntentKeywords: ["implant", "missing tooth", "screw", "fixture", "replacement"] },
      { id: "srv-cleaning", name: "Ultrasonic Cleaning & Polish", category: "Preventive", avgValue: 2500, durationMins: 45, highIntentKeywords: ["cleaning", "scaling", "plaque", "tartar", "polish"] },
      { id: "srv-veneers", name: "Porcelain Ceramic Veneers", category: "Cosmetic Dentistry", avgValue: 28000, durationMins: 60, highIntentKeywords: ["veneer", "smile makeover", "laminate", "chipped"] },
    ],
    leadStages: [
      { id: "new", label: "New Inquiry", color: "#3B82F6" },
      { id: "contacted", label: "Consultation Offered", color: "#8B5CF6" },
      { id: "qualified", label: "High Intent", color: "#F59E0B" },
      { id: "appointment_booked", label: "Chair Booked", color: "#10B981" },
      { id: "converted", label: "Treatment Done", color: "#059669" },
      { id: "lost", label: "Dropped Off", color: "#9CA3AF" },
    ],
    customFields: [
      { key: "dentalConcern", label: "Clinical Concern", type: "text" },
      { key: "preferredSlot", label: "Preferred Slot", type: "text" },
      { key: "budgetPlan", label: "Payment Preference", type: "badge" },
    ],
    aiInstructions: "Enforce strict medical safety. Never provide final clinical diagnoses or remote prescription guarantees. Direct patients to in-clinic clinical evaluations and digital X-rays.",
    quickPrompts: [
      "What time on Saturday?",
      "Can I get 0% EMI?",
      "Please confirm my slot",
      "Is digital X-ray included?",
    ],
    seedDataset: {
      organization: SEED_ORGANIZATION,
      customers: SEED_CUSTOMERS,
      conversations: SEED_CONVERSATIONS,
      messages: initialDentalMessagesMap,
      leads: SEED_LEADS,
      followups: SEED_FOLLOWUPS,
      appointments: SEED_APPOINTMENTS,
      revenueByMonth: SEED_ANALYTICS.revenueByMonth,
      estimatedRevenue: SEED_ANALYTICS.estimatedRevenue,
      revenueRecovered: SEED_ANALYTICS.revenueRecovered,
    },
  },

  // 2. OTHER CLINICS
  {
    id: "other-clinics",
    name: "Other clinics",
    businessName: "CarePoint Multi-Specialty Clinic",
    tagline: "Coordinate patient care & doctor visits with medical safety.",
    description: "Route patient symptoms, doctor availability inquiries, and routine checkups safely without diagnostic claims.",
    iconName: "Activity",
    badgeText: "Clinical Safety Protocol",
    heroStats: {
      leadsNeedAttention: 6,
      appointmentsToday: 5,
      atRiskRevenue: 38000,
      attentionSubtext: "Specialist consultation requests",
      appointmentSubtext: "Next doctor visit at 10:30 AM",
      revenueSubtext: "Recoverable follow-up consultations",
    },
    terminology: {
      customer: "Patient",
      customers: "Patients",
      customerSingularLower: "patient",
      customerPluralLower: "patients",
      appointment: "Doctor Consultation",
      appointments: "Doctor Consultations",
      appointmentAction: "Schedule Consultation",
      conversion: "Consultation Completed",
      conversions: "Consultations",
      valueLabel: "Consultation Value",
      serviceLabel: "Specialty / Service",
      servicesLabel: "Specialties & Tests",
      opportunityLabel: "Consultation Inquiries",
      guardrailBadge: "Medical Safety Active",
      unit: "₹",
    },
    services: [
      { id: "oc-gen", name: "General Physician Consultation", category: "Internal Medicine", avgValue: 800, durationMins: 20, highIntentKeywords: ["doctor", "fever", "cough", "consultation", "physician", "checkup"] },
      { id: "oc-cardio", name: "Cardiology Review & ECG", category: "Cardiology", avgValue: 2200, durationMins: 30, highIntentKeywords: ["heart", "cardio", "blood pressure", "chest", "ecg", "palpitation"] },
      { id: "oc-derma", name: "Dermatology & Skin Assessment", category: "Dermatology", avgValue: 1500, durationMins: 25, highIntentKeywords: ["skin", "rash", "acne", "hair fall", "dermatologist", "allergy"] },
      { id: "oc-ped", name: "Pediatric Wellness & Vaccines", category: "Pediatrics", avgValue: 1200, durationMins: 25, highIntentKeywords: ["baby", "child", "vaccination", "pediatrician", "infant"] },
      { id: "oc-healthpkg", name: "Comprehensive Full Body Check", category: "Diagnostics", avgValue: 4800, durationMins: 60, highIntentKeywords: ["full body", "blood test", "executive checkup", "health package", "preventive"] },
      { id: "oc-physio", name: "Physiotherapy & Rehab Session", category: "Physiotherapy", avgValue: 1000, durationMins: 45, highIntentKeywords: ["back pain", "knee", "physio", "joint", "shoulder", "exercise rehab"] },
    ],
    leadStages: [
      { id: "new", label: "New Inquiry", color: "#3B82F6" },
      { id: "contacted", label: "Slot Shared", color: "#8B5CF6" },
      { id: "qualified", label: "Specialist Assigned", color: "#F59E0B" },
      { id: "appointment_booked", label: "Visit Confirmed", color: "#10B981" },
      { id: "converted", label: "Consultation Done", color: "#059669" },
      { id: "lost", label: "Cancelled", color: "#9CA3AF" },
    ],
    customFields: [
      { key: "specialty", label: "Medical Specialty", type: "text" },
      { key: "doctorPreference", label: "Doctor Preference", type: "text" },
      { key: "urgencyFlag", label: "Symptom Urgency", type: "badge" },
    ],
    aiInstructions: "Guide patients directly to the relevant specialist schedule. Reassure without making medical diagnosis.",
    quickPrompts: [
      "Is Dr. Harish available today?",
      "What are the fasting blood test timings?",
      "Can you book a 4:30 PM slot?",
      "Is parking available at the clinic?",
    ],
    seedDataset: {
      organization: {
        id: "org-other-clinics",
        name: "CarePoint Multi-Specialty Clinic",
        slug: "carepoint-clinic",
        industry: "Other clinics",
        timezone: "Asia/Kolkata",
        currency: "INR",
        phone: "+91 98200 44556",
        email: "care@carepointclinic.in",
        address: "7th Floor, MediPark Towers, Andheri West, Mumbai",
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      customers: [
        { id: "c-oc-1", organization_id: "org-other-clinics", name: "Meera Krishnan", phone: "+91 98201 12345", email: "meera.k@example.com", avatar_url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80", tags: ["Dermatology", "High Intent"], created_at: "2026-08-18T10:00:00Z", updated_at: "2026-08-18T10:00:00Z" },
        { id: "c-oc-2", organization_id: "org-other-clinics", name: "Rajesh Nambiar", phone: "+91 98202 23456", email: "rajesh.n@example.com", avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80", tags: ["Cardiology", "ECG Inquiry"], created_at: "2026-08-18T11:00:00Z", updated_at: "2026-08-18T11:00:00Z" },
        { id: "c-oc-3", organization_id: "org-other-clinics", name: "Sunita Sharma", phone: "+91 98203 34567", email: "sunita.s@example.com", avatar_url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80", tags: ["Full Body Check", "Executive"], created_at: "2026-08-19T09:00:00Z", updated_at: "2026-08-19T09:00:00Z" },
        { id: "c-oc-4", organization_id: "org-other-clinics", name: "Deepa Nair", phone: "+91 98204 45678", email: "deepa.n@example.com", avatar_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", tags: ["Pediatrics", "Vaccine"], created_at: "2026-08-19T14:00:00Z", updated_at: "2026-08-19T14:00:00Z" },
      ],
      conversations: [
        { id: "conv-oc-1", organization_id: "org-other-clinics", customer_id: "c-oc-1", channel: "whatsapp", status: "open", priority: "high", lead_score: 88, intent: "Dermatology & Skin Assessment", summary: "Inquiring about consultation with senior dermatologist for persistent skin allergy.", last_message_at: "2026-08-20T17:30:00Z", unread_count: 1, created_at: "2026-08-20T10:00:00Z", updated_at: "2026-08-20T17:30:00Z" },
        { id: "conv-oc-2", organization_id: "org-other-clinics", customer_id: "c-oc-2", channel: "whatsapp", status: "open", priority: "urgent", lead_score: 92, intent: "Cardiology Review & ECG", summary: "Father needs urgent ECG and consultation with Dr. Harish Patel this Friday.", last_message_at: "2026-08-20T16:45:00Z", unread_count: 1, created_at: "2026-08-20T11:00:00Z", updated_at: "2026-08-20T16:45:00Z" },
        { id: "conv-oc-3", organization_id: "org-other-clinics", customer_id: "c-oc-3", channel: "whatsapp", status: "pending", priority: "medium", lead_score: 79, intent: "Comprehensive Full Body Check", summary: "Asking for corporate family package discount for 3 members.", last_message_at: "2026-08-19T18:00:00Z", unread_count: 0, created_at: "2026-08-19T09:00:00Z", updated_at: "2026-08-19T18:00:00Z" },
      ],
      messages: {
        "conv-oc-1": [
          { id: "m-oc-1", organization_id: "org-other-clinics", conversation_id: "conv-oc-1", sender_type: "customer", content: "Hi, I wanted to check if your senior dermatologist Dr. Kavita is available this Friday evening for an in-person consultation?", message_type: "text", ai_generated: false, created_at: "2026-08-20T17:30:00Z" }
        ],
        "conv-oc-2": [
          { id: "m-oc-2", organization_id: "org-other-clinics", conversation_id: "conv-oc-2", sender_type: "customer", content: "Hello, my father has had mild chest heaviness during walks. Can we book a Cardiology consultation and ECG slot with Dr. Harish tomorrow morning?", message_type: "text", ai_generated: false, created_at: "2026-08-20T16:45:00Z" }
        ],
        "conv-oc-3": [
          { id: "m-oc-3", organization_id: "org-other-clinics", conversation_id: "conv-oc-3", sender_type: "customer", content: "Do you have executive full-body health checkup slots on Saturday morning?", message_type: "text", ai_generated: false, created_at: "2026-08-19T09:00:00Z" },
          { id: "m-oc-4", organization_id: "org-other-clinics", conversation_id: "conv-oc-3", sender_type: "staff", content: "Yes Sunita! Our 72-parameter Executive Package is available Saturday with 8:00 AM fasting collection.", message_type: "text", ai_generated: true, created_at: "2026-08-19T09:15:00Z" }
        ],
      },
      leads: [
        { id: "lead-oc-1", organization_id: "org-other-clinics", customer_id: "c-oc-1", conversation_id: "conv-oc-1", status: "new", score: 88, intent: "Dermatology & Skin Assessment", treatment_type: "Dermatology & Skin Assessment", estimated_value: 1500, probability: 85, source: "WhatsApp", created_at: "2026-08-20T17:30:00Z", updated_at: "2026-08-20T17:30:00Z" },
        { id: "lead-oc-2", organization_id: "org-other-clinics", customer_id: "c-oc-2", conversation_id: "conv-oc-2", status: "new", score: 92, intent: "Cardiology Review & ECG", treatment_type: "Cardiology Review & ECG", estimated_value: 2200, probability: 90, source: "WhatsApp", created_at: "2026-08-20T16:45:00Z", updated_at: "2026-08-20T16:45:00Z" },
        { id: "lead-oc-3", organization_id: "org-other-clinics", customer_id: "c-oc-3", conversation_id: "conv-oc-3", status: "contacted", score: 79, intent: "Comprehensive Full Body Check", treatment_type: "Comprehensive Full Body Check", estimated_value: 14400, probability: 70, source: "Website", created_at: "2026-08-19T09:00:00Z", updated_at: "2026-08-19T18:00:00Z" },
      ],
      followups: [
        { id: "fup-oc-1", organization_id: "org-other-clinics", customer_id: "c-oc-3", conversation_id: "conv-oc-3", lead_id: "lead-oc-3", scheduled_at: "2026-08-21T10:00:00Z", status: "pending", suggested_message: "Hi Sunita, following up on your family health check inquiry. We have 3 fasting slots available this Saturday at 8:15 AM. Shall we reserve them for your family?", urgency: "medium", created_at: "2026-08-20T12:00:00Z" }
      ],
      appointments: [
        { id: "apt-oc-1", organization_id: "org-other-clinics", customer_id: "c-oc-2", title: "Cardiology & ECG - Rajesh Nambiar", treatment_type: "Cardiology Review & ECG", start_time: "2026-08-21T10:30:00Z", end_time: "2026-08-21T11:00:00Z", status: "confirmed", estimated_revenue: 2200, created_at: "2026-08-20T18:00:00Z", updated_at: "2026-08-20T18:00:00Z" }
      ],
      revenueByMonth: [
        { month: "Mar", estimated: 80000, recovered: 45000 },
        { month: "Apr", estimated: 95000, recovered: 58000 },
        { month: "May", estimated: 110000, recovered: 72000 },
        { month: "Jun", estimated: 125000, recovered: 84000 },
        { month: "Jul", estimated: 140000, recovered: 98000 },
        { month: "Aug", estimated: 165000, recovered: 120000 },
      ],
      estimatedRevenue: 165000,
      revenueRecovered: 120000,
    },
  },

  // 3. SALONS & BEAUTY CLINICS
  {
    id: "salons-beauty",
    name: "Salons & beauty clinics",
    businessName: "Aura Beauty & Hair Lounge",
    tagline: "Convert service inquiries into confirmed bookings.",
    description: "Capture bridal makeup inquiries, hair treatments, facial appointments, and re-engage repeat clients.",
    iconName: "Sparkles",
    badgeText: "Beauty Booking Engine",
    heroStats: {
      leadsNeedAttention: 9,
      appointmentsToday: 7,
      atRiskRevenue: 85000,
      attentionSubtext: "High-value bridal & hair queries",
      appointmentSubtext: "Next styling session at 12:00 PM",
      revenueSubtext: "Recoverable bridal & package bookings",
    },
    terminology: {
      customer: "Client",
      customers: "Clients",
      customerSingularLower: "client",
      customerPluralLower: "clients",
      appointment: "Service Booking",
      appointments: "Service Bookings",
      appointmentAction: "Reserve Slot",
      conversion: "Booking Confirmed",
      conversions: "Bookings",
      valueLabel: "Service Value",
      serviceLabel: "Treatment / Package",
      servicesLabel: "Services & Packages",
      opportunityLabel: "Service Inquiries",
      guardrailBadge: "Stylist Slot Assurance",
      unit: "₹",
    },
    services: [
      { id: "sb-bridal", name: "Royal Bridal Makeup Package", category: "Bridal", avgValue: 25000, durationMins: 180, highIntentKeywords: ["bridal", "wedding makeup", "bride", "reception", "mua", "hd makeup", "airbrush"] },
      { id: "sb-keratin", name: "Keratin & Botox Hair Smoothing", category: "Hair Spa", avgValue: 7500, durationMins: 120, highIntentKeywords: ["keratin", "botox", "hair smoothing", "frizzy", "straightening"] },
      { id: "sb-hydra", name: "Hydra-Facial Glow Treatment", category: "Skin Radiance", avgValue: 4500, durationMins: 60, highIntentKeywords: ["hydra", "facial", "glow", "skin brightening", "pigmentation", "clean up"] },
      { id: "sb-balayage", name: "Balayage & Ombre Hair Color", category: "Hair Styling", avgValue: 8000, durationMins: 150, highIntentKeywords: ["balayage", "hair color", "highlights", "ombre", "global color"] },
      { id: "sb-prebridal", name: "Pre-Bridal 30-Day Radiance", category: "Bridal", avgValue: 18000, durationMins: 180, highIntentKeywords: ["pre bridal", "wedding glow", "full body polish", "bridal prep"] },
      { id: "sb-manipedi", name: "Luxury Gel Spa Manicure & Pedicure", category: "Nails & Spa", avgValue: 2200, durationMins: 60, highIntentKeywords: ["mani", "pedi", "nails", "gel polish", "foot spa"] },
    ],
    leadStages: [
      { id: "new", label: "Inquiry Received", color: "#3B82F6" },
      { id: "contacted", label: "Stylist Slot Sent", color: "#8B5CF6" },
      { id: "qualified", label: "High Ticket Bridal", color: "#F59E0B" },
      { id: "appointment_booked", label: "Chair Reserved", color: "#10B981" },
      { id: "converted", label: "Service Completed", color: "#059669" },
      { id: "lost", label: "No Response", color: "#9CA3AF" },
    ],
    customFields: [
      { key: "preferredDate", label: "Event / Service Date", type: "text" },
      { key: "serviceCategory", label: "Service Desired", type: "text" },
      { key: "stylistPreference", label: "Senior Stylist", type: "text" },
    ],
    aiInstructions: "Highlight senior stylist expertise, package inclusions, and limited weekend salon slots to secure quick deposits.",
    quickPrompts: [
      "What is included in the bridal package?",
      "Do you have a Saturday 2 PM slot?",
      "Is hair trial included?",
      "How long does the Keratin treatment take?",
    ],
    seedDataset: {
      organization: {
        id: "org-salons",
        name: "Aura Beauty & Hair Lounge",
        slug: "aura-beauty",
        industry: "Salons & beauty clinics",
        timezone: "Asia/Kolkata",
        currency: "INR",
        phone: "+91 98201 55667",
        email: "hello@aurabeautylounge.in",
        address: "Plot 14, Koregaon Park Main Road, Pune",
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      customers: [
        { id: "c-sb-1", organization_id: "org-salons", name: "Tanvi Joshi", phone: "+91 98205 11223", email: "tanvi.j@example.com", avatar_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", tags: ["Bridal", "High Intent"], created_at: "2026-08-18T10:00:00Z", updated_at: "2026-08-18T10:00:00Z" },
        { id: "c-sb-2", organization_id: "org-salons", name: "Riya Sen", phone: "+91 98206 22334", email: "riya.s@example.com", avatar_url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80", tags: ["Keratin", "Weekend"], created_at: "2026-08-18T11:00:00Z", updated_at: "2026-08-18T11:00:00Z" },
        { id: "c-sb-3", organization_id: "org-salons", name: "Neha Agarwal", phone: "+91 98207 33445", email: "neha.a@example.com", avatar_url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80", tags: ["HydraFacial", "Glow"], created_at: "2026-08-19T09:00:00Z", updated_at: "2026-08-19T09:00:00Z" },
      ],
      conversations: [
        { id: "conv-sb-1", organization_id: "org-salons", customer_id: "c-sb-1", channel: "instagram", status: "open", priority: "urgent", lead_score: 94, intent: "Royal Bridal Makeup Package", summary: "Wedding on Dec 14th in Pune. Inquiring for bridal makeup and 2 bridesmaid bookings.", last_message_at: "2026-08-20T18:15:00Z", unread_count: 1, created_at: "2026-08-20T10:00:00Z", updated_at: "2026-08-20T18:15:00Z" },
        { id: "conv-sb-2", organization_id: "org-salons", customer_id: "c-sb-2", channel: "whatsapp", status: "open", priority: "high", lead_score: 86, intent: "Keratin & Botox Hair Smoothing", summary: "Wants to know duration and price for shoulder-length hair smoothing this Saturday.", last_message_at: "2026-08-20T17:00:00Z", unread_count: 1, created_at: "2026-08-20T11:00:00Z", updated_at: "2026-08-20T17:00:00Z" },
      ],
      messages: {
        "conv-sb-1": [
          { id: "m-sb-1", organization_id: "org-salons", conversation_id: "conv-sb-1", sender_type: "customer", content: "Hi Aura Salon! My wedding is on Dec 14th in Pune. What is included in your Royal HD Bridal Makeup package and do you have senior artist slots available?", message_type: "text", ai_generated: false, created_at: "2026-08-20T18:15:00Z" }
        ],
        "conv-sb-2": [
          { id: "m-sb-2", organization_id: "org-salons", conversation_id: "conv-sb-2", sender_type: "customer", content: "Hello, my hair has become very frizzy due to humidity. Can I book Keratin treatment this Saturday at 2 PM? How long will it take?", message_type: "text", ai_generated: false, created_at: "2026-08-20T17:00:00Z" }
        ],
      },
      leads: [
        { id: "lead-sb-1", organization_id: "org-salons", customer_id: "c-sb-1", conversation_id: "conv-sb-1", status: "new", score: 94, intent: "Royal Bridal Makeup Package", treatment_type: "Royal Bridal Makeup Package", estimated_value: 35000, probability: 90, source: "Instagram", created_at: "2026-08-20T18:15:00Z", updated_at: "2026-08-20T18:15:00Z" },
        { id: "lead-sb-2", organization_id: "org-salons", customer_id: "c-sb-2", conversation_id: "conv-sb-2", status: "new", score: 86, intent: "Keratin & Botox Hair Smoothing", treatment_type: "Keratin & Botox Hair Smoothing", estimated_value: 7500, probability: 80, source: "WhatsApp", created_at: "2026-08-20T17:00:00Z", updated_at: "2026-08-20T17:00:00Z" },
      ],
      followups: [
        { id: "fup-sb-1", organization_id: "org-salons", customer_id: "c-sb-1", conversation_id: "conv-sb-1", lead_id: "lead-sb-1", scheduled_at: "2026-08-21T11:00:00Z", status: "pending", suggested_message: "Hi Tanvi, congratulations on your upcoming wedding! Dr. Ruchi has 1 bridal consultation slot open this Saturday at 3 PM including complimentary shade matching. Would you like to reserve?", urgency: "urgent", created_at: "2026-08-20T19:00:00Z" }
      ],
      appointments: [
        { id: "apt-sb-1", organization_id: "org-salons", customer_id: "c-sb-2", title: "Keratin Hair Smoothing - Riya Sen", treatment_type: "Keratin & Botox Hair Smoothing", start_time: "2026-08-21T12:00:00Z", end_time: "2026-08-21T14:00:00Z", status: "confirmed", estimated_revenue: 7500, created_at: "2026-08-20T18:00:00Z", updated_at: "2026-08-20T18:00:00Z" }
      ],
      revenueByMonth: [
        { month: "Mar", estimated: 120000, recovered: 70000 },
        { month: "Apr", estimated: 145000, recovered: 90000 },
        { month: "May", estimated: 160000, recovered: 110000 },
        { month: "Jun", estimated: 175000, recovered: 125000 },
        { month: "Jul", estimated: 190000, recovered: 140000 },
        { month: "Aug", estimated: 220000, recovered: 165000 },
      ],
      estimatedRevenue: 220000,
      revenueRecovered: 165000,
    },
  },

  // 4. GYMS & FITNESS CENTERS
  {
    id: "gyms-fitness",
    name: "Gyms & fitness centers",
    businessName: "Elevate Fitness & CrossFit",
    tagline: "Convert trial inquiries into active memberships.",
    description: "Turn membership inquiries, trial session requests, and personal training queries into active memberships.",
    iconName: "Dumbbell",
    badgeText: "Fitness Conversion Engine",
    heroStats: {
      leadsNeedAttention: 11,
      appointmentsToday: 6,
      atRiskRevenue: 64000,
      attentionSubtext: "Trial session & annual inquiries",
      appointmentSubtext: "Next workout trial at 06:30 PM",
      revenueSubtext: "Recoverable annual memberships",
    },
    terminology: {
      customer: "Member / Prospect",
      customers: "Members & Prospects",
      customerSingularLower: "member",
      customerPluralLower: "members",
      appointment: "Trial Session",
      appointments: "Trial Sessions",
      appointmentAction: "Book Free Trial",
      conversion: "Membership Started",
      conversions: "Memberships",
      valueLabel: "Membership Value",
      serviceLabel: "Plan / Program",
      servicesLabel: "Plans & Packages",
      opportunityLabel: "Trial Inquiries",
      guardrailBadge: "Fitness Goal Matcher",
      unit: "₹",
    },
    services: [
      { id: "gf-annual", name: "Annual Elite All-Access Membership", category: "Memberships", avgValue: 24000, durationMins: 365, highIntentKeywords: ["annual", "yearly", "1 year", "membership price", "fees", "all access"] },
      { id: "gf-pt24", name: "Personal Training 24-Session Transformation", category: "Personal Training", avgValue: 18000, durationMins: 60, highIntentKeywords: ["personal trainer", "pt", "fat loss", "weight loss", "muscle", "trainer cost"] },
      { id: "gf-quarter", name: "3-Month Strength & Conditioning", category: "Memberships", avgValue: 9500, durationMins: 90, highIntentKeywords: ["3 months", "quarterly", "short term", "strength", "trial"] },
      { id: "gf-crossfit", name: "CrossFit Unlimited Monthly Pass", category: "CrossFit", avgValue: 4500, durationMins: 60, highIntentKeywords: ["crossfit", "hiit", "wod", "functional training"] },
      { id: "gf-nutrition", name: "Clinical Nutrition & Body Composition", category: "Wellness", avgValue: 3000, durationMins: 45, highIntentKeywords: ["diet", "nutrition", "meal plan", "inbody", "body fat"] },
    ],
    leadStages: [
      { id: "new", label: "Trial Inquired", color: "#3B82F6" },
      { id: "contacted", label: "Trial Slot Booked", color: "#8B5CF6" },
      { id: "qualified", label: "Goal Assessed", color: "#F59E0B" },
      { id: "appointment_booked", label: "Trial Attended", color: "#10B981" },
      { id: "converted", label: "Joined Annual", color: "#059669" },
      { id: "lost", label: "Dropped Off", color: "#9CA3AF" },
    ],
    customFields: [
      { key: "fitnessGoal", label: "Primary Fitness Goal", type: "text" },
      { key: "preferredWorkoutTime", label: "Preferred Time Slot", type: "text" },
      { key: "targetStartDate", label: "Target Start Date", type: "text" },
    ],
    aiInstructions: "Offer instant 1-day guest passes and highlight trainer credentials and body transformation statistics.",
    quickPrompts: [
      "Can I get a free trial pass?",
      "What are the morning batch timings?",
      "Is steam and shower included?",
      "Do you have certified female trainers?",
    ],
    seedDataset: {
      organization: {
        id: "org-gyms",
        name: "Elevate Fitness & CrossFit",
        slug: "elevate-fitness",
        industry: "Gyms & fitness centers",
        timezone: "Asia/Kolkata",
        currency: "INR",
        phone: "+91 98202 66778",
        email: "train@elevatefitness.in",
        address: "3rd Floor, Phoenix Arena, Indiranagar, Bengaluru",
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      customers: [
        { id: "c-gf-1", organization_id: "org-gyms", name: "Siddharth Rao", phone: "+91 98208 44556", email: "siddharth.r@example.com", avatar_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80", tags: ["Fat Loss", "Annual"], created_at: "2026-08-18T10:00:00Z", updated_at: "2026-08-18T10:00:00Z" },
        { id: "c-gf-2", organization_id: "org-gyms", name: "Tanya Grover", phone: "+91 98209 55667", email: "tanya.g@example.com", avatar_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80", tags: ["CrossFit", "Personal Training"], created_at: "2026-08-18T11:00:00Z", updated_at: "2026-08-18T11:00:00Z" },
      ],
      conversations: [
        { id: "conv-gf-1", organization_id: "org-gyms", customer_id: "c-gf-1", channel: "whatsapp", status: "open", priority: "urgent", lead_score: 91, intent: "Annual Elite All-Access Membership", summary: "Looking to lose 10kg before year-end. Inquiring about annual plan with trainer guidance.", last_message_at: "2026-08-20T18:30:00Z", unread_count: 1, created_at: "2026-08-20T10:00:00Z", updated_at: "2026-08-20T18:30:00Z" },
      ],
      messages: {
        "conv-gf-1": [
          { id: "m-gf-1", organization_id: "org-gyms", conversation_id: "conv-gf-1", sender_type: "customer", content: "Hi! I wanted to check the pricing for your annual membership and whether you have a free workout trial pass this week?", message_type: "text", ai_generated: false, created_at: "2026-08-20T18:30:00Z" }
        ],
      },
      leads: [
        { id: "lead-gf-1", organization_id: "org-gyms", customer_id: "c-gf-1", conversation_id: "conv-gf-1", status: "new", score: 91, intent: "Annual Elite All-Access Membership", treatment_type: "Annual Elite All-Access Membership", estimated_value: 24000, probability: 85, source: "WhatsApp", created_at: "2026-08-20T18:30:00Z", updated_at: "2026-08-20T18:30:00Z" },
      ],
      followups: [
        { id: "fup-gf-1", organization_id: "org-gyms", customer_id: "c-gf-1", conversation_id: "conv-gf-1", lead_id: "lead-gf-1", scheduled_at: "2026-08-21T10:00:00Z", status: "pending", suggested_message: "Hi Siddharth! We reserved a complimentary 1-Day VIP Pass + InBody Scan for you today at 6:30 PM with Head Coach Vikram. Shall I confirm your entry?", urgency: "high", created_at: "2026-08-20T19:00:00Z" }
      ],
      appointments: [
        { id: "apt-gf-1", organization_id: "org-gyms", customer_id: "c-gf-1", title: "VIP Workout Trial - Siddharth Rao", treatment_type: "Annual Elite All-Access Membership", start_time: "2026-08-21T18:30:00Z", end_time: "2026-08-21T19:30:00Z", status: "confirmed", estimated_revenue: 24000, created_at: "2026-08-20T18:00:00Z", updated_at: "2026-08-20T18:00:00Z" }
      ],
      revenueByMonth: [
        { month: "Mar", estimated: 90000, recovered: 55000 },
        { month: "Apr", estimated: 110000, recovered: 70000 },
        { month: "May", estimated: 130000, recovered: 85000 },
        { month: "Jun", estimated: 150000, recovered: 105000 },
        { month: "Jul", estimated: 170000, recovered: 125000 },
        { month: "Aug", estimated: 195000, recovered: 145000 },
      ],
      estimatedRevenue: 195000,
      revenueRecovered: 145000,
    },
  },

  // 5. REAL ESTATE AGENTS
  {
    id: "real-estate",
    name: "Real estate agents",
    businessName: "UrbanNest Realty & Living",
    tagline: "Follow up with serious buyers before they disappear.",
    description: "Capture buyer budget, property preferences (2/3/4 BHK, villas), schedule site visits, and close high-ticket deals.",
    iconName: "Building",
    badgeText: "High-Ticket Deal Engine",
    heroStats: {
      leadsNeedAttention: 14,
      appointmentsToday: 4,
      atRiskRevenue: 3400000,
      attentionSubtext: "High-budget verified buyers",
      appointmentSubtext: "Next site visit at 02:00 PM",
      revenueSubtext: "Brokerage & deal commissions at risk",
    },
    terminology: {
      customer: "Buyer / Prospect",
      customers: "Buyers & Prospects",
      customerSingularLower: "buyer",
      customerPluralLower: "buyers",
      appointment: "Site Visit",
      appointments: "Site Visits",
      appointmentAction: "Schedule Site Visit",
      conversion: "Deal Closed",
      conversions: "Deals Closed",
      valueLabel: "Property Value",
      serviceLabel: "Property Configuration",
      servicesLabel: "Properties & Projects",
      opportunityLabel: "Property Inquiries",
      guardrailBadge: "RERA Verified Inventory",
      unit: "₹",
    },
    services: [
      { id: "re-3bhk", name: "3 BHK Luxury High-Rise Apartment", category: "Residential", avgValue: 12500000, durationMins: 60, highIntentKeywords: ["3 bhk", "3bhk", "apartment", "high rise", "luxury flat", "balcony", "amenities"] },
      { id: "re-2bhk", name: "2 BHK Smart Premium Residence", category: "Residential", avgValue: 7500000, durationMins: 45, highIntentKeywords: ["2 bhk", "2bhk", "budget flat", "ready to move", "first home"] },
      { id: "re-villa", name: "4 BHK Private Garden Villa", category: "Villas", avgValue: 26000000, durationMins: 90, highIntentKeywords: ["villa", "bungalow", "independent house", "4 bhk", "private garden", "duplex"] },
      { id: "re-commercial", name: "Grade-A Commercial Office / Showroom", category: "Commercial", avgValue: 9500000, durationMins: 60, highIntentKeywords: ["commercial", "office", "retail", "showroom", "rental yield", "investment"] },
      { id: "re-plots", name: "Gated Villa Development Plots", category: "Land", avgValue: 4500000, durationMins: 60, highIntentKeywords: ["plot", "land", "gated community", "clear title"] },
    ],
    leadStages: [
      { id: "new", label: "New Inquiry", color: "#3B82F6" },
      { id: "contacted", label: "Brochure Dispatched", color: "#8B5CF6" },
      { id: "qualified", label: "Budget Verified", color: "#F59E0B" },
      { id: "appointment_booked", label: "Site Visit Scheduled", color: "#10B981" },
      { id: "converted", label: "Token Booked", color: "#059669" },
      { id: "lost", label: "Not Interested", color: "#9CA3AF" },
    ],
    customFields: [
      { key: "budgetRange", label: "Budget Range", type: "text" },
      { key: "preferredLocation", label: "Preferred Locality", type: "text" },
      { key: "possessionTimeline", label: "Possession Timeline", type: "text" },
    ],
    aiInstructions: "Discover buyer budget, BHK configuration, preferred locality, and move quickly to lock in an accompanied site visit.",
    quickPrompts: [
      "Can you share the floor plan PDF?",
      "Are sample flats ready to view this Sunday?",
      "What is the expected possession date?",
      "Is home loan pre-approved with SBI/HDFC?",
    ],
    seedDataset: {
      organization: {
        id: "org-realestate",
        name: "UrbanNest Realty & Living",
        slug: "urbannest-realty",
        industry: "Real estate agents",
        timezone: "Asia/Kolkata",
        currency: "INR",
        phone: "+91 98203 77889",
        email: "sales@urbannestrealty.in",
        address: "Level 12, CyberOne Commercial Tower, Vashi, Navi Mumbai",
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      customers: [
        { id: "c-re-1", organization_id: "org-realestate", name: "Aditya Singhal", phone: "+91 98210 11223", email: "aditya.s@example.com", avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80", tags: ["3 BHK", "Budget 1.2 Cr", "Site Visit"], created_at: "2026-08-18T10:00:00Z", updated_at: "2026-08-18T10:00:00Z" },
        { id: "c-re-2", organization_id: "org-realestate", name: "Meenakshi Sundaram", phone: "+91 98211 22334", email: "meenakshi.s@example.com", avatar_url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80", tags: ["Villa", "High Net Worth"], created_at: "2026-08-18T11:00:00Z", updated_at: "2026-08-18T11:00:00Z" },
      ],
      conversations: [
        { id: "conv-re-1", organization_id: "org-realestate", customer_id: "c-re-1", channel: "whatsapp", status: "open", priority: "urgent", lead_score: 93, intent: "3 BHK Luxury High-Rise Apartment", summary: "Looking for 3 BHK in Vesu / Palm Beach Rd with budget ₹1.2 Cr. Ready for site visit this Sunday.", last_message_at: "2026-08-20T18:45:00Z", unread_count: 1, created_at: "2026-08-20T10:00:00Z", updated_at: "2026-08-20T18:45:00Z" },
      ],
      messages: {
        "conv-re-1": [
          { id: "m-re-1", organization_id: "org-realestate", conversation_id: "conv-re-1", sender_type: "customer", content: "Hi, I saw your Urban Palms 3 BHK listing. My budget is ₹1 Cr - ₹1.25 Cr. Are sample flats ready to view this Sunday afternoon?", message_type: "text", ai_generated: false, created_at: "2026-08-20T18:45:00Z" }
        ],
      },
      leads: [
        { id: "lead-re-1", organization_id: "org-realestate", customer_id: "c-re-1", conversation_id: "conv-re-1", status: "new", score: 93, intent: "3 BHK Luxury High-Rise Apartment", treatment_type: "3 BHK Luxury High-Rise Apartment", estimated_value: 12500000, probability: 90, source: "WhatsApp", created_at: "2026-08-20T18:45:00Z", updated_at: "2026-08-20T18:45:00Z" },
      ],
      followups: [
        { id: "fup-re-1", organization_id: "org-realestate", customer_id: "c-re-1", conversation_id: "conv-re-1", lead_id: "lead-re-1", scheduled_at: "2026-08-21T09:30:00Z", status: "pending", suggested_message: "Hi Aditya, the 3 BHK show apartment on the 14th floor has sea view orientation. We have private viewing slots open this Sunday at 2:00 PM and 4:30 PM with our senior project head. Shall I block 2:00 PM for you?", urgency: "urgent", created_at: "2026-08-20T19:00:00Z" }
      ],
      appointments: [
        { id: "apt-re-1", organization_id: "org-realestate", customer_id: "c-re-1", title: "3 BHK Show Flat Visit - Aditya Singhal", treatment_type: "3 BHK Luxury High-Rise Apartment", start_time: "2026-08-21T14:00:00Z", end_time: "2026-08-21T15:00:00Z", status: "confirmed", estimated_revenue: 250000, created_at: "2026-08-20T18:00:00Z", updated_at: "2026-08-20T18:00:00Z" }
      ],
      revenueByMonth: [
        { month: "Mar", estimated: 1200000, recovered: 750000 },
        { month: "Apr", estimated: 1500000, recovered: 980000 },
        { month: "May", estimated: 1800000, recovered: 1250000 },
        { month: "Jun", estimated: 2100000, recovered: 1550000 },
        { month: "Jul", estimated: 2400000, recovered: 1850000 },
        { month: "Aug", estimated: 2900000, recovered: 2200000 },
      ],
      estimatedRevenue: 2900000,
      revenueRecovered: 2200000,
    },
  },

  // 6. CAR DEALERSHIPS
  {
    id: "car-dealerships",
    name: "Car dealerships",
    businessName: "DriveHub Motors & Auto",
    tagline: "Convert vehicle test drive inquiries into showroom sales.",
    description: "Qualify buyer budgets, organize doorstep or showroom test drives, discuss trade-ins, and follow up on loan approvals.",
    iconName: "Car",
    badgeText: "Auto Sales Pipeline",
    heroStats: {
      leadsNeedAttention: 9,
      appointmentsToday: 5,
      atRiskRevenue: 1800000,
      attentionSubtext: "Test drive & exchange inquiries",
      appointmentSubtext: "Next test drive delivery at 11:30 AM",
      revenueSubtext: "Vehicle purchase pipeline at risk",
    },
    terminology: {
      customer: "Buyer",
      customers: "Buyers",
      customerSingularLower: "buyer",
      customerPluralLower: "buyers",
      appointment: "Test Drive",
      appointments: "Test Drives",
      appointmentAction: "Schedule Test Drive",
      conversion: "Vehicle Sold",
      conversions: "Vehicles Sold",
      valueLabel: "Vehicle Price",
      serviceLabel: "Model / Variant",
      servicesLabel: "Models & Trims",
      opportunityLabel: "Vehicle Inquiries",
      guardrailBadge: "Authorized Dealership",
      unit: "₹",
    },
    services: [
      { id: "cd-suv", name: "Premium SUV Top-End Automatic", category: "SUV", avgValue: 2250000, durationMins: 45, highIntentKeywords: ["suv", "sunroof", "automatic", "diesel", "petrol", "top model", "test drive"] },
      { id: "cd-ev", name: "Electric Urban EV Long-Range", category: "Electric", avgValue: 1700000, durationMins: 45, highIntentKeywords: ["ev", "electric car", "battery", "range", "subsidy", "charging"] },
      { id: "cd-sedan", name: "Executive Luxury Sedan", category: "Sedan", avgValue: 3800000, durationMins: 60, highIntentKeywords: ["sedan", "luxury", "leather seats", "german", "turbo"] },
      { id: "cd-crossover", name: "Compact City Crossover", category: "Crossover", avgValue: 1350000, durationMins: 45, highIntentKeywords: ["compact", "city car", "mileage", "on road price", "crossover"] },
    ],
    leadStages: [
      { id: "new", label: "Inquiry Logged", color: "#3B82F6" },
      { id: "contacted", label: "Quotation Sent", color: "#8B5CF6" },
      { id: "qualified", label: "Test Drive Confirmed", color: "#F59E0B" },
      { id: "appointment_booked", label: "Test Drive Done", color: "#10B981" },
      { id: "converted", label: "Booking Token Paid", color: "#059669" },
      { id: "lost", label: "Lost to Competitor", color: "#9CA3AF" },
    ],
    customFields: [
      { key: "exchangeCar", label: "Old Car Exchange", type: "text" },
      { key: "financeOption", label: "Loan / Cash", type: "text" },
      { key: "testDriveLocation", label: "Showroom / Doorstep", type: "text" },
    ],
    aiInstructions: "Provide transparent on-road breakdown estimates, offer doorstep test drives, and facilitate trade-in valuations.",
    quickPrompts: [
      "What is the on-road price in Mumbai?",
      "Can I get a doorstep test drive tomorrow?",
      "What exchange bonus do you offer?",
      "Is delivery available in 10 days?",
    ],
    seedDataset: {
      organization: {
        id: "org-cars",
        name: "DriveHub Motors & Auto",
        slug: "drivehub-motors",
        industry: "Car dealerships",
        timezone: "Asia/Kolkata",
        currency: "INR",
        phone: "+91 98204 88990",
        email: "sales@drivehubmotors.in",
        address: "Showroom 1, AutoHub Boulevard, Gurgaon, Haryana",
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      customers: [
        { id: "c-cd-1", organization_id: "org-cars", name: "Mohit Chhabra", phone: "+91 98212 11223", email: "mohit.c@example.com", avatar_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80", tags: ["SUV", "Test Drive"], created_at: "2026-08-18T10:00:00Z", updated_at: "2026-08-18T10:00:00Z" },
      ],
      conversations: [
        { id: "conv-cd-1", organization_id: "org-cars", customer_id: "c-cd-1", channel: "whatsapp", status: "open", priority: "urgent", lead_score: 89, intent: "Premium SUV Top-End Automatic", summary: "Inquiring about on-road price for Top-End SUV and scheduling doorstep test drive.", last_message_at: "2026-08-20T18:00:00Z", unread_count: 1, created_at: "2026-08-20T10:00:00Z", updated_at: "2026-08-20T18:00:00Z" },
      ],
      messages: {
        "conv-cd-1": [
          { id: "m-cd-1", organization_id: "org-cars", conversation_id: "conv-cd-1", sender_type: "customer", content: "Hi! Can you share the on-road price for the Top-Variant SUV and arrange a test drive at my office tomorrow at 11:30 AM?", message_type: "text", ai_generated: false, created_at: "2026-08-20T18:00:00Z" }
        ],
      },
      leads: [
        { id: "lead-cd-1", organization_id: "org-cars", customer_id: "c-cd-1", conversation_id: "conv-cd-1", status: "new", score: 89, intent: "Premium SUV Top-End Automatic", treatment_type: "Premium SUV Top-End Automatic", estimated_value: 2250000, probability: 85, source: "WhatsApp", created_at: "2026-08-20T18:00:00Z", updated_at: "2026-08-20T18:00:00Z" },
      ],
      followups: [
        { id: "fup-cd-1", organization_id: "org-cars", customer_id: "c-cd-1", conversation_id: "conv-cd-1", lead_id: "lead-cd-1", scheduled_at: "2026-08-21T09:00:00Z", status: "pending", suggested_message: "Hi Mohit, we have assigned our flagship SUV test vehicle for your office visit tomorrow at 11:30 AM. Our product specialist Rohit will bring the vehicle. Shall we lock this slot?", urgency: "high", created_at: "2026-08-20T19:00:00Z" }
      ],
      appointments: [
        { id: "apt-cd-1", organization_id: "org-cars", customer_id: "c-cd-1", title: "Doorstep Test Drive - Mohit Chhabra", treatment_type: "Premium SUV Top-End Automatic", start_time: "2026-08-21T11:30:00Z", end_time: "2026-08-21T12:30:00Z", status: "confirmed", estimated_revenue: 2250000, created_at: "2026-08-20T18:00:00Z", updated_at: "2026-08-20T18:00:00Z" }
      ],
      revenueByMonth: [
        { month: "Mar", estimated: 1800000, recovered: 1200000 },
        { month: "Apr", estimated: 2200000, recovered: 1500000 },
        { month: "May", estimated: 2600000, recovered: 1800000 },
        { month: "Jun", estimated: 3000000, recovered: 2100000 },
        { month: "Jul", estimated: 3500000, recovered: 2500000 },
        { month: "Aug", estimated: 4200000, recovered: 3100000 },
      ],
      estimatedRevenue: 4200000,
      revenueRecovered: 3100000,
    },
  },

  // 7. PHOTOGRAPHERS
  {
    id: "photographers",
    name: "Photographers",
    businessName: "FrameStory Visuals & Studio",
    tagline: "Book client consultations and wedding photography packages.",
    description: "Respond instantly with portfolio links, check wedding calendar dates, share customized quotes, and secure booking deposits.",
    iconName: "Camera",
    badgeText: "Creative Studio Suite",
    heroStats: {
      leadsNeedAttention: 7,
      appointmentsToday: 3,
      atRiskRevenue: 380000,
      attentionSubtext: "Upcoming wedding & event dates",
      appointmentSubtext: "Next creative consultation at 03:00 PM",
      revenueSubtext: "Rescuable wedding photography dates",
    },
    terminology: {
      customer: "Client",
      customers: "Clients",
      customerSingularLower: "client",
      customerPluralLower: "clients",
      appointment: "Creative Consultation",
      appointments: "Creative Consultations",
      appointmentAction: "Book Consultation",
      conversion: "Booking Secured",
      conversions: "Bookings",
      valueLabel: "Package Value",
      serviceLabel: "Photography Package",
      servicesLabel: "Packages & Coverages",
      opportunityLabel: "Photography Inquiries",
      guardrailBadge: "Date Availability Verified",
      unit: "₹",
    },
    services: [
      { id: "ph-dest", name: "3-Day Luxury Destination Wedding", category: "Wedding", avgValue: 250000, durationMins: 180, highIntentKeywords: ["destination wedding", "3 days", "drone", "cinematography", "album", "teaser"] },
      { id: "ph-1day", name: "1-Day Candid Wedding & Reception", category: "Wedding", avgValue: 95000, durationMins: 120, highIntentKeywords: ["candid", "traditional", "reception", "wedding day", "photographer"] },
      { id: "ph-prewed", name: "Pre-Wedding Cinematic Video & Shoot", category: "Pre-Wedding", avgValue: 45000, durationMins: 90, highIntentKeywords: ["pre wedding", "music video", "romantic shoot", "outdoor"] },
      { id: "ph-maternity", name: "Maternity & Newborn Fine Art Studio", category: "Studio", avgValue: 22000, durationMins: 60, highIntentKeywords: ["maternity", "newborn", "baby shoot", "studio portrait"] },
    ],
    leadStages: [
      { id: "new", label: "Date Inquired", color: "#3B82F6" },
      { id: "contacted", label: "Portfolio Shared", color: "#8B5CF6" },
      { id: "qualified", label: "Quote Tailored", color: "#F59E0B" },
      { id: "appointment_booked", label: "Meeting Scheduled", color: "#10B981" },
      { id: "converted", label: "Deposit Received", color: "#059669" },
      { id: "lost", label: "Date Booked by Other", color: "#9CA3AF" },
    ],
    customFields: [
      { key: "eventDate", label: "Event Date(s)", type: "text" },
      { key: "eventVenue", label: "City / Venue", type: "text" },
      { key: "deliverables", label: "Cinematic Film / Teaser", type: "text" },
    ],
    aiInstructions: "Check event date availability immediately, share portfolio films, and offer a Zoom creative discovery call.",
    quickPrompts: [
      "Are you available on Dec 18th in Udaipur?",
      "Can you share your latest wedding film?",
      "What is the booking advance amount?",
      "Do you provide raw drone footage?",
    ],
    seedDataset: {
      organization: {
        id: "org-photo",
        name: "FrameStory Visuals & Studio",
        slug: "framestory-visuals",
        industry: "Photographers",
        timezone: "Asia/Kolkata",
        currency: "INR",
        phone: "+91 98205 99001",
        email: "hello@framestorystudio.in",
        address: "Studio 4B, Laxmi Industrial Estate, Andheri West, Mumbai",
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      customers: [
        { id: "c-ph-1", organization_id: "org-photo", name: "Ishita Banerjee", phone: "+91 98213 11223", email: "ishita.b@example.com", avatar_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", tags: ["Destination Wedding", "Dec 2026"], created_at: "2026-08-18T10:00:00Z", updated_at: "2026-08-18T10:00:00Z" },
      ],
      conversations: [
        { id: "conv-ph-1", organization_id: "org-photo", customer_id: "c-ph-1", channel: "instagram", status: "open", priority: "urgent", lead_score: 95, intent: "3-Day Luxury Destination Wedding", summary: "3-day palace wedding in Udaipur this December. Asking for availability and cinematic film package.", last_message_at: "2026-08-20T18:10:00Z", unread_count: 1, created_at: "2026-08-20T10:00:00Z", updated_at: "2026-08-20T18:10:00Z" },
      ],
      messages: {
        "conv-ph-1": [
          { id: "m-ph-1", organization_id: "org-photo", conversation_id: "conv-ph-1", sender_type: "customer", content: "Hi! We are hosting our 3-day wedding in Udaipur on Dec 18-20. Are you free and can you share your luxury cinematic package pricing?", message_type: "text", ai_generated: false, created_at: "2026-08-20T18:10:00Z" }
        ],
      },
      leads: [
        { id: "lead-ph-1", organization_id: "org-photo", customer_id: "c-ph-1", conversation_id: "conv-ph-1", status: "new", score: 95, intent: "3-Day Luxury Destination Wedding", treatment_type: "3-Day Luxury Destination Wedding", estimated_value: 250000, probability: 92, source: "Instagram", created_at: "2026-08-20T18:10:00Z", updated_at: "2026-08-20T18:10:00Z" },
      ],
      followups: [
        { id: "fup-ph-1", organization_id: "org-photo", customer_id: "c-ph-1", conversation_id: "conv-ph-1", lead_id: "lead-ph-1", scheduled_at: "2026-08-21T10:00:00Z", status: "pending", suggested_message: "Hi Ishita, our team is available for Dec 18-20 in Udaipur! We shot at Jagmandir Palace last season. Here is a private link to our highlight film. Would you like a 15-min video call today with our Lead Director?", urgency: "urgent", created_at: "2026-08-20T19:00:00Z" }
      ],
      appointments: [
        { id: "apt-ph-1", organization_id: "org-photo", customer_id: "c-ph-1", title: "Creative Discovery Call - Ishita Banerjee", treatment_type: "3-Day Luxury Destination Wedding", start_time: "2026-08-21T15:00:00Z", end_time: "2026-08-21T15:45:00Z", status: "confirmed", estimated_revenue: 250000, created_at: "2026-08-20T18:00:00Z", updated_at: "2026-08-20T18:00:00Z" }
      ],
      revenueByMonth: [
        { month: "Mar", estimated: 250000, recovered: 180000 },
        { month: "Apr", estimated: 320000, recovered: 240000 },
        { month: "May", estimated: 400000, recovered: 310000 },
        { month: "Jun", estimated: 480000, recovered: 370000 },
        { month: "Jul", estimated: 550000, recovered: 420000 },
        { month: "Aug", estimated: 680000, recovered: 510000 },
      ],
      estimatedRevenue: 680000,
      revenueRecovered: 510000,
    },
  },

  // 8. COACHING INSTITUTES
  {
    id: "coaching-institutes",
    name: "Coaching institutes",
    businessName: "NextStep Learning Academy",
    tagline: "Guide student course inquiries to demo classes and enrollments.",
    description: "Answer course curriculum, batch timings, fee structures, schedule free trial demo lectures, and boost student admissions.",
    iconName: "GraduationCap",
    badgeText: "Education Admissions Copilot",
    heroStats: {
      leadsNeedAttention: 12,
      appointmentsToday: 8,
      atRiskRevenue: 420000,
      attentionSubtext: "Prospective student inquiries",
      appointmentSubtext: "Next live demo lecture at 04:00 PM",
      revenueSubtext: "Rescuable course admissions",
    },
    terminology: {
      customer: "Student / Parent",
      customers: "Students & Parents",
      customerSingularLower: "student",
      customerPluralLower: "students",
      appointment: "Demo Class",
      appointments: "Demo Classes",
      appointmentAction: "Book Demo Class",
      conversion: "Enrollment Confirmed",
      conversions: "Enrollments",
      valueLabel: "Course Fee",
      serviceLabel: "Course / Batch",
      servicesLabel: "Courses & Programs",
      opportunityLabel: "Student Inquiries",
      guardrailBadge: "Academic Advisor Active",
      unit: "₹",
    },
    services: [
      { id: "ci-jee", name: "2-Year JEE Advanced Comprehensive", category: "Engineering", avgValue: 145000, durationMins: 120, highIntentKeywords: ["jee", "iit", "engineering", "pcm", "class 11", "jee advanced"] },
      { id: "ci-neet", name: "1-Year NEET Medical Intensive", category: "Medical", avgValue: 115000, durationMins: 120, highIntentKeywords: ["neet", "medical", "doctor", "pcb", "dropper batch", "aiims"] },
      { id: "ci-ds", name: "Full-Stack Data Science & AI Bootcamp", category: "Tech", avgValue: 65000, durationMins: 90, highIntentKeywords: ["data science", "python", "ai", "machine learning", "placement", "bootcamp"] },
      { id: "ci-cat", name: "CAT MBA Entrance Fast-Track", category: "Management", avgValue: 48000, durationMins: 90, highIntentKeywords: ["cat", "mba", "iim", "quant", "mock test", "percentile"] },
    ],
    leadStages: [
      { id: "new", label: "Course Inquired", color: "#3B82F6" },
      { id: "contacted", label: "Syllabus Shared", color: "#8B5CF6" },
      { id: "qualified", label: "Demo Slot Picked", color: "#F59E0B" },
      { id: "appointment_booked", label: "Demo Attended", color: "#10B981" },
      { id: "converted", label: "Fees Enrolled", color: "#059669" },
      { id: "lost", label: "Dropped Out", color: "#9CA3AF" },
    ],
    customFields: [
      { key: "targetExamYear", label: "Target Exam Year", type: "text" },
      { key: "studentGrade", label: "Current Class / Grade", type: "text" },
      { key: "modePreference", label: "Online / Classroom", type: "text" },
    ],
    aiInstructions: "Provide curriculum highlights, faculty credentials, past result rankings, and book free trial demo classes.",
    quickPrompts: [
      "What are the weekend batch timings?",
      "Can my son attend a free demo class this Saturday?",
      "Do you provide scholarship tests?",
      "What is the installment schedule for fees?",
    ],
    seedDataset: {
      organization: {
        id: "org-coaching",
        name: "NextStep Learning Academy",
        slug: "nextstep-academy",
        industry: "Coaching institutes",
        timezone: "Asia/Kolkata",
        currency: "INR",
        phone: "+91 98206 11223",
        email: "admissions@nextstepacademy.in",
        address: "Plot 22, Vidyanagar Campus Road, Kothrud, Pune",
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      customers: [
        { id: "c-ci-1", organization_id: "org-coaching", name: "Yash Vardhan", phone: "+91 98214 11223", email: "yash.v@example.com", avatar_url: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80", tags: ["JEE 2027", "High Intent"], created_at: "2026-08-18T10:00:00Z", updated_at: "2026-08-18T10:00:00Z" },
      ],
      conversations: [
        { id: "conv-ci-1", organization_id: "org-coaching", customer_id: "c-ci-1", channel: "whatsapp", status: "open", priority: "urgent", lead_score: 92, intent: "2-Year JEE Advanced Comprehensive", summary: "Parent inquiring for Class 11 student about 2-year JEE batch and trial lecture.", last_message_at: "2026-08-20T18:20:00Z", unread_count: 1, created_at: "2026-08-20T10:00:00Z", updated_at: "2026-08-20T18:20:00Z" },
      ],
      messages: {
        "conv-ci-1": [
          { id: "m-ci-1", organization_id: "org-coaching", conversation_id: "conv-ci-1", sender_type: "customer", content: "Hello, my son is entering Class 11. Can we attend a demo Physics lecture this Saturday morning for the 2-Year JEE batch?", message_type: "text", ai_generated: false, created_at: "2026-08-20T18:20:00Z" }
        ],
      },
      leads: [
        { id: "lead-ci-1", organization_id: "org-coaching", customer_id: "c-ci-1", conversation_id: "conv-ci-1", status: "new", score: 92, intent: "2-Year JEE Advanced Comprehensive", treatment_type: "2-Year JEE Advanced Comprehensive", estimated_value: 145000, probability: 88, source: "WhatsApp", created_at: "2026-08-20T18:20:00Z", updated_at: "2026-08-20T18:20:00Z" },
      ],
      followups: [
        { id: "fup-ci-1", organization_id: "org-coaching", customer_id: "c-ci-1", conversation_id: "conv-ci-1", lead_id: "lead-ci-1", scheduled_at: "2026-08-21T10:00:00Z", status: "pending", suggested_message: "Hi Yash, we have reserved a demo seat for you with Senior IITian Faculty Prof. Sharma this Saturday at 10:00 AM. Study kit is included. Shall I send your entry QR code?", urgency: "urgent", created_at: "2026-08-20T19:00:00Z" }
      ],
      appointments: [
        { id: "apt-ci-1", organization_id: "org-coaching", customer_id: "c-ci-1", title: "JEE Demo Class - Yash Vardhan", treatment_type: "2-Year JEE Advanced Comprehensive", start_time: "2026-08-21T16:00:00Z", end_time: "2026-08-21T17:30:00Z", status: "confirmed", estimated_revenue: 145000, created_at: "2026-08-20T18:00:00Z", updated_at: "2026-08-20T18:00:00Z" }
      ],
      revenueByMonth: [
        { month: "Mar", estimated: 450000, recovered: 320000 },
        { month: "Apr", estimated: 580000, recovered: 410000 },
        { month: "May", estimated: 720000, recovered: 530000 },
        { month: "Jun", estimated: 890000, recovered: 680000 },
        { month: "Jul", estimated: 980000, recovered: 760000 },
        { month: "Aug", estimated: 1200000, recovered: 940000 },
      ],
      estimatedRevenue: 1200000,
      revenueRecovered: 940000,
    },
  },

  // 9. HOTELS & HOSPITALITY
  {
    id: "hotels-hospitality",
    name: "Hotels & hospitality",
    businessName: "Grand Horizon Boutique Resort",
    tagline: "Convert room rate inquiries into direct reservations.",
    description: "Manage room availability checks, banquet and wedding event queries, provide customized weekend stay packages, and save commission.",
    iconName: "Hotel",
    badgeText: "Direct Booking Engine",
    heroStats: {
      leadsNeedAttention: 8,
      appointmentsToday: 5,
      atRiskRevenue: 195000,
      attentionSubtext: "Villa & weekend booking requests",
      appointmentSubtext: "Next check-in arrival at 01:00 PM",
      revenueSubtext: "Direct stay revenues at risk",
    },
    terminology: {
      customer: "Guest",
      customers: "Guests",
      customerSingularLower: "guest",
      customerPluralLower: "guests",
      appointment: "Reservation / Stay",
      appointments: "Reservations & Stays",
      appointmentAction: "Confirm Reservation",
      conversion: "Booking Confirmed",
      conversions: "Bookings",
      valueLabel: "Reservation Value",
      serviceLabel: "Room / Suite",
      servicesLabel: "Rooms & Villas",
      opportunityLabel: "Booking Inquiries",
      guardrailBadge: "Direct Booking Guarantee",
      unit: "₹",
    },
    services: [
      { id: "hh-villa", name: "Private Pool Luxury Villa (2 Nights)", category: "Villas", avgValue: 42000, durationMins: 1440, highIntentKeywords: ["private pool", "villa", "weekend getaway", "luxury suite", "jacuzzi"] },
      { id: "hh-ocean", name: "Deluxe Ocean View Suite", category: "Suites", avgValue: 16500, durationMins: 1440, highIntentKeywords: ["ocean view", "balcony", "deluxe room", "breakfast included", "sunset"] },
      { id: "hh-banquet", name: "Banquet & Destination Weekend Event", category: "Events", avgValue: 350000, durationMins: 2880, highIntentKeywords: ["banquet", "destination wedding", "hall", "catering", "gathering"] },
    ],
    leadStages: [
      { id: "new", label: "Date Inquired", color: "#3B82F6" },
      { id: "contacted", label: "Rates Shared", color: "#8B5CF6" },
      { id: "qualified", label: "Direct Perk Added", color: "#F59E0B" },
      { id: "appointment_booked", label: "Dates Reserved", color: "#10B981" },
      { id: "converted", label: "Payment Confirmed", color: "#059669" },
      { id: "lost", label: "Booked via OTA", color: "#9CA3AF" },
    ],
    customFields: [
      { key: "checkInDate", label: "Check-in Date", type: "text" },
      { key: "numberOfGuests", label: "Number of Guests", type: "text" },
      { key: "mealPlan", label: "Meal Plan (CP/MAP)", type: "text" },
    ],
    aiInstructions: "Provide direct booking incentives (complimentary breakfast, spa discount) to beat OTA commissions.",
    quickPrompts: [
      "Is the Private Pool Villa available this weekend?",
      "What are the check-in and check-out timings?",
      "Do you provide complimentary airport transfers?",
      "Can we get a romantic candlelight dinner setup?",
    ],
    seedDataset: {
      organization: {
        id: "org-hotel",
        name: "Grand Horizon Boutique Resort",
        slug: "grand-horizon",
        industry: "Hotels & hospitality",
        timezone: "Asia/Kolkata",
        currency: "INR",
        phone: "+91 98207 22334",
        email: "reservations@grandhorizonresort.in",
        address: "Candolim Beach Road, North Goa",
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      customers: [
        { id: "c-hh-1", organization_id: "org-hotel", name: "Chirag Parekh", phone: "+91 98215 11223", email: "chirag.p@example.com", avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80", tags: ["Pool Villa", "Anniversary"], created_at: "2026-08-18T10:00:00Z", updated_at: "2026-08-18T10:00:00Z" },
      ],
      conversations: [
        { id: "conv-hh-1", organization_id: "org-hotel", customer_id: "c-hh-1", channel: "whatsapp", status: "open", priority: "urgent", lead_score: 90, intent: "Private Pool Luxury Villa (2 Nights)", summary: "Anniversary weekend getaway in Goa. Inquiring for Private Pool Villa for 2 nights.", last_message_at: "2026-08-20T18:05:00Z", unread_count: 1, created_at: "2026-08-20T10:00:00Z", updated_at: "2026-08-20T18:05:00Z" },
      ],
      messages: {
        "conv-hh-1": [
          { id: "m-hh-1", organization_id: "org-hotel", conversation_id: "conv-hh-1", sender_type: "customer", content: "Hi Grand Horizon! We are planning our anniversary trip to Goa next weekend. Do you have a Private Pool Villa available for 2 nights?", message_type: "text", ai_generated: false, created_at: "2026-08-20T18:05:00Z" }
        ],
      },
      leads: [
        { id: "lead-hh-1", organization_id: "org-hotel", customer_id: "c-hh-1", conversation_id: "conv-hh-1", status: "new", score: 90, intent: "Private Pool Luxury Villa (2 Nights)", treatment_type: "Private Pool Luxury Villa (2 Nights)", estimated_value: 42000, probability: 85, source: "WhatsApp", created_at: "2026-08-20T18:05:00Z", updated_at: "2026-08-20T18:05:00Z" },
      ],
      followups: [
        { id: "fup-hh-1", organization_id: "org-hotel", customer_id: "c-hh-1", conversation_id: "conv-hh-1", lead_id: "lead-hh-1", scheduled_at: "2026-08-21T10:00:00Z", status: "pending", suggested_message: "Hi Chirag, congratulations on your anniversary! We have Villa #4 (Sunset view) available next weekend. When booking directly with us, we include complimentary sparkling wine and buffet breakfast. Shall I reserve this for you?", urgency: "high", created_at: "2026-08-20T19:00:00Z" }
      ],
      appointments: [
        { id: "apt-hh-1", organization_id: "org-hotel", customer_id: "c-hh-1", title: "Villa Check-in - Chirag Parekh", treatment_type: "Private Pool Luxury Villa (2 Nights)", start_time: "2026-08-21T13:00:00Z", end_time: "2026-08-21T14:00:00Z", status: "confirmed", estimated_revenue: 42000, created_at: "2026-08-20T18:00:00Z", updated_at: "2026-08-20T18:00:00Z" }
      ],
      revenueByMonth: [
        { month: "Mar", estimated: 190000, recovered: 130000 },
        { month: "Apr", estimated: 240000, recovered: 170000 },
        { month: "May", estimated: 310000, recovered: 220000 },
        { month: "Jun", estimated: 380000, recovered: 280000 },
        { month: "Jul", estimated: 450000, recovered: 340000 },
        { month: "Aug", estimated: 560000, recovered: 430000 },
      ],
      estimatedRevenue: 560000,
      revenueRecovered: 430000,
    },
  },

  // 10. HOME SERVICES
  {
    id: "home-services",
    name: "Home services",
    businessName: "QuickFix Home Experts",
    tagline: "Schedule technician visits for AC, plumbing, and electrical repairs.",
    description: "Coordinate technician availability, diagnose service requirements, schedule home visits, and collect post-service reviews.",
    iconName: "Wrench",
    badgeText: "Dispatch & Repair Copilot",
    heroStats: {
      leadsNeedAttention: 10,
      appointmentsToday: 9,
      atRiskRevenue: 52000,
      attentionSubtext: "Urgent repair & maintenance calls",
      appointmentSubtext: "Next technician dispatch at 11:00 AM",
      revenueSubtext: "Rescuable repair visits",
    },
    terminology: {
      customer: "Homeowner / Client",
      customers: "Homeowners & Clients",
      customerSingularLower: "homeowner",
      customerPluralLower: "homeowners",
      appointment: "Technician Visit",
      appointments: "Technician Visits",
      appointmentAction: "Dispatch Technician",
      conversion: "Job Completed",
      conversions: "Jobs Completed",
      valueLabel: "Job Value",
      serviceLabel: "Service Type",
      servicesLabel: "Services & Repairs",
      opportunityLabel: "Repair Requests",
      guardrailBadge: "Verified Technicians",
      unit: "₹",
    },
    services: [
      { id: "hs-ac", name: "Complete AC Deep Cleaning & Gas Refill", category: "Cooling", avgValue: 3200, durationMins: 90, highIntentKeywords: ["ac", "air conditioner", "gas leak", "cooling", "not cooling", "servicing"] },
      { id: "hs-plumb", name: "Bathroom Waterproofing & Leak Repair", category: "Plumbing", avgValue: 8500, durationMins: 180, highIntentKeywords: ["leakage", "waterproofing", "plumbing", "pipe burst", "drain", "bathroom"] },
      { id: "hs-electric", name: "Home Inverter & Wiring Overhaul", category: "Electrical", avgValue: 4500, durationMins: 120, highIntentKeywords: ["inverter", "short circuit", "wiring", "mcb", "electrician"] },
      { id: "hs-cleaning", name: "Full Home Deep Cleaning & Sanitization", category: "Cleaning", avgValue: 6000, durationMins: 240, highIntentKeywords: ["deep cleaning", "sofa cleaning", "kitchen cleaning", "housekeeping"] },
    ],
    leadStages: [
      { id: "new", label: "Issue Reported", color: "#3B82F6" },
      { id: "contacted", label: "Slot Quoted", color: "#8B5CF6" },
      { id: "qualified", label: "Technician Assigned", color: "#F59E0B" },
      { id: "appointment_booked", label: "Visit Dispatched", color: "#10B981" },
      { id: "converted", label: "Repaired & Paid", color: "#059669" },
      { id: "lost", label: "Cancelled", color: "#9CA3AF" },
    ],
    customFields: [
      { key: "serviceAddress", label: "Service Area / Pincode", type: "text" },
      { key: "applianceIssue", label: "Reported Symptom", type: "text" },
      { key: "timeWindow", label: "Preferred Time Window", type: "text" },
    ],
    aiInstructions: "Ask for location pincode and appliance brand immediately, and provide 2-hour doorstep technician slots.",
    quickPrompts: [
      "Can a technician come today by 2 PM?",
      "What is the inspection fee?",
      "Do you provide a warranty on parts?",
      "Is gas refill included in AC service?",
    ],
    seedDataset: {
      organization: {
        id: "org-homesvc",
        name: "QuickFix Home Experts",
        slug: "quickfix-homesvc",
        industry: "Home services",
        timezone: "Asia/Kolkata",
        currency: "INR",
        phone: "+91 98208 33445",
        email: "support@quickfixhomesvc.in",
        address: "Shop 12, Sector 18 Market, Noida, UP",
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      customers: [
        { id: "c-hs-1", organization_id: "org-homesvc", name: "Rajeshwari Iyer", phone: "+91 98216 11223", email: "rajeshwari.i@example.com", avatar_url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80", tags: ["AC Issue", "Urgent"], created_at: "2026-08-18T10:00:00Z", updated_at: "2026-08-18T10:00:00Z" },
      ],
      conversations: [
        { id: "conv-hs-1", organization_id: "org-homesvc", customer_id: "c-hs-1", channel: "whatsapp", status: "open", priority: "urgent", lead_score: 93, intent: "Complete AC Deep Cleaning & Gas Refill", summary: "Master bedroom AC stopped cooling in Noida Sector 50. Inquiring for same-day technician visit.", last_message_at: "2026-08-20T18:12:00Z", unread_count: 1, created_at: "2026-08-20T10:00:00Z", updated_at: "2026-08-20T18:12:00Z" },
      ],
      messages: {
        "conv-hs-1": [
          { id: "m-hs-1", organization_id: "org-homesvc", conversation_id: "conv-hs-1", sender_type: "customer", content: "Hi QuickFix! Our split AC in Noida Sector 50 is blowing warm air. Can you send an experienced technician today between 2 PM and 4 PM?", message_type: "text", ai_generated: false, created_at: "2026-08-20T18:12:00Z" }
        ],
      },
      leads: [
        { id: "lead-hs-1", organization_id: "org-homesvc", customer_id: "c-hs-1", conversation_id: "conv-hs-1", status: "new", score: 93, intent: "Complete AC Deep Cleaning & Gas Refill", treatment_type: "Complete AC Deep Cleaning & Gas Refill", estimated_value: 3200, probability: 90, source: "WhatsApp", created_at: "2026-08-20T18:12:00Z", updated_at: "2026-08-20T18:12:00Z" },
      ],
      followups: [
        { id: "fup-hs-1", organization_id: "org-homesvc", customer_id: "c-hs-1", conversation_id: "conv-hs-1", lead_id: "lead-hs-1", scheduled_at: "2026-08-21T09:00:00Z", status: "pending", suggested_message: "Hi Rajeshwari, our certified AC lead technician Ramesh is in Sector 50 today and can reach your home at 2:30 PM. Shall I confirm this visit?", urgency: "urgent", created_at: "2026-08-20T19:00:00Z" }
      ],
      appointments: [
        { id: "apt-hs-1", organization_id: "org-homesvc", customer_id: "c-hs-1", title: "AC Service - Rajeshwari Iyer", treatment_type: "Complete AC Deep Cleaning & Gas Refill", start_time: "2026-08-21T11:00:00Z", end_time: "2026-08-21T12:30:00Z", status: "confirmed", estimated_revenue: 3200, created_at: "2026-08-20T18:00:00Z", updated_at: "2026-08-20T18:00:00Z" }
      ],
      revenueByMonth: [
        { month: "Mar", estimated: 80000, recovered: 55000 },
        { month: "Apr", estimated: 110000, recovered: 78000 },
        { month: "May", estimated: 150000, recovered: 115000 },
        { month: "Jun", estimated: 190000, recovered: 145000 },
        { month: "Jul", estimated: 230000, recovered: 175000 },
        { month: "Aug", estimated: 280000, recovered: 215000 },
      ],
      estimatedRevenue: 280000,
      revenueRecovered: 215000,
    },
  },

  // 11. E-COMMERCE BUSINESSES
  {
    id: "ecommerce",
    name: "E-commerce businesses",
    businessName: "NovaCart Lifestyle",
    tagline: "Turn product questions into completed orders and repeat buyers.",
    description: "Answer sizing, fabric, delivery timelines, recover abandoned cart inquiries, recommend matching items, and drive instant checkouts.",
    iconName: "ShoppingBag",
    badgeText: "E-commerce Cart Recovery",
    heroStats: {
      leadsNeedAttention: 15,
      appointmentsToday: 12,
      atRiskRevenue: 128000,
      attentionSubtext: "High-intent abandoned carts & sizing queries",
      appointmentSubtext: "12 express checkouts influenced today",
      revenueSubtext: "Recoverable cart drop-offs",
    },
    terminology: {
      customer: "Shopper",
      customers: "Shoppers",
      customerSingularLower: "shopper",
      customerPluralLower: "shoppers",
      appointment: "Order / Cart Session",
      appointments: "Orders & Cart Sessions",
      appointmentAction: "Recover Cart",
      conversion: "Order Placed",
      conversions: "Orders Placed",
      valueLabel: "Order Value",
      serviceLabel: "Product / Collection",
      servicesLabel: "Products & Collections",
      opportunityLabel: "Product Inquiries",
      guardrailBadge: "Live Stock Sync",
      unit: "₹",
    },
    services: [
      { id: "ec-saree", name: "Handcrafted Pure Banarasi Silk Saree", category: "Apparel", avgValue: 14500, durationMins: 30, highIntentKeywords: ["silk saree", "banarasi", "wedding wear", "fabric", "blouse piece", "drape"] },
      { id: "ec-bag", name: "Italian Top-Grain Leather Duffle Bag", category: "Accessories", avgValue: 8900, durationMins: 20, highIntentKeywords: ["leather bag", "duffle", "travel bag", "genuine leather", "warranty"] },
      { id: "ec-audio", name: "Studio Pro ANC Wireless Headphones", category: "Electronics", avgValue: 12999, durationMins: 20, highIntentKeywords: ["headphones", "anc", "bluetooth", "battery life", "bass", "audio"] },
      { id: "ec-dining", name: "Artisanal Ceramic 24-Piece Dining Set", category: "Home & Living", avgValue: 6200, durationMins: 20, highIntentKeywords: ["ceramic", "dining set", "plates", "microwave safe", "dinnerware"] },
    ],
    leadStages: [
      { id: "new", label: "Product Inquired", color: "#3B82F6" },
      { id: "contacted", label: "Size Chart / Link Sent", color: "#8B5CF6" },
      { id: "qualified", label: "Cart Active", color: "#F59E0B" },
      { id: "appointment_booked", label: "Checkout Initiated", color: "#10B981" },
      { id: "converted", label: "Payment Captured", color: "#059669" },
      { id: "lost", label: "Abandoned", color: "#9CA3AF" },
    ],
    customFields: [
      { key: "productSKU", label: "Product / SKU", type: "text" },
      { key: "deliveryPin", label: "Delivery Pincode", type: "text" },
      { key: "discountCode", label: "Applied Offer", type: "badge" },
    ],
    aiInstructions: "Provide instant sizing guidance, confirm express delivery dates, and offer 5% checkout incentive for abandoned carts.",
    quickPrompts: [
      "Can this be delivered to Bengaluru in 2 days?",
      "Is COD available?",
      "What is the return and exchange policy?",
      "Do you have a size L in Royal Blue?",
    ],
    seedDataset: {
      organization: {
        id: "org-ecom",
        name: "NovaCart Lifestyle",
        slug: "novacart-lifestyle",
        industry: "E-commerce businesses",
        timezone: "Asia/Kolkata",
        currency: "INR",
        phone: "+91 98209 44556",
        email: "care@novacart.in",
        address: "Fulfillment Center 3, Okhla Phase 2, New Delhi",
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      customers: [
        { id: "c-ec-1", organization_id: "org-ecom", name: "Anika Mehra", phone: "+91 98217 11223", email: "anika.m@example.com", avatar_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", tags: ["Silk Saree", "Express Delivery"], created_at: "2026-08-18T10:00:00Z", updated_at: "2026-08-18T10:00:00Z" },
      ],
      conversations: [
        { id: "conv-ec-1", organization_id: "org-ecom", customer_id: "c-ec-1", channel: "whatsapp", status: "open", priority: "urgent", lead_score: 91, intent: "Handcrafted Pure Banarasi Silk Saree", summary: "Inquiring if the Crimson Banarasi Silk Saree can be delivered to Mumbai within 48 hours for a family function.", last_message_at: "2026-08-20T18:35:00Z", unread_count: 1, created_at: "2026-08-20T10:00:00Z", updated_at: "2026-08-20T18:35:00Z" },
      ],
      messages: {
        "conv-ec-1": [
          { id: "m-ec-1", organization_id: "org-ecom", conversation_id: "conv-ec-1", sender_type: "customer", content: "Hi NovaCart! I have added the Crimson Banarasi Silk Saree (₹14,500) to my cart. Can you guarantee delivery to Mumbai 400050 before Friday?", message_type: "text", ai_generated: false, created_at: "2026-08-20T18:35:00Z" }
        ],
      },
      leads: [
        { id: "lead-ec-1", organization_id: "org-ecom", customer_id: "c-ec-1", conversation_id: "conv-ec-1", status: "new", score: 91, intent: "Handcrafted Pure Banarasi Silk Saree", treatment_type: "Handcrafted Pure Banarasi Silk Saree", estimated_value: 14500, probability: 88, source: "WhatsApp", created_at: "2026-08-20T18:35:00Z", updated_at: "2026-08-20T18:35:00Z" },
      ],
      followups: [
        { id: "fup-ec-1", organization_id: "org-ecom", customer_id: "c-ec-1", conversation_id: "conv-ec-1", lead_id: "lead-ec-1", scheduled_at: "2026-08-21T09:00:00Z", status: "pending", suggested_message: "Hi Anika, yes! We have express air dispatch to Mumbai 400050. If you complete your order in the next 2 hours, it will reach you tomorrow by 3 PM. Here is your direct 1-click checkout link.", urgency: "urgent", created_at: "2026-08-20T19:00:00Z" }
      ],
      appointments: [
        { id: "apt-ec-1", organization_id: "org-ecom", customer_id: "c-ec-1", title: "Express Dispatch - Anika Mehra", treatment_type: "Handcrafted Pure Banarasi Silk Saree", start_time: "2026-08-21T10:00:00Z", end_time: "2026-08-21T10:30:00Z", status: "confirmed", estimated_revenue: 14500, created_at: "2026-08-20T18:00:00Z", updated_at: "2026-08-20T18:00:00Z" }
      ],
      revenueByMonth: [
        { month: "Mar", estimated: 280000, recovered: 190000 },
        { month: "Apr", estimated: 340000, recovered: 240000 },
        { month: "May", estimated: 420000, recovered: 310000 },
        { month: "Jun", estimated: 510000, recovered: 390000 },
        { month: "Jul", estimated: 620000, recovered: 480000 },
        { month: "Aug", estimated: 750000, recovered: 590000 },
      ],
      estimatedRevenue: 750000,
      revenueRecovered: 590000,
    },
  },

  // 12. AGENCIES
  {
    id: "agencies",
    name: "Agencies",
    businessName: "PixelCraft Design & Marketing",
    tagline: "Qualify client briefs and accelerate proposal sign-offs.",
    description: "Qualify inbound project briefs, schedule discovery calls, send tailored scopes and proposals, and follow up on client contracts.",
    iconName: "Briefcase",
    badgeText: "B2B Proposal Accelerator",
    heroStats: {
      leadsNeedAttention: 9,
      appointmentsToday: 4,
      atRiskRevenue: 680000,
      attentionSubtext: "High-ticket enterprise project briefs",
      appointmentSubtext: "Next proposal review call at 03:30 PM",
      revenueSubtext: "Rescuable agency retainers & project briefs",
    },
    terminology: {
      customer: "Client",
      customers: "Clients",
      customerSingularLower: "client",
      customerPluralLower: "clients",
      appointment: "Discovery Call",
      appointments: "Discovery Calls",
      appointmentAction: "Schedule Discovery Call",
      conversion: "Contract Signed",
      conversions: "Contracts Signed",
      valueLabel: "Project Value",
      serviceLabel: "Project Scope",
      servicesLabel: "Services & Retainers",
      opportunityLabel: "Project Briefs",
      guardrailBadge: "Scope & NDA Assurance",
      unit: "₹",
    },
    services: [
      { id: "ag-mvp", name: "Full-Stack Web Application MVP", category: "Development", avgValue: 350000, durationMins: 60, highIntentKeywords: ["web app", "mvp", "saas", "react", "nextjs", "node", "development", "build"] },
      { id: "ag-brand", name: "Brand Identity & Design System", category: "Design", avgValue: 180000, durationMins: 45, highIntentKeywords: ["branding", "logo", "figma", "design system", "ui ux", "rebrand"] },
      { id: "ag-growth", name: "Performance Marketing Growth Retainer", category: "Marketing", avgValue: 95000, durationMins: 45, highIntentKeywords: ["performance marketing", "meta ads", "google ads", "growth", "retainer", "roas"] },
      { id: "ag-mobile", name: "Cross-Platform Mobile App (iOS & Android)", category: "Development", avgValue: 420000, durationMins: 60, highIntentKeywords: ["mobile app", "flutter", "react native", "ios", "android", "app store"] },
    ],
    leadStages: [
      { id: "new", label: "Brief Submitted", color: "#3B82F6" },
      { id: "contacted", label: "Discovery Booked", color: "#8B5CF6" },
      { id: "qualified", label: "Scope & Proposal Sent", color: "#F59E0B" },
      { id: "appointment_booked", label: "Contract Review", color: "#10B981" },
      { id: "converted", label: "Retainer Signed", color: "#059669" },
      { id: "lost", label: "Budget Misalignment", color: "#9CA3AF" },
    ],
    customFields: [
      { key: "projectBudget", label: "Project Budget", type: "text" },
      { key: "targetLaunch", label: "Target Launch Date", type: "text" },
      { key: "decisionMaker", label: "Decision Stakeholder", type: "text" },
    ],
    aiInstructions: "Analyze client requirements, clarify tech stack & timeline expectations, and book a 30-min discovery call with Lead Architect.",
    quickPrompts: [
      "Can we build our MVP in 8 weeks?",
      "Can you share relevant SaaS case studies?",
      "Do you offer ongoing technical maintenance retainers?",
      "What is your payment milestone structure?",
    ],
    seedDataset: {
      organization: {
        id: "org-agency",
        name: "PixelCraft Design & Marketing",
        slug: "pixelcraft-agency",
        industry: "Agencies",
        timezone: "Asia/Kolkata",
        currency: "INR",
        phone: "+91 98210 55667",
        email: "hello@pixelcraft.agency",
        address: "Suite 502, WeWork Forum, DLF CyberCity, Gurugram",
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      },
      customers: [
        { id: "c-ag-1", organization_id: "org-agency", name: "Saurabh Jain", phone: "+91 98218 11223", email: "saurabh.j@fintechx.com", avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80", tags: ["FinTech MVP", "Budget 3.5L"], created_at: "2026-08-18T10:00:00Z", updated_at: "2026-08-18T10:00:00Z" },
      ],
      conversations: [
        { id: "conv-ag-1", organization_id: "org-agency", customer_id: "c-ag-1", channel: "website", status: "open", priority: "urgent", lead_score: 94, intent: "Full-Stack Web Application MVP", summary: "FinTech Founder needing React/Node MVP in 8 weeks. Budget ₹3.5L–₹4L.", last_message_at: "2026-08-20T18:40:00Z", unread_count: 1, created_at: "2026-08-20T10:00:00Z", updated_at: "2026-08-20T18:40:00Z" },
      ],
      messages: {
        "conv-ag-1": [
          { id: "m-ag-1", organization_id: "org-agency", conversation_id: "conv-ag-1", sender_type: "customer", content: "Hi PixelCraft! We are building a B2B FinTech workflow tool and want to launch our MVP in 8 weeks. Can we schedule a discovery call tomorrow to discuss scope and timelines?", message_type: "text", ai_generated: false, created_at: "2026-08-20T18:40:00Z" }
        ],
      },
      leads: [
        { id: "lead-ag-1", organization_id: "org-agency", customer_id: "c-ag-1", conversation_id: "conv-ag-1", status: "new", score: 94, intent: "Full-Stack Web Application MVP", treatment_type: "Full-Stack Web Application MVP", estimated_value: 350000, probability: 90, source: "Website", created_at: "2026-08-20T18:40:00Z", updated_at: "2026-08-20T18:40:00Z" },
      ],
      followups: [
        { id: "fup-ag-1", organization_id: "org-agency", customer_id: "c-ag-1", conversation_id: "conv-ag-1", lead_id: "lead-ag-1", scheduled_at: "2026-08-21T09:30:00Z", status: "pending", suggested_message: "Hi Saurabh, we would love to partner on your FinTech MVP! We recently shipped a compliance SaaS dashboard in 7 weeks. We have a 30-min discovery slot open tomorrow at 3:30 PM with our Lead Architect. Shall I send a Google Meet invite?", urgency: "urgent", created_at: "2026-08-20T19:00:00Z" }
      ],
      appointments: [
        { id: "apt-ag-1", organization_id: "org-agency", customer_id: "c-ag-1", title: "MVP Scope Discovery - Saurabh Jain", treatment_type: "Full-Stack Web Application MVP", start_time: "2026-08-21T15:30:00Z", end_time: "2026-08-21T16:15:00Z", status: "confirmed", estimated_revenue: 350000, created_at: "2026-08-20T18:00:00Z", updated_at: "2026-08-20T18:00:00Z" }
      ],
      revenueByMonth: [
        { month: "Mar", estimated: 800000, recovered: 550000 },
        { month: "Apr", estimated: 1100000, recovered: 780000 },
        { month: "May", estimated: 1450000, recovered: 1050000 },
        { month: "Jun", estimated: 1800000, recovered: 1350000 },
        { month: "Jul", estimated: 2200000, recovered: 1700000 },
        { month: "Aug", estimated: 2800000, recovered: 2200000 },
      ],
      estimatedRevenue: 2800000,
      revenueRecovered: 2200000,
    },
  },
];

export const DEFAULT_INDUSTRY = ALL_INDUSTRIES[0];

const INDUSTRY_ALIASES: Record<string, string> = {
  dental: "dental-clinics",
  "dental-clinic": "dental-clinics",
  clinic: "other-clinics",
  clinics: "other-clinics",
  "other-clinic": "other-clinics",
  salon: "salons-beauty",
  salons: "salons-beauty",
  beauty: "salons-beauty",
  gym: "gyms-fitness",
  gyms: "gyms-fitness",
  fitness: "gyms-fitness",
  realestate: "real-estate",
  "real-estates": "real-estate",
  realty: "real-estate",
  car: "car-dealerships",
  cars: "car-dealerships",
  dealership: "car-dealerships",
  dealerships: "car-dealerships",
  photo: "photographers",
  photography: "photographers",
  photographer: "photographers",
  coaching: "coaching-institutes",
  institute: "coaching-institutes",
  institutes: "coaching-institutes",
  hotel: "hotels-hospitality",
  hotels: "hotels-hospitality",
  hospitality: "hotels-hospitality",
  resort: "hotels-hospitality",
  homeservices: "home-services",
  "home-service": "home-services",
  "e-commerce": "ecommerce",
  ecom: "ecommerce",
  shop: "ecommerce",
  agency: "agencies",
  marketing: "agencies",
};

export function getIndustryConfig(industryId?: string): IndustryConfig {
  if (!industryId) return DEFAULT_INDUSTRY;
  const clean = industryId.toLowerCase().trim();
  const directMatch = ALL_INDUSTRIES.find((ind) => ind.id === clean);
  if (directMatch) return directMatch;

  const aliasedId = INDUSTRY_ALIASES[clean];
  if (aliasedId) {
    const aliasMatch = ALL_INDUSTRIES.find((ind) => ind.id === aliasedId);
    if (aliasMatch) return aliasMatch;
  }

  return DEFAULT_INDUSTRY;
}

