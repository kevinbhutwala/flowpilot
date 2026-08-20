import React, { useState, useEffect, useRef } from 'react';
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
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useDataStore } from '@/stores/useDataStore';
import { useToast } from '@/components/feedback/ToastContext';
import { formatCurrencyINR } from '@/lib/utils';
import { aiService } from '@/services/ai/AIService';

interface CallTranscriptItem {
  speaker: 'patient' | 'assistant';
  text: string;
  timestamp: string;
  sentiment?: 'urgent' | 'interested' | 'positive' | 'neutral';
}

export function VoiceAgentPage() {
  const { organization, customers } = useDataStore();
  const toast = useToast();

  const [callActive, setCallActive] = useState(false);
  const [callState, setCallState] = useState<'idle' | 'ringing' | 'connected' | 'ended'>('idle');
  const [agentStatus, setAgentStatus] = useState<'listening' | 'thinking' | 'speaking'>('listening');
  const [audioMuted, setAudioMuted] = useState(false);
  
  const [transcript, setTranscript] = useState<CallTranscriptItem[]>([]);
  const [customUserInput, setCustomUserInput] = useState('');
  const [extractedData, setExtractedData] = useState<{
    callerName?: string;
    treatmentConcern?: string;
    urgency?: string;
    bookedSlot?: string;
    estimatedValue?: number;
  }>({});

  const transcriptEndRef = useRef<HTMLDivElement>(null);

  // Audio Speech Synthesis helper
  const speakText = (text: string) => {
    if (audioMuted || typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.05;
      utterance.pitch = 1.0;
      utterance.onstart = () => setAgentStatus('speaking');
      utterance.onend = () => setAgentStatus('listening');
      window.speechSynthesis.speak(utterance);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcript]);

  const startScenario = (scenarioKey: 'toothache' | 'whitening' | 'aligners') => {
    setCallActive(true);
    setCallState('ringing');
    setTranscript([]);

    setTimeout(() => {
      setCallState('connected');
      const greeting = `Thank you for calling ${organization.name}! This is Maya, your clinic assistant. Dr. Mehta clinic hours are 10 AM to 8 PM, but I can help you reserve a chair slot or answer questions right now. How can I assist you?`;
      
      setTranscript([
        {
          speaker: 'assistant',
          text: greeting,
          timestamp: 'Just now',
          sentiment: 'neutral',
        },
      ]);
      speakText(greeting);

      if (scenarioKey === 'toothache') {
        setTimeout(() => {
          simulatePatientResponse(
            "Hi, I have severe throbbing pain in my upper molar tooth since this evening and can't sleep. Can I see Dr. Mehta first thing tomorrow morning?",
            'urgent',
            () => {
              const reply = "I am so sorry to hear you are in pain! While I cannot diagnose the exact cause over the phone, Dr. Mehta can conduct an emergency checkup and digital X-ray first thing at 9:30 AM tomorrow. Shall I hold that emergency slot for you?";
              addAssistantResponse(reply, {
                callerName: 'Vikram Joshi',
                treatmentConcern: 'Acute Molar Pain / Emergency Checkup',
                urgency: 'URGENT',
                bookedSlot: 'Tomorrow 9:30 AM',
                estimatedValue: 8500,
              });
            }
          );
        }, 3500);
      } else if (scenarioKey === 'whitening') {
        setTimeout(() => {
          simulatePatientResponse(
            "Hi, I am looking for Laser Teeth Whitening before a family wedding this Saturday. What is the price and how long does it take?",
            'interested',
            () => {
              const reply = "Congratulations on the upcoming wedding! Our in-clinic Laser Teeth Whitening takes about 60 minutes and lightens teeth by 6 to 8 shades. Packages start at ₹12,000. We have an opening this Friday at 4:30 PM. Would you like me to reserve that for you?";
              addAssistantResponse(reply, {
                callerName: 'Ritu Sharma',
                treatmentConcern: 'Laser Teeth Whitening (Wedding)',
                urgency: 'HIGH',
                bookedSlot: 'This Friday 4:30 PM',
                estimatedValue: 12000,
              });
            }
          );
        }, 3500);
      } else if (scenarioKey === 'aligners') {
        setTimeout(() => {
          simulatePatientResponse(
            "Hello, do you provide invisible clear aligners for crooked front teeth? Do you offer 0% EMI plans?",
            'interested',
            () => {
              const reply = "Yes, absolutely! We provide invisible aligners with 0% interest EMI options starting at ₹4,500 per month. Dr. Mehta offers a complimentary 3D digital smile preview during your consultation. Would you like to schedule a 3D scan this Saturday at 11:00 AM?";
              addAssistantResponse(reply, {
                callerName: 'Aditya Roy',
                treatmentConcern: 'Clear Aligners (3D Scan + EMI)',
                urgency: 'HIGH',
                bookedSlot: 'Saturday 11:00 AM',
                estimatedValue: 65000,
              });
            }
          );
        }, 3500);
      }
    }, 1500);
  };

  const simulatePatientResponse = (text: string, sentiment: CallTranscriptItem['sentiment'], next: () => void) => {
    setAgentStatus('listening');
    setTranscript((prev) => [
      ...prev,
      {
        speaker: 'patient',
        text,
        timestamp: 'Just now',
        sentiment,
      },
    ]);
    setTimeout(() => {
      setAgentStatus('thinking');
      setTimeout(() => {
        next();
      }, 1000);
    }, 1200);
  };

  const addAssistantResponse = (text: string, extracted: typeof extractedData) => {
    const safetyCheck = aiService.enforceMedicalSafety(text);
    const finalReply = safetyCheck.sanitizedText;

    setTranscript((prev) => [
      ...prev,
      {
        speaker: 'assistant',
        text: finalReply,
        timestamp: 'Just now',
        sentiment: 'positive',
      },
    ]);
    setExtractedData(extracted);
    speakText(finalReply);
  };

  const handleCustomSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUserInput.trim()) return;
    const userText = customUserInput.trim();
    setCustomUserInput('');

    simulatePatientResponse(userText, 'interested', () => {
      const reply = aiService.generateReply(
        customers[0],
        [{ id: 'sim-1', organization_id: organization.id, conversation_id: 'v1', sender_type: 'customer', content: userText, message_type: 'text', ai_generated: false, created_at: new Date().toISOString() }]
      );
      addAssistantResponse(reply.suggestedReply, {
        callerName: 'Live Caller',
        treatmentConcern: 'General Consultation',
        urgency: 'MEDIUM',
        bookedSlot: 'Consultation Recommended',
        estimatedValue: 5000,
      });
    });
  };

  const endCall = () => {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    setCallActive(false);
    setCallState('ended');
    toast.success('Call Completed', 'Captured patient inquiry details, scheduled follow-up, and generated summary.');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight">
              Virtual Practice Receptionist
            </h1>
            <Badge variant="brand" size="sm">24/7 Phone Line</Badge>
          </div>
          <p className="text-xs sm:text-sm text-[#6B6B73] dark:text-[#A1A1AA] mt-1">
            Simulates after-hours phone triage with instant voice responses, chair slot reservations, and doctor notifications.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setAudioMuted(!audioMuted)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E7E7E3] dark:border-[#27272A] text-xs text-[#0B0B0F] dark:text-white bg-white dark:bg-[#111114] hover:bg-[#F7F7F5] dark:hover:bg-[#1A1A1E] font-medium transition-colors"
          >
            {audioMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4 text-emerald-600" />}
            <span>{audioMuted ? 'Voice Muted' : 'Voice Audio Active'}</span>
          </button>
        </div>
      </div>

      {/* Main Sandbox Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left 2 Cols: Interactive Voice Simulator Terminal */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-4 sm:p-6 bg-[#070C18] text-white border-slate-800 shadow-xl overflow-hidden relative">
            <div className="absolute -top-24 -left-24 w-72 h-72 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

            {/* Stage Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${callActive ? 'bg-emerald-500 animate-pulse' : 'bg-slate-600'}`} />
                <div>
                  <h3 className="text-sm font-bold text-white">Reception Virtual Line (+91 80-4567-8900)</h3>
                  <p className="text-[11px] text-slate-400">
                    Status: {callState === 'ringing' ? 'Ringing (Incoming inquiry)...' : callState === 'connected' ? `Connected • ${agentStatus}` : 'Line Standby'}
                  </p>
                </div>
              </div>

              {callActive ? (
                <Button variant="danger" size="sm" onClick={endCall} leftIcon={<PhoneOff className="w-4 h-4" />}>
                  End Call
                </Button>
              ) : (
                <Badge variant="brand" size="sm">Line Ready</Badge>
              )}
            </div>

            {/* Simulated Audio Waveform */}
            <div className="py-8 flex flex-col items-center justify-center space-y-4">
              <div className="flex items-center gap-1 sm:gap-1.5 h-16 max-w-full overflow-hidden">
                {[12, 28, 45, 20, 60, 80, 40, 95, 65, 30, 85, 50, 75, 35, 90, 40, 20, 10].map((h, i) => (
                  <div
                    key={i}
                    className={`w-1 sm:w-1.5 rounded-full transition-all duration-150 ${
                      callActive
                        ? agentStatus === 'speaking'
                          ? 'bg-brand-400 animate-pulse'
                          : agentStatus === 'listening'
                          ? 'bg-emerald-400'
                          : 'bg-amber-400'
                        : 'bg-slate-800'
                    }`}
                    style={{
                      height: callActive ? `${Math.max(12, (h * (agentStatus === 'speaking' ? 0.9 : 0.4)))}px` : '8px',
                    }}
                  />
                ))}
              </div>

              <div className="text-center">
                <span className="text-xs font-semibold text-slate-300">
                  {callActive
                    ? agentStatus === 'speaking'
                      ? '🎙️ Maya Speaking (Audio playing)...'
                      : agentStatus === 'thinking'
                      ? '⚡ Processing intent & clinic schedule...'
                      : '👂 Listening to caller...'
                    : 'Select a patient call scenario below to simulate'}
                </span>
              </div>
            </div>

            {/* Live Transcript Log */}
            <div className="border-t border-slate-800 pt-4 space-y-3 max-h-64 overflow-y-auto pr-2 text-xs">
              {transcript.length === 0 ? (
                <p className="text-slate-500 text-center py-4">Transcript will stream here in real-time...</p>
              ) : (
                transcript.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl flex items-start gap-2.5 ${
                      item.speaker === 'assistant'
                        ? 'bg-slate-900/90 border border-slate-800 text-slate-200'
                        : 'bg-brand-950/60 border border-brand-500/40 text-brand-100'
                    }`}
                  >
                    <div className="shrink-0 mt-0.5">
                      {item.speaker === 'assistant' ? (
                        <div className="w-5 h-5 rounded-md bg-brand-600 text-white flex items-center justify-center">
                          <Bot className="w-3 h-3" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-md bg-emerald-600 text-white flex items-center justify-center">
                          <User className="w-3 h-3" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-bold text-[11px] text-white">
                          {item.speaker === 'assistant' ? 'Maya (Practice Assistant)' : 'Caller'}
                        </span>
                        {item.sentiment === 'urgent' && (
                          <span className="text-[9px] font-bold text-red-400 bg-red-950 px-1.5 py-0.2 rounded border border-red-800">
                            Urgent Pain
                          </span>
                        )}
                      </div>
                      <p className="leading-relaxed break-words">{item.text}</p>
                    </div>
                  </div>
                ))
              )}
              <div ref={transcriptEndRef} />
            </div>

            {callActive && (
              <form onSubmit={handleCustomSend} className="mt-4 pt-3 border-t border-slate-800 flex gap-2">
                <input
                  type="text"
                  value={customUserInput}
                  onChange={(e) => setCustomUserInput(e.target.value)}
                  placeholder="Type or speak a custom question..."
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-brand-500"
                />
                <Button type="submit" variant="brand" size="sm" className="h-8 text-xs shrink-0">
                  Speak
                </Button>
              </form>
            )}
          </Card>

          {/* Scenarios */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => startScenario('toothache')}
              className="p-3.5 rounded-2xl border border-red-200 dark:border-red-900/60 bg-red-50/50 dark:bg-red-950/30 hover:bg-red-100/60 dark:hover:bg-red-950/50 text-left transition-all space-y-1"
            >
              <span className="text-xs font-bold text-red-900 dark:text-red-200 flex items-center gap-1.5">
                <span>🚨</span> Scenario 1: Night Toothache
              </span>
              <p className="text-[11px] text-red-700 dark:text-red-400">Caller with acute molar pain at 9:30 PM.</p>
            </button>

            <button
              onClick={() => startScenario('whitening')}
              className="p-3.5 rounded-2xl border border-brand-200 dark:border-brand-900/60 bg-brand-50/50 dark:bg-brand-950/30 hover:bg-brand-100/60 dark:hover:bg-brand-950/50 text-left transition-all space-y-1"
            >
              <span className="text-xs font-bold text-brand-900 dark:text-brand-200 flex items-center gap-1.5">
                <span>✨</span> Scenario 2: Laser Whitening
              </span>
              <p className="text-[11px] text-brand-700 dark:text-brand-400">Pre-wedding Saturday slot inquiry (₹12,000).</p>
            </button>

            <button
              onClick={() => startScenario('aligners')}
              className="p-3.5 rounded-2xl border border-purple-200 dark:border-purple-900/60 bg-purple-50/50 dark:bg-purple-950/30 hover:bg-purple-100/60 dark:hover:bg-purple-950/50 text-left transition-all space-y-1"
            >
              <span className="text-xs font-bold text-purple-900 dark:text-purple-200 flex items-center gap-1.5">
                <span>🦷</span> Scenario 3: Aligners & EMI
              </span>
              <p className="text-[11px] text-purple-700 dark:text-purple-400">Invisible braces inquiry (₹65,000).</p>
            </button>
          </div>
        </div>

        {/* Right 1 Col: Extracted Data & Doctor Notification */}
        <div className="space-y-4">
          <Card className="p-5 space-y-4 shadow-xs">
            <div>
              <h3 className="text-sm font-bold text-[#0B0B0F] dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-brand-500" />
                <span>Extracted Call Information</span>
              </h3>
              <p className="text-xs text-[#6B6B73] dark:text-[#A1A1AA]">Auto-populated clinical concerns and patient urgency.</p>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A] space-y-1">
                <span className="text-[10px] text-[#6B6B73] uppercase font-semibold block">Caller Concern</span>
                <span className="font-bold text-[#0B0B0F] dark:text-white">{extractedData.treatmentConcern || 'Awaiting conversation...'}</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A] space-y-1">
                  <span className="text-[10px] text-[#6B6B73] uppercase font-semibold block">Triage Urgency</span>
                  <Badge variant={extractedData.urgency === 'URGENT' ? 'danger' : 'brand'} size="sm">
                    {extractedData.urgency || 'MEDIUM'}
                  </Badge>
                </div>

                <div className="p-3 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A] space-y-1">
                  <span className="text-[10px] text-[#6B6B73] uppercase font-semibold block">Est. Revenue</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{formatCurrencyINR(extractedData.estimatedValue || 0)}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 space-y-1">
                <span className="text-[10px] text-emerald-800 dark:text-emerald-300 uppercase font-semibold block">Reserved Chair Slot</span>
                <div className="flex items-center gap-1.5 font-bold text-emerald-900 dark:text-emerald-200">
                  <Calendar className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{extractedData.bookedSlot || 'Pending caller confirmation'}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E7E7E3] dark:border-[#27272A] space-y-2">
              <span className="text-[10px] text-[#6B6B73] uppercase font-semibold block">
                Doctor WhatsApp Notification
              </span>
              <div className="p-3 rounded-xl bg-[#0B0B0F] dark:bg-[#1A1A1E] text-white text-[11px] space-y-1 font-mono border border-[#27272A]">
                <p className="text-brand-400 font-bold">📲 FlowPilot Alert</p>
                <p>Patient: {extractedData.callerName || 'Prospective Patient'}</p>
                <p>Concern: {extractedData.treatmentConcern || 'Consultation'}</p>
                <p>Reserved: {extractedData.bookedSlot || 'Awaiting slot'}</p>
              </div>

              <Button
                variant="brand"
                size="sm"
                className="w-full text-xs font-semibold shadow-xs"
                onClick={() => toast.success('Alert Dispatched', 'Sent appointment summary to Dr. Mehta on WhatsApp.')}
                leftIcon={<Send className="w-3.5 h-3.5" />}
              >
                Send Summary to Doctor
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
