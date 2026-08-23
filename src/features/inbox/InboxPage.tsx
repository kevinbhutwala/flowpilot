import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  Sparkles,
  Send,
  RotateCcw,
  CheckCircle2,
  ShieldCheck,
  Edit3,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  User,
  Building2,
  MessageCircle,
  Plus,
  Layers,
  ArrowRight,
  Calendar,
  Clock,
  Check,
  CheckCheck,
  Copy,
  DollarSign,
  Flame,
  FileText,
  HelpCircle,
  X,
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Modal } from "@/components/ui/modal";
import { ScoreBreakdownModal } from "@/components/common/ScoreBreakdownModal";
import { useToast } from "@/components/feedback/ToastContext";
import {
  formatRelativeTime,
  getScoreDetails,
  formatCurrencyINR,
  getLeadStatusConfig,
  cn,
} from "@/lib/utils";
import type { Lead, SenderType, Customer, LeadStatus } from "@/types";
import confetti from "canvas-confetti";

export function InboxPage() {
  const {
    industry,
    conversations,
    selectedConversationId,
    setSelectedConversationId,
    customers,
    messages,
    leads,
    sendMessage,
    generateAiReply,
    approveAndSendReply,
    startConversationWithCustomer,
    bookAppointment,
    scheduleFollowup,
    updateLeadStatus,
    aiPreferences,
  } = useDataStore();

  const terminology = industry.terminology;
  const toast = useToast();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterChannel, setFilterChannel] = useState<string>("all");
  const [manualInputText, setManualInputText] = useState("");
  const [activeSenderMode, setActiveSenderMode] = useState<"staff" | "customer">("staff");
  const [isCustomerTyping, setIsCustomerTyping] = useState<boolean>(false);
  const [mobileShowDetail, setMobileShowDetail] = useState<boolean>(false);
  const [isAiBoxCollapsed, setIsAiBoxCollapsed] = useState<boolean>(false);
  
  // Modals
  const [isNewChatModalOpen, setIsNewChatModalOpen] = useState<boolean>(false);
  const [newChatSearch, setNewChatSearch] = useState<string>("");
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);
  const [isFollowupModalOpen, setIsFollowupModalOpen] = useState<boolean>(false);
  const [isQuickSnippetsOpen, setIsQuickSnippetsOpen] = useState<boolean>(false);
  const [selectedLeadForScoreModal, setSelectedLeadForScoreModal] = useState<Lead | null>(null);

  // Booking Form State
  const [bookingService, setBookingService] = useState<string>(industry.services[0]?.name || "");
  const [bookingDate, setBookingDate] = useState<string>(new Date(Date.now() + 86400000).toISOString().split("T")[0]);
  const [bookingTime, setBookingTime] = useState<string>("11:00 AM");
  const [bookingRevenue, setBookingRevenue] = useState<number>(industry.services[0]?.avgValue || 10000);
  const [bookingNotes, setBookingNotes] = useState<string>("Scheduled via FlowPilot Live Chat");

  // Follow-up Form State
  const [followupDate, setFollowupDate] = useState<string>(new Date(Date.now() + 2 * 86400000).toISOString().split("T")[0]);
  const [followupMessage, setFollowupMessage] = useState<string>("");
  const [followupUrgency, setFollowupUrgency] = useState<"low" | "medium" | "high" | "urgent">("medium");

  // AI Suggestion State for active conversation
  const [aiSuggestionText, setAiSuggestionText] = useState<string>("");
  const [aiContextExplanation, setAiContextExplanation] = useState<string>("");
  const [aiIsSafe, setAiIsSafe] = useState<boolean>(true);
  const [isEditingAiSuggestion, setIsEditingAiSuggestion] = useState<boolean>(false);
  const [isGeneratingAi, setIsGeneratingAi] = useState<boolean>(false);

  // Active conversation object
  const activeConversation = conversations.find((c) => c.id === selectedConversationId) || conversations[0];
  const activeCustomer = customers.find((c) => c.id === activeConversation?.customer_id) || customers[0];
  const activeMessages = activeConversation ? messages[activeConversation.id] || [] : [];
  const activeLead = leads.find((l) => l.customer_id === activeCustomer?.id);

  // Auto-scroll messages to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeMessages, isCustomerTyping]);

  // Sync Booking form defaults on conversation / industry change
  useEffect(() => {
    if (industry.services.length > 0) {
      setBookingService(industry.services[0].name);
      setBookingRevenue(industry.services[0].avgValue);
    }
  }, [industry.id, selectedConversationId]);

  // Generate initial AI suggestion when conversation changes
  useEffect(() => {
    if (activeConversation) {
      setIsGeneratingAi(true);
      try {
        const result = generateAiReply(activeConversation.id);
        setAiSuggestionText(result.reply);
        setAiContextExplanation(result.explanation);
        setAiIsSafe(result.isSafe);
        setIsEditingAiSuggestion(false);
      } catch (err) {
        console.error("Failed to generate suggestion", err);
      } finally {
        setIsGeneratingAi(false);
      }
    }
  }, [selectedConversationId, industry.id]);

  const handleSelectConvMobile = (convId: string) => {
    setSelectedConversationId(convId);
    setMobileShowDetail(true);
  };

  const handleStartChatWithCustomer = (cust: Customer) => {
    const conv = startConversationWithCustomer(cust.id);
    setSelectedConversationId(conv.id);
    setIsNewChatModalOpen(false);
    setMobileShowDetail(true);
    toast.success("Chat Opened", "Started conversation with " + cust.name);
  };

  const handleRegenerateAi = () => {
    if (!activeConversation) return;
    setIsGeneratingAi(true);
    setTimeout(() => {
      const result = generateAiReply(activeConversation.id);
      setAiSuggestionText(result.reply);
      setAiContextExplanation(result.explanation);
      setAiIsSafe(result.isSafe);
      setIsGeneratingAi(false);
      toast.info("Response Refreshed", "Generated fresh contextual response for " + industry.businessName + ".");
    }, 300);
  };

  const handleApproveAndSendAi = () => {
    if (!activeConversation || !aiSuggestionText.trim()) return;
    approveAndSendReply(activeConversation.id, aiSuggestionText.trim());
    toast.success("Message Sent to " + terminology.customer, "Dispatched reply to " + activeCustomer.name);
    
    setTimeout(() => {
      const result = generateAiReply(activeConversation.id);
      setAiSuggestionText(result.reply);
      setAiContextExplanation(result.explanation);
    }, 400);
  };

  const handleSendManualMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConversation || !manualInputText.trim()) return;
    
    const textToSend = manualInputText.trim();
    const sender = activeSenderMode;
    sendMessage(activeConversation.id, textToSend, sender);
    setManualInputText("");

    if (sender === "customer") {
      toast.info(`${terminology.customer} Message Received`, `${activeCustomer.name}: "${textToSend.slice(0, 30)}..."`);
      setTimeout(() => {
        const result = generateAiReply(activeConversation.id);
        setAiSuggestionText(result.reply);
        setAiContextExplanation(result.explanation);
        setAiIsSafe(result.isSafe);
      }, 500);
    } else {
      toast.success("Staff Message Sent", "Message delivered to " + terminology.customerSingularLower + ".");
    }
  };

  const handleSimulateCustomerReply = (customText?: string) => {
    if (!activeConversation) return;
    setIsCustomerTyping(true);

    const defaultReplies = industry.quickPrompts || [
      "Thanks! What slots are open this week?",
      "Can you please share package details?",
      "Please confirm my booking slot",
    ];

    const replyText = customText || defaultReplies[Math.floor(Math.random() * defaultReplies.length)];

    setTimeout(() => {
      setIsCustomerTyping(false);
      sendMessage(activeConversation.id, replyText, "customer");
      toast.info(`${terminology.customer} Replied`, `${activeCustomer.name}: "${replyText}"`);

      setTimeout(() => {
        const result = generateAiReply(activeConversation.id);
        setAiSuggestionText(result.reply);
        setAiContextExplanation(result.explanation);
        setAiIsSafe(result.isSafe);
      }, 400);
    }, 1000);
  };

  // Direct Booking Handler
  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCustomer || !activeConversation) return;

    bookAppointment({
      customer_id: activeCustomer.id,
      title: `${bookingService} - ${activeCustomer.name}`,
      treatment_type: bookingService,
      start_time: `${bookingDate}T11:00:00Z`,
      end_time: `${bookingDate}T12:00:00Z`,
      status: "confirmed",
      notes: bookingNotes,
      estimated_revenue: Number(bookingRevenue) || 10000,
    });

    const confirmMsg = `Great news ${activeCustomer.name.split(" ")[0]}! Your ${terminology.appointment.toLowerCase()} for ${bookingService} has been confirmed for ${bookingDate} at ${bookingTime}. We have locked this slot for you.`;
    sendMessage(activeConversation.id, confirmMsg, "staff");

    setIsBookingModalOpen(false);
    try {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
    } catch {}

    toast.success(
      `${terminology.appointment} Confirmed!`,
      `Scheduled ${bookingService} for ${activeCustomer.name} on ${bookingDate} (${formatCurrencyINR(bookingRevenue)}).`
    );
  };

  // Direct Follow-up Scheduler Handler
  const handleScheduleFollowup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCustomer || !activeConversation) return;

    const defaultMsg = followupMessage.trim() || `Hi ${activeCustomer.name.split(" ")[0]}, following up regarding your ${industry.services[0]?.name} inquiry with ${industry.businessName}. Are you available this week?`;

    scheduleFollowup({
      customer_id: activeCustomer.id,
      conversation_id: activeConversation.id,
      lead_id: activeLead?.id,
      scheduled_at: `${followupDate}T09:00:00Z`,
      status: "pending",
      suggested_message: defaultMsg,
      urgency: followupUrgency,
    });

    setIsFollowupModalOpen(false);
    toast.success("Follow-up Scheduled", `Reminder queued for ${activeCustomer.name} on ${followupDate}.`);
  };

  // Convert Lead Status Handler
  const handleUpdateStatus = (newStatus: LeadStatus) => {
    if (!activeLead) return;
    updateLeadStatus(activeLead.id, newStatus);
    if (newStatus === "converted") {
      try {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      } catch {}
      toast.success("Lead Converted! 🎉", `${activeCustomer.name} marked as converted!`);
    } else {
      toast.info("Status Updated", `Stage changed to ${newStatus.toUpperCase()}.`);
    }
  };

  // Quick Snippet Insert
  const insertSnippet = (snippet: string) => {
    setManualInputText((prev) => (prev ? `${prev} ${snippet}` : snippet));
    setIsQuickSnippetsOpen(false);
    toast.info("Snippet Inserted", "Added text to chat input.");
  };

  // Helper for dynamic contextual field values
  const getContextualFieldValue = (fieldKey: string, index: number) => {
    const contextMap: Record<string, string> = {
      roomType: "Private Pool Luxury Villa (2 Nights)",
      checkInDate: "Aug 24 - 26, 2026",
      guestCount: "2 Adults (Anniversary)",
      mealPlan: "CP (Complimentary Breakfast)",
      propertyType: "3 BHK High-Rise (1,850 sq.ft)",
      budgetRange: "₹1.20 - 1.50 Cr",
      possessionTimeline: "Immediate / Ready-to-Move",
      preferredLocation: "Golf Course Extension Road",
      modelVariant: "Top-End Automatic Diesel",
      purchaseTimeline: "Within 2 Weeks",
      exchangeVehicle: "2019 Honda City (Evaluation Req.)",
      financeRequired: "Yes (70% Loan)",
      eventDate: "Nov 14 - 16, 2026",
      eventType: "3-Day Destination Wedding",
      coverageDays: "3 Full Days",
      targetExam: "JEE Advanced 2027",
      studentGrade: "Class 11 (Science)",
      batchPreference: "Morning Weekend Batch",
      applianceType: "1.5 Ton Split Inverter AC",
      issueDescription: "Cooling gas leakage & noise",
      preferredTimeSlot: "Today 02:00 PM - 04:00 PM",
      categoryConcern: "Bridal HD Makeup & Hair Styling",
      occasionDate: "Dec 05, 2026",
      serviceRequested: "Bridal Package (3 Sittings)",
    };

    return contextMap[fieldKey] || activeCustomer.tags[index] || activeCustomer.tags[0] || "Verified Requirement";
  };

  // Filter conversations
  const filteredConversations = conversations.filter((c) => {
    const cust = customers.find((custItem) => custItem.id === c.customer_id);
    const matchesSearch =
      cust?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.intent?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.summary?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cust?.phone.includes(searchQuery);

    const matchesChannel = filterChannel === "all" || c.channel === filterChannel;
    return matchesSearch && matchesChannel;
  });

  const filteredCustomersForNewChat = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(newChatSearch.toLowerCase()) ||
      c.phone.includes(newChatSearch) ||
      (c.email && c.email.toLowerCase().includes(newChatSearch.toLowerCase()))
  );

  return (
    <div className="h-[calc(100vh-6.75rem)] flex flex-col md:flex-row bg-white dark:bg-[#0F0F16] rounded-2xl border border-slate-200 dark:border-white/[0.08] shadow-xs overflow-hidden animate-in fade-in duration-150 transition-colors select-none">
      {/* LEFT PANEL: Conversation List (320px) */}
      <div
        className={cn(
          "w-full md:w-80 lg:w-[320px] border-r border-slate-200 dark:border-white/[0.08] flex flex-col shrink-0 bg-white dark:bg-[#0C0C12]",
          mobileShowDetail ? "hidden md:flex" : "flex"
        )}
      >
        {/* Search & Channel Header */}
        <div className="p-3 border-b border-slate-200 dark:border-white/[0.08] space-y-2 bg-white dark:bg-[#0C0C12]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                {terminology.customer} Inbox
              </h2>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-brand-50 text-brand-600 dark:bg-brand-950/60 dark:text-brand-400 border border-brand-200/60 dark:border-brand-800/40">
                {conversations.length}
              </span>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsNewChatModalOpen(true)}
              leftIcon={<Plus className="w-3 h-3 text-brand-500" />}
              className="h-6 px-2 text-[11px] border-slate-200 dark:border-white/[0.08]"
            >
              New Chat
            </Button>
          </div>

          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={"Search " + terminology.customerPluralLower + "..."}
            leftIcon={<Search className="w-3 h-3 text-slate-400" />}
            className="h-7 text-xs bg-slate-50 dark:bg-[#1A1A1E] border-slate-200 dark:border-white/10"
          />

          {/* Channel Tabs */}
          <div className="flex items-center gap-1 text-[11px] overflow-x-auto no-scrollbar pt-0.5">
            {["all", "whatsapp", "instagram", "website"].map((ch) => (
              <button
                key={ch}
                onClick={() => setFilterChannel(ch)}
                className={cn(
                  "px-2 py-0.5 rounded-md font-medium capitalize transition-all shrink-0",
                  filterChannel === ch
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold shadow-2xs"
                    : "bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                )}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>

        {/* Conversation List Scrollable */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-white/[0.06]">
          {filteredConversations.length === 0 ? (
            <div className="p-6 text-center text-slate-500 text-xs space-y-2">
              <p>No conversations found.</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsNewChatModalOpen(true)}
                className="text-xs"
              >
                New Chat
              </Button>
            </div>
          ) : (
            filteredConversations.map((conv) => {
              const cust = customers.find((custItem) => custItem.id === conv.customer_id) || {
                name: "Unknown " + terminology.customer,
                avatar_url: null,
              };
              const scoreInfo = getScoreDetails(conv.lead_score);
              const isSelected = conv.id === activeConversation?.id;

              return (
                <div
                  key={conv.id}
                  onClick={() => handleSelectConvMobile(conv.id)}
                  className={cn(
                    "p-3 transition-all cursor-pointer flex items-start gap-2.5 text-xs relative group select-none",
                    isSelected
                      ? "bg-slate-100 dark:bg-[#1A1A1E] shadow-2xs border-l-4 border-l-brand-500"
                      : "hover:bg-slate-50 dark:hover:bg-white/[0.04] border-l-4 border-l-transparent"
                  )}
                >
                  <div className="relative shrink-0">
                    {cust.avatar_url ? (
                      <img
                        src={cust.avatar_url}
                        alt={cust.name}
                        className="w-9 h-9 rounded-full object-cover ring-1 ring-slate-200 dark:ring-white/[0.08]"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 font-bold text-xs flex items-center justify-center">
                        {cust.name.charAt(0)}
                      </div>
                    )}
                    {conv.unread_count > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-[#0F0F16]" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-bold text-slate-900 dark:text-white truncate">{cust.name}</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 shrink-0">
                        {formatRelativeTime(conv.last_message_at)}
                      </span>
                    </div>

                    <p className="text-slate-500 dark:text-slate-400 text-[11px] truncate mt-0.5">
                      {conv.summary || (terminology.customer + " inquiry...")}
                    </p>

                    <div className="mt-1.5 flex items-center justify-between">
                      <span className="text-[10px] font-medium text-slate-600 dark:text-slate-400 capitalize px-1.5 py-0.2 rounded bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.08]">
                        {conv.channel}
                      </span>

                      <span
                        className={cn(
                          "text-[10px] font-bold px-1.5 py-0.2 rounded flex items-center gap-0.5 border",
                          scoreInfo.badgeClass
                        )}
                      >
                        <span>{scoreInfo.emoji}</span>
                        <span>{conv.lead_score}</span>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* CENTER: Active Chat Stream & Intelligent Composer */}
      {activeConversation && activeCustomer ? (
        <div
          className={cn(
            "flex-1 flex flex-col h-full overflow-hidden bg-slate-50/50 dark:bg-[#09090B] border-r border-slate-200 dark:border-white/[0.08]",
            mobileShowDetail ? "flex" : "hidden md:flex"
          )}
        >
          {/* Top Chat Header */}
          <div className="px-4 py-2.5 bg-white dark:bg-[#0F0F16] border-b border-slate-200 dark:border-white/[0.08] flex items-center justify-between shrink-0 gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                onClick={() => setMobileShowDetail(false)}
                className="md:hidden p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-lg"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {activeCustomer.avatar_url ? (
                <img
                  src={activeCustomer.avatar_url}
                  alt={activeCustomer.name}
                  className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-200 dark:ring-white/0.08 shrink-0"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 font-bold text-xs flex items-center justify-center shrink-0">
                  {activeCustomer.name.charAt(0)}
                </div>
              )}

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white truncate">{activeCustomer.name}</h3>
                  {activeLead && (
                    <button
                      onClick={() => setSelectedLeadForScoreModal(activeLead)}
                      className="cursor-pointer shrink-0"
                      title="Inspect score breakdown"
                    >
                      <span className="text-[10px] font-bold text-red-600 bg-red-50 dark:bg-red-950 px-1.5 py-0.2 rounded border border-red-200 dark:border-red-900">
                        🔥 {activeLead.score} Score
                      </span>
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 mt-0.2 truncate">
                  <span>{activeCustomer.phone}</span>
                  <span>•</span>
                  <span className="font-semibold text-brand-600 dark:text-brand-400 truncate">
                    {activeConversation.intent || industry.services[0]?.name}
                  </span>
                </div>
              </div>
            </div>

            {/* Clean, Non-Overlapping Action Toolbar */}
            <div className="flex items-center gap-1.5 shrink-0">
              <Button
                variant="brand"
                size="sm"
                onClick={() => setIsBookingModalOpen(true)}
                leftIcon={<Calendar className="w-3.5 h-3.5" />}
                className="h-7 text-xs font-bold shadow-xs px-3"
              >
                {terminology.appointmentAction}
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsFollowupModalOpen(true)}
                leftIcon={<Clock className="w-3.5 h-3.5 text-indigo-500" />}
                className="h-7 text-xs font-medium border-slate-200 dark:border-white/[0.08] px-2.5 hidden sm:flex"
              >
                Follow-up
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleSimulateCustomerReply()}
                leftIcon={<MessageCircle className="w-3.5 h-3.5 text-emerald-500" />}
                className="h-7 text-xs px-2 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                title="Simulate incoming reply"
              >
                <span className="hidden xl:inline">Simulate Reply</span>
              </Button>
            </div>
          </div>

          {/* Messages Scroll Area (Ample Space) */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {activeMessages.map((msg) => {
              const isCustomer = msg.sender_type === "customer";
              const isAi = msg.sender_type === "ai" || msg.ai_generated;

              return (
                <div
                  key={msg.id}
                  className={cn("flex flex-col", isCustomer ? "items-start" : "items-end")}
                >
                  <div className="flex items-center gap-1.5 mb-0.5 px-1">
                    <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                      {isCustomer ? activeCustomer.name : (industry.businessName + " Staff")}
                    </span>
                    {isAi && (
                      <span className="text-[9px] font-semibold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/60 border border-brand-200/60 dark:border-brand-800/40 px-1 rounded">
                        AI Draft
                      </span>
                    )}
                    <span className="text-[9px] text-slate-400 dark:text-slate-500">
                      {formatRelativeTime(msg.created_at)}
                    </span>
                  </div>

                  <div
                    className={cn(
                      "max-w-xs sm:max-w-md md:max-w-lg rounded-2xl px-3.5 py-2 text-xs leading-relaxed shadow-2xs relative",
                      isCustomer
                        ? "bg-white dark:bg-[#0F0F16] text-slate-900 dark:text-white border border-slate-200 dark:border-white/[0.08] rounded-tl-xs"
                        : "bg-brand-600 dark:bg-brand-600 text-white rounded-tr-xs font-medium"
                    )}
                  >
                    {msg.content}
                    <div className="mt-0.5 flex items-center justify-end gap-1 opacity-80 text-[9px]">
                      {!isCustomer && <CheckCheck className="w-3 h-3 text-emerald-300" />}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Live Typing Indicator */}
            {isCustomerTyping && (
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 italic bg-white dark:bg-[#0F0F16] px-2.5 py-1 rounded-lg border border-slate-200 dark:border-white/[0.08] w-fit shadow-2xs">
                <span className="flex gap-0.5 items-center">
                  <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" />
                  <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                </span>
                <span>{activeCustomer.name} is typing...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Bar (Subtle & Slim) */}
          <div className="px-3 py-1.5 bg-slate-100 dark:bg-[#161622] border-t border-slate-200 dark:border-white/[0.08] flex items-center gap-1.5 overflow-x-auto text-[11px] no-scrollbar shrink-0">
            <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 shrink-0">
              Quick Prompts:
            </span>
            {industry.quickPrompts.slice(0, 3).map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSimulateCustomerReply(chip)}
                className="px-2 py-0.5 rounded-md bg-white dark:bg-[#0F0F16] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-slate-200 hover:border-brand-500 hover:text-brand-600 dark:hover:text-white shrink-0 transition-colors text-[10px]"
              >
                "{chip}"
              </button>
            ))}
          </div>

          {/* Compact, High-Density AI Suggestion Station */}
          {aiSuggestionText && (
            <div className="bg-indigo-50/70 dark:bg-[#14142B]/60 border-t border-indigo-100 dark:border-indigo-950/60 p-2.5 space-y-1.5 shrink-0">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded bg-brand-500 text-white flex items-center justify-center shadow-xs">
                    <Sparkles className="w-2.5 h-2.5" />
                  </div>
                  <span className="font-bold text-[11px] text-slate-900 dark:text-white">
                    AI Suggested Reply
                  </span>
                  {aiIsSafe && (
                    <span className="flex items-center gap-0.5 text-[9px] text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 px-1.5 py-0.2 rounded font-semibold">
                      <ShieldCheck className="w-2.5 h-2.5" />
                      {terminology.guardrailBadge}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={handleRegenerateAi}
                    className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded"
                    title="Regenerate reply"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => setIsEditingAiSuggestion(!isEditingAiSuggestion)}
                    className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded"
                    title="Edit suggestion"
                  >
                    <Edit3 className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => setIsAiBoxCollapsed(!isAiBoxCollapsed)}
                    className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded"
                    title={isAiBoxCollapsed ? "Expand" : "Collapse"}
                  >
                    {isAiBoxCollapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {!isAiBoxCollapsed && (
                <>
                  {isEditingAiSuggestion ? (
                    <Textarea
                      value={aiSuggestionText}
                      onChange={(e) => setAiSuggestionText(e.target.value)}
                      className="text-xs bg-white dark:bg-[#0F0F16] border-brand-300 min-h-[55px] p-2"
                    />
                  ) : (
                    <p className="text-[11px] text-slate-900 dark:text-slate-200 leading-relaxed bg-white dark:bg-[#0F0F16] p-2 rounded-lg border border-slate-200 dark:border-white/[0.08] shadow-2xs">
                      {aiSuggestionText}
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-0.5">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      Tone: <strong className="text-slate-800 dark:text-slate-200">{aiPreferences.tone}</strong>
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setManualInputText(aiSuggestionText)}
                        className="px-2 py-0.5 text-[10px] font-bold rounded bg-white dark:bg-[#0F0F16] border border-slate-200 dark:border-white/[0.08] text-slate-800 dark:text-white hover:border-brand-400 flex items-center gap-1 shadow-2xs"
                      >
                        <Copy className="w-2.5 h-2.5" />
                        <span>Insert Draft</span>
                      </button>
                      <Button
                        variant="brand"
                        size="sm"
                        onClick={handleApproveAndSendAi}
                        leftIcon={<CheckCircle2 className="w-3 h-3" />}
                        className="h-6 text-[11px] font-bold px-2.5 shadow-xs"
                      >
                        Approve & Send
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Composer Input Bar */}
          <form onSubmit={handleSendManualMessage} className="p-2.5 bg-white dark:bg-[#0F0F16] border-t border-slate-200 dark:border-white/[0.08] space-y-1.5 shrink-0">
            <div className="flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-1">
                <span className="text-slate-400 mr-0.5 text-[10px]">Chat as:</span>
                <button
                  type="button"
                  onClick={() => setActiveSenderMode("staff")}
                  className={cn(
                    "px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 transition-all",
                    activeSenderMode === "staff"
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-2xs"
                      : "bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  )}
                >
                  <Building2 className="w-2.5 h-2.5" />
                  <span>Staff</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSenderMode("customer")}
                  className={cn(
                    "px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 transition-all",
                    activeSenderMode === "customer"
                      ? "bg-emerald-600 text-white shadow-2xs"
                      : "bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  )}
                >
                  <User className="w-2.5 h-2.5" />
                  <span>{activeCustomer.name.split(" ")[0]} ({terminology.customer})</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsQuickSnippetsOpen(true)}
                className="text-[10px] text-brand-600 dark:text-brand-400 font-bold hover:underline flex items-center gap-1"
              >
                <FileText className="w-3 h-3" />
                <span>Knowledge Snippets</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <Input
                value={manualInputText}
                onChange={(e) => setManualInputText(e.target.value)}
                placeholder={
                  activeSenderMode === "staff"
                    ? ("Reply as " + industry.businessName + " Staff...")
                    : ("Type message as " + activeCustomer.name + "...")
                }
                className="h-8 text-xs flex-1 bg-white dark:bg-[#1A1A1E] border-slate-200 dark:border-white/10"
              />
              <Button
                type="submit"
                variant={activeSenderMode === "staff" ? "brand" : "outline"}
                size="sm"
                disabled={!manualInputText.trim()}
                leftIcon={<Send className="w-3 h-3" />}
                className="h-8 text-xs px-3 shrink-0 font-bold"
              >
                Send
              </Button>
            </div>
          </form>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center p-8 text-slate-500 text-xs">
          Select a conversation from the left to start chatting.
        </div>
      )}

      {/* RIGHT PANEL: AI Insights & Lead Context (300px) */}
      {activeConversation && activeCustomer && (
        <div className="hidden lg:flex w-72 xl:w-80 bg-white dark:bg-[#0F0F16] p-4 flex-col justify-between overflow-y-auto space-y-4 shrink-0 text-xs select-none">
          <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/0.08 pb-2.5">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-brand-500" />
                <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-900 dark:text-white">
                  AI INSIGHTS & CRM
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-500 uppercase truncate max-w-[110px]">
                {industry.name}
              </span>
            </div>

            {/* Pipeline Stage Selector */}
            {activeLead && (
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">
                  Pipeline Stage:
                </label>
                <Select
                  value={activeLead.status}
                  onChange={(e) => handleUpdateStatus(e.target.value as LeadStatus)}
                  className="h-7 text-xs font-bold"
                >
                  {industry.leadStages.map((stage) => (
                    <option key={stage.id} value={stage.id}>
                      {stage.label}
                    </option>
                  ))}
                  <option value="converted">🎉 Converted ({terminology.conversion})</option>
                  <option value="lost">Lost Inquiry</option>
                </Select>
              </div>
            )}

            {/* Lead Score & Valuation Card */}
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold text-slate-500 uppercase">
                  Lead Score
                </span>
                <button
                  onClick={() => activeLead && setSelectedLeadForScoreModal(activeLead)}
                  className="text-base font-black text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                  title="Click to inspect 5-factor scoring weight"
                >
                  🔥 {activeLead?.score || 88} / 100
                </button>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200 dark:border-white/[0.08] pt-1.5 text-xs">
                <span className="text-slate-500 text-[11px]">Est. {terminology.valueLabel}</span>
                <strong className="text-emerald-600 dark:text-emerald-400 font-bold">
                  {formatCurrencyINR(activeLead?.estimated_value || 12000)}
                </strong>
              </div>
            </div>

            {/* Dynamic Industry Custom Fields Matrix */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">
                Extracted Context
              </span>

              <div className="space-y-1.5 text-xs">
                <div className="p-2 rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]">
                  <span className="text-[9px] text-slate-500 block uppercase font-mono">
                    {terminology.serviceLabel}
                  </span>
                  <strong className="text-slate-900 dark:text-white text-xs block truncate mt-0.5">
                    {activeLead?.treatment_type || activeConversation.intent || industry.services[0]?.name}
                  </strong>
                </div>

                {industry.customFields.map((field, idx) => (
                  <div
                    key={field.key}
                    className="p-2 rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]"
                  >
                    <span className="text-[9px] text-slate-500 block uppercase font-mono">
                      {field.label}
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white text-[11px] block mt-0.5">
                      {getContextualFieldValue(field.key, idx)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick CRM Direct Actions */}
            <div className="space-y-1.5 pt-1">
              <Button
                variant="brand"
                size="sm"
                onClick={() => setIsBookingModalOpen(true)}
                leftIcon={<Calendar className="w-3.5 h-3.5" />}
                className="w-full text-xs font-bold shadow-xs h-8"
              >
                {terminology.appointmentAction}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsFollowupModalOpen(true)}
                leftIcon={<Clock className="w-3.5 h-3.5 text-indigo-500" />}
                className="w-full text-xs font-medium h-8 border-slate-200 dark:border-white/[0.08]"
              >
                Schedule Follow-up
              </Button>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-white/[0.08] text-center">
            <span className="text-[10px] text-slate-500 block">
              Workspace: <strong>{industry.businessName}</strong>
            </span>
          </div>
        </div>
      )}

      {/* Modal: Direct Appointment Booking */}
      <Modal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        title={`${terminology.appointmentAction} - ${activeCustomer?.name}`}
        description={`Schedule a confirmed ${terminology.appointment.toLowerCase()} directly into the calendar.`}
      >
        <form onSubmit={handleConfirmBooking} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-bold text-slate-900 dark:text-white mb-1">
              Select {terminology.serviceLabel} *
            </label>
            <Select
              value={bookingService}
              onChange={(e) => {
                const srv = industry.services.find((s) => s.name === e.target.value);
                setBookingService(e.target.value);
                if (srv) setBookingRevenue(srv.avgValue);
              }}
              className="h-9 text-xs"
            >
              {industry.services.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name} ({formatCurrencyINR(s.avgValue)})
                </option>
              ))}
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-900 dark:text-white mb-1">Date *</label>
              <Input
                type="date"
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
                className="h-9 text-xs"
                required
              />
            </div>
            <div>
              <label className="block font-bold text-slate-900 dark:text-white mb-1">Time Slot *</label>
              <Select value={bookingTime} onChange={(e) => setBookingTime(e.target.value)} className="h-9 text-xs">
                <option value="10:00 AM">10:00 AM - 11:00 AM</option>
                <option value="11:30 AM">11:30 AM - 12:30 PM</option>
                <option value="02:00 PM">02:00 PM - 03:00 PM</option>
                <option value="04:30 PM">04:30 PM - 05:30 PM</option>
                <option value="06:00 PM">06:00 PM - 07:00 PM</option>
              </Select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-900 dark:text-white mb-1">
              Estimated Deal Value (INR)
            </label>
            <Input
              type="number"
              value={bookingRevenue}
              onChange={(e) => setBookingRevenue(Number(e.target.value))}
              className="h-9 text-xs font-mono"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-900 dark:text-white mb-1">Notes</label>
            <Input
              value={bookingNotes}
              onChange={(e) => setBookingNotes(e.target.value)}
              placeholder="e.g. VIP client requested package inclusions"
              className="h-9 text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <Button variant="ghost" size="sm" onClick={() => setIsBookingModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="brand" size="sm" type="submit" className="font-bold shadow-xs">
              Confirm & Book Slot
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal: Schedule Follow-up */}
      <Modal
        isOpen={isFollowupModalOpen}
        onClose={() => setIsFollowupModalOpen(false)}
        title={`Schedule Follow-up Reminder - ${activeCustomer?.name}`}
        description="Queue an automated staff follow-up reminder to re-engage this inquiry."
      >
        <form onSubmit={handleScheduleFollowup} className="space-y-3.5 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-900 dark:text-white mb-1">Follow-up Date *</label>
              <Input
                type="date"
                value={followupDate}
                onChange={(e) => setFollowupDate(e.target.value)}
                className="h-9 text-xs"
                required
              />
            </div>
            <div>
              <label className="block font-bold text-slate-900 dark:text-white mb-1">Urgency Priority</label>
              <Select value={followupUrgency} onChange={(e) => setFollowupUrgency(e.target.value as any)} className="h-9 text-xs">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </Select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-900 dark:text-white mb-1">
              Custom Re-engagement Message Template
            </label>
            <Textarea
              value={followupMessage}
              onChange={(e) => setFollowupMessage(e.target.value)}
              placeholder={`Hi ${activeCustomer?.name.split(" ")[0]}, following up regarding your ${industry.services[0]?.name} inquiry...`}
              className="h-24 text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <Button variant="ghost" size="sm" onClick={() => setIsFollowupModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="brand" size="sm" type="submit" className="font-bold shadow-xs">
              Save Follow-up Reminder
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal: Quick Knowledge Snippets */}
      <Modal
        isOpen={isQuickSnippetsOpen}
        onClose={() => setIsQuickSnippetsOpen(false)}
        title="Knowledge Snippets & Quick Replies"
        description="Click any snippet to instantly insert into your chat message box."
      >
        <div className="space-y-2.5 text-xs">
          <div className="space-y-1.5">
            <span className="font-bold text-slate-900 dark:text-white block">Service Packages & Rates</span>
            <div className="grid grid-cols-1 gap-2">
              {industry.services.map((srv) => (
                <button
                  key={srv.id}
                  onClick={() => insertSnippet(`Our ${srv.name} is priced at ${formatCurrencyINR(srv.avgValue)} with full inclusions.`)}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-brand-500 text-left transition-all flex items-center justify-between"
                >
                  <span className="font-medium text-slate-900 dark:text-white">{srv.name}</span>
                  <strong className="text-emerald-600 dark:text-emerald-400">{formatCurrencyINR(srv.avgValue)}</strong>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 pt-2">
            <span className="font-bold text-slate-900 dark:text-white block">Operating Hours & Location</span>
            <button
              onClick={() => insertSnippet(`Our location is ${industry.seedDataset.organization.address || "Main City Center"}. Operating hours are 10:00 AM to 8:00 PM Monday through Saturday.`)}
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-brand-500 text-left transition-all"
            >
              <span className="font-medium text-slate-900 dark:text-white block">Address & Hours</span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">Insert location address and hours</span>
            </button>
          </div>
        </div>
      </Modal>

      {/* Modal: Start New Chat */}
      <Modal
        isOpen={isNewChatModalOpen}
        onClose={() => setIsNewChatModalOpen(false)}
        title={"Start Chat with " + terminology.customer}
        description={"Select any " + terminology.customerSingularLower + " from your directory to open their conversation."}
      >
        <div className="space-y-3 text-xs">
          <Input
            value={newChatSearch}
            onChange={(e) => setNewChatSearch(e.target.value)}
            placeholder={"Search by " + terminology.customerSingularLower + " name, phone number, or email..."}
            leftIcon={<Search className="w-4 h-4 text-slate-400" />}
            className="h-9 text-xs bg-white dark:bg-[#1A1A1E] border-slate-200 dark:border-white/10"
            autoFocus
          />

          <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-white/[0.06] border border-slate-200 dark:border-white/[0.08] rounded-2xl">
            {filteredCustomersForNewChat.length === 0 ? (
              <p className="p-4 text-center text-slate-500">No {terminology.customerPluralLower} found matching "{newChatSearch}"</p>
            ) : (
              filteredCustomersForNewChat.map((cust) => (
                <div
                  key={cust.id}
                  onClick={() => handleStartChatWithCustomer(cust)}
                  className="p-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-white/[0.04] cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    {cust.avatar_url ? (
                      <img src={cust.avatar_url} alt={cust.name} className="w-8 h-8 rounded-full object-cover" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 font-bold text-xs flex items-center justify-center">
                        {cust.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{cust.name}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">{cust.phone}</p>
                    </div>
                  </div>

                  <Button variant="outline" size="sm" className="h-7 text-xs border-slate-200 dark:border-white/[0.08]">
                    Start Chat →
                  </Button>
                </div>
              ))
            )}
          </div>
        </div>
      </Modal>

      {/* Score Inspection Modal */}
      <ScoreBreakdownModal
        lead={selectedLeadForScoreModal}
        isOpen={Boolean(selectedLeadForScoreModal)}
        onClose={() => setSelectedLeadForScoreModal(null)}
      />
    </div>
  );
}
