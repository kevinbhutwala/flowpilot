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
  User,
  Building2,
  MessageCircle,
  Plus,
  Layers,
  ArrowRight,
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Modal } from "@/components/ui/modal";
import { ScoreBreakdownModal } from "@/components/common/ScoreBreakdownModal";
import { useToast } from "@/components/feedback/ToastContext";
import {
  formatRelativeTime,
  getScoreDetails,
  formatCurrencyINR,
  cn,
} from "@/lib/utils";
import type { Lead, SenderType, Customer } from "@/types";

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
  const [isNewChatModalOpen, setIsNewChatModalOpen] = useState<boolean>(false);
  const [newChatSearch, setNewChatSearch] = useState<string>("");
  
  // AI Suggestion State for active conversation
  const [aiSuggestionText, setAiSuggestionText] = useState<string>("");
  const [aiContextExplanation, setAiContextExplanation] = useState<string>("");
  const [aiIsSafe, setAiIsSafe] = useState<boolean>(true);
  const [isEditingAiSuggestion, setIsEditingAiSuggestion] = useState<boolean>(false);
  const [isGeneratingAi, setIsGeneratingAi] = useState<boolean>(false);

  const [selectedLeadForScoreModal, setSelectedLeadForScoreModal] = useState<Lead | null>(null);

  // Active conversation object
  const activeConversation = conversations.find((c) => c.id === selectedConversationId) || conversations[0];
  const activeCustomer = customers.find((c) => c.id === activeConversation?.customer_id) || customers[0];
  const activeMessages = activeConversation ? messages[activeConversation.id] || [] : [];
  const activeLead = leads.find((l) => l.customer_id === activeCustomer?.id);

  // Auto-scroll messages to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeMessages, isCustomerTyping]);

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

  // Simulate realistic client replying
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

  // Filter customers for new chat modal
  const filteredCustomersForNewChat = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(newChatSearch.toLowerCase()) ||
      c.phone.includes(newChatSearch) ||
      (c.email && c.email.toLowerCase().includes(newChatSearch.toLowerCase()))
  );

  return (
    <div className="h-[calc(100vh-5.5rem)] flex flex-col md:flex-row bg-white dark:bg-[#111114] rounded-2xl border border-[#E7E7E3] dark:border-[#27272A] shadow-xs overflow-hidden animate-in fade-in duration-150 transition-colors">
      {/* LEFT PANEL: Conversation List */}
      <div
        className={cn(
          "w-full md:w-80 lg:w-96 border-r border-[#E7E7E3] dark:border-[#27272A] flex flex-col shrink-0 bg-[#F7F7F5] dark:bg-[#111114]",
          mobileShowDetail ? "hidden md:flex" : "flex"
        )}
      >
        {/* Inbox Search & Filter Header */}
        <div className="p-3.5 border-b border-[#E7E7E3] dark:border-[#27272A] space-y-2.5 bg-white dark:bg-[#111114]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-[#0B0B0F] dark:text-white">
                {terminology.customer} Inbox
              </h2>
              <Badge variant="brand" size="sm">
                {conversations.length} Active
              </Badge>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsNewChatModalOpen(true)}
              leftIcon={<Plus className="w-3.5 h-3.5 text-brand-500" />}
              className="h-7 text-xs border-[#E7E7E3] dark:border-[#27272A]"
            >
              New Chat
            </Button>
          </div>

          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={"Search " + terminology.customerSingularLower + " name, phone, or intent..."}
            leftIcon={<Search className="w-3.5 h-3.5 text-[#6B6B73]" />}
            className="h-8 text-xs bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
          />

          {/* Channel filter pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto text-[11px] no-scrollbar py-0.5">
            {["all", "whatsapp", "instagram", "website", "demo"].map((ch) => (
              <button
                key={ch}
                onClick={() => setFilterChannel(ch)}
                className={cn(
                  "px-2.5 py-1 rounded-lg font-medium capitalize transition-all shrink-0",
                  filterChannel === ch
                    ? "bg-[#0B0B0F] text-white dark:bg-white dark:text-[#0B0B0F] font-semibold shadow-2xs"
                    : "bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#6B6B73] dark:text-[#A1A1AA] hover:text-[#0B0B0F] dark:hover:text-white"
                )}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>

        {/* Conversation List Scrollable */}
        <div className="flex-1 overflow-y-auto divide-y divide-[#E7E7E3]/60 dark:divide-[#27272A]">
          {filteredConversations.length === 0 ? (
            <div className="p-8 text-center text-[#6B6B73] dark:text-[#A1A1AA] text-xs space-y-3">
              <p>No conversations found matching "{searchQuery}".</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsNewChatModalOpen(true)}
                leftIcon={<Plus className="w-3.5 h-3.5" />}
                className="text-xs border-[#E7E7E3] dark:border-[#27272A]"
              >
                Search All {terminology.customers}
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
                    "p-3.5 transition-all cursor-pointer flex items-start gap-3 text-xs relative group",
                    isSelected
                      ? "bg-white dark:bg-[#1A1A1E] shadow-2xs border-l-4 border-l-brand-500"
                      : "hover:bg-[#EFEFEA] dark:hover:bg-[#1A1A1E]/60 border-l-4 border-l-transparent"
                  )}
                >
                  <div className="relative shrink-0">
                    {cust.avatar_url ? (
                      <img
                        src={cust.avatar_url}
                        alt={cust.name}
                        className="w-10 h-10 rounded-full object-cover ring-1 ring-[#E7E7E3] dark:ring-[#27272A]"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 font-bold flex items-center justify-center">
                        {cust.name.charAt(0)}
                      </div>
                    )}
                    {conv.unread_count > 0 && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-[#111114]" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-bold text-[#0B0B0F] dark:text-white truncate">{cust.name}</span>
                      <span className="text-[10px] text-[#6B6B73] shrink-0">
                        {formatRelativeTime(conv.last_message_at)}
                      </span>
                    </div>

                    <p className="text-[#6B6B73] dark:text-[#A1A1AA] text-[11px] truncate mt-0.5">
                      {conv.summary || (terminology.customer + " inquiry...")}
                    </p>

                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[10px] font-medium text-[#6B6B73] dark:text-[#A1A1AA] capitalize px-2 py-0.5 rounded bg-[#F7F7F5] dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A]">
                        {conv.channel}
                      </span>

                      <span
                        className={cn(
                          "text-[11px] font-bold px-2 py-0.5 rounded flex items-center gap-0.5 border",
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

      {/* CENTER & RIGHT: Active Conversation & Dynamic AI Insights Panel */}
      {activeConversation && activeCustomer ? (
        <div
          className={cn(
            "flex-1 flex flex-col lg:flex-row h-full overflow-hidden bg-[#F7F7F5]/40 dark:bg-[#09090B]",
            mobileShowDetail ? "flex" : "hidden md:flex"
          )}
        >
          {/* Main Chat Area */}
          <div className="flex-1 flex flex-col h-full overflow-hidden border-r border-[#E7E7E3] dark:border-[#27272A]">
            {/* Conversation Header */}
            <div className="p-3 sm:px-6 bg-white dark:bg-[#111114] border-b border-[#E7E7E3] dark:border-[#27272A] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  onClick={() => setMobileShowDetail(false)}
                  className="md:hidden p-1.5 -ml-1 text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white rounded-lg hover:bg-slate-100 transition-colors"
                  title="Back to inbox"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {activeCustomer.avatar_url ? (
                  <img
                    src={activeCustomer.avatar_url}
                    alt={activeCustomer.name}
                    className="w-9 h-9 rounded-full object-cover ring-1 ring-[#E7E7E3] dark:ring-[#27272A]"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 font-bold text-xs flex items-center justify-center">
                    {activeCustomer.name.charAt(0)}
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-[#0B0B0F] dark:text-white">{activeCustomer.name}</h3>
                    {activeLead && (
                      <button
                        onClick={() => setSelectedLeadForScoreModal(activeLead)}
                        className="cursor-pointer"
                        title="Inspect score breakdown"
                      >
                        <Badge variant="danger" size="sm">
                          🔥 {activeLead.score} Score
                        </Badge>
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-[#6B6B73] dark:text-[#A1A1AA] mt-0.5">
                    <span>{activeCustomer.phone}</span>
                    <span>•</span>
                    <span className="font-semibold text-brand-500">
                      {activeConversation.intent || industry.services[0]?.name}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSimulateCustomerReply()}
                  leftIcon={<MessageCircle className="w-3.5 h-3.5 text-emerald-500" />}
                  className="h-8 text-xs border-[#E7E7E3] dark:border-[#27272A] font-medium"
                >
                  <span className="hidden sm:inline">Simulate {terminology.customer} Reply</span>
                  <span className="sm:hidden">Simulate</span>
                </Button>
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {activeMessages.map((msg) => {
                const isCustomer = msg.sender_type === "customer";
                const isAi = msg.sender_type === "ai" || msg.ai_generated;

                return (
                  <div
                    key={msg.id}
                    className={cn("flex flex-col", isCustomer ? "items-start" : "items-end")}
                  >
                    <div className="flex items-center gap-1.5 mb-1 px-1">
                      <span className="text-[10px] font-medium text-[#6B6B73]">
                        {isCustomer ? activeCustomer.name : (industry.businessName + " Staff")}
                      </span>
                      {isAi && (
                        <span className="text-[9px] font-semibold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950 px-1.5 py-0.2 rounded border border-brand-200 dark:border-brand-800">
                          AI Drafted
                        </span>
                      )}
                      <span className="text-[10px] text-[#6B6B73]">
                        {formatRelativeTime(msg.created_at)}
                      </span>
                    </div>

                    <div
                      className={cn(
                        "max-w-xs sm:max-w-md md:max-w-lg rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed shadow-2xs",
                        isCustomer
                          ? "bg-white dark:bg-[#111114] text-[#0B0B0F] dark:text-white border border-[#E7E7E3] dark:border-[#27272A] rounded-tl-xs"
                          : "bg-[#0B0B0F] dark:bg-white text-white dark:text-[#0B0B0F] rounded-tr-xs font-medium"
                      )}
                    >
                      {msg.content}
                    </div>
                  </div>
                );
              })}

              {/* Live Typing Indicator */}
              {isCustomerTyping && (
                <div className="flex items-center gap-2 text-xs text-[#6B6B73] italic bg-white dark:bg-[#111114] px-3 py-2 rounded-xl border border-[#E7E7E3] dark:border-[#27272A] w-fit">
                  <span className="flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-[#6B6B73] rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-[#6B6B73] rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-[#6B6B73] rounded-full animate-bounce [animation-delay:0.4s]" />
                  </span>
                  <span>{activeCustomer.name} is typing...</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Industry Prompt Chips Bar */}
            <div className="px-4 py-2 bg-[#F7F7F5] dark:bg-[#1A1A1E] border-t border-[#E7E7E3] dark:border-[#27272A] flex items-center gap-2 overflow-x-auto text-[11px] no-scrollbar shrink-0">
              <span className="text-[10px] uppercase font-bold text-[#6B6B73] shrink-0">
                Quick {terminology.customer} Prompts:
              </span>
              {industry.quickPrompts.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSimulateCustomerReply(chip)}
                  className="px-2.5 py-1 rounded-full bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] text-[#0B0B0F] dark:text-[#F4F4F5] hover:border-brand-500 shrink-0 transition-colors shadow-2xs"
                >
                  "{chip}"
                </button>
              ))}
            </div>

            {/* Suggested Reply Station */}
            <div className="p-3.5 sm:p-4 bg-indigo-50/40 dark:bg-[#14142B]/40 border-t border-indigo-100 dark:border-indigo-950 space-y-2.5 shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-md bg-brand-500 text-white flex items-center justify-center shadow-xs">
                    <Sparkles className="w-3 h-3" />
                  </div>
                  <span className="text-xs font-bold text-[#0B0B0F] dark:text-white">Recommended Reply</span>
                  {aiIsSafe && (
                    <span className="flex items-center gap-1 text-[10px] text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-full font-semibold">
                      <ShieldCheck className="w-3 h-3" />
                      {terminology.guardrailBadge}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleRegenerateAi}
                    isLoading={isGeneratingAi}
                    leftIcon={<RotateCcw className="w-3 h-3" />}
                    className="h-7 text-xs text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white"
                  >
                    Regen
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsEditingAiSuggestion(!isEditingAiSuggestion)}
                    leftIcon={<Edit3 className="w-3 h-3" />}
                    className="h-7 text-xs text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white"
                  >
                    {isEditingAiSuggestion ? "Done" : "Edit"}
                  </Button>
                </div>
              </div>

              {aiContextExplanation && (
                <p className="text-[11px] text-[#0B0B0F] dark:text-[#A1A1AA] bg-white dark:bg-[#111114] p-2.5 rounded-xl border border-[#E7E7E3] dark:border-[#27272A] leading-relaxed shadow-2xs">
                  💡 <strong>Context:</strong> {aiContextExplanation}
                </p>
              )}

              {isEditingAiSuggestion ? (
                <Textarea
                  value={aiSuggestionText}
                  onChange={(e) => setAiSuggestionText(e.target.value)}
                  className="text-xs bg-white dark:bg-[#111114] border-brand-300 min-h-[70px]"
                />
              ) : (
                <div className="p-3 bg-white dark:bg-[#111114] rounded-xl border border-[#E7E7E3] dark:border-[#27272A] text-xs text-[#0B0B0F] dark:text-slate-200 leading-relaxed shadow-2xs font-normal">
                  {aiSuggestionText}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
                <span className="text-[10px] text-[#6B6B73]">
                  Business tone: <strong>{aiPreferences.tone}</strong>
                </span>
                <Button
                  variant="brand"
                  size="sm"
                  onClick={handleApproveAndSendAi}
                  leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                  className="h-8 text-xs w-full sm:w-auto shadow-xs font-bold"
                >
                  Approve & Send
                </Button>
              </div>
            </div>

            {/* Interactive Chat Input Bar with Role Switcher */}
            <form onSubmit={handleSendManualMessage} className="p-3 bg-white dark:bg-[#111114] border-t border-[#E7E7E3] dark:border-[#27272A] space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1">
                  <span className="text-[#6B6B73] font-medium mr-1">Chat as:</span>
                  <button
                    type="button"
                    onClick={() => setActiveSenderMode("staff")}
                    className={cn(
                      "px-2.5 py-0.5 rounded-lg font-bold flex items-center gap-1 transition-all",
                      activeSenderMode === "staff"
                        ? "bg-[#0B0B0F] text-white dark:bg-white dark:text-[#0B0B0F] shadow-2xs"
                        : "bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white"
                    )}
                  >
                    <Building2 className="w-3 h-3" />
                    <span>Business Staff</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSenderMode("customer")}
                    className={cn(
                      "px-2.5 py-0.5 rounded-lg font-bold flex items-center gap-1 transition-all",
                      activeSenderMode === "customer"
                        ? "bg-emerald-600 text-white shadow-2xs"
                        : "bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white"
                    )}
                  >
                    <User className="w-3 h-3" />
                    <span>{activeCustomer.name.split(" ")[0]} ({terminology.customer})</span>
                  </button>
                </div>

                <span className="text-[10px] text-[#6B6B73] hidden sm:inline">
                  Press Enter to send
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Input
                  value={manualInputText}
                  onChange={(e) => setManualInputText(e.target.value)}
                  placeholder={
                    activeSenderMode === "staff"
                      ? ("Reply as " + industry.businessName + " Staff to " + activeCustomer.name + "...")
                      : ("Type message as " + activeCustomer.name + "...")
                  }
                  className="h-9 text-xs flex-1 bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
                />
                <Button
                  type="submit"
                  variant={activeSenderMode === "staff" ? "brand" : "outline"}
                  size="sm"
                  disabled={!manualInputText.trim()}
                  leftIcon={<Send className="w-3.5 h-3.5" />}
                  className="h-9 text-xs shrink-0 font-bold"
                >
                  Send
                </Button>
              </div>
            </form>
          </div>

          {/* DYNAMIC AI INSIGHTS PANEL (Right side on desktop) */}
          <div className="w-full lg:w-72 xl:w-80 bg-white dark:bg-[#111114] p-4 sm:p-5 flex flex-col justify-between overflow-y-auto space-y-6 shrink-0">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-[#E7E7E3] dark:border-[#27272A] pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-brand-500" />
                  <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#0B0B0F] dark:text-white">
                    AI INSIGHTS
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[#6B6B73] uppercase">
                  {industry.name}
                </span>
              </div>

              {/* Lead Score & Valuation */}
              <div className="p-4 rounded-2xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#6B6B73] dark:text-[#A1A1AA]">
                    Lead Score
                  </span>
                  <span className="text-lg font-black text-red-600 dark:text-red-400">
                    🔥 {activeLead?.score || 88} / 100
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-[#E7E7E3] dark:border-[#27272A] pt-2 text-xs">
                  <span className="text-[#6B6B73]">Est. {terminology.valueLabel}</span>
                  <strong className="text-emerald-600 dark:text-emerald-400">
                    {formatCurrencyINR(activeLead?.estimated_value || 12000)}
                  </strong>
                </div>
              </div>

              {/* Dynamic Industry Custom Fields Matrix */}
              <div className="space-y-2.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#6B6B73] block">
                  Extracted Context
                </span>

                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A]">
                    <span className="text-[10px] text-[#6B6B73] block uppercase">
                      {terminology.serviceLabel}
                    </span>
                    <strong className="text-[#0B0B0F] dark:text-white text-xs block truncate mt-0.5">
                      {activeLead?.treatment_type || activeConversation.intent || industry.services[0]?.name}
                    </strong>
                  </div>

                  {industry.customFields.map((field) => (
                    <div
                      key={field.key}
                      className="p-2.5 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A]"
                    >
                      <span className="text-[10px] text-[#6B6B73] block uppercase">
                        {field.label}
                      </span>
                      <span className="font-semibold text-[#0B0B0F] dark:text-white text-xs block mt-0.5">
                        {activeCustomer.tags[0] || "Verified high-intent requirement"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Operational Action */}
              <div className="p-3.5 rounded-2xl bg-brand-50/50 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-900 space-y-1.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 block">
                  RECOMMENDED ACTION
                </span>
                <p className="text-xs font-semibold text-[#0B0B0F] dark:text-white leading-relaxed">
                  {terminology.appointmentAction + " & follow up within 2 hours to secure booking."}
                </p>
              </div>
            </div>

            {/* Bottom Industry Switch Link */}
            <div className="pt-4 border-t border-[#E7E7E3] dark:border-[#27272A] text-center">
              <span className="text-[11px] text-[#6B6B73] block mb-1">
                Currently exploring: <strong>{industry.name}</strong>
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center p-8 text-[#6B6B73] text-xs">
          {"Select a " + terminology.customerSingularLower + " conversation from the left to start chatting."}
        </div>
      )}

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
            leftIcon={<Search className="w-4 h-4 text-[#6B6B73]" />}
            className="h-9 text-xs bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
            autoFocus
          />

          <div className="max-h-72 overflow-y-auto divide-y divide-[#E7E7E3] dark:divide-[#27272A] border border-[#E7E7E3] dark:border-[#27272A] rounded-2xl">
            {filteredCustomersForNewChat.length === 0 ? (
              <p className="p-4 text-center text-[#6B6B73]">No {terminology.customerPluralLower} found matching "{newChatSearch}"</p>
            ) : (
              filteredCustomersForNewChat.map((cust) => (
                <div
                  key={cust.id}
                  onClick={() => handleStartChatWithCustomer(cust)}
                  className="p-3 flex items-center justify-between hover:bg-[#F7F7F5] dark:hover:bg-[#1A1A1E] cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    {cust.avatar_url ? (
                      <img src={cust.avatar_url} alt={cust.name} className="w-8 h-8 rounded-full object-cover" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 font-bold text-xs flex items-center justify-center">
                        {cust.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <p className="font-bold text-[#0B0B0F] dark:text-white">{cust.name}</p>
                      <p className="text-[11px] text-[#6B6B73]">{cust.phone}</p>
                    </div>
                  </div>

                  <Button variant="outline" size="sm" className="h-7 text-xs border-[#E7E7E3] dark:border-[#27272A]">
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
