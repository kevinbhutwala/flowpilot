import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Organization,
  Customer,
  Conversation,
  Message,
  Lead,
  Followup,
  Appointment,
  AIAction,
  AIPreferences,
  SenderType,
  LeadStatus,
  FollowupStatus,
  AppointmentStatus,
} from "@/types";
import type { IndustryConfig } from "@/types/industry";
import { ALL_INDUSTRIES, DEFAULT_INDUSTRY, getIndustryConfig } from "@/config/industries";
import { DEFAULT_AI_PREFERENCES } from "@/constants";
import { aiService } from "@/services/ai/AIService";

interface DataState {
  currentIndustryId: string;
  industry: IndustryConfig;
  organization: Organization;
  customers: Customer[];
  conversations: Conversation[];
  messages: Record<string, Message[]>; // conversationId -> Message[]
  leads: Lead[];
  followups: Followup[];
  appointments: Appointment[];
  aiActions: AIAction[];
  aiPreferences: AIPreferences;
  selectedConversationId: string | null;
  recoveredRevenueTotal: number;

  // Actions
  setIndustry: (industryId: string) => void;
  setSelectedConversationId: (id: string | null) => void;
  sendMessage: (conversationId: string, content: string, senderType?: "staff" | "customer" | "ai") => void;
  generateAiReply: (conversationId: string) => {
    reply: string;
    explanation: string;
    action: string;
    isSafe: boolean;
  };
  approveAndSendReply: (conversationId: string, text: string) => void;
  approveFollowup: (followupId: string, customMessage?: string) => void;
  scheduleFollowup: (followupData: Omit<Followup, "id" | "organization_id" | "created_at">) => void;
  bookAppointment: (appointmentData: Omit<Appointment, "id" | "organization_id" | "created_at" | "updated_at">) => void;
  updateAppointmentStatus: (appointmentId: string, status: AppointmentStatus) => void;
  updateLeadStatus: (leadId: string, status: LeadStatus) => void;
  addCustomer: (customerData: Omit<Customer, "id" | "organization_id" | "created_at" | "updated_at">) => { customer: Customer; conversation: Conversation };
  startConversationWithCustomer: (customerId: string, initialMessage?: string) => Conversation;
  updateCustomer: (customerId: string, patch: Partial<Customer>) => void;
  updateAiPreferences: (patch: Partial<AIPreferences>) => void;
  updateOrganization: (patch: Partial<Organization>) => void;
  resetDemoData: () => void;
}

