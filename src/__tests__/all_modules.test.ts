import { describe, it, expect, beforeEach } from 'vitest';
import { useDataStore } from '../stores/useDataStore';
import { useAuthStore } from '../stores/useAuthStore';
import { aiService } from '../services/ai/AIService';
import { DENTAL_TREATMENTS } from '../constants';

describe('All Modules Comprehensive End-to-End System Tests', () => {
  beforeEach(() => {
    useDataStore.getState().resetDemoData();
    useAuthStore.getState().enableDemoMode();
  });

  it('Module 1 (Auth & Demo State): should authenticate user in demo mode with trial days', () => {
    const authState = useAuthStore.getState();
    expect(authState.isAuthenticated).toBe(true);
    expect(authState.isDemoMode).toBe(true);
    expect(authState.user?.fullName).toContain('Dr. Sameer Mehta');
    expect(authState.currentRole).toBe('owner');
  });

  it('Module 2 (CRM & Dynamic Add Patient): should create patient, auto-generate conversation and new lead', () => {
    const store = useDataStore.getState();
    const initialCustCount = store.customers.length;
    const initialConvCount = store.conversations.length;
    const initialLeadCount = store.leads.length;

    const { customer, conversation } = store.addCustomer({
      name: 'Rohan Deshmukh',
      phone: '+91 98200 99887',
      email: 'rohan.d@example.com',
      notes: 'Wants full ceramic crown after molar pain',
      tags: ['New Patient', 'Crown Replacement'],
    });

    const updatedState = useDataStore.getState();
    expect(updatedState.customers.length).toBe(initialCustCount + 1);
    expect(updatedState.conversations.length).toBe(initialConvCount + 1);
    expect(updatedState.leads.length).toBe(initialLeadCount + 1);
    expect(updatedState.selectedConversationId).toBe(conversation.id);

    // Verify messages initialized
    const convMsgs = updatedState.messages[conversation.id];
    expect(convMsgs).toBeDefined();
    expect(convMsgs.length).toBeGreaterThanOrEqual(1);
    expect(convMsgs[0].content).toContain('Wants full ceramic crown');
  });

  it('Module 3 (Interactive 2-Way Inbox Chat): should handle staff and customer messages seamlessly', () => {
    const store = useDataStore.getState();
    const convId = store.conversations[0].id;

    // Staff sends message
    store.sendMessage(convId, 'Hi, we have Saturday slots at 4 PM for your whitening.', 'staff');
    let msgs = useDataStore.getState().messages[convId];
    expect(msgs[msgs.length - 1].content).toContain('Saturday slots at 4 PM');
    expect(msgs[msgs.length - 1].sender_type).toBe('staff');

    // Customer replies
    store.sendMessage(convId, 'Perfect, please confirm 4 PM for me!', 'customer');
    msgs = useDataStore.getState().messages[convId];
    expect(msgs[msgs.length - 1].content).toContain('confirm 4 PM');
    expect(msgs[msgs.length - 1].sender_type).toBe('customer');

    // AI generated reply should produce medical safe output
    const aiDraft = store.generateAiReply(convId);
    expect(aiDraft.reply).toBeDefined();
    expect(aiDraft.isSafe).toBe(true);
  });

  it('Module 4 (Priority Leads & Scoring): should rank 5-8 priority leads dynamically', () => {
    const store = useDataStore.getState();
    const hotLeads = store.leads.filter((l) => l.score >= 75 && l.status !== 'converted' && l.status !== 'lost');
    expect(hotLeads.length).toBeGreaterThanOrEqual(8);

    const top8 = hotLeads.slice(0, 8);
    expect(top8.length).toBe(8);
    top8.forEach((lead) => {
      expect(lead.score).toBeGreaterThanOrEqual(75);
      expect(lead.estimated_value).toBeGreaterThan(0);
    });
  });

  it('Module 5 (Follow-up Approval & Revenue Recovery): should approve overdue reminder and increment recovered total', () => {
    const store = useDataStore.getState();
    const initialRecovered = store.recoveredRevenueTotal;
    const targetFup = store.followups.find((f) => f.status === 'pending' || f.status === 'overdue');
    expect(targetFup).toBeDefined();

    store.approveFollowup(targetFup!.id, 'Hello, Dr. Mehta has reserved your slot.');
    const updatedState = useDataStore.getState();
    const approvedFup = updatedState.followups.find((f) => f.id === targetFup!.id);

    expect(approvedFup?.status).toBe('sent');
    expect(updatedState.recoveredRevenueTotal).toBeGreaterThan(initialRecovered);
  });

  it('Module 6 (Appointment Booking): should schedule appointment and register chair value', () => {
    const store = useDataStore.getState();
    const targetCust = store.customers[0];
    const initialAptCount = store.appointments.length;

    store.bookAppointment({
      customer_id: targetCust.id,
      title: 'Laser Teeth Whitening - ' + targetCust.name,
      treatment_type: 'Laser Teeth Whitening',
      start_time: new Date().toISOString(),
      end_time: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
      status: 'confirmed',
      notes: 'Pre-wedding whitening package',
      estimated_revenue: 12000,
    });

    const updatedState = useDataStore.getState();
    expect(updatedState.appointments.length).toBe(initialAptCount + 1);
    expect(updatedState.appointments[0].estimated_revenue).toBe(12000);
  });

  it('Module 7 (Medical Ethics Guardrail Engine): should block diagnostic claims and redirect to in-person consultation', () => {
    const dangerousText = 'You definitely have a cavity and deep infection. Take amoxicillin.';
    const sanitized = aiService.enforceMedicalSafety(dangerousText);
    expect(sanitized.isSafe).toBe(false);
    expect(sanitized.flags.length).toBeGreaterThan(0);
    expect(sanitized.sanitizedText).toContain('clinical evaluation');
  });

  it('Module 8 (Procedure Catalog & Multi-Industry): should have verified procedure pricing list', () => {
    expect(DENTAL_TREATMENTS.length).toBeGreaterThanOrEqual(4);
    const whitening = DENTAL_TREATMENTS.find((t) => t.id === 'whitening');
    expect(whitening?.avgValue).toBe(12000);
  });

  it('Module 9 (Follow-up Scheduling & Appointment Progression): should queue new follow-up and mark appointment completed', () => {
    const store = useDataStore.getState();
    const cust = store.customers[0];
    const initialFupCount = store.followups.length;

    store.scheduleFollowup({
      customer_id: cust.id,
      scheduled_at: new Date(Date.now() + 86400000).toISOString(),
      status: 'pending',
      suggested_message: 'Hi, following up on your inquiry.',
      urgency: 'high',
    });

    let state = useDataStore.getState();
    expect(state.followups.length).toBe(initialFupCount + 1);

    const apt = state.appointments[0];
    expect(apt).toBeDefined();
    store.updateAppointmentStatus(apt.id, 'completed');

    state = useDataStore.getState();
    expect(state.appointments.find((a) => a.id === apt.id)?.status).toBe('completed');
  });
});

