import { z } from 'zod';

export const LeadScoreBreakdownSchema = z.object({
  intentScore: z.number().min(0).max(30).describe('Intent points based on direct treatment interest'),
  appointmentInterest: z.number().min(0).max(25).describe('Points for asking about slots/timings'),
  budgetMentioned: z.number().min(0).max(15).describe('Points for pricing awareness or affordability inquiry'),
  recentEngagement: z.number().min(0).max(10).describe('Points for recent response within 2 hours'),
  urgencyScore: z.number().min(0).max(10).describe('Points for acute need, pain, or wedding/event timeline'),
  decayPenalty: z.number().optional().default(0),
  total: z.number().min(0).max(100),
  reasons: z.array(z.string()),
});

export const LeadScoreSchema = z.object({
  score: z.number().min(0).max(100),
  intent: z.string(),
  treatmentType: z.string(),
  estimatedValue: z.number().min(0),
  urgency: z.enum(['low', 'medium', 'high', 'urgent']),
  scoreBreakdown: LeadScoreBreakdownSchema,
  summary: z.string(),
});

export const CustomerExtractionSchema = z.object({
  name: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
  dentalConcerns: z.array(z.string()).default([]),
  preferredTiming: z.string().optional(),
  budgetRange: z.string().optional(),
  sentiment: z.enum(['enthusiastic', 'interested', 'hesitant', 'dissatisfied', 'neutral']).default('neutral'),
  riskFlags: z.array(z.string()).default([]),
});

export const ReplySchema = z.object({
  suggestedReply: z.string(),
  contextExplanation: z.string(),
  recommendedAction: z.enum(['send_reply', 'book_appointment', 'call_patient', 'send_quote', 'escalate_doctor']),
  tone: z.string(),
  isMedicalSafe: z.boolean().default(true),
  medicalDisclaimerIncluded: z.boolean().default(false),
  keyQuestionsToAnswer: z.array(z.string()).default([]),
});

export const FollowupSchema = z.object({
  suggestedMessage: z.string(),
  reason: z.string(),
  urgency: z.enum(['low', 'medium', 'high', 'urgent']),
  recommendedDelayHours: z.number().default(24),
  riskIfNotFollowedUp: z.string(),
  estimatedValueAtRisk: z.number(),
});

export const ConversationAnalysisSchema = z.object({
  leadScore: LeadScoreSchema,
  extractedInfo: CustomerExtractionSchema,
  suggestedReply: ReplySchema,
  suggestedFollowup: FollowupSchema.optional(),
  insights: z.array(z.string()).default([]),
});

export type LeadScoreResult = z.infer<typeof LeadScoreSchema>;
export type CustomerExtractionResult = z.infer<typeof CustomerExtractionSchema>;
export type ReplyResult = z.infer<typeof ReplySchema>;
export type FollowupResult = z.infer<typeof FollowupSchema>;
export type ConversationAnalysisResult = z.infer<typeof ConversationAnalysisSchema>;
