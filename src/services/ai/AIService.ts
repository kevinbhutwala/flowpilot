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
} from "@/schemas/ai";
import { DENTAL_TREATMENTS } from "@/constants";
import type { Customer, Message, AIPreferences, Lead } from "@/types";
import type { IndustryConfig } from "@/types/industry";
import { DEFAULT_INDUSTRY } from "@/config/industries";

export class AIService {
  private static instance: AIService;

  public static getInstance(): AIService {
    if (!AIService.instance) {
      AIService.instance = new AIService();
    }
    return AIService.instance;
  }

  /**
   * Medical & Ethical Guardrail: Checks if text attempts to make medical diagnoses,
   * write prescriptions, or make unverified guarantees.
   */
  public enforceMedicalSafety(text: string, isClinicalIndustry = true): { isSafe: boolean; sanitizedText: string; flags: string[] } {
    const flags: string[] = [];
    let sanitized = text;

    if (isClinicalIndustry) {
      const dangerousPatterns = [
        { pattern: /you (definitely |likely )?(have|need|require) (a |an )?(severe )?(cavity|root canal|infection|periodontitis|gingivitis|abscess|decay|disease)/i, flag: "Diagnostic assertion detected" },
        { pattern: /take (amoxicillin|ibuprofen|paracetamol|augmentin|antibiotic)/i, flag: "Prescription/medication suggestion detected" },
        { pattern: /(guarantee|100% cure|never hurt again|lifetime warranty on surgery)/i, flag: "Medical guarantee detected" },
      ];

      for (const { pattern, flag } of dangerousPatterns) {
        if (pattern.test(sanitized)) {
          flags.push(flag);
        }
      }

      if (flags.length > 0) {
        sanitized = sanitized.replace(
          /you (definitely |likely )?(have|need|require) (a |an )?(severe )?(cavity|root canal|infection|periodontitis|gingivitis|abscess|decay|disease)/gi,
          "our doctor will perform an in-person clinical evaluation to recommend the right care"
        );
        sanitized = sanitized.replace(/take (amoxicillin|ibuprofen|paracetamol|augmentin|antibiotic)/gi, "consult our doctor before taking any medications");
        sanitized += " (Note: Exact treatment is determined after an in-person assessment.)";
      }
    }

    return {
      isSafe: flags.length === 0,
      sanitizedText: sanitized,
      flags,
    };
  }

