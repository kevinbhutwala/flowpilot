import { create } from 'zustand';
import { persist } from 'zustand/middleware';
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
} from '@/types';
import {
  SEED_ORGANIZATION,
  SEED_CUSTOMERS,
  SEED_CONVERSATIONS,
  SEED_MESSAGES,
  SEED_LEADS,
  SEED_FOLLOWUPS,
  SEED_APPOINTMENTS,
  SEED_ANALYTICS,
} from '@/services/data/seedData';
import { DEFAULT_AI_PREFERENCES } from '@/constants';
import { aiService } from '@/services/ai/AIService';

interface DataState {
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
  setSelectedConversationId: (id: string | null) => void;
  sendMessage: (conversationId: string, content: string, senderType?: 'staff' | 'customer' | 'ai') => void;
  generateAiReply: (conversationId: string) => {
    reply: string;
    explanation: string;
    action: string;
    isSafe: boolean;
  };
  approveAndSendReply: (conversationId: string, text: string) => void;
  approveFollowup: (followupId: string, customMessage?: string) => void;
  bookAppointment: (appointmentData: Omit<Appointment, 'id' | 'organization_id' | 'created_at' | 'updated_at'>) => void;
  updateAppointmentStatus: (appointmentId: string, status: AppointmentStatus) => void;
  updateLeadStatus: (leadId: string, status: LeadStatus) => void;
  addCustomer: (customerData: Omit<Customer, 'id' | 'organization_id' | 'created_at' | 'updated_at'>) => { customer: Customer; conversation: Conversation };
  startConversationWithCustomer: (customerId: string, initialMessage?: string) => Conversation;
  updateCustomer: (customerId: string, patch: Partial<Customer>) => void;
  updateAiPreferences: (patch: Partial<AIPreferences>) => void;
  updateOrganization: (patch: Partial<Organization>) => void;
  resetDemoData: () => void;
}

// Group initial messages by conversation ID
const initialMessagesMap: Record<string, Message[]> = {};
SEED_MESSAGES.forEach((msg) => {
  if (!initialMessagesMap[msg.conversation_id]) {
    initialMessagesMap[msg.conversation_id] = [];
  }
  initialMessagesMap[msg.conversation_id].push(msg);
});