export const useDataStore = create<DataState>()(
  persist(
    (set, get) => ({
      currentIndustryId: DEFAULT_INDUSTRY.id,
      industry: DEFAULT_INDUSTRY,
      organization: DEFAULT_INDUSTRY.seedDataset.organization,
      customers: DEFAULT_INDUSTRY.seedDataset.customers,
      conversations: DEFAULT_INDUSTRY.seedDataset.conversations,
      messages: DEFAULT_INDUSTRY.seedDataset.messages,
      leads: DEFAULT_INDUSTRY.seedDataset.leads,
      followups: DEFAULT_INDUSTRY.seedDataset.followups,
      appointments: DEFAULT_INDUSTRY.seedDataset.appointments,
      aiActions: [],
      aiPreferences: {
        ...DEFAULT_AI_PREFERENCES,
        clinicName: DEFAULT_INDUSTRY.businessName,
      },
      selectedConversationId: DEFAULT_INDUSTRY.seedDataset.conversations[0]?.id || null,
      recoveredRevenueTotal: DEFAULT_INDUSTRY.seedDataset.revenueRecovered,

      setIndustry: (industryId: string) => {
        const targetInd = getIndustryConfig(industryId);
        const seed = targetInd.seedDataset;

        set({
          currentIndustryId: targetInd.id,
          industry: targetInd,
          organization: seed.organization,
          customers: seed.customers,
          conversations: seed.conversations,
          messages: { ...seed.messages },
          leads: seed.leads,
          followups: seed.followups,
          appointments: seed.appointments,
          aiActions: [],
          aiPreferences: {
            ...get().aiPreferences,
            clinicName: targetInd.businessName,
          },
          selectedConversationId: seed.conversations[0]?.id || null,
          recoveredRevenueTotal: seed.revenueRecovered,
        });
      },

      setSelectedConversationId: (id) => {
        set((state) => {
          if (id) {
            const updatedConversations = state.conversations.map((c) =>
              c.id === id ? { ...c, unread_count: 0 } : c
            );
            return { selectedConversationId: id, conversations: updatedConversations };
          }
          return { selectedConversationId: null };
        });
      },

      sendMessage: (conversationId, content, senderType = "staff") => {
        const state = get();
        const newMessage: Message = {
          id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          organization_id: state.organization.id,
          conversation_id: conversationId,
          sender_type: senderType,
          content,
          message_type: "text",
          ai_generated: senderType === "ai",
          created_at: new Date().toISOString(),
        };

        set((s) => {
          const currentMsgs = s.messages[conversationId] || [];
          const updatedMsgs = [...currentMsgs, newMessage];

          const updatedConversations = s.conversations.map((conv) => {
            if (conv.id === conversationId) {
              return {
                ...conv,
                last_message_at: newMessage.created_at,
                summary: senderType === "customer" ? content : conv.summary,
                unread_count: senderType === "customer" ? (conv.unread_count || 0) + 1 : 0,
              };
            }
            return conv;
          });

          return {
            messages: {
              ...s.messages,
              [conversationId]: updatedMsgs,
            },
            conversations: updatedConversations,
          };
        });
      },

      generateAiReply: (conversationId) => {
        const state = get();
        const conv = state.conversations.find((c) => c.id === conversationId);
        const customer = state.customers.find((c) => c.id === conv?.customer_id) || state.customers[0];
        const msgs = state.messages[conversationId] || [];

        const analysis = aiService.generateReply(customer, msgs, state.aiPreferences, state.industry);

        const newAction: AIAction = {
          id: `act-${Date.now()}`,
          organization_id: state.organization.id,
          conversation_id: conversationId,
          customer_id: customer.id,
          action_type: "reply_generated",
          input_data: { lastMessage: msgs[msgs.length - 1]?.content },
          output_data: analysis,
          status: "suggested",
          created_at: new Date().toISOString(),
        };

        set((s) => ({ aiActions: [newAction, ...s.aiActions] }));

        return {
          reply: analysis.suggestedReply,
          explanation: analysis.contextExplanation,
          action: analysis.recommendedAction,
          isSafe: analysis.isMedicalSafe,
        };
      },

      approveAndSendReply: (conversationId, text) => {
        get().sendMessage(conversationId, text, "staff");

        set((state) => {
          const updatedActions = state.aiActions.map((a) =>
            a.conversation_id === conversationId && a.status === "suggested"
              ? { ...a, status: "approved" as const }
              : a
          );
          return { aiActions: updatedActions };
        });
      },

      approveFollowup: (followupId, customMessage) => {
        set((state) => {
          const targetFup = state.followups.find((f) => f.id === followupId);
          if (!targetFup) return state;

          const updatedFollowups = state.followups.map((f) => {
            if (f.id === followupId) {
              return {
                ...f,
                status: "sent" as const,
                sent_at: new Date().toISOString(),
                suggested_message: customMessage || f.suggested_message,
              };
            }
            return f;
          });

          if (targetFup.conversation_id) {
            const fupMsg: Message = {
              id: `msg-fup-${Date.now()}`,
              organization_id: state.organization.id,
              conversation_id: targetFup.conversation_id,
              sender_type: "staff",
              content: customMessage || targetFup.suggested_message,
              message_type: "text",
              ai_generated: true,
              created_at: new Date().toISOString(),
            };
            const currentMsgs = state.messages[targetFup.conversation_id] || [];
            state.messages[targetFup.conversation_id] = [...currentMsgs, fupMsg];
          }

          let additionalRecovered = 0;
          const updatedLeads = state.leads.map((lead) => {
            if (lead.id === targetFup.lead_id) {
              additionalRecovered += Math.round(lead.estimated_value * 0.5);
              return {
                ...lead,
                status: "contacted" as const,
                reason_at_risk: null,
              };
            }
            return lead;
          });

          return {
            followups: updatedFollowups,
            leads: updatedLeads,
            recoveredRevenueTotal: state.recoveredRevenueTotal + (additionalRecovered || 5000),
          };
        });
      },

      scheduleFollowup: (followupData) => {
        const newFollowup: Followup = {
          ...followupData,
          id: `fup-${Date.now()}`,
          organization_id: get().organization.id,
          created_at: new Date().toISOString(),
        };

        set((state) => ({
          followups: [newFollowup, ...state.followups],
        }));
      },

      bookAppointment: (appointmentData) => {
        const newAppointment: Appointment = {
          ...appointmentData,
          id: `apt-${Date.now()}`,
          organization_id: get().organization.id,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };

        set((state) => {
          const updatedLeads = state.leads.map((l) =>
            l.customer_id === appointmentData.customer_id
              ? { ...l, status: "appointment_booked" as const }
              : l
          );

          return {
            appointments: [newAppointment, ...state.appointments],
            leads: updatedLeads,
            recoveredRevenueTotal: state.recoveredRevenueTotal + (appointmentData.estimated_revenue || 8000),
          };
        });
      },

      updateAppointmentStatus: (appointmentId, status) => {
        set((state) => ({
          appointments: state.appointments.map((a) =>
            a.id === appointmentId ? { ...a, status, updated_at: new Date().toISOString() } : a
          ),
        }));
      },

      updateLeadStatus: (leadId, status) => {
        set((state) => ({
          leads: state.leads.map((l) =>
            l.id === leadId ? { ...l, status, updated_at: new Date().toISOString() } : l
          ),
        }));
      },

      startConversationWithCustomer: (customerId, initialMessage) => {
        const state = get();
        const existingConv = state.conversations.find((c) => c.customer_id === customerId);
        if (existingConv) {
          set({ selectedConversationId: existingConv.id });
          return existingConv;
        }

        const targetCust = state.customers.find((c) => c.id === customerId);
        const convId = `conv-${Date.now()}`;
        const firstMessageContent = initialMessage || targetCust?.notes || `Hi, I would like to inquire about ${state.industry.services[0]?.name || "services"}.`;

        const newConv: Conversation = {
          id: convId,
          organization_id: state.organization.id,
          customer_id: customerId,
          channel: "whatsapp",
          status: "open",
          priority: "high",
          lead_score: 85,
          intent: targetCust?.notes || state.industry.services[0]?.name || "General Inquiry",
          summary: firstMessageContent,
          last_message_at: new Date().toISOString(),
          unread_count: 1,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };

        const firstMsg: Message = {
          id: `msg-${Date.now()}`,
          organization_id: state.organization.id,
          conversation_id: convId,
          sender_type: "customer",
          content: firstMessageContent,
          message_type: "text",
          ai_generated: false,
          created_at: new Date().toISOString(),
        };

        const newLead: Lead = {
          id: `lead-${Date.now()}`,
          organization_id: state.organization.id,
          customer_id: customerId,
          conversation_id: convId,
          status: "new",
          score: 85,
          intent: targetCust?.notes || state.industry.services[0]?.name || "General Inquiry",
          treatment_type: state.industry.services[0]?.name || "General Inquiry",
          estimated_value: state.industry.services[0]?.avgValue || 8500,
          probability: 80,
          source: "WhatsApp",
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };

        set((s) => ({
          conversations: [newConv, ...s.conversations],
          messages: {
            ...s.messages,
            [convId]: [firstMsg],
          },
          leads: [newLead, ...s.leads],
          selectedConversationId: convId,
        }));

        return newConv;
      },

      addCustomer: (customerData) => {
        const state = get();
        const custId = `cust-${Date.now()}`;
        const convId = `conv-${Date.now()}`;

        const newCust: Customer = {
          ...customerData,
          id: custId,
          organization_id: state.organization.id,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };

        const firstMessageContent = customerData.notes || `Hi, I would like to inquire about ${state.industry.services[0]?.name || "services"}.`;

        const newConv: Conversation = {
          id: convId,
          organization_id: state.organization.id,
          customer_id: custId,
          channel: "whatsapp",
          status: "open",
          priority: "high",
          lead_score: 85,
          intent: customerData.notes || state.industry.services[0]?.name || "New Inquiry",
          summary: firstMessageContent,
          last_message_at: new Date().toISOString(),
          unread_count: 1,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };

        const firstMsg: Message = {
          id: `msg-${Date.now()}`,
          organization_id: state.organization.id,
          conversation_id: convId,
          sender_type: "customer",
          content: firstMessageContent,
          message_type: "text",
          ai_generated: false,
          created_at: new Date().toISOString(),
        };

        const newLead: Lead = {
          id: `lead-${Date.now()}`,
          organization_id: state.organization.id,
          customer_id: custId,
          conversation_id: convId,
          status: "new",
          score: 85,
          intent: customerData.notes || state.industry.services[0]?.name || "New Inquiry",
          treatment_type: state.industry.services[0]?.name || "Service Inquiry",
          estimated_value: state.industry.services[0]?.avgValue || 8500,
          probability: 80,
          source: "WhatsApp",
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };

        set((s) => ({
          customers: [newCust, ...s.customers],
          conversations: [newConv, ...s.conversations],
          messages: {
            ...s.messages,
            [convId]: [firstMsg],
          },
          leads: [newLead, ...s.leads],
          selectedConversationId: convId,
        }));

        return { customer: newCust, conversation: newConv };
      },

      updateCustomer: (customerId, patch) => {
        set((state) => ({
          customers: state.customers.map((c) =>
            c.id === customerId ? { ...c, ...patch, updated_at: new Date().toISOString() } : c
          ),
        }));
      },

      updateAiPreferences: (patch) => {
        set((state) => ({
          aiPreferences: { ...state.aiPreferences, ...patch },
        }));
      },

      updateOrganization: (patch) => {
        set((state) => ({
          organization: { ...state.organization, ...patch, updated_at: new Date().toISOString() },
        }));
      },

      resetDemoData: () => {
        const state = get();
        const ind = getIndustryConfig(state.currentIndustryId);
        const seed = ind.seedDataset;

        set({
          industry: ind,
          organization: seed.organization,
          customers: seed.customers,
          conversations: seed.conversations,
          messages: { ...seed.messages },
          leads: seed.leads,
          followups: seed.followups,
          appointments: seed.appointments,
          recoveredRevenueTotal: seed.revenueRecovered,
          selectedConversationId: seed.conversations[0]?.id || null,
        });
      },
    }),
    {
      name: "flowpilot_data_storage_v2",
    }
  )
);