  /**
   * Multi-Factor Transparent Lead Scoring Engine (Industry Aware)
   */
  public scoreLead(
    customerName: string,
    messages: Message[],
    treatmentHint?: string,
    industryConfig: IndustryConfig = DEFAULT_INDUSTRY
  ): LeadScoreResult {
    const textCorpus = messages.map((m) => m.content.toLowerCase()).join(" ");
    
    // Factor 1: Intent Score (Max 30)
    let intentScore = 15;
    const servicesList = industryConfig.services || DENTAL_TREATMENTS;
    let detectedTreatment = treatmentHint || servicesList[0]?.name || "Inquiry";
    let estimatedValue = servicesList[0]?.avgValue || 5000;
    const reasons: string[] = [];

    for (const service of servicesList) {
      const matchedKeyword = service.highIntentKeywords.find((kw) => textCorpus.includes(kw));
      if (matchedKeyword) {
        intentScore = 28;
        detectedTreatment = service.name;
        estimatedValue = service.avgValue;
        reasons.push(`High intent detected in ${service.name} (keyword: "${matchedKeyword}")`);
        break;
      }
    }

    // Factor 2: Appointment / Booking Interest (Max 25)
    let appointmentInterest = 6;
    const bookingKeywords = [
      "appointment", "book", "slot", "available", "saturday", "tomorrow",
      "timing", "visit", "when can i", "demo", "trial", "test drive", "schedule", "quote"
    ];
    const matchedBooking = bookingKeywords.filter((kw) => textCorpus.includes(kw));
    if (matchedBooking.length >= 2) {
      appointmentInterest = 25;
      reasons.push(`Directly requested ${industryConfig.terminology.appointment.toLowerCase()} scheduling (${matchedBooking.join(", ")})`);
    } else if (matchedBooking.length === 1) {
      appointmentInterest = 18;
      reasons.push(`Inquired about ${industryConfig.terminology.appointment.toLowerCase()} availability`);
    }

    // Factor 3: Budget Mentioned / Price Awareness (Max 15)
    let budgetMentioned = 5;
    const priceKeywords = ["price", "cost", "charges", "rate", "fees", "package", "estimate", "emi", "budget", "how much", "quote", "discount"];
    if (priceKeywords.some((kw) => textCorpus.includes(kw))) {
      budgetMentioned = 14;
      reasons.push("Actively inquiring about pricing, budget & packages");
    }

    // Factor 4: Recent Engagement (Max 10)
    let recentEngagement = 8;
    const lastMsg = messages[messages.length - 1];
    if (lastMsg) {
      const msgTime = new Date(lastMsg.created_at).getTime();
      const hoursAgo = (Date.now() - msgTime) / (1000 * 60 * 60);
      if (hoursAgo < 4) {
        recentEngagement = 10;
        reasons.push("High responsiveness in the last 4 hours");
      } else if (hoursAgo < 24) {
        recentEngagement = 7;
      } else {
        recentEngagement = 3;
      }
    }

    // Factor 5: Urgency Score (Max 10)
    let urgencyScore = 4;
    const urgencyKeywords = ["urgent", "today", "tomorrow", "asap", "weekend", "wedding", "fast", "pain", "now", "emergency", "this week"];
    if (urgencyKeywords.some((kw) => textCorpus.includes(kw))) {
      urgencyScore = 10;
      reasons.push("High urgency due to immediate requirement or near-term event");
    }

    const total = Math.min(100, Math.max(20, intentScore + appointmentInterest + budgetMentioned + recentEngagement + urgencyScore));
    const urgency = total >= 80 ? "urgent" : total >= 65 ? "high" : total >= 45 ? "medium" : "low";

    const result = {
      score: total,
      intent: `Interested in ${detectedTreatment}`,
      treatmentType: detectedTreatment,
      estimatedValue,
      urgency: urgency as "low" | "medium" | "high" | "urgent",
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
      summary: `${customerName} is showing strong purchase intent for ${detectedTreatment}. Score breakdown reflects high booking intent (+${appointmentInterest}) and active price discovery (+${budgetMentioned}).`,
    };

    return LeadScoreSchema.parse(result);
  }

