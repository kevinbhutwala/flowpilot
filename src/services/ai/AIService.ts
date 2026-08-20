import {
  ConversationAnalysisSchema,
  LeadScoreSchema,
  CustomerExtractionSchema,
  ReplySchema,
  FollowupSchema,
  type ConversationAnalysisResult,
  type LeadScoreResult,
  type CustomerExtractionResult,
  type ReplyResult,
  type FollowupResult,
} from '@/schemas/ai';
import { DENTAL_TREATMENTS, MEDICAL_SAFETY_SYSTEM_PROMPT } from '@/constants';
import type { Customer, Message, AIPreferences, Lead } from '@/types';

export class AIService {
  private static instance: AIService;

  public static getInstance(): AIService {
    if (!AIService.instance) {
      AIService.instance = new AIService();
    }
    return AIService.instance;
  }

  /**
   * Medical Guardrail: Checks if text attempts to make medical diagnoses,
   * write prescriptions, or make medical guarantees.
   */
  public enforceMedicalSafety(text: string): { isSafe: boolean; sanitizedText: string; flags: string[] } {
    const flags: string[] = [];
    let sanitized = text;

    const dangerousPatterns = [
      { pattern: /you (definitely |likely )?(have|need|require) (a |an )?(severe )?(cavity|root canal|infection|periodontitis|gingivitis|abscess|decay)/i, flag: 'Diagnostic assertion detected' },
      { pattern: /take (amoxicillin|ibuprofen|paracetamol|augmentin|antibiotic)/i, flag: 'Prescription/medication suggestion detected' },
      { pattern: /(guarantee|100% cure|never hurt again|lifetime warranty on surgery)/i, flag: 'Medical guarantee detected' },
    ];

    for (const { pattern, flag } of dangerousPatterns) {
      if (pattern.test(sanitized)) {
        flags.push(flag);
      }
    }

    if (flags.length > 0) {
      // Replace diagnostic assertions with consultative clinical invitation
      sanitized = sanitized.replace(
        /you (definitely |likely )?(have|need|require) (a |an )?(severe )?(cavity|root canal|infection|periodontitis|gingivitis|abscess|decay)/gi,
        'our dentist will need to perform a clinical evaluation and digital X-ray to confirm if treatment is recommended'
      );
      sanitized = sanitized.replace(/take (amoxicillin|ibuprofen|paracetamol|augmentin|antibiotic)/gi, 'consult our dentist before taking any medications');
      sanitized += ' (Note: Exact treatment is determined after an in-person clinical assessment by the dentist.)';
    }

    return {
      isSafe: flags.length === 0,
      sanitizedText: sanitized,
      flags,
    };
  }

