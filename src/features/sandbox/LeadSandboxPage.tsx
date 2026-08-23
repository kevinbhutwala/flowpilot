import React, { useState } from "react";
import {
  Sparkles,
  Play,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Flame,
  Clock,
  MessageSquare,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useDataStore } from "@/stores/useDataStore";
import { useToast } from "@/components/feedback/ToastContext";
import { aiService } from "@/services/ai/AIService";
import { formatCurrencyINR, getScoreDetails } from "@/lib/utils";
import type { Message, Customer } from "@/types";

export function LeadSandboxPage() {
  const { industry, organization, customers } = useDataStore();
  const terminology = industry.terminology;
  const toast = useToast();

  const primaryCustomer = customers[0] || { name: "Ananya Sharma", phone: "+91 98201 11223" };
  const [testCallerName, setTestCallerName] = useState(primaryCustomer.name);
  const [testMessageText, setTestMessageText] = useState(
    `Hi, I would like to inquire about ${industry.services[0]?.name || "pricing"}. Do you have appointments open this Saturday afternoon? What is the package cost?`
  );

  const [isRunning, setIsRunning] = useState(false);
  const [pipelineResult, setPipelineResult] = useState<any>(null);

  const s1 = industry.services[0] || { name: "Flagship Service", avgValue: 12000 };
  const s2 = industry.services[1] || { name: "Premium Option", avgValue: 35000 };

  const presetExamples = [
    {
      title: `🎯 High Intent ${s1.name}`,
      text: `Hello! I want to confirm a slot for ${s1.name} this Saturday at 2 PM. Can you share the pricing breakdown and reservation details?`,
    },
    {
      title: `💎 High-Ticket ${s2.name} & EMI`,
      text: `Hi ${industry.businessName}, I am evaluating ${s2.name}. Do you provide flexible payment plans or 0% EMI options?`,
    },
    {
      title: `⚡ Urgent Same-Day Request`,
      text: `I have an urgent requirement today. Can your specialist accommodate me this afternoon between 3 PM and 5 PM?`,
    },
    {
      title: `🛡️ Compliance & Safety Check`,
      text: `Do you guarantee 100% immediate outcome or can you prescribe medication remotely before the visit?`,
    },
  ];

  const handleRunPipeline = () => {
    setIsRunning(true);
    setTimeout(() => {
      const activeTestCustomer: Customer = {
        id: `client-${Date.now()}`,
        organization_id: organization.id,
        name: testCallerName,
        phone: primaryCustomer.phone,
        tags: ["Verified Inquiry", s1.name],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const activeTestMessages: Message[] = [
        {
          id: `msg-${Date.now()}`,
          organization_id: organization.id,
          conversation_id: "conv-sandbox",
          sender_type: "customer",
          content: testMessageText,
          message_type: "text",
          ai_generated: false,
          created_at: new Date().toISOString(),
        },
      ];

      const analysis = aiService.analyzeConversation(activeTestCustomer, activeTestMessages, undefined, industry);
      const scoreData = aiService.scoreLead(activeTestCustomer.name, activeTestMessages, undefined, industry);
      const replyData = aiService.generateReply(activeTestCustomer, activeTestMessages, undefined, industry);

      setPipelineResult({
        analysis,
        scoreData,
        replyData,
      });
      setIsRunning(false);
      toast.success("Intelligence Pipeline Executed", "Extracted intent, evaluated scoring weights, and drafted response.");
    }, 400);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200 text-xs">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-white/0.08 pb-5">
        <span className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-[#A1A1AA]">
          AI TESTING BENCH • {industry.name.toUpperCase()}
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
          Lead Scoring & Copilot Sandbox
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A1A1AA] mt-0.5">
          Simulate arbitrary incoming customer messages to inspect real-time intent extraction, multi-factor scoring, and safety filters.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Input (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0F0F16] border border-slate-200 dark:border-white/0.08 shadow-xs space-y-4">
            <span className="text-xs font-bold text-slate-900 dark:text-white block">
              Simulate Inbound Message
            </span>

            {/* Presets */}
            <div className="space-y-2">
              <span className="text-[10px] text-slate-500 uppercase font-semibold block">Presets:</span>
              <div className="grid grid-cols-2 gap-2">
                {presetExamples.map((ex, idx) => (
                  <button
                    key={idx}
                    onClick={() => setTestMessageText(ex.text)}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-brand-500 text-left transition-all"
                  >
                    <span className="font-bold text-[11px] text-slate-900 dark:text-white block truncate">{ex.title}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1 pt-2">
              <label className="text-[11px] font-bold text-slate-900 dark:text-white">Message Payload:</label>
              <Textarea
                value={testMessageText}
                onChange={(e) => setTestMessageText(e.target.value)}
                className="h-28 text-xs bg-white dark:bg-[#1A1A1E] border-slate-200 dark:border-white/10"
              />
            </div>

            <Button
              variant="brand"
              size="md"
              onClick={handleRunPipeline}
              isLoading={isRunning}
              leftIcon={<Play className="w-4 h-4" />}
              className="w-full font-bold shadow-xs text-xs h-10"
            >
              Execute Intelligence Pipeline
            </Button>
          </div>
        </div>

        {/* Right Output (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          {pipelineResult ? (
            <div className="p-6 rounded-3xl bg-white dark:bg-[#0F0F16] border border-slate-200 dark:border-white/[0.08] shadow-xs space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/[0.08] pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-brand-500" />
                  <span className="font-bold text-sm text-slate-900 dark:text-white">Evaluation Output</span>
                </div>
                <Badge variant="brand" size="sm">
                  Score: {pipelineResult.scoreData.score}/100
                </Badge>
              </div>

              <div className="space-y-3">
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase">Detected Intent</span>
                  <span className="font-bold text-brand-600 dark:text-brand-400 text-xs mt-0.5 block">
                    {pipelineResult.scoreData.intent}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] space-y-1">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase font-semibold">AI Generated Contextual Reply</span>
                  <p className="text-xs text-slate-900 dark:text-slate-200 leading-relaxed">
                    "{pipelineResult.replyData.suggestedReply}"
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center rounded-3xl bg-white dark:bg-[#0F0F16] border border-slate-200 dark:border-white/0.08 text-slate-500 space-y-2">
              <Sparkles className="w-6 h-6 mx-auto text-brand-500" />
              <p className="font-bold text-xs text-slate-900 dark:text-white">Ready for Testing</p>
              <p className="text-[11px]">Click "Execute Intelligence Pipeline" to test AI understanding and lead scoring.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