  /**
   * Generates a contextual, safe, high-converting industry reply
   */
  public generateReply(
    customer: Customer,
    messages: Message[],
    preferences?: Partial<AIPreferences>,
    industryConfig: IndustryConfig = DEFAULT_INDUSTRY
  ): ReplyResult {
    const lastMsg = messages[messages.length - 1]?.content || "";
    const lastMsgLower = lastMsg.toLowerCase();
    const bizName = preferences?.clinicName || industryConfig.businessName;
    const customerFirstName = customer.name.split(" ")[0];
    const currentTone = preferences?.tone || "friendly";

    let suggestedReply = "";
    let contextExplanation = "";
    let recommendedAction: ReplyResult["recommendedAction"] = "send_reply";

    const srv1 = industryConfig.services[0] || { name: "Consultation", avgValue: 10000 };
    const srv2 = industryConfig.services[1] || { name: "Specialized Service", avgValue: 25000 };

    // Tone prefix and closing styling
    const getToneStyle = (mainBody: string, callToAction: string) => {
      switch (currentTone) {
        case "professional":
          return `Dear ${customerFirstName}, thank you for contacting ${bizName}. ${mainBody} ${callToAction} Please let us know how you would like to proceed.`;
        case "premium":
          return `Dear ${customerFirstName}, we are pleased to welcome you to ${bizName}. ${mainBody} ${callToAction} Our concierge team is at your service.`;
        case "casual":
          return `Hey ${customerFirstName}! Thanks for checking out ${bizName}. ${mainBody} ${callToAction} Let us know what you think!`;
        case "friendly":
        default:
          return `Hi ${customerFirstName}! Thank you for reaching out to ${bizName}. ${mainBody} ${callToAction} Looking forward to assisting you!`;
      }
    };

    // Industry-specific reply templates based on industry ID
    switch (industryConfig.id) {
      case "real-estate":
        suggestedReply = getToneStyle(
          `We have exclusive sample residences ready for viewing in our premium development. Our pricing for ${srv1.name} starts at ₹${srv1.avgValue.toLocaleString("en-IN")}.`,
          `We have reserved private preview slots available this Saturday at 11:30 AM or 3:30 PM with our Senior Property Director. Shall I reserve a slot for you?`
        );
        contextExplanation = "Buyer expressed interest in property inventory. Provided concrete site visit slots and connected with senior advisor.";
        recommendedAction = "book_appointment";
        break;

      case "salons-beauty":
        suggestedReply = getToneStyle(
          `For our ${srv1.name} and bespoke beauty packages, our senior styling director has exclusive consultation openings.`,
          `We have appointment openings this Friday at 2:00 PM or Saturday at 11:30 AM. Would you like to confirm one of these?`
        );
        contextExplanation = "Client inquired about salon styling & package. Offered senior stylist time slots.";
        recommendedAction = "book_appointment";
        break;

      case "gyms-fitness":
        suggestedReply = getToneStyle(
          `We have activated a complimentary 1-Day VIP Workout Pass + comprehensive Body Composition Scan for you.`,
          `Would you like to drop in for your trial session today at 6:30 PM or tomorrow morning at 8:00 AM?`
        );
        contextExplanation = "Prospect inquired about gym membership. Offered complimentary 1-Day VIP Pass to drive footfall.";
        recommendedAction = "book_appointment";
        break;

      case "car-dealerships":
        suggestedReply = getToneStyle(
          `We have our latest model available for an executive test drive at our showroom or directly at your doorstep.`,
          `We have open test-drive windows tomorrow at 11:00 AM or 3:30 PM. Which location is more convenient for you?`
        );
        contextExplanation = "Buyer inquired about vehicle pricing & test drive. Offered doorstep test drive slots.";
        recommendedAction = "book_appointment";
        break;

      case "photographers":
        suggestedReply = getToneStyle(
          `Congratulations on your upcoming event! We would love to capture your special celebration with our cinematic photography package (${srv1.name}).`,
          `Our creative director has a brief 15-minute consultation slot open today at 4:30 PM or tomorrow at 11:00 AM to review moodboards and check date availability. Shall I send an invite?`
        );
        contextExplanation = "Client inquiring for event photography package. Prompted quick discovery call to lock in the calendar date.";
        recommendedAction = "book_appointment";
        break;

      case "coaching-institutes":
        suggestedReply = getToneStyle(
          `We have reserved a complimentary demo lecture seat for you with our Senior Faculty, complete with diagnostic study material.`,
          `The next batch demo is scheduled for this Saturday at 10:00 AM. Would you like me to send your entry confirmation?`
        );
        contextExplanation = "Student / Parent inquiring about course syllabus. Invited to free demo class to boost enrollment.";
        recommendedAction = "book_appointment";
        break;

      case "hotels-hospitality":
        suggestedReply = getToneStyle(
          `We currently have our luxury private villa available for your requested dates. Direct bookings include complimentary breakfast and airport transfers.`,
          `Would you like me to hold this reservation for you while you finalize your itinerary?`
        );
        contextExplanation = "Guest inquiring for villa stay. Offered direct booking perks to convert before OTA channels.";
        recommendedAction = "book_appointment";
        break;

      case "home-services":
        suggestedReply = getToneStyle(
          `Our certified lead technician is in your area today and all visits come backed by our 30-day service satisfaction guarantee.`,
          `We have an open service arrival window between 2:00 PM and 4:00 PM today. Shall I confirm your technician dispatch?`
        );
        contextExplanation = "Homeowner reported appliance issue. Offered same-day 2-hour technician visit.";
        recommendedAction = "book_appointment";
        break;

      case "ecommerce":
        suggestedReply = getToneStyle(
          `Yes, we have express air dispatch available to your pincode for guaranteed delivery within 24 hours.`,
          `Would you like me to apply an exclusive 5% welcome discount to complete your checkout right now?`
        );
        contextExplanation = "Shopper asked about product delivery timeline. Offered express confirmation and checkout discount.";
        recommendedAction = "send_reply";
        break;

      case "agencies":
        suggestedReply = getToneStyle(
          `We have delivered similar high-impact projects for industry leaders with proven measurable ROI.`,
          `Our Technical Architect has a 30-minute discovery slot open tomorrow at 3:30 PM. Would you like to schedule a strategy call?`
        );
        contextExplanation = "Client submitted project brief. Prompted 30-min discovery call with Lead Architect.";
        recommendedAction = "book_appointment";
        break;

      case "other-clinics":
        suggestedReply = getToneStyle(
          `To ensure you receive appropriate clinical evaluation, our specialist physician has consultation openings available.`,
          `We have slots open this Friday at 11:00 AM or 4:30 PM. Would either of those work for your schedule?`
        );
        contextExplanation = "Patient inquired about doctor consultation. Followed clinical safety by routing to in-person consultation.";
        recommendedAction = "book_appointment";
        break;

      case "dental-clinics":
      default:
        if (lastMsgLower.includes("whitening") || lastMsgLower.includes("yellow") || lastMsgLower.includes("stain")) {
          suggestedReply = getToneStyle(
            `Our Laser Teeth Whitening session typically takes about 60 minutes and delivers up to 6–8 shades brighter results safely. Packages start at ₹${srv1.avgValue.toLocaleString("en-IN")} including post-treatment sensitivity protection.`,
            `We have reserved consultation slots open this Saturday at 11:30 AM or 4:00 PM. Would either of those work for you?`
          );
          contextExplanation = "Patient inquired about teeth whitening. Provided transparent pricing and offered Saturday slots.";
          recommendedAction = "book_appointment";
        } else if (lastMsgLower.includes("pain") || lastMsgLower.includes("ache") || lastMsgLower.includes("root canal") || lastMsgLower.includes("urgent")) {
          suggestedReply = getToneStyle(
            `We understand tooth pain can be very uncomfortable! Dr. Mehta recommends an in-person clinical checkup and digital X-ray (₹800) to diagnose the root cause accurately.`,
            `We have reserved emergency relief openings today at 3:30 PM or 6:00 PM. Shall I lock in a slot for you?`
          );
          contextExplanation = "Patient expressed dental pain. Followed medical safety rules and offered same-day relief.";
          recommendedAction = "book_appointment";
        } else if (lastMsgLower.includes("aligner") || lastMsgLower.includes("brace") || lastMsgLower.includes("crooked")) {
          suggestedReply = getToneStyle(
            `Clear aligners offer a virtually invisible, comfortable way to straighten teeth with 3D digital simulation before you start. We offer 0% EMI financing plans.`,
            `We have 3D scan and smile simulation slots open this Saturday at 12:00 PM or 4:30 PM. Would you like to reserve one?`
          );
          contextExplanation = "Patient inquired about clear aligners. Highlighted 3D simulation and flexible EMI options.";
          recommendedAction = "book_appointment";
        } else {
          suggestedReply = getToneStyle(
            `We would be delighted to assist you with comprehensive care and transparent pricing.`,
            `Could you let us know what specific treatment or consultation you are looking for so we can guide you best?`
          );
          contextExplanation = "General inquiry. Welcomed the customer warmly and prompted their specific goal.";
          recommendedAction = "send_reply";
        }
        break;
    }

    const isClinical = industryConfig.id === "dental-clinics" || industryConfig.id === "other-clinics";
    const safetyCheck = this.enforceMedicalSafety(suggestedReply, isClinical);

    const result: ReplyResult = {
      suggestedReply: safetyCheck.sanitizedText,
      contextExplanation,
      recommendedAction,
      tone: preferences?.tone || "friendly",
      isMedicalSafe: safetyCheck.isSafe,
      medicalDisclaimerIncluded: isClinical,
      keyQuestionsToAnswer: [
        `Confirm ${industryConfig.terminology.customerSingularLower} preferred time`,
        `Confirm phone number for ${industryConfig.terminology.appointment.toLowerCase()} reminder`,
      ],
    };

    return ReplySchema.parse(result);
  }