export const useDataStore = create<DataState>()(
  persist(
    (set, get) => ({
      organization: SEED_ORGANIZATION,
      customers: SEED_CUSTOMERS,
      conversations: SEED_CONVERSATIONS,
      messages: initialMessagesMap,
      leads: SEED_LEADS,
      followups: SEED_FOLLOWUPS,
      appointments: SEED_APPOINTMENTS,
      aiActions: [],
      aiPreferences: DEFAULT_AI_PREFERENCES,
      selectedConversationId: SEED_CONVERSATIONS[0]?.id || null,
      recoveredRevenueTotal: SEED_ANALYTICS.revenueRecovered,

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

      sendMessage: (conversationId, content, senderType = 'staff') => {
        const newMessage: Message = {
          id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          organization_id: get().organization.id,
          conversation_id: conversationId,
          sender_type: senderType,
          content,
          message_type: 'text',
          ai_generated: senderType === 'ai',
          created_at: new Date().toISOString(),
        };

        set((state) => {
          const currentMsgs = state.messages[conversationId] || [];
          const updatedMsgs = [...currentMsgs, newMessage];

          const updatedConversations = state.conversations.map((conv) => {
            if (conv.id === conversationId) {
              return {
                ...conv,
                last_message_at: newMessage.created_at,
                summary: senderType === 'customer' ? content : conv.summary,
                unread_count: senderType === 'customer' ? (conv.unread_count || 0) + 1 : 0,
              };
            }
            return conv;
          });

          return {
            messages: {
              ...state.messages,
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

        const analysis = aiService.generateReply(customer, msgs, state.aiPreferences);

        const newAction: AIAction = {
          id: `act-${Date.now()}`,
          organization_id: state.organization.id,
          conversation_id: conversationId,
          customer_id: customer.id,
          action_type: 'reply_generated',
          input_data: { lastMessage: msgs[msgs.length - 1]?.content },
          output_data: analysis,
          status: 'suggested',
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
        get().sendMessage(conversationId, text, 'staff');

        // Log action approval
        set((state) => {
          const updatedActions = state.aiActions.map((a) =>
            a.conversation_id === conversationId && a.status === 'suggested'
              ? { ...a, status: 'approved' as const }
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
                status: 'sent' as const,
                sent_at: new Date().toISOString(),
                suggested_message: customMessage || f.suggested_message,
              };
            }
            return f;
          });

          // Insert into conversation messages if conversation exists
          if (targetFup.conversation_id) {
            const fupMsg: Message = {
              id: `msg-fup-${Date.now()}`,
              organization_id: state.organization.id,
              conversation_id: targetFup.conversation_id,
              sender_type: 'staff',
              content: customMessage || targetFup.suggested_message,
              message_type: 'text',
              ai_generated: true,
              created_at: new Date().toISOString(),
            };
            const currentMsgs = state.messages[targetFup.conversation_id] || [];
            state.messages[targetFup.conversation_id] = [...currentMsgs, fupMsg];
          }

          // If this follow-up had an associated lead, update lead status & increment recovered revenue
          let additionalRecovered = 0;
          const updatedLeads = state.leads.map((lead) => {
            if (lead.id === targetFup.lead_id) {
              additionalRecovered += Math.round(lead.estimated_value * 0.5);
              return {
                ...lead,
                status: 'contacted' as const,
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
              ? { ...l, status: 'appointment_booked' as const }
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
        const firstMessageContent = initialMessage || targetCust?.notes || 'Hi, I would like to inquire about available appointment slots at your clinic.';

        const newConv: Conversation = {
          id: convId,
          organization_id: state.organization.id,
          customer_id: customerId,
          channel: 'whatsapp',
          status: 'open',
          priority: 'high',
          lead_score: 82,
          intent: targetCust?.notes || 'Dental Consultation',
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
          sender_type: 'customer',
          content: firstMessageContent,
          message_type: 'text',
          ai_generated: false,
          created_at: new Date().toISOString(),
        };

        const newLead: Lead = {
          id: `lead-${Date.now()}`,
          organization_id: state.organization.id,
          customer_id: customerId,
          conversation_id: convId,
          status: 'new',
          score: 82,
          intent: targetCust?.notes || 'Dental Consultation',
          treatment_type: 'Consultation & Checkup',
          estimated_value: 8500,
          probability: 75,
          source: 'WhatsApp',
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

        const firstMessageContent = customerData.notes || 'Hi, I would like to inquire about available appointment slots at your clinic.';

        const newConv: Conversation = {
          id: convId,
          organization_id: state.organization.id,
          customer_id: custId,
          channel: 'whatsapp',
          status: 'open',
          priority: 'high',
          lead_score: 85,
          intent: customerData.notes || 'New Patient Inquiry',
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
          sender_type: 'customer',
          content: firstMessageContent,
          message_type: 'text',
          ai_generated: false,
          created_at: new Date().toISOString(),
        };

        const newLead: Lead = {
          id: `lead-${Date.now()}`,
          organization_id: state.organization.id,
          customer_id: custId,
          conversation_id: convId,
          status: 'new',
          score: 85,
          intent: customerData.notes || 'Dental Consultation',
          treatment_type: 'General Dentistry',
          estimated_value: 8500,
          probability: 80,
          source: 'WhatsApp',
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
        set({
          organization: SEED_ORGANIZATION,
          customers: SEED_CUSTOMERS,
          conversations: SEED_CONVERSATIONS,
          messages: initialMessagesMap,
          leads: SEED_LEADS,
          followups: SEED_FOLLOWUPS,
          appointments: SEED_APPOINTMENTS,
          recoveredRevenueTotal: SEED_ANALYTICS.revenueRecovered,
          selectedConversationId: SEED_CONVERSATIONS[0]?.id || null,
        });
      },
    }),
    {
      name: 'flowpilot_data_storage',
    }
  )
);