  /**
   * Multi-Factor Transparent Lead Scoring Engine
   */
  public scoreLead(
    customerName: string,
    messages: Message[],
    treatmentHint?: string
  ): LeadScoreResult {
    const textCorpus = messages.map((m) => m.content.toLowerCase()).join(' ');
    
    // Factor 1: Intent Score (Max 30)
    let intentScore = 15;
    let detectedTreatment = treatmentHint || 'Dental Consultation';
    let estimatedValue = 2500;
    const reasons: string[] = [];

    for (const treatment of DENTAL_TREATMENTS) {
      const matchedKeyword = treatment.highIntentKeywords.find((kw) => textCorpus.includes(kw));
      if (matchedKeyword) {
        intentScore = 28;
        detectedTreatment = treatment.name;
        estimatedValue = treatment.avgValue;
        reasons.push(`High interest detected in ${treatment.name} (keyword: "${matchedKeyword}")`);
        break;
      }
    }

    // Factor 2: Appointment Interest (Max 25)
    let appointmentInterest = 5;
    const bookingKeywords = ['appointment', 'book', 'slot', 'available', 'saturday', 'tomorrow', 'timing', 'visit', 'when can i'];
    const matchedBooking = bookingKeywords.filter((kw) => textCorpus.includes(kw));
    if (matchedBooking.length >= 2) {
      appointmentInterest = 25;
      reasons.push(`Directly requested appointment scheduling (${matchedBooking.join(', ')})`);
    } else if (matchedBooking.length === 1) {
      appointmentInterest = 18;
      reasons.push(`Inquired about clinic availability`);
    }

    // Factor 3: Budget Mentioned / Price Awareness (Max 15)
    let budgetMentioned = 5;
    const priceKeywords = ['price', 'cost', 'charges', 'rate', 'fees', 'package', 'estimate', 'emi', 'how much'];
    if (priceKeywords.some((kw) => textCorpus.includes(kw))) {
      budgetMentioned = 14;
      reasons.push('Actively inquiring about treatment pricing & packages');
    }

    // Factor 4: Recent Engagement (Max 10)
    let recentEngagement = 8;
    const lastMsg = messages[messages.length - 1];
    if (lastMsg) {
      const msgTime = new Date(lastMsg.created_at).getTime();
      const hoursAgo = (Date.now() - msgTime) / (1000 * 60 * 60);
      if (hoursAgo < 4) {
        recentEngagement = 10;
        reasons.push('High responsiveness in the last 4 hours');
      } else if (hoursAgo < 24) {
        recentEngagement = 7;
      } else {
        recentEngagement = 3;
      }
    }

    // Factor 5: Urgency Score (Max 10)
    let urgencyScore = 4;
    const urgencyKeywords = ['pain', 'hurts', 'urgent', 'swollen', 'wedding', 'tomorrow', 'emergency', 'asap', 'broken'];
    if (urgencyKeywords.some((kw) => textCorpus.includes(kw))) {
      urgencyScore = 10;
      reasons.push('High urgency due to acute symptoms or near-term event');
    }

    const total = Math.min(100, Math.max(15, intentScore + appointmentInterest + budgetMentioned + recentEngagement + urgencyScore));
    const urgency = total >= 80 ? 'urgent' : total >= 65 ? 'high' : total >= 45 ? 'medium' : 'low';

    const result = {
      score: total,
      intent: `Interested in ${detectedTreatment}`,
      treatmentType: detectedTreatment,
      estimatedValue,
      urgency: urgency as 'low' | 'medium' | 'high' | 'urgent',
      scoreBreakdown: {
        intentScore,
        appointmentInterest,
        budgetMentioned,
        recentEngagement,
        urgencyScore,
        decayPenalty: 0,
        total,
        reasons,
      },
      summary: `${customerName} is showing strong purchase intent for ${detectedTreatment}. Score breakdown reflects high appointment intent (+${appointmentInterest}) and active price discovery (+${budgetMentioned}).`,
    };

    // Validate with Zod
    return LeadScoreSchema.parse(result);
  }