  /**
   * Recommends a high-impact follow-up with value-at-risk analysis
   */
  public recommendFollowUp(lead: Lead, customer: Customer, industryConfig: IndustryConfig = DEFAULT_INDUSTRY): FollowupResult {
    const customerFirstName = customer.name.split(" ")[0];
    const serviceName = lead.treatment_type || industryConfig.services[0]?.name || "service";
    const estimatedValue = lead.estimated_value || 12000;
    const apptTerm = industryConfig.terminology.appointment.toLowerCase();

    let suggestedMessage = `Hi ${customerFirstName}, just checking in from ${industryConfig.businessName} regarding your inquiry for ${serviceName}. We have a couple of reserved ${apptTerm} slots open this weekend. Would you like us to hold one for you?`;
    let reason = `No response for >24 hours following initial ${serviceName} inquiry.`;
    let urgency: FollowupResult["urgency"] = "medium";

    if (estimatedValue >= 40000) {
      suggestedMessage = `Hi ${customerFirstName}, following up regarding your interest in ${serviceName}. We have 2 reserved VIP slots open for private consultation this week. Let us know if you would like to confirm one!`;
      reason = `High-ticket opportunity (₹${estimatedValue.toLocaleString("en-IN")}) at risk of dropping off.`;
      urgency = "high";
    }

    const result: FollowupResult = {
      suggestedMessage,
      reason,
      urgency,
      recommendedDelayHours: 24,
      riskIfNotFollowedUp: `Customer may choose a competitor if not re-engaged promptly. Estimated revenue at risk: ₹${estimatedValue.toLocaleString("en-IN")}.`,
      estimatedValueAtRisk: estimatedValue,
    };

    return FollowupSchema.parse(result);
  }

