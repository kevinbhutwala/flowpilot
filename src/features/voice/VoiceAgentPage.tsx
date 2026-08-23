import React, { useState, useEffect, useRef } from "react";
import {
  PhoneCall,
  PhoneOff,
  Mic,
  Volume2,
  VolumeX,
  Sparkles,
  ShieldCheck,
  Calendar,
  Send,
  Bot,
  User,
  RotateCcw,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useDataStore } from "@/stores/useDataStore";
import { useToast } from "@/components/feedback/ToastContext";
import { formatCurrencyINR, cn } from "@/lib/utils";

interface CallTranscriptItem {
  speaker: "customer" | "assistant";
  text: string;
  timestamp: string;
  sentiment?: "urgent" | "interested" | "positive" | "neutral";
}

export function VoiceAgentPage() {
  const { industry, organization, customers } = useDataStore();
  const terminology = industry.terminology;
  const toast = useToast();

  const [callActive, setCallActive] = useState(false);
  const [callState, setCallState] = useState<"idle" | "ringing" | "connected" | "ended">("idle");
  const [agentStatus, setAgentStatus] = useState<"listening" | "thinking" | "speaking">("listening");
  const [audioMuted, setAudioMuted] = useState(false);
  
  const [transcript, setTranscript] = useState<CallTranscriptItem[]>([]);
  const [customUserInput, setCustomUserInput] = useState("");
  const [extractedData, setExtractedData] = useState<{
    callerName?: string;
    concern?: string;
    urgency?: string;
    bookedSlot?: string;
    estimatedValue?: number;
  }>({});

  const transcriptEndRef = useRef<HTMLDivElement>(null);

  const speakText = (text: string) => {
    if (audioMuted || typeof window === "undefined" || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.05;
      utterance.pitch = 1.0;
      utterance.onstart = () => setAgentStatus("speaking");
      utterance.onend = () => setAgentStatus("listening");
      window.speechSynthesis.speak(utterance);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcript]);

  // Industry-tailored scenarios
  const service1 = industry.services[0] || { name: "Primary Service", avgValue: 10000 };
  const service2 = industry.services[1] || { name: "Secondary Service", avgValue: 25000 };

  const startScenario = (type: "high_intent" | "quote" | "urgent") => {
    setCallActive(true);
    setCallState("ringing");
    setTranscript([]);

    setTimeout(() => {
      setCallState("connected");
      const greeting = `Thank you for calling ${industry.businessName}! This is Maya, your AI assistant. I can check our schedule, answer questions regarding ${service1.name}, or book your ${terminology.appointment.toLowerCase()} right now. How may I assist you today?`;
      
      setTranscript([
        {
          speaker: "assistant",
          text: greeting,
          timestamp: "Just now",
          sentiment: "neutral",
        },
      ]);
      speakText(greeting);

      if (type === "high_intent") {
        setTimeout(() => {
          simulateCustomerResponse(
            `Hi, I am interested in booking ${service1.name}. Do you have any open slots available this Saturday afternoon?`,
            "interested",
            () => {
              const reply = `Yes! We have a reserved slot open this Saturday at 2:30 PM for ${service1.name}. The estimated value is ₹${service1.avgValue.toLocaleString("en-IN")}. Would you like me to lock this in for you?`;
              addAssistantResponse(reply, {
                callerName: customers[0]?.name || "Inbound Caller",
                concern: service1.name,
                urgency: "HIGH",
                bookedSlot: "Saturday, 2:30 PM",
                estimatedValue: service1.avgValue,
              });
            }
          );
        }, 1500);
      } else if (type === "urgent") {
        setTimeout(() => {
          simulateCustomerResponse(
            `Hello, I have an urgent requirement for ${service2.name} today. Can someone assist me as soon as possible?`,
            "urgent",
            () => {
              const isClinical = industry.id === "dental-clinics" || industry.id === "other-clinics";
              const reply = isClinical
                ? `We understand this is urgent! While I cannot provide diagnoses over the phone, our specialist doctor has an emergency evaluation slot open today at 4:30 PM. Shall I confirm your entry?`
                : `We have prioritized your request! Our lead specialist has an immediate window open today at 4:00 PM. Shall I confirm this for you?`;
              
              addAssistantResponse(reply, {
                callerName: customers[1]?.name || "Urgent Client",
                concern: service2.name,
                urgency: "URGENT",
                bookedSlot: "Today, 4:00 PM",
                estimatedValue: service2.avgValue,
              });
            }
          );
        }, 1500);
      } else {
        setTimeout(() => {
          simulateCustomerResponse(
            `Hi, can you share the package details and pricing for ${service1.name}?`,
            "neutral",
            () => {
              const reply = `Certainly! Our ${service1.name} starts at ₹${service1.avgValue.toLocaleString("en-IN")} with full transparent inclusions. We also offer flexible installment options. Would you like to schedule an introductory ${terminology.appointment.toLowerCase()}?`;
              addAssistantResponse(reply, {
                callerName: customers[0]?.name || "Prospective Client",
                concern: service1.name,
                urgency: "MEDIUM",
                estimatedValue: service1.avgValue,
              });
            }
          );
        }, 1500);
      }
    }, 1200);
  };

  const simulateCustomerResponse = (text: string, sentiment: any, onFinish: () => void) => {
    setAgentStatus("thinking");
    setTranscript((prev) => [
      ...prev,
      {
        speaker: "customer",
        text,
        timestamp: "Just now",
        sentiment,
      },
    ]);

    setTimeout(() => {
      onFinish();
    }, 1000);
  };

  const addAssistantResponse = (text: string, extracted?: any) => {
    setTranscript((prev) => [
      ...prev,
      {
        speaker: "assistant",
        text,
        timestamp: "Just now",
        sentiment: "positive",
      },
    ]);
    if (extracted) {
      setExtractedData((prev) => ({ ...prev, ...extracted }));
    }
    speakText(text);
  };

  const handleEndCall = () => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setCallState("ended");
    setCallActive(false);
    toast.info("Call Concluded", `Voice copilot session saved to ${terminology.customerSingularLower} timeline.`);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200 text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/0.08 pb-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-[#A1A1AA]">
            VOICE AI RECEPTIONIST • {industry.name.toUpperCase()}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
            Autonomous Voice Operations
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A1A1AA] mt-0.5">
            Handles after-hours inbound calls, screens high-intent {terminology.opportunityLabel.toLowerCase()}, and books {terminology.appointments.toLowerCase()} in natural Hindi/English.
          </p>
        </div>

        <Badge variant="brand" size="md">
          {terminology.guardrailBadge} Active
        </Badge>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Call Simulation Center (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0F0F16] border border-slate-200 dark:border-white/0.08 shadow-xs space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center transition-colors",
                  callActive ? "bg-emerald-500 text-white animate-pulse" : "bg-slate-100 dark:bg-white/[0.06] text-slate-800 dark:text-white"
                )}>
                  <PhoneCall className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {industry.businessName} Inbound Line
                  </h3>
                  <span className="text-[11px] text-slate-500">
                    Status: <strong className="text-slate-900 dark:text-white capitalize">{callState}</strong>
                  </span>
                </div>
              </div>

              {callActive && (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={handleEndCall}
                  leftIcon={<PhoneOff className="w-3.5 h-3.5" />}
                  className="font-bold text-xs"
                >
                  End Call
                </Button>
              )}
            </div>

            {/* Quick Test Scenarios */}
            {!callActive && (
              <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-white/[0.08]">
                <span className="text-[11px] font-bold text-slate-900 dark:text-white block">
                  Select Call Simulation Scenario:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <button
                    onClick={() => startScenario("high_intent")}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-brand-500 text-left transition-all group"
                  >
                    <span className="font-bold text-slate-900 dark:text-white block group-hover:text-brand-500">
                      {service1.name} Booking
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 block">High intent weekend slot</span>
                  </button>

                  <button
                    onClick={() => startScenario("urgent")}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-brand-500 text-left transition-all group"
                  >
                    <span className="font-bold text-slate-900 dark:text-white block group-hover:text-brand-500">
                      Urgent Requirement
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 block">Same-day safety dispatch</span>
                  </button>

                  <button
                    onClick={() => startScenario("quote")}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-brand-500 text-left transition-all group"
                  >
                    <span className="font-bold text-slate-900 dark:text-white block group-hover:text-brand-500">
                      Pricing & EMI Quote
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 block">Package discovery</span>
                  </button>
                </div>
              </div>
            )}

            {/* Live Transcript Stream */}
            {callActive && (
              <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-white/[0.08]">
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Live Speech-to-Text Transcript</span>
                  <span>Agent State: <strong>{agentStatus}</strong></span>
                </div>

                <div className="h-64 overflow-y-auto p-4 rounded-2xl bg-slate-50 dark:bg-[#09090B] border border-slate-200 dark:border-white/[0.08] space-y-3">
                  {transcript.map((item, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        "p-3 rounded-xl text-xs max-w-[85%] leading-relaxed shadow-2xs",
                        item.speaker === "assistant"
                          ? "bg-brand-600 text-white ml-auto"
                          : "bg-white dark:bg-[#0F0F16] text-slate-900 dark:text-white border border-slate-200 dark:border-white/[0.08]"
                      )}
                    >
                      <span className="text-[9px] block opacity-80 mb-0.5 uppercase font-mono">
                        {item.speaker === "assistant" ? "Maya (AI Assistant)" : `${terminology.customer}`}
                      </span>
                      {item.text}
                    </div>
                  ))}
                  <div ref={transcriptEndRef} />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Live Extracted Structured Data (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0F0F16] border border-slate-200 dark:border-white/[0.08] shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/[0.08] pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-brand-500" />
                <span className="font-bold text-sm text-slate-900 dark:text-white">
                  Real-Time Lead Extraction
                </span>
              </div>
              <Badge variant="brand" size="sm">
                Active Stream
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase">Caller Name</span>
                <span className="font-bold text-slate-900 dark:text-white text-xs mt-0.5 block">
                  {extractedData.callerName || "Waiting for caller..."}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase">{terminology.serviceLabel} Inquired</span>
                <span className="font-bold text-brand-600 dark:text-brand-400 text-xs mt-0.5 block">
                  {extractedData.concern || service1.name}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase">Urgency</span>
                  <span className="font-bold text-rose-600 text-xs mt-0.5 block">
                    {extractedData.urgency || "NORMAL"}
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase">Est. {terminology.valueLabel}</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 text-xs mt-0.5 block">
                    {formatCurrencyINR(extractedData.estimatedValue || service1.avgValue)}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900">
                <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 block uppercase">
                  {terminology.appointmentAction} Slot
                </span>
                <span className="font-extrabold text-emerald-900 dark:text-emerald-200 text-xs mt-0.5 block">
                  {extractedData.bookedSlot || "Negotiating calendar..."}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
