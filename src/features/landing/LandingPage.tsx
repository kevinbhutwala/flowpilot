import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ShieldCheck,
  Flame,
  Clock,
  DollarSign,
  CheckCircle2,
  PlayCircle,
  Menu,
  X,
  ArrowRight,
  TrendingUp,
  MessageSquare,
  Calendar,
  Zap,
  Calculator,
  ChevronRight,
  Star,
  Check,
  Building,
  User,
  ArrowUpRight,
  Shield,
  Activity,
  Layers,
  Sparkle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { RevealText } from '@/components/motion/RevealText';
import { AnimatedNumber } from '@/components/motion/AnimatedNumber';
import { AIProcessingVisual } from '@/components/motion/AIProcessingVisual';
import { SectionHeading } from '@/components/motion/SectionHeading';
import { PRICING_TIERS } from '@/constants';
import { formatCurrencyINR, cn } from '@/lib/utils';
import { useAuthStore } from '@/stores/useAuthStore';
import { useDataStore } from '@/stores/useDataStore';
import { useToast } from '@/components/feedback/ToastContext';
import { IndustryCardGrid } from '@/components/common/IndustryCardGrid';
import { ThemeToggle } from '@/components/common/ThemeToggle';

export function LandingPage() {
  const navigate = useNavigate();
  const { enableDemoMode } = useAuthStore();
  const { setIndustry, currentIndustryId } = useDataStore();
  const toast = useToast();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Interactive Follow-up State
  const [followupStatus, setFollowupStatus] = useState<'draft' | 'approved' | 'sent'>('draft');

  // Interactive Human vs AI Toggle
  const [humanActive, setHumanActive] = useState(false);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Interactive ROI Calculator State
  const [inquiriesPerMonth, setInquiriesPerMonth] = useState<number>(120);
  const [avgTicketValue, setAvgTicketValue] = useState<number>(15000);

  const estimatedLostLeads = Math.round(inquiriesPerMonth * 0.22);
  const estimatedRecoverableLeads = Math.round(estimatedLostLeads * 0.45);
  const monthlyRecoveredRevenue = estimatedRecoverableLeads * avgTicketValue;

  
  const handleSelectIndustry = (ind: any) => {
    setIndustry(ind.id);
    enableDemoMode();
    navigate("/app/dashboard");
    toast.success(
      `Loaded ${ind.name} Demo`,
      `Configured workspace for ${ind.businessName} with realistic conversations.`
    );
  };

  const handleLaunchDemo = () => {
    enableDemoMode();
    navigate('/app/dashboard');
  };

  const handleApproveFollowup = () => {
    setFollowupStatus('approved');
    setTimeout(() => {
      setFollowupStatus('sent');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#08080C] text-slate-900 dark:text-slate-100 selection:bg-brand-500 selection:text-white overflow-x-hidden font-sans transition-colors duration-200">
      
      {/* ─────────────────────────────────────────────────────────────
          TOP NAVBAR
          Minimal, restrained, clean monochrome.
      ───────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-[#08080C]/80 backdrop-blur-xl border-b border-slate-200 dark:border-white/[0.08] transition-colors">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-white shadow-glow group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-black tracking-tight text-slate-900 dark:text-white">FlowPilot</span>
              <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 bg-brand-500/10 px-2 py-0.2 rounded-full border border-brand-500/20">
                PRO
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <a href="#industries" className="hover:text-slate-900 dark:hover:text-white transition-colors font-bold text-brand-600 dark:text-brand-400">12 Industries</a>
            <a href="#problem" className="hover:text-slate-900 dark:hover:text-white transition-colors">The Problem</a>
            <a href="#intelligence" className="hover:text-slate-900 dark:hover:text-white transition-colors">Intelligence</a>
            <a href="#scoring" className="hover:text-slate-900 dark:hover:text-white transition-colors">Lead Scoring</a>
            <a href="#collaboration" className="hover:text-slate-900 dark:hover:text-white transition-colors">Human + AI</a>
            <a href="#revenue" className="hover:text-slate-900 dark:hover:text-white transition-colors">Revenue</a>
            <Link to="/pricing" className="hover:text-slate-900 dark:hover:text-white transition-colors">Pricing</Link>
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <ThemeToggle variant="icon" />
            <button
              onClick={handleLaunchDemo}
              className="text-xs font-bold text-slate-700 dark:text-white hover:text-brand-600 dark:hover:text-brand-300 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors border border-transparent hover:border-slate-200 dark:hover:border-white/10"
            >
              <PlayCircle className="w-3.5 h-3.5 text-brand-500" />
              <span>Explore Demo</span>
            </button>
            <Link to="/login">
              <Button variant="ghost" size="sm" className="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
                Sign In
              </Button>
            </Link>
            <Link to="/signup">
              <Button variant="glow" size="sm" className="text-xs font-bold shadow-glow">
                Start Free Trial
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <ThemeToggle variant="icon" />
            <button
              onClick={handleLaunchDemo}
              className="text-xs font-bold text-brand-600 dark:text-brand-400 px-2.5 py-1 bg-brand-500/10 rounded-lg border border-brand-500/20"
            >
              Demo
            </button>
            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="p-1.5 text-slate-700 dark:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-white/10"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileNavOpen && (
          <div className="sm:hidden bg-white dark:bg-[#0C0C12] border-b border-slate-200 dark:border-white/[0.08] px-6 py-4 space-y-3 animate-in slide-in-from-top-2 text-xs">
            <a href="#industries" onClick={() => setMobileNavOpen(false)} className="block py-1 font-bold text-brand-500">12 Industries</a>
            <a href="#problem" onClick={() => setMobileNavOpen(false)} className="block py-1 font-medium text-slate-600 dark:text-slate-400">The Problem</a>
            <a href="#intelligence" onClick={() => setMobileNavOpen(false)} className="block py-1 font-medium text-slate-600 dark:text-slate-400">Intelligence</a>
            <a href="#revenue" onClick={() => setMobileNavOpen(false)} className="block py-1 font-medium text-slate-600 dark:text-slate-400">Revenue</a>
            <Link to="/pricing" onClick={() => setMobileNavOpen(false)} className="block py-1 font-medium text-slate-600 dark:text-slate-400">Pricing</Link>
            <div className="pt-3 border-t border-slate-200 dark:border-white/[0.08] flex flex-col gap-2">
              <Link to="/login" className="w-full">
                <Button variant="outline" size="sm" className="w-full">Sign In</Button>
              </Link>
              <Link to="/signup" className="w-full">
                <Button variant="glow" size="sm" className="w-full font-bold">Start Free Trial</Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 01 — HERO
          Full viewport, minimal, oversized typography + floating layered UI.
      ───────────────────────────────────────────────────────────── */}
      <section className="min-h-[calc(100vh-4rem)] flex flex-col justify-center px-6 lg:px-12 max-w-7xl mx-auto py-16 sm:py-24">
        <div className="space-y-8 max-w-5xl">
          <ScrollReveal animation="fade-up">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-[slate-500] dark:text-[#A1A1AA] mb-2">
              AI OPERATIONS PLATFORM
            </span>
            <h1 className="heading-display font-extrabold text-[slate-900] dark:text-white tracking-tight">
              Turn missed leads into <span className="text-brand-500">booked customers.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={150}>
            <p className="text-base sm:text-xl text-[slate-500] dark:text-[#A1A1AA] max-w-2xl leading-relaxed">
              AI that understands your customer conversations, follows up with high-value opportunities, and helps your team convert more business safely.
            </p>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={300} className="flex flex-wrap items-center gap-4 pt-2">
            <Link to="/signup">
              <Button variant="brand" size="lg" className="h-12 px-8 text-sm font-bold shadow-xs">
                Start Free Trial
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              onClick={handleLaunchDemo}
              leftIcon={<PlayCircle className="w-4 h-4 text-brand-500" />}
              className="h-12 px-6 text-sm font-semibold border-[slate-200] dark:border-[white/[0.08]] hover:bg-[#EFEFEA] dark:hover:bg-[#1A1A1E]"
            >
              Explore Live Demo
            </Button>
          </ScrollReveal>
        </div>

        {/* SECTION 01 VISUAL: Floating Layered FlowPilot UI */}
        <ScrollReveal animation="scale-up" delay={400} duration={800} className="mt-16 sm:mt-20">
          <div className="relative rounded-3xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] p-6 sm:p-8 shadow-float overflow-hidden">
            {/* Ambient subtle light */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Step 1: Patient Message Bubble */}
              <div className="lg:col-span-4 p-5 rounded-2xl bg-[#0C0C12] dark:bg-[#1A1A1E] border border-[slate-200] dark:border-[white/[0.08]] space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-[slate-500] uppercase">
                  <span>Inbound WhatsApp</span>
                  <span>10:42 AM</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-[slate-900] dark:bg-white text-white dark:text-[slate-900] text-xs font-bold flex items-center justify-center shrink-0">
                    R
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[slate-900] dark:text-white">Rahul Shah</p>
                    <p className="text-xs text-[slate-500] dark:text-[#A1A1AA] mt-1 leading-relaxed">
                      "Hi, do you have teeth whitening available this Saturday afternoon?"
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 2: FlowPilot AI Analysis */}
              <div className="lg:col-span-4 p-5 rounded-2xl bg-[slate-900] text-white border border-[white/[0.08]] shadow-xl space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-[#A1A1AA] flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-brand-400" />
                    AI ANALYSIS
                  </span>
                  <span className="px-2 py-0.5 rounded bg-red-950 text-red-400 font-bold border border-red-800">
                    🔥 HIGH INTENT
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                  <div>
                    <span className="text-[slate-500] block text-[9px] uppercase">Lead Score</span>
                    <span className="font-extrabold text-white text-sm">87 / 100</span>
                  </div>
                  <div>
                    <span className="text-[slate-500] block text-[9px] uppercase">Est. Value</span>
                    <span className="font-extrabold text-emerald-400 text-sm">₹12,000</span>
                  </div>
                </div>

                <div className="text-[10px] text-[#A1A1AA] pt-1 border-t border-[white/[0.08]] flex items-center justify-between">
                  <span>Intent: Appointment Booking</span>
                  <span>Saturday Slot</span>
                </div>
              </div>

              {/* Step 3: Actionable Recommendation */}
              <div className="lg:col-span-4 p-5 rounded-2xl bg-white dark:bg-[#1A1A1E] border border-brand-500/40 shadow-glow space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-brand-600 dark:text-brand-400 font-bold uppercase tracking-wider">
                    RECOMMENDED ACTION
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold text-[10px]">
                    ✓ Medical Safe
                  </span>
                </div>

                <p className="text-xs text-[slate-900] dark:text-white leading-relaxed">
                  "Hi Rahul, we have reserved a slot for your Laser Teeth Whitening this Saturday at 4:00 PM..."
                </p>

                <div className="pt-1">
                  <Button variant="brand" size="sm" className="w-full text-xs font-bold shadow-xs">
                    Approve & Send Reply →
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      
      {/* ─────────────────────────────────────────────────────────────
          SECTION — EXPLORE FLOWPILOT FOR YOUR BUSINESS (12 INDUSTRIES)
      ───────────────────────────────────────────────────────────── */}
      <section id="industries" className="py-20 sm:py-28 px-6 lg:px-12 max-w-7xl mx-auto border-t border-[slate-200] dark:border-[white/[0.08]]">
        <div className="space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold bg-brand-50 dark:bg-brand-950/60 px-2.5 py-1 rounded-full border border-brand-200 dark:border-brand-800">
              <Sparkles className="w-3.5 h-3.5" />
              MULTI-INDUSTRY INTERACTIVE WORKSPACE
            </span>
            <h2 className="heading-section font-extrabold text-[slate-900] dark:text-white tracking-tight">
              Explore FlowPilot for your business
            </h2>
            <p className="text-base sm:text-lg text-[slate-500] dark:text-[#A1A1AA] leading-relaxed">
              See how FlowPilot understands customer conversations, identifies opportunities, and helps businesses convert more leads across different industries.
            </p>
          </div>

          {/* 12 Industry Cards Grid */}
          <IndustryCardGrid
            currentIndustryId={currentIndustryId}
            onSelectIndustry={handleSelectIndustry}
          />

          {/* Direct CTA */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-bold text-[slate-900] dark:text-white">
                Ready to explore customized conversations for your business?
              </h4>
              <p className="text-xs text-[slate-500] dark:text-[#A1A1AA] mt-0.5">
                Click any industry card above to instantly load live interactive chats, AI score breakdowns, and booking pipelines.
              </p>
            </div>
            <Button
              variant="brand"
              size="sm"
              onClick={handleLaunchDemo}
              className="text-xs font-bold shadow-xs shrink-0"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Open Interactive Demo
            </Button>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 02 — THE PROBLEM
          Dramatic spacing, scattered disappearing conversation bubbles.
      ───────────────────────────────────────────────────────────── */}
      <section id="problem" className="py-24 sm:py-36 px-6 lg:px-12 max-w-7xl mx-auto border-t border-[slate-200] dark:border-[white/[0.08]]">
        <div className="space-y-16">
          <SectionHeading
            category="02 — THE PROBLEM"
            title="Every missed reply is a missed opportunity."
            description="High-intent patient inquiries arrive on WhatsApp, Instagram, and web chat. When staff are busy in clinic, inquiries go cold."
          />

          {/* Scattered Message Bubbles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { text: "How much does laser whitening cost?", time: "Yesterday, 4:15 PM", author: "Priya S." },
              { text: "Can I come Saturday for a consultation?", time: "28 hours ago", author: "Amit D." },
              { text: "Do you have any appointments tomorrow?", time: "2 days ago", author: "Karan M." },
              { text: "Hello? Anyone there?", time: "3 days ago", author: "Sneha P." },
              { text: "What are your root canal package rates?", time: "4 days ago", author: "Rohan V." },
              { text: "Is EMI available for invisible braces?", time: "5 days ago", author: "Ananya G." },
            ].map((bubble, idx) => (
              <ScrollReveal key={idx} animation="fade-up" delay={idx * 80}>
                <div className="p-4 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-[slate-500]">
                    <span className="font-semibold text-[slate-900] dark:text-white">{bubble.author}</span>
                    <span>{bubble.time}</span>
                  </div>
                  <p className="text-xs text-[slate-900] dark:text-slate-300 font-medium">"{bubble.text}"</p>
                  <span className="text-[10px] text-red-500 font-bold block pt-1">✕ Dropped inquiry</span>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Editorial Punchline */}
          <ScrollReveal animation="fade-up" className="max-w-4xl pt-8">
            <p className="text-lg sm:text-2xl text-[slate-500] dark:text-[#A1A1AA] font-normal leading-relaxed">
              Most businesses don't lose customers because of bad service.
            </p>
            <h3 className="heading-sub font-extrabold text-[slate-900] dark:text-white mt-2">
              They lose them because nobody followed up.
            </h3>
          </ScrollReveal>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 03 — MEET FLOWPILOT
          Almost empty canvas, huge typography, slowly reveals dashboard.
      ───────────────────────────────────────────────────────────── */}
      <section className="py-24 sm:py-36 px-6 lg:px-12 max-w-7xl mx-auto border-t border-[slate-200] dark:border-[white/[0.08]]">
        <ScrollReveal animation="fade-up" className="max-w-3xl mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-brand-500 font-bold block mb-2">
            03 — MEET FLOWPILOT
          </span>
          <h2 className="heading-section font-extrabold text-[slate-900] dark:text-white">
            Your AI operations layer.
          </h2>
          <p className="text-base sm:text-lg text-[slate-500] dark:text-[#A1A1AA] mt-3">
            FlowPilot runs silently between your communication channels and your booking calendar—turning unstructured chat into actionable revenue opportunities.
          </p>
        </ScrollReveal>

        {/* Sliding Upward Dashboard Snapshot */}
        <ScrollReveal animation="fade-up" delay={200} duration={800}>
          <div className="rounded-3xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] p-6 sm:p-10 shadow-float">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-[slate-200] dark:divide-[white/[0.08]]">
              <div className="space-y-1 md:pr-6">
                <span className="text-3xl sm:text-4xl font-extrabold text-[slate-900] dark:text-white">
                  <AnimatedNumber value={8} prefix="0" />
                </span>
                <p className="text-xs font-bold text-[slate-900] dark:text-white pt-1">Leads Need Attention</p>
                <p className="text-xs text-[slate-500] dark:text-[#A1A1AA]">High-ticket inquiries awaiting clinical reply</p>
              </div>

              <div className="space-y-1 pt-4 md:pt-0 md:px-6">
                <span className="text-3xl sm:text-4xl font-extrabold text-[slate-900] dark:text-white">
                  <AnimatedNumber value={3} prefix="0" />
                </span>
                <p className="text-xs font-bold text-[slate-900] dark:text-white pt-1">Appointments Today</p>
                <p className="text-xs text-[slate-500] dark:text-[#A1A1AA]">Confirmed in-chair consultations</p>
              </div>

              <div className="space-y-1 pt-4 md:pt-0 md:pl-6">
                <span className="text-3xl sm:text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  <AnimatedNumber value={72000} prefix="₹" />
                </span>
                <p className="text-xs font-bold text-[slate-900] dark:text-white pt-1">Potential Revenue at Risk</p>
                <p className="text-xs text-[slate-500] dark:text-[#A1A1AA]">Rescuable with timely follow-up</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 04 — UNDERSTAND EVERY CONVERSATION
          Sticky scroll storytelling: "It reads between the lines."
      ───────────────────────────────────────────────────────────── */}
      <section id="intelligence" className="py-24 sm:py-36 px-6 lg:px-12 max-w-7xl mx-auto border-t border-[slate-200] dark:border-[white/[0.08]]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Large Editorial Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[slate-500] dark:text-[#A1A1AA]">
              04 — CONVERSATIONAL INTELLIGENCE
            </span>
            <h2 className="heading-section font-extrabold text-[slate-900] dark:text-white">
              It reads between the lines.
            </h2>
            <p className="text-sm sm:text-base text-[slate-500] dark:text-[#A1A1AA] leading-relaxed">
              Patients rarely state clinical terms directly. FlowPilot parses context, detects treatment intent, estimates budgets, and scores urgency in real time.
            </p>
          </div>

          {/* Right Column: Progressive Disclosure of AI Insights */}
          <div className="lg:col-span-7 space-y-6">
            {/* Patient Message Input */}
            <ScrollReveal animation="fade-up">
              <div className="p-5 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs">
                <span className="text-[10px] font-mono text-[slate-500] uppercase block mb-1">Inbound Patient Message</span>
                <p className="text-sm font-semibold text-[slate-900] dark:text-white">
                  "I was thinking about getting my teeth whitened before my brother's wedding next month, but I'm not sure what the budget usually is."
                </p>
              </div>
            </ScrollReveal>

            {/* AI Diagnostics Unfolding */}
            <ScrollReveal animation="fade-up" delay={150}>
              <AIProcessingVisual autoPlay={true} />
            </ScrollReveal>

            {/* Extracted Structured Metadata */}
            <ScrollReveal animation="fade-up" delay={300}>
              <div className="p-6 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs space-y-4">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[slate-500]">
                  Extracted Context Matrix
                </span>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#0C0C12] dark:bg-[#1A1A1E]">
                    <span className="text-[10px] text-[slate-500] block uppercase">Intent</span>
                    <strong className="text-[slate-900] dark:text-white">Laser Whitening</strong>
                  </div>

                  <div className="p-3 rounded-xl bg-[#0C0C12] dark:bg-[#1A1A1E]">
                    <span className="text-[10px] text-[slate-500] block uppercase">Budget Detected</span>
                    <strong className="text-[slate-900] dark:text-white">₹10,000–₹15,000</strong>
                  </div>

                  <div className="p-3 rounded-xl bg-[#0C0C12] dark:bg-[#1A1A1E]">
                    <span className="text-[10px] text-[slate-500] block uppercase">Event Urgency</span>
                    <strong className="text-amber-600 dark:text-amber-400">Wedding (4 Weeks)</strong>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 05 — LEAD SCORING
          Large 87, animated breakdown (0 -> 87).
      ───────────────────────────────────────────────────────────── */}
      <section id="scoring" className="py-24 sm:py-36 px-6 lg:px-12 max-w-7xl mx-auto border-t border-[slate-200] dark:border-[white/[0.08]]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Big Score (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[slate-500] dark:text-[#A1A1AA]">
              05 — AI LEAD SCORING
            </span>
            <div className="flex items-baseline gap-3">
              <span className="text-6xl sm:text-8xl font-black text-red-600 dark:text-red-400 tracking-tighter">
                <AnimatedNumber value={87} />
              </span>
              <span className="text-xl font-bold text-[slate-500]">/ 100</span>
            </div>
            <h3 className="heading-sub font-extrabold text-[slate-900] dark:text-white">
              Not every conversation deserves the same attention.
            </h3>
            <p className="text-xs sm:text-sm text-[slate-500] dark:text-[#A1A1AA] leading-relaxed">
              FlowPilot evaluates buying intent, procedure value, and reply urgency to surface the highest-value opportunities to the top of your inbox.
            </p>
          </div>

          {/* Breakdown Bars (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {[
              { label: 'Procedure Intent (Laser Whitening)', score: 30, max: 30, color: 'bg-indigo-600' },
              { label: 'Appointment Interest (Weekend Slot)', score: 25, max: 25, color: 'bg-brand-500' },
              { label: 'Budget Mentioned (₹12,000 Range)', score: 15, max: 20, color: 'bg-emerald-500' },
              { label: 'Recent Engagement (Under 24h)', score: 10, max: 15, color: 'bg-blue-500' },
              { label: 'Time Urgency (Pre-Wedding)', score: 7, max: 10, color: 'bg-amber-500' },
            ].map((factor, idx) => (
              <ScrollReveal key={idx} animation="fade-up" delay={idx * 80}>
                <div className="p-4 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[slate-900] dark:text-white">{factor.label}</span>
                    <span className="font-mono font-bold text-[slate-900] dark:text-white">+{factor.score} pts</span>
                  </div>
                  <div className="w-full h-2 bg-[#0C0C12] dark:bg-[#1A1A1E] rounded-full overflow-hidden">
                    <div
                      className={cn('h-full rounded-full transition-all duration-1000', factor.color)}
                      style={{ width: `${(factor.score / factor.max) * 100}%` }}
                    />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 06 — NEVER FORGET A FOLLOW-UP
          Lead card + AI recommendation + interactive Approve & Send button.
      ───────────────────────────────────────────────────────────── */}
      <section className="py-24 sm:py-36 px-6 lg:px-12 max-w-7xl mx-auto border-t border-[slate-200] dark:border-[white/[0.08]]">
        <SectionHeading
          category="06 — PROACTIVE RE-ENGAGEMENT"
          title="Don't let good leads disappear."
          description="When a patient goes silent after receiving pricing, FlowPilot generates contextual reminders ready for 1-click staff approval."
        />

        <div className="mt-12 max-w-3xl mx-auto">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-float space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <span className="text-base font-bold text-[slate-900] dark:text-white block">Rahul Shah</span>
                <span className="text-xs text-[slate-500]">Laser Teeth Whitening • No response for 27h</span>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-red-500 bg-red-50 dark:bg-red-950 px-2.5 py-1 rounded-full border border-red-200 dark:border-red-900">
                  🔥 HIGH INTENT
                </span>
                <span className="text-xs font-bold text-emerald-600 block mt-1">₹12,000 Value</span>
              </div>
            </div>

            {/* Generated Message Draft */}
            <div className="p-4 rounded-2xl bg-[#0C0C12] dark:bg-[#1A1A1E] border border-[slate-200] dark:border-[white/[0.08]] space-y-2">
              <span className="text-[10px] font-mono text-[slate-500] uppercase block">
                Suggested Follow-up Message
              </span>
              <p className="text-xs sm:text-sm text-[slate-900] dark:text-white leading-relaxed font-normal">
                "Hi Rahul, just checking in regarding your teeth whitening inquiry for the wedding. Dr. Mehta has 2 reserved slots open this Saturday at 3:00 PM and 4:30 PM. Would you like to confirm one?"
              </p>
            </div>

            {/* Interactive Status & Action */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[slate-500] dark:text-[#A1A1AA]">
                  Status:{' '}
                  <strong className="text-[slate-900] dark:text-white capitalize">
                    {followupStatus}
                  </strong>
                </span>
              </div>

              {followupStatus === 'draft' ? (
                <Button
                  variant="brand"
                  size="md"
                  onClick={handleApproveFollowup}
                  className="font-bold shadow-xs text-xs"
                >
                  Approve & Dispatch Follow-up →
                </Button>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-4 py-2 rounded-xl border border-emerald-200 dark:border-emerald-800">
                  <Check className="w-4 h-4" />
                  Follow-up Dispatched via WhatsApp
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 07 — HUMAN + AI COLLABORATION
          "AI doesn't replace your team. It makes your team faster."
      ───────────────────────────────────────────────────────────── */}
      <section id="collaboration" className="py-24 sm:py-36 px-6 lg:px-12 max-w-7xl mx-auto border-t border-[slate-200] dark:border-[white/[0.08]]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[slate-500] dark:text-[#A1A1AA]">
              07 — HUMAN-IN-THE-LOOP
            </span>
            <h2 className="heading-section font-extrabold text-[slate-900] dark:text-white">
              AI doesn't replace your team.
            </h2>
            <h3 className="heading-sub font-bold text-brand-500">
              It makes your team 10x faster.
            </h3>
            <p className="text-xs sm:text-sm text-[slate-500] dark:text-[#A1A1AA] leading-relaxed">
              Every draft is generated for staff review. With 1-click, team members can take over any chat, approve suggestions, or customize replies without friction.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="p-6 rounded-3xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-float space-y-4">
              <div className="flex items-center justify-between border-b border-[slate-200] dark:border-[white/[0.08]] pb-3">
                <span className="text-xs font-bold text-[slate-900] dark:text-white">Active Conversation Mode</span>
                <button
                  onClick={() => setHumanActive(!humanActive)}
                  className="text-xs font-semibold text-brand-500 hover:underline"
                >
                  {humanActive ? 'Switch to AI Drafting' : 'Simulate Human Takeover'}
                </button>
              </div>

              {humanActive ? (
                <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-bold">
                    <User className="w-4 h-4" />
                    <span>Clinic Receptionist (Human Active)</span>
                  </div>
                  <p className="text-[slate-900] dark:text-white">
                    "I will handle Rahul's consultation directly. AI assistant has paused auto-suggestions for this thread."
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-[slate-900] text-white border border-[white/[0.08]] space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-brand-400 font-bold">
                    <Sparkles className="w-4 h-4" />
                    <span>AI Copilot Active</span>
                  </div>
                  <p className="text-slate-300">
                    "Patient inquired about Saturday 4 PM slot. Draft prepared and queued for doctor approval."
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 08 & 09 — RECOVER POTENTIAL REVENUE & ROI CALCULATOR
          Large ₹72,000 + interactive calculator.
      ───────────────────────────────────────────────────────────── */}
      <section id="revenue" className="py-24 sm:py-36 px-6 lg:px-12 max-w-7xl mx-auto border-t border-[slate-200] dark:border-[white/[0.08]]">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[slate-500] dark:text-[#A1A1AA]">
            09 — REVENUE IMPACT
          </span>
          <h2 className="heading-section font-extrabold text-[slate-900] dark:text-white">
            See the revenue you're leaving behind.
          </h2>
          <p className="text-xs sm:text-sm text-[slate-500] dark:text-[#A1A1AA]">
            Unanswered inquiries and forgotten quotes represent lost bookings every week.
          </p>
        </div>

        {/* Interactive ROI Calculator Card */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[slate-900] dark:bg-[#0F0F16] text-white shadow-2xl border border-[white/[0.08]] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold mb-2">
                <span className="text-[#A1A1AA]">Monthly Inbound Inquiries</span>
                <span className="text-brand-400 text-sm font-bold">{inquiriesPerMonth} Inquiries / mo</span>
              </div>
              <input
                type="range"
                min="30"
                max="500"
                step="10"
                value={inquiriesPerMonth}
                onChange={(e) => setInquiriesPerMonth(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold mb-2">
                <span className="text-[#A1A1AA]">Average Procedure Ticket Value</span>
                <span className="text-emerald-400 text-sm font-bold">{formatCurrencyINR(avgTicketValue)}</span>
              </div>
              <input
                type="range"
                min="3000"
                max="60000"
                step="1000"
                value={avgTicketValue}
                onChange={(e) => setAvgTicketValue(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-1.5">
              <p className="flex items-center justify-between">
                <span>Estimated uncontacted drop-offs:</span>
                <strong className="text-amber-400">~{estimatedLostLeads} leads/mo</strong>
              </p>
              <p className="flex items-center justify-between">
                <span>Potential appointments rescued with FlowPilot:</span>
                <strong className="text-emerald-400 font-bold">+{estimatedRecoverableLeads} appointments</strong>
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 rounded-2xl bg-gradient-to-br from-brand-900/60 via-slate-900 to-emerald-950/40 border border-brand-500/30 text-center space-y-3">
            <span className="text-xs uppercase font-bold text-[#A1A1AA] tracking-wider">
              Estimated Rescued Revenue
            </span>
            <div className="text-3xl sm:text-5xl font-black text-emerald-400 tracking-tight">
              {formatCurrencyINR(monthlyRecoveredRevenue)}
              <span className="text-xs font-normal text-slate-400 block mt-1">/ month</span>
            </div>
            <p className="text-[11px] text-slate-300">
              *Potential revenue opportunity based on 45% re-engagement benchmark.
            </p>
            <div className="pt-2">
              <Link to="/signup" className="w-full">
                <Button variant="brand" size="md" className="w-full font-bold shadow-xs text-xs">
                  Unlock This Revenue Now →
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 10 & 11 — HOW IT WORKS
          The closed-loop operations engine.
      ───────────────────────────────────────────────────────────── */}
      <section className="py-24 sm:py-36 px-6 lg:px-12 max-w-7xl mx-auto border-t border-[slate-200] dark:border-[white/[0.08]]">
        <SectionHeading
          category="11 — HOW IT WORKS"
          title="The Closed-Loop Operations Engine"
          description="How FlowPilot connects inquiries, intelligence, and booking into a continuous growth fly-wheel."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {[
            { step: '01', title: 'Capture Inquiries', desc: 'Syncs inbound WhatsApp, Instagram, and web chats into a single clinical inbox.' },
            { step: '02', title: 'Score Purchase Intent', desc: 'Calculates procedure probability, budget match, and urgency in seconds.' },
            { step: '03', title: 'Recommend Safe Reply', desc: 'Pre-drafts medical-compliant responses ready for doctor or staff 1-click approval.' },
            { step: '04', title: 'Book & Measure ROI', desc: 'Schedules chair appointments and visualizes recovered revenue in live BI dashboards.' },
          ].map((item, idx) => (
            <ScrollReveal key={idx} animation="fade-up" delay={idx * 100}>
              <div className="p-6 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] shadow-xs space-y-3 h-full hover:border-brand-500 transition-colors">
                <span className="text-2xl font-black text-brand-500 block font-mono">{item.step}</span>
                <h4 className="text-base font-bold text-[slate-900] dark:text-white">{item.title}</h4>
                <p className="text-xs text-[slate-500] dark:text-[#A1A1AA] leading-relaxed">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 12 — PRICING
          Clean, transparent tiers.
      ───────────────────────────────────────────────────────────── */}
      <section className="py-24 sm:py-36 px-6 lg:px-12 max-w-7xl mx-auto border-t border-[slate-200] dark:border-[white/[0.08]]">
        <SectionHeading
          category="12 — TRANSPARENT PRICING"
          title="Choose the plan that fits your practice."
          description="All plans include a 14-day free trial. Cancel anytime."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {PRICING_TIERS.map((tier, idx) => (
            <ScrollReveal key={tier.id} animation="fade-up" delay={idx * 120}>
              <Card
                className={cn(
                  'p-6 flex flex-col justify-between space-y-6 h-full bg-white dark:bg-[#0F0F16] border-[slate-200] dark:border-[white/[0.08]]',
                  tier.popular ? 'border-2 border-brand-500 shadow-float relative' : ''
                )}
              >
                {tier.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-full shadow-xs">
                    Most Popular
                  </span>
                )}

                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-bold text-[slate-900] dark:text-white">{tier.name}</h4>
                    <p className="text-xs text-[slate-500] dark:text-[#A1A1AA] mt-1">{tier.tagline}</p>
                  </div>

                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-[slate-900] dark:text-white">
                      {formatCurrencyINR(tier.priceMonthly)}
                    </span>
                    <span className="text-xs text-[slate-500] font-medium">/ month</span>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-[slate-200] dark:border-[white/[0.08]] text-xs">
                    {tier.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-[slate-900] dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link to="/signup" className="w-full">
                  <Button
                    variant={tier.popular ? 'brand' : 'outline'}
                    size="md"
                    className="w-full font-bold text-xs"
                  >
                    {tier.ctaText}
                  </Button>
                </Link>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 13 — FAQ
          Editorial accordion.
      ───────────────────────────────────────────────────────────── */}
      <section id="faq" className="py-24 sm:py-36 px-6 lg:px-12 max-w-4xl mx-auto border-t border-[slate-200] dark:border-[white/[0.08]]">
        <SectionHeading
          category="13 — FAQ & SAFETY"
          title="Frequently Asked Questions"
          description="Everything you need to know about safety, human control, and setup."
        />

        <div className="space-y-3 mt-10 text-xs">
          {[
            {
              q: 'Does FlowPilot send messages automatically without my knowledge?',
              a: 'No. FlowPilot is designed with strict human-in-the-loop controls. Every recommended reply and follow-up is queued for staff or doctor approval before being dispatched.',
            },
            {
              q: 'How does FlowPilot prevent incorrect medical advice?',
              a: 'We enforce automated clinical guardrails. If a patient asks if they have a cavity or need a root canal, the assistant explicitly avoids remote diagnosis and instead invites the patient for an in-person clinical checkup and digital X-ray.',
            },
            {
              q: 'Can I test with realistic dental patient leads right away?',
              a: 'Yes! FlowPilot includes an instant 1-click Demo Mode preloaded with 30 realistic Indian dental patients, threaded conversations, and ₹72,000 in simulated revenue opportunities.',
            },
            {
              q: 'How is patient data kept secure?',
              a: 'We enforce Supabase PostgreSQL Row Level Security (RLS) ensuring strict organization isolation. Each clinic can only access its own patients and messages.',
            },
          ].map((faq, i) => (
            <div
              key={i}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              className="p-5 rounded-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] cursor-pointer transition-colors space-y-2"
            >
              <div className="flex items-center justify-between font-bold text-[slate-900] dark:text-white text-sm">
                <span>{faq.q}</span>
                <span>{openFaq === i ? '−' : '+'}</span>
              </div>
              {openFaq === i && (
                <p className="text-xs text-[slate-500] dark:text-[#A1A1AA] leading-relaxed pt-1">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 14 — FINAL CTA
          Almost empty, huge typography: "Stop losing customers you already paid to acquire."
      ───────────────────────────────────────────────────────────── */}
      <section className="py-28 sm:py-44 px-6 lg:px-12 max-w-5xl mx-auto text-center border-t border-[slate-200] dark:border-[white/[0.08]]">
        <ScrollReveal animation="fade-up" className="space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-brand-500 font-bold">
            14 — GET STARTED TODAY
          </span>
          <h2 className="heading-section font-black text-[slate-900] dark:text-white tracking-tight max-w-3xl mx-auto leading-none">
            Stop losing customers you already paid to acquire.
          </h2>
          <p className="text-sm sm:text-base text-[slate-500] dark:text-[#A1A1AA] max-w-xl mx-auto">
            Set up FlowPilot in under 3 minutes. Test with live demo leads or connect your clinic channels.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/signup">
              <Button variant="brand" size="lg" className="h-12 px-8 text-sm font-bold shadow-xs">
                Start 14-Day Free Trial
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              onClick={handleLaunchDemo}
              className="h-12 px-6 text-sm font-semibold border-[slate-200] dark:border-[white/[0.08]]"
            >
              Launch Instant Demo
            </Button>
          </div>
          <span className="text-[11px] text-[slate-500] dark:text-[#A1A1AA] block pt-2">
            No credit card required • Cancel anytime in 1-click
          </span>
        </ScrollReveal>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 15 — FOOTER
          Minimal, monochrome.
      ───────────────────────────────────────────────────────────── */}
      <footer className="bg-[slate-900] text-white py-12 px-6 lg:px-12 border-t border-[white/[0.08]]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left text-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-white text-[slate-900] flex items-center justify-center font-bold">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="text-sm font-bold text-white tracking-tight">FlowPilot</span>
            <span className="text-[slate-500] ml-2">© 2026 FlowPilot Inc. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#A1A1AA]">
            <Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link>
            <Link to="/login" className="hover:text-white transition-colors">Sign In</Link>
            <Link to="/signup" className="text-brand-400 hover:text-brand-300 font-bold">
              Start Free Trial →
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