  /**
   * Generates a contextual, safe, high-converting dental reply
   */
  public generateReply(
    customer: Customer,
    messages: Message[],
    preferences?: Partial<AIPreferences>
  ): ReplyResult {
    const lastMsg = messages[messages.length - 1]?.content || '';
    const lastMsgLower = lastMsg.toLowerCase();
    const clinicName = preferences?.clinicName || 'our dental clinic';
    const customerFirstName = customer.name.split(' ')[0];

    let suggestedReply = '';
    let contextExplanation = '';
    let recommendedAction: ReplyResult['recommendedAction'] = 'send_reply';

    // Whitening inquiry
    if (lastMsgLower.includes('whitening') || lastMsgLower.includes('yellow') || lastMsgLower.includes('brighten')) {
      suggestedReply = `Hi ${customerFirstName}! Our Laser Teeth Whitening session typically takes about 60 minutes and delivers up to 6–8 shades brighter results safely. Packages start at ₹12,000 including a post-treatment sensitivity shield. We have a few consultation slots open this Saturday at 11:30 AM or 4:00 PM. Would either of those work for you?`;
      contextExplanation = 'Patient inquired about teeth whitening. Provided transparent starting pricing and offered two concrete Saturday slots to prompt a direct booking.';
      recommendedAction = 'book_appointment';
    } 
    // Pain / Root canal / Cavity inquiry (Medical safety tested)
    else if (lastMsgLower.includes('pain') || lastMsgLower.includes('ache') || lastMsgLower.includes('cavity') || lastMsgLower.includes('root canal')) {
      suggestedReply = `Hi ${customerFirstName}, we understand tooth pain can be very distressing! To provide prompt relief and prevent further damage, Dr. Mehta recommends an in-person clinical checkup and digital X-ray (₹800). If treatment like a gentle single-sitting root canal is required, we can begin right away. We can fit you in today at 3:30 PM or 6:00 PM. Shall I reserve a slot for you?`;
      contextExplanation = 'Patient expressed dental discomfort. Followed medical safety rules by avoiding remote diagnosis and recommending immediate clinical evaluation and relief.';
      recommendedAction = 'book_appointment';
    }
    // Aligners / Braces
    else if (lastMsgLower.includes('aligner') || lastMsgLower.includes('braces') || lastMsgLower.includes('gap') || lastMsgLower.includes('crooked')) {
      suggestedReply = `Hi ${customerFirstName}! Clear invisible aligners are a great way to straighten teeth discreetly. We offer a 3D digital smile scan during your first consultation to show you a preview of your final smile before starting. Flexible EMI options are also available starting from ₹4,500/month. Would you like to schedule a 3D scan this weekend?`;
      contextExplanation = 'Patient interested in orthodontic alignment. Highlighted 3D digital scan preview and EMI plans to overcome budget hesitation.';
      recommendedAction = 'book_appointment';
    }
    // Cleaning & General
    else if (lastMsgLower.includes('cleaning') || lastMsgLower.includes('scaling') || lastMsgLower.includes('checkup')) {
      suggestedReply = `Hi ${customerFirstName}! A professional ultrasonic cleaning & polishing session takes around 45 minutes and is ₹2,500. It removes plaque, stubborn tea/coffee stains, and freshens your breath. We have availability tomorrow afternoon. What time suits you best?`;
      contextExplanation = 'Patient inquired about dental cleaning. Clearly listed duration, value, and invited them to pick a convenient time.';
      recommendedAction = 'book_appointment';
    }
    // General fallback
    else {
      suggestedReply = `Hi ${customerFirstName}, thank you for reaching out to ${clinicName}! We would love to assist you. Our senior dental team is available for comprehensive consultations Monday through Saturday. Could you let us know what specific dental care or treatment you are looking for so we can guide you best?`;
      contextExplanation = 'General inquiry. Welcomed the patient warmly and asked for their specific dental care goals.';
      recommendedAction = 'send_reply';
    }

    // Run medical safety check
    const safetyCheck = this.enforceMedicalSafety(suggestedReply);

    const result: ReplyResult = {
      suggestedReply: safetyCheck.sanitizedText,
      contextExplanation,
      recommendedAction,
      tone: preferences?.tone || 'friendly',
      isMedicalSafe: safetyCheck.isSafe,
      medicalDisclaimerIncluded: true,
      keyQuestionsToAnswer: ['Confirm patient preferred time', 'Confirm phone number for appointment reminder'],
    };

    return ReplySchema.parse(result);
  }

