import { describe, it, expect, beforeEach } from 'vitest';
import { useDataStore } from '@/stores/useDataStore';

describe('useDataStore CRM and AI Operations', () => {
  beforeEach(() => {
    useDataStore.getState().resetDemoData();
  });

  it('should initialize with 30 seeded customers and 50 leads', () => {
    const state = useDataStore.getState();
    expect(state.customers.length).toBe(30);
    expect(state.leads.length).toBe(50);
    expect(state.conversations.length).toBe(10);
    expect(state.recoveredRevenueTotal).toBe(118500);
  });

  it('should send a new message and update last_message_at on conversation', () => {
    const store = useDataStore.getState();
    const convId = 'conv-1';
    store.sendMessage(convId, 'Test reply to Rahul Shah', 'staff');

    const updatedState = useDataStore.getState();
    const msgs = updatedState.messages[convId];
    expect(msgs.length).toBeGreaterThan(3);
    expect(msgs[msgs.length - 1].content).toBe('Test reply to Rahul Shah');
  });

  it('should approve a follow-up, mark it sent, and increment recovered revenue', () => {
    const store = useDataStore.getState();
    const initialRecovered = store.recoveredRevenueTotal;
    
    store.approveFollowup('fup-1', 'Custom approved follow-up message');

    const updatedState = useDataStore.getState();
    const fup = updatedState.followups.find((f) => f.id === 'fup-1');
    expect(fup?.status).toBe('sent');
    expect(fup?.suggested_message).toBe('Custom approved follow-up message');
    expect(updatedState.recoveredRevenueTotal).toBeGreaterThan(initialRecovered);
  });

  it('should book a new appointment and add it to the schedule', () => {
    const store = useDataStore.getState();
    const initialCount = store.appointments.length;

    store.bookAppointment({
      customer_id: 'cust-1',
      title: 'Laser Whitening Session',
      treatment_type: 'Laser Teeth Whitening',
      start_time: new Date().toISOString(),
      end_time: new Date().toISOString(),
      status: 'confirmed',
      notes: 'Confirmed via reception',
      estimated_revenue: 12000,
    });

    const updatedState = useDataStore.getState();
    expect(updatedState.appointments.length).toBe(initialCount + 1);
  });

  it('should switch between all 12 industries dynamically with matching terminology and seed data', () => {
    const store = useDataStore.getState();
    const testIndustries = [
      'dental-clinics',
      'other-clinics',
      'salons-beauty',
      'gyms-fitness',
      'real-estate',
      'car-dealerships',
      'photographers',
      'coaching-institutes',
      'hotels-hospitality',
      'home-services',
      'ecommerce',
      'agencies',
    ];

    for (const indId of testIndustries) {
      store.setIndustry(indId);
      const state = useDataStore.getState();
      expect(state.currentIndustryId).toBe(indId);
      expect(state.industry.id).toBe(indId);
      expect(state.organization.name).toBe(state.industry.businessName);
      expect(state.industry.services.length).toBeGreaterThan(0);
      expect(state.industry.leadStages.length).toBeGreaterThan(0);
      expect(state.industry.customFields.length).toBeGreaterThan(0);
      expect(state.conversations.length).toBeGreaterThan(0);
      expect(state.customers.length).toBeGreaterThan(0);
    }
  });
});