  /**
   * Extracts structured customer context
   */
  public extractCustomerInfo(messages: Message[], industryConfig: IndustryConfig = DEFAULT_INDUSTRY): CustomerExtractionResult {
    const textCorpus = messages.map((m) => m.content.toLowerCase()).join(" ");
    const dentalConcerns: string[] = [];

    industryConfig.services.forEach((srv) => {
      if (srv.highIntentKeywords.some((kw) => textCorpus.includes(kw))) {
        dentalConcerns.push(srv.name);
      }
    });

    let preferredTiming = "Weekends / Evenings";
    if (textCorpus.includes("morning")) preferredTiming = "Morning (10 AM - 1 PM)";
    if (textCorpus.includes("saturday") || textCorpus.includes("sunday")) preferredTiming = "Weekend Preferred";
    if (textCorpus.includes("today")) preferredTiming = "Urgent / Same Day";

    const result: CustomerExtractionResult = {
      dentalConcerns: dentalConcerns.length > 0 ? dentalConcerns : [industryConfig.services[0]?.name || "Inquiry"],
      preferredTiming,
      budgetRange: textCorpus.includes("emi") || textCorpus.includes("budget") ? "Price Discovery Mode" : "Standard Package Rates",
      sentiment: textCorpus.includes("urgent") || textCorpus.includes("asap") ? "enthusiastic" : "interested",
      riskFlags: textCorpus.includes("urgent") ? ["Urgent requirement reported"] : [],
    };

    return CustomerExtractionSchema.parse(result);
  }

  /**
   * Full end-to-end conversation analyzer
   */
  public analyzeConversation(
    customer: Customer,
    messages: Message[],
    preferences?: Partial<AIPreferences>,
    industryConfig: IndustryConfig = DEFAULT_INDUSTRY
  ): ConversationAnalysisResult {
    const leadScore = this.scoreLead(customer.name, messages, undefined, industryConfig);
    const extractedInfo = this.extractCustomerInfo(messages, industryConfig);
    const suggestedReply = this.generateReply(customer, messages, preferences, industryConfig);

    const result: ConversationAnalysisResult = {
      leadScore,
      extractedInfo,
      suggestedReply,
      insights: [
        `${customer.name} exhibits a high lead score of ${leadScore.score}/100.`,
        `Primary interest is ${leadScore.treatmentType} with an estimated value of ₹${leadScore.estimatedValue.toLocaleString("en-IN")}.`,
        `Recommended action: ${suggestedReply.recommendedAction === "book_appointment" ? `Direct ${industryConfig.terminology.appointment.toLowerCase()} booking` : "Reply & follow-up"}.`,
      ],
    };

    return ConversationAnalysisSchema.parse(result);
  }
}

export const aiService = AIService.getInstance();