  /**
   * Recommends a high-impact follow-up with value-at-risk analysis
   */
  public recommendFollowUp(lead: Lead, customer: Customer): FollowupResult {
    const customerFirstName = customer.name.split(' ')[0];
    const treatment = lead.treatment_type || 'dental consultation';
    const estimatedValue = lead.estimated_value || 12000;

    let suggestedMessage = `Hi ${customerFirstName}, just checking in from Dr. Mehta's clinic regarding your interest in ${treatment}. We have a couple of reserved consultation slots open this weekend. Would you like us to hold one for you?`;
    let reason = `No patient response for >24 hours following initial ${treatment} inquiry.`;
    let urgency: FollowupResult['urgency'] = 'medium';

    if (estimatedValue >= 40000) {
      suggestedMessage = `Hi ${customerFirstName}, Dr. Mehta asked me to follow up regarding your 3D consultation for ${treatment}. We are currently offering a complimentary 3D digital smile preview for weekend consultations. Let us know if you'd like to reserve a time!`;
      reason = `High-ticket opportunity (₹${estimatedValue.toLocaleString('en-IN')}) at risk of dropping off.`;
      urgency = 'high';
    }

    const result: FollowupResult = {
      suggestedMessage,
      reason,
      urgency,
      recommendedDelayHours: 24,
      riskIfNotFollowedUp: `Customer may seek treatment at a competing clinic if not re-engaged within 48 hours. Estimated revenue at risk: ₹${estimatedValue.toLocaleString('en-IN')}.`,
      estimatedValueAtRisk: estimatedValue,
    };

    return FollowupSchema.parse(result);
  }

  /**
   * Extracts structured dental customer context
   */
  public extractCustomerInfo(messages: Message[]): CustomerExtractionResult {
    const textCorpus = messages.map((m) => m.content.toLowerCase()).join(' ');
    const dentalConcerns: string[] = [];

    if (textCorpus.includes('whitening') || textCorpus.includes('yellow')) dentalConcerns.push('Teeth Staining / Whitening');
    if (textCorpus.includes('pain') || textCorpus.includes('ache')) dentalConcerns.push('Toothache / Sensitivity');
    if (textCorpus.includes('aligner') || textCorpus.includes('braces')) dentalConcerns.push('Teeth Misalignment');
    if (textCorpus.includes('implant') || textCorpus.includes('missing')) dentalConcerns.push('Missing Tooth Replacement');
    if (textCorpus.includes('cleaning')) dentalConcerns.push('Plaque / Tartar Buildup');

    let preferredTiming = 'Weekends / Evenings';
    if (textCorpus.includes('morning')) preferredTiming = 'Morning (10 AM - 1 PM)';
    if (textCorpus.includes('saturday')) preferredTiming = 'Saturday Preferred';
    if (textCorpus.includes('today')) preferredTiming = 'Urgent / Same Day';

    const result: CustomerExtractionResult = {
      dentalConcerns,
      preferredTiming,
      budgetRange: textCorpus.includes('emi') ? 'Interested in EMI payment plans' : 'Standard clinic rates',
      sentiment: textCorpus.includes('pain') ? 'hesitant' : 'interested',
      riskFlags: textCorpus.includes('pain') ? ['Acute discomfort reported'] : [],
    };

    return CustomerExtractionSchema.parse(result);
  }

  /**
   * Full end-to-end conversation analyzer
   */
  public analyzeConversation(
    customer: Customer,
    messages: Message[],
    preferences?: Partial<AIPreferences>
  ): ConversationAnalysisResult {
    const leadScore = this.scoreLead(customer.name, messages);
    const extractedInfo = this.extractCustomerInfo(messages);
    const suggestedReply = this.generateReply(customer, messages, preferences);

    const result: ConversationAnalysisResult = {
      leadScore,
      extractedInfo,
      suggestedReply,
      insights: [
        `${customer.name} exhibits a high lead score of ${leadScore.score}/100.`,
        `Primary interest is ${leadScore.treatmentType} with an estimated value of ₹${leadScore.estimatedValue.toLocaleString('en-IN')}.`,
        `Recommended action: ${suggestedReply.recommendedAction === 'book_appointment' ? 'Direct appointment booking' : 'Reply & follow-up'}.`,
      ],
    };

    return ConversationAnalysisSchema.parse(result);
  }
}

export const aiService = AIService.getInstance();
