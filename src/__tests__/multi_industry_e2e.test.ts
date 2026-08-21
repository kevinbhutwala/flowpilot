import { describe, it, expect, beforeEach } from "vitest";
import { useDataStore } from "../stores/useDataStore";
import { ALL_INDUSTRIES, getIndustryConfig } from "../config/industries";
import { aiService } from "../services/ai/AIService";

describe("Multi-Industry E2E & Flow Validation Tests", () => {
  beforeEach(() => {
    useDataStore.getState().resetDemoData();
  });

  it("should have all 12 industries configured with non-empty services, terminology, and datasets", () => {
    expect(ALL_INDUSTRIES.length).toBe(12);

    for (const ind of ALL_INDUSTRIES) {
      expect(ind.id).toBeDefined();
      expect(ind.name).toBeDefined();
      expect(ind.businessName).toBeDefined();
      expect(ind.tagline).toBeDefined();
      expect(ind.terminology.customer).toBeDefined();
      expect(ind.terminology.appointment).toBeDefined();
      expect(ind.terminology.valueLabel).toBeDefined();
      expect(ind.services.length).toBeGreaterThanOrEqual(3);
      expect(ind.leadStages.length).toBeGreaterThanOrEqual(5);
      expect(ind.customFields.length).toBeGreaterThanOrEqual(2);
      expect(ind.seedDataset.customers.length).toBeGreaterThan(0);
      expect(ind.seedDataset.conversations.length).toBeGreaterThan(0);
      expect(ind.seedDataset.leads.length).toBeGreaterThan(0);
      expect(ind.seedDataset.followups.length).toBeGreaterThan(0);
      expect(ind.seedDataset.appointments.length).toBeGreaterThan(0);
    }
  });

  it("should resolve route aliases accurately via getIndustryConfig", () => {
    expect(getIndustryConfig("real-estate").id).toBe("real-estate");
    expect(getIndustryConfig("realestate").id).toBe("real-estate");
    expect(getIndustryConfig("salons").id).toBe("salons-beauty");
    expect(getIndustryConfig("gyms").id).toBe("gyms-fitness");
    expect(getIndustryConfig("coaching").id).toBe("coaching-institutes");
    expect(getIndustryConfig("hotels").id).toBe("hotels-hospitality");
    expect(getIndustryConfig("homeservices").id).toBe("home-services");
    expect(getIndustryConfig("ecommerce").id).toBe("ecommerce");
    expect(getIndustryConfig("e-commerce").id).toBe("ecommerce");
    expect(getIndustryConfig("agency").id).toBe("agencies");
    expect(getIndustryConfig("cars").id).toBe("car-dealerships");
    expect(getIndustryConfig("photography").id).toBe("photographers");
    expect(getIndustryConfig("unknown-invalid-slug").id).toBe("dental-clinics");
  });

  it("should generate industry-tailored AI replies across all 12 industries without terminology leak", () => {
    for (const ind of ALL_INDUSTRIES) {
      useDataStore.getState().setIndustry(ind.id);
      const state = useDataStore.getState();
      const firstCust = state.customers[0];
      const convId = state.conversations[0]?.id;
      const msgs = state.messages[convId] || [];

      const reply = aiService.generateReply(firstCust, msgs, undefined, ind);
      expect(reply.suggestedReply).toBeDefined();
      expect(reply.suggestedReply.length).toBeGreaterThan(20);

      // Verify no dental leak in non-clinical industries
      if (ind.id === "real-estate") {
        expect(reply.suggestedReply.toLowerCase()).not.toContain("toothache");
        expect(reply.suggestedReply.toLowerCase()).not.toContain("root canal");
        expect(reply.suggestedReply).toContain(ind.businessName);
      }
      if (ind.id === "gyms-fitness") {
        expect(reply.suggestedReply.toLowerCase()).not.toContain("root canal");
        expect(reply.suggestedReply).toContain(ind.businessName);
      }
    }
  });

  it("should calculate multi-factor lead scoring accurately for high vs low intent", () => {
    const realEstate = getIndustryConfig("real-estate");
    
    // High intent test
    const highIntentMsgs = [
      {
        id: "m-1",
        organization_id: "org-realestate",
        conversation_id: "c-1",
        sender_type: "customer" as const,
        content: "Hi, I have a budget of 1.2 Cr for a 3 BHK luxury apartment and want to schedule a site visit this Sunday afternoon urgently.",
        message_type: "text" as const,
        ai_generated: false,
        created_at: new Date().toISOString(),
      },
    ];

    const highScore = aiService.scoreLead("Aditya Singhal", highIntentMsgs, undefined, realEstate);
    expect(highScore.score).toBeGreaterThanOrEqual(75);
    expect(highScore.urgency).toBe("urgent");
    expect(highScore.scoreBreakdown.reasons.length).toBeGreaterThan(0);

    // Low intent test
    const lowIntentMsgs = [
      {
        id: "m-2",
        organization_id: "org-realestate",
        conversation_id: "c-2",
        sender_type: "customer" as const,
        content: "hello",
        message_type: "text" as const,
        ai_generated: false,
        created_at: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
      },
    ];

    const lowScore = aiService.scoreLead("Casual Browser", lowIntentMsgs, undefined, realEstate);
    expect(lowScore.score).toBeLessThan(50);
  });

  it("should approve follow-up and dynamically update revenue metrics in active industry", () => {
    const salon = getIndustryConfig("salons-beauty");
    useDataStore.getState().setIndustry(salon.id);
    const store = useDataStore.getState();

    const initialRecovered = store.recoveredRevenueTotal;
    const fup = store.followups[0];
    expect(fup).toBeDefined();

    store.approveFollowup(fup.id, "Hi, senior bridal stylist slot is reserved.");
    const updated = useDataStore.getState();
    expect(updated.followups.find((f) => f.id === fup.id)?.status).toBe("sent");
    expect(updated.recoveredRevenueTotal).toBeGreaterThan(initialRecovered);
  });
});
