export type UserRole = 'owner' | 'admin' | 'staff';

export interface Organization {
  id: string;
  name: string;
  slug: string;
  industry: string;
  logo_url?: string | null;
  timezone: string;
  currency: string;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrganizationMember {
  id: string;
  organization_id: string;
  user_id: string;
  role: UserRole;
  created_at: string;
  user?: {
    email: string;
    full_name?: string;
    avatar_url?: string;
  };
}

export interface Customer {
  id: string;
  organization_id: string;
  name: string;
  phone: string;
  email?: string | null;
  avatar_url?: string | null;
  notes?: string | null;
  tags: string[];
  last_contacted_at?: string | null;
  created_at: string;
  updated_at: string;
  
  // Computed / aggregated
  lead_count?: number;
  total_revenue?: number;
  active_lead_status?: LeadStatus;
}

export type Channel = 'demo' | 'whatsapp' | 'instagram' | 'email' | 'website';
export type ConversationStatus = 'open' | 'pending' | 'resolved' | 'archived';
export type PriorityLevel = 'low' | 'medium' | 'high' | 'urgent';

export interface Conversation {
  id: string;
  organization_id: string;
  customer_id: string;
  channel: Channel;
  status: ConversationStatus;
  priority: PriorityLevel;
  lead_score: number;
  intent?: string | null;
  summary?: string | null;
  last_message_at: string;
  unread_count: number;
  created_at: string;
  updated_at: string;

  // Joined
  customer?: Customer;
  last_message?: Message;
  messages?: Message[];
}

export type SenderType = 'customer' | 'staff' | 'ai' | 'system';

export interface Message {
  id: string;
  organization_id: string;
  conversation_id: string;
  sender_type: SenderType;
  content: string;
  message_type: 'text' | 'image' | 'template' | 'action_request';
  ai_generated: boolean;
  created_at: string;
}

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'appointment_booked' | 'converted' | 'lost';

export interface LeadScoreBreakdown {
  intentScore: number;          // Max ~30
  appointmentInterest: number;  // Max ~25
  budgetMentioned: number;      // Max ~15
  recentEngagement: number;     // Max ~10
  urgencyScore: number;         // Max ~10
  decayPenalty?: number;        // negative if cold
  total: number;
  reasons: string[];
}

export interface Lead {
  id: string;
  organization_id: string;
  customer_id: string;
  conversation_id?: string | null;
  status: LeadStatus;
  score: number;
  intent?: string | null;
  treatment_type?: string | null;
  estimated_value: number;
  probability: number;
  source: string;
  reason_at_risk?: string | null;
  score_breakdown?: LeadScoreBreakdown;
  created_at: string;
  updated_at: string;

  // Joined
  customer?: Customer;
  conversation?: Conversation;
}

export type FollowupStatus = 'pending' | 'approved' | 'sent' | 'cancelled' | 'overdue' | 'completed';
export type UrgencyLevel = 'low' | 'medium' | 'high' | 'urgent';

export interface Followup {
  id: string;
  organization_id: string;
  lead_id?: string | null;
  customer_id: string;
  conversation_id?: string | null;
  scheduled_at: string;
  status: FollowupStatus;
  suggested_message: string;
  approved_at?: string | null;
  sent_at?: string | null;
  reason?: string | null;
  urgency: UrgencyLevel;
  created_at: string;

  // Joined
  customer?: Customer;
  lead?: Lead;
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';

export interface Appointment {
  id: string;
  organization_id: string;
  customer_id: string;
  title: string;
  start_time: string;
  end_time: string;
  status: AppointmentStatus;
  notes?: string | null;
  treatment_type?: string | null;
  estimated_revenue: number;
  created_at: string;
  updated_at: string;

  // Joined
  customer?: Customer;
}

export interface AIAction {
  id: string;
  organization_id: string;
  conversation_id?: string | null;
  customer_id?: string | null;
  action_type: 'reply_generated' | 'lead_scored' | 'followup_scheduled' | 'intent_detected' | 'opportunity_flagged';
  input_data: Record<string, any>;
  output_data: Record<string, any>;
  status: 'suggested' | 'approved' | 'rejected' | 'executed';
  created_at: string;
}

export interface AnalyticsEvent {
  id: string;
  organization_id: string;
  event_type: string;
  metadata: Record<string, any>;
  created_at: string;
}

export interface AIPreferences {
  tone: 'professional' | 'friendly' | 'casual' | 'premium';
  responseLength: 'short' | 'balanced' | 'detailed';
  businessInstructions: string;
  clinicName: string;
  operatingHours: string;
  allowAutoDraft: boolean;
}

export interface RevenueOpportunity {
  id: string;
  lead_id: string;
  customer_name: string;
  treatment_type: string;
  reason: string;
  estimated_value: number;
  risk_level: 'high' | 'medium' | 'critical';
  recommended_action: string;
  lead?: Lead;
  customer?: Customer;
}
