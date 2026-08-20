import { describe, it, expect } from 'vitest';
import { aiService } from '@/services/ai/AIService';
import { ConversationAnalysisSchema, LeadScoreSchema } from '@/schemas/ai';
import type { Customer, Message } from '@/types';

describe('AIService Lead Scoring & Medical Safety', () => {
  const dummyCustomer: Customer = {
    id: 'test-cust-1',
    organization_id: 'org-test',
    name: 'Rahul Shah',
    phone: '+91 98200 12345',
    email: 'rahul@test.com',
    avatar_url: null,
    notes: null,
    tags: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  it('should accurately calculate transparent lead score with factor breakdown', () => {
    const messages: Message[] = [
      {
        id: 'm1',
        organization_id: 'org-test',
        conversation_id: 'c1',
        sender_type: 'customer',
        content: 'Hi, what is the price for Laser Teeth Whitening? Can I book an appointment this Saturday?',
        message_type: 'text',
        ai_generated: false,
        created_at: new Date().toISOString(),
      },
    ];

    const scoreResult = aiService.scoreLead(dummyCustomer.name, messages);

    // Validate structure against Zod Schema
    expect(() => LeadScoreSchema.parse(scoreResult)).not.toThrow();
    expect(scoreResult.score).toBeGreaterThanOrEqual(75);
    expect(scoreResult.treatmentType).toBe('Laser Teeth Whitening');
    expect(scoreResult.estimatedValue).toBe(12000);
    expect(scoreResult.scoreBreakdown.appointmentInterest).toBeGreaterThanOrEqual(18);
    expect(scoreResult.scoreBreakdown.budgetMentioned).toBeGreaterThanOrEqual(14);
  });

  it('should enforce medical safety guardrail and prevent diagnostic assertions', () => {
    const rawUnsafeReply = 'You definitely have a cavity and you have a severe root canal infection. Take amoxicillin.';
    const safetyCheck = aiService.enforceMedicalSafety(rawUnsafeReply);

    expect(safetyCheck.isSafe).toBe(false);
    expect(safetyCheck.flags.length).toBeGreaterThan(0);
    expect(safetyCheck.sanitizedText).not.toContain('You definitely have a cavity');
    expect(safetyCheck.sanitizedText).toContain('clinical evaluation');
  });

  it('should generate a safe, high-converting reply and validate with Zod', () => {
    const messages: Message[] = [
      {
        id: 'm1',
        organization_id: 'org-test',
        conversation_id: 'c1',
        sender_type: 'customer',
        content: 'I have intense molar toothache when drinking cold water. Do I need a root canal?',
        message_type: 'text',
        ai_generated: false,
        created_at: new Date().toISOString(),
      },
    ];

    const reply = aiService.generateReply(dummyCustomer, messages);

    expect(reply.isMedicalSafe).toBe(true);
    expect(reply.recommendedAction).toBe('book_appointment');
    expect(reply.suggestedReply).toContain('Dr. Mehta recommends an in-person clinical checkup');
  });
});
