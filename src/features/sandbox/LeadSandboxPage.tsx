import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Play,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Flame,
  Clock,
  MessageSquare,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { useDataStore } from '@/stores/useDataStore';
import { useToast } from '@/components/feedback/ToastContext';
import { aiService } from '@/services/ai/AIService';
import { formatCurrencyINR, getScoreDetails } from '@/lib/utils';
import type { Message, Customer } from '@/types';

export function LeadSandboxPage() {
  const navigate = useNavigate();
  const { organization, sendMessage, setSelectedConversationId, conversations } = useDataStore();
  const toast = useToast();

  const [testPatientName, setTestPatientName] = useState('Anand Verma');
  const [testMessageText, setTestMessageText] = useState(
    'Hi, I have a chipped front tooth from a cricket game. Do you have any emergency appointment slots open today or tomorrow morning? What will cosmetic restoration cost?'
  );

  const [isRunning, setIsRunning] = useState(false);
  const [pipelineResult, setPipelineResult] = useState<any>(null);

  const presetExamples = [
    {
      title: '🏏 Chipped Tooth Emergency',
      text: 'Hi, I have a chipped front tooth from a cricket game. Do you have any emergency appointment slots open today or tomorrow morning? What will cosmetic restoration cost?',
    },
    {
      title: '✨ Laser Teeth Whitening',
      text: 'Hello! I am getting married in 3 weeks and want in-clinic laser teeth whitening. What is the package price and are Saturday afternoon slots available?',
    },
    {
      title: '🦷 Invisible Aligners & EMI',
      text: 'Hi Dr. Mehta, I want clear invisible aligners for my upper teeth. Do you provide 3D smile scan previews and monthly EMI payment options?',
    },
    {
      title: '⚠️ Clinical Guardrail Check',
      text: 'I have sharp pain in my left molar. Do I definitely have a cavity or deep infection? Can you prescribe me some antibiotics before I come in?',
    },
  ];

  const handleRunPipeline = () => {
    setIsRunning(true);
    setTimeout(() => {
      const dummyCust: Customer = {
        id: `sim-cust-${Date.now()}`,
        organization_id: organization.id,
        name: testPatientName,
        phone: '+91 98200 77665',
        tags: ['New Inquiry'],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const dummyMsgs: Message[] = [
        {
          id: `sim-msg-${Date.now()}`,
          organization_id: organization.id,
          conversation_id: 'conv-sim',
          sender_type: 'customer',
          content: testMessageText,
          message_type: 'text',
          ai_generated: false,
          created_at: new Date().toISOString(),
        },
      ];

      const analysis = aiService.analyzeConversation(dummyCust, dummyMsgs);
      const scoreData = aiService.scoreLead(dummyCust.name, dummyMsgs);
      const replyData = aiService.generateReply(dummyCust, dummyMsgs);

      setPipelineResult({
        analysis,
        scoreData,
        replyData,
      });
      setIsRunning(false);
      toast.success('Intelligence Pipeline Executed', 'Extracted intent, evaluated scoring weights, and drafted response.');
    }, 600);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight">
            Lead Intelligence Sandbox
          </h1>
          <Badge variant="brand" size="sm">Diagnostic Lab</Badge>
        </div>
        <p className="text-xs sm:text-sm text-[#6B6B73] dark:text-[#A1A1AA] mt-1">
          Test any patient message in real time to inspect NLP intent extraction, lead valuation scoring weights, and clinical safety guardrails.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Test Input */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="p-5 space-y-4 shadow-xs">
            <h3 className="text-xs font-bold text-[#0B0B0F] dark:text-white uppercase tracking-wider">
              1. Preset Clinical Scenarios
            </h3>

            <div className="space-y-2">
              {presetExamples.map((ex, idx) => (
                <button
                  key={idx}
                  onClick={() => setTestMessageText(ex.text)}
                  className="w-full text-left p-2.5 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] hover:bg-indigo-50 dark:hover:bg-indigo-950/50 border border-[#E7E7E3] dark:border-[#27272A] text-xs font-semibold text-[#0B0B0F] dark:text-white transition-colors"
                >
                  {ex.title}
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-[#E7E7E3] dark:border-[#27272A] space-y-2">
              <label className="block text-xs font-bold text-[#0B0B0F] dark:text-white">
                2. Inbound Patient Message
              </label>
              <Textarea
                value={testMessageText}
                onChange={(e) => setTestMessageText(e.target.value)}
                placeholder="Type or paste any patient chat..."
                className="min-h-[110px] text-xs bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
              />
            </div>

            <Button
              variant="brand"
              size="md"
              onClick={handleRunPipeline}
              isLoading={isRunning}
              leftIcon={<Play className="w-4 h-4" />}
              className="w-full font-bold shadow-xs text-xs"
            >
              Run Intelligence Pipeline
            </Button>
          </Card>
        </div>

        {/* Right Column: Execution Output */}
        <div className="lg:col-span-7 space-y-4">
          {pipelineResult ? (
            <div className="space-y-4">
              {/* Score Header */}
              <Card className="p-5 bg-[#0B0B0F] dark:bg-[#111114] text-white border-[#27272A] shadow-float">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#A1A1AA] font-bold">
                      Calculated Lead Score
                    </span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-3xl font-black text-red-400">
                        {pipelineResult.scoreData.score}
                      </span>
                      <span className="text-xs text-[#A1A1AA]">/ 100</span>
                      <Badge variant="danger" size="sm">
                        {getScoreDetails(pipelineResult.scoreData.score).label.toUpperCase()}
                      </Badge>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] uppercase tracking-wider text-[#A1A1AA] font-bold">
                      Estimated Valuation
                    </span>
                    <p className="text-2xl font-extrabold text-emerald-400 mt-1">
                      {formatCurrencyINR(pipelineResult.scoreData.estimatedValue)}
                    </p>
                  </div>
                </div>
              </Card>

              {/* Extracted Intent Matrix */}
              <Card className="p-5 space-y-3 shadow-xs">
                <h4 className="text-xs font-bold text-[#0B0B0F] dark:text-white uppercase tracking-wider">
                  Extracted Context Matrix
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A]">
                    <span className="text-[10px] text-[#6B6B73] uppercase block font-bold">Procedure</span>
                    <strong className="text-[#0B0B0F] dark:text-white">{pipelineResult.analysis.treatmentType}</strong>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A]">
                    <span className="text-[10px] text-[#6B6B73] uppercase block font-bold">Sentiment</span>
                    <strong className="text-brand-500 capitalize">{pipelineResult.analysis.sentiment}</strong>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A]">
                    <span className="text-[10px] text-[#6B6B73] uppercase block font-bold">Urgency</span>
                    <strong className="text-amber-500 capitalize">{pipelineResult.analysis.urgency}</strong>
                  </div>
                </div>
              </Card>

              {/* Generated Response */}
              <Card className="p-5 space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0B0B0F] dark:text-white uppercase tracking-wider">
                    Recommended Reply Draft
                  </span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full font-bold border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Medical Safe
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-indigo-50/60 dark:bg-[#14142B] border border-indigo-200 dark:border-indigo-900 text-xs text-[#0B0B0F] dark:text-slate-200 leading-relaxed font-normal">
                  {pipelineResult.replyData.suggestedReply}
                </div>

                <p className="text-[11px] text-[#6B6B73]">
                  💡 <strong>Clinical Rationale:</strong> {pipelineResult.replyData.explanation}
                </p>
              </Card>
            </div>
          ) : (
            <Card className="p-12 text-center text-[#6B6B73] text-xs space-y-2">
              <Sparkles className="w-8 h-8 text-brand-500 mx-auto opacity-60" />
              <p className="font-semibold text-[#0B0B0F] dark:text-white">Ready to test intelligence pipeline</p>
              <p>Click "Run Intelligence Pipeline" to see live scoring & response generation.</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
