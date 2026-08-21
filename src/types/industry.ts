import type {
  Organization,
  Customer,
  Conversation,
  Message,
  Lead,
  Followup,
  Appointment,
} from "@/types";

export interface IndustryTerminology {
  customer: string;               // e.g. "Patient", "Buyer", "Client", "Member", "Shopper", "Student", "Guest"
  customers: string;              // e.g. "Patients", "Buyers", "Clients", "Members", "Shoppers", "Students", "Guests"
  customerSingularLower: string;
  customerPluralLower: string;
  appointment: string;            // e.g. "Consultation", "Site Visit", "Trial Session", "Booking", "Demo Class", "Service Visit"
  appointments: string;           // e.g. "Consultations", "Site Visits", "Trial Sessions", "Bookings", "Demo Classes", "Service Visits"
  appointmentAction: string;      // e.g. "Book Consultation", "Schedule Site Visit", "Book Trial Session", "Reserve Booking"
  conversion: string;             // e.g. "Treatment Booked", "Deal Closed", "Membership Started", "Enrollment Confirmed", "Order Placed"
  conversions: string;
  valueLabel: string;             // e.g. "Treatment Value", "Deal Value", "Membership Value", "Package Value", "Order Value"
  serviceLabel: string;           // e.g. "Procedure", "Property Type", "Service", "Membership Tier", "Package", "Course", "Product"
  servicesLabel: string;          // e.g. "Procedures", "Properties", "Services", "Memberships", "Packages", "Courses", "Products"
  opportunityLabel: string;       // e.g. "Patient Inquiries", "Property Inquiries", "Shopper Inquiries"
  guardrailBadge: string;         // e.g. "Medical Safety Active", "RERA Advisory Active", "Quality Assurance Active"
  unit: string;                   // e.g. "₹"
}

export interface IndustryCustomField {
  key: string;
  label: string;
  type: "text" | "select" | "currency" | "badge";
  options?: string[];
}

export interface IndustryServiceItem {
  id: string;
  name: string;
  category: string;
  avgValue: number;
  durationMins?: number;
  highIntentKeywords: string[];
}

export interface IndustryHeroStats {
  leadsNeedAttention: number;
  appointmentsToday: number;
  atRiskRevenue: number;
  attentionSubtext: string;
  appointmentSubtext: string;
  revenueSubtext: string;
}

export interface IndustryAIFieldItem {
  label: string;
  value: string;
  badgeColor?: "indigo" | "emerald" | "amber" | "blue" | "purple" | "red";
}

export interface IndustryScenarioInsight {
  leadScore: number;
  intent: string;
  estimatedValue: number;
  recommendedAction: string;
  suggestedReply: string;
  contextExplanation: string;
  keyFields: IndustryAIFieldItem[];
}

export interface IndustryConfig {
  id: string;
  name: string;
  businessName: string;
  tagline: string;
  description: string;
  iconName: string;
  badgeText: string;
  heroStats: IndustryHeroStats;
  terminology: IndustryTerminology;
  services: IndustryServiceItem[];
  leadStages: { id: string; label: string; color: string }[];
  customFields: IndustryCustomField[];
  aiInstructions: string;
  quickPrompts: string[];
  seedDataset: {
    organization: Organization;
    customers: Customer[];
    conversations: Conversation[];
    messages: Record<string, Message[]>;
    leads: Lead[];
    followups: Followup[];
    appointments: Appointment[];
    revenueByMonth: { month: string; estimated: number; recovered: number }[];
    estimatedRevenue: number;
    revenueRecovered: number;
  };
}
