import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sparkles,
  Building2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Flame,
  Clock,
  Calendar,
  MessageSquare,
  TrendingUp,
  ShieldCheck,
  Sun,
  Moon,
  ChevronDown,
} from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useDataStore } from "@/stores/useDataStore";
import { useThemeStore } from "@/stores/useThemeStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/feedback/ToastContext";
import { ALL_INDUSTRIES, getIndustryConfig } from "@/config/industries";
import { IndustryIcon } from "@/components/common/IndustryIcon";
import { cn } from "@/lib/utils";
import confetti from "canvas-confetti";

export function OnboardingWizard() {
  const navigate = useNavigate();
  const { completeOnboarding, user } = useAuthStore();
  const { updateOrganization, setIndustry, currentIndustryId } = useDataStore();
  const { isDark, toggleTheme } = useThemeStore();
  const toast = useToast();

  const [step, setStep] = useState<number>(1);

  // Step 1: Industry & Business Profile
  const [selectedIndustryId, setSelectedIndustryId] = useState<string>(currentIndustryId || "dental-clinics");
  const activeIndustry = getIndustryConfig(selectedIndustryId);
  const terminology = activeIndustry.terminology;

  const [businessName, setBusinessName] = useState<string>(activeIndustry.businessName);
  const [phone, setPhone] = useState<string>(activeIndustry.seedDataset.organization.phone || "+91 98200 88776");
  const [email, setEmail] = useState<string>(user?.email || activeIndustry.seedDataset.organization.email || "contact@business.in");
  const [address, setAddress] = useState<string>(activeIndustry.seedDataset.organization.address || "100 Feet Road, Indiranagar, Bengaluru");
  const [currency, setCurrency] = useState<string>("INR (₹)");
  const [timezone, setTimezone] = useState<string>("Asia/Kolkata (IST)");

  // Handle Industry Change in Step 1
  const handleIndustryChange = (industryId: string) => {
    setSelectedIndustryId(industryId);
    const ind = getIndustryConfig(industryId);
    setBusinessName(ind.businessName);
    setPhone(ind.seedDataset.organization.phone || "+91 98200 88776");
    setEmail(user?.email || ind.seedDataset.organization.email || "contact@business.in");
    setAddress(ind.seedDataset.organization.address || "Main Boulevard, Cyber City, Gurugram");
  };

  // Step 2: Selected Goals tailored to Industry
  const availableGoals = [
    {
      id: "leads",
      label: `Capture & score more ${terminology.customerPluralLower}`,
      desc: `Identify high-intent ${terminology.customerPluralLower} ready for ${terminology.serviceLabel.toLowerCase()}`,
      icon: Flame,
    },
    {
      id: "followups",
      label: "Automate high-converting follow-ups",
      desc: `Never lose a ${terminology.customerSingularLower} inquiry to competitors`,
      icon: Clock,
    },
    {
      id: "appointments",
      label: `Fill open ${terminology.appointments.toLowerCase()} & calendar`,
      desc: `Convert incoming chats directly into confirmed ${terminology.appointments.toLowerCase()}`,
      icon: Calendar,
    },
    {
      id: "repetitive",
      label: "Handle repetitive inquiries & pricing questions",
      desc: `AI drafted answers for ${activeIndustry.services.slice(0, 3).map((s) => s.name).join(", ")}`,
      icon: MessageSquare,
    },
    {
      id: "revenue",
      label: "Quantify & recover lost revenue",
      desc: "Track abandoned inquiries and rescue at-risk revenue",
      icon: TrendingUp,
    },
  ];

  const [selectedGoals, setSelectedGoals] = useState<string[]>(["leads", "followups", "appointments", "revenue"]);

  const toggleGoal = (id: string) => {
    setSelectedGoals((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
  };

  const handleFinish = () => {
    try {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }

    // Update global industry and organization in store
    setIndustry(selectedIndustryId);
    updateOrganization({
      name: businessName,
      phone,
      email,
      address,
    });

    completeOnboarding({
      clinicName: businessName,
      industry: activeIndustry.name,
      phone,
      email,
      address,
      goals: selectedGoals,
    });

    toast.success(
      "Workspace Initialized!",
      `Welcome to FlowPilot for ${activeIndustry.name}. Your AI copilot and live demo are ready.`
    );
    navigate("/app/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#0C0C12] dark:bg-[#09090B] text-[slate-900] dark:text-[#F4F4F5] flex flex-col justify-between selection:bg-[slate-900] selection:text-white dark:selection:bg-white dark:selection:text-[#09090B] font-sans transition-colors duration-200">
      {/* Top Navbar */}
      <header className="px-6 sm:px-12 py-4 flex items-center justify-between border-b border-[slate-200] dark:border-[white/[0.08]] bg-white/80 dark:bg-[#09090B]/80 backdrop-blur-md sticky top-0 z-30 transition-colors">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-[slate-900] dark:bg-white flex items-center justify-center text-white dark:text-[slate-900] shadow-xs group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="text-lg font-bold tracking-tight text-[slate-900] dark:text-white">FlowPilot</span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 text-[slate-500] hover:text-[slate-900] dark:hover:text-white rounded-lg hover:bg-[#EFEFEA] dark:hover:bg-[#1A1A1E] transition-colors"
            title="Toggle Theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <Link to="/">
            <Button variant="ghost" size="sm" className="text-xs text-[slate-500] dark:text-[#A1A1AA] hover:text-[slate-900] dark:hover:text-white">
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content Card Container */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 my-4 sm:my-8">
        {/* Progress Header */}
        <div className="w-full max-w-2xl mb-6">
          <div className="flex items-center justify-between text-xs text-[slate-500] dark:text-[#A1A1AA] mb-2">
            <span className="font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
              FLOWPILOT SETUP • STEP {step} OF 3
            </span>
            <span className="font-medium text-[slate-900] dark:text-white">
              {step === 1 ? "Business & Industry" : step === 2 ? "AI Goals" : "Workspace Ready"}
            </span>
          </div>
          <div className="w-full bg-[slate-200] dark:bg-[white/[0.08]] rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-brand-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Main Card */}
        <div className="w-full max-w-2xl bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] rounded-3xl shadow-xs p-6 sm:p-8 backdrop-blur-sm transition-colors">
          {/* STEP 1: Business Profile & Industry */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/80 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800 flex items-center justify-center mb-3.5 shadow-2xs">
                  <Building2 className="w-5 h-5" />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[slate-900] dark:text-white tracking-tight">
                  Tell us about your business
                </h2>
                <p className="text-xs sm:text-sm text-[slate-500] dark:text-[#A1A1AA] mt-1 leading-relaxed">
                  FlowPilot dynamically tailors terminology, lead scoring rules, and conversation copilot to your industry.
                </p>
              </div>

              <div className="space-y-4 text-xs">
                {/* Industry Picker Grid */}
                <div>
                  <label className="block font-bold text-[slate-900] dark:text-white mb-2">
                    Select Your Industry *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-48 overflow-y-auto pr-1">
                    {ALL_INDUSTRIES.map((ind) => {
                      const isSelected = ind.id === selectedIndustryId;
                      return (
                        <div
                          key={ind.id}
                          onClick={() => handleIndustryChange(ind.id)}
                          className={cn(
                            "p-2.5 rounded-xl border transition-all cursor-pointer flex items-center gap-2 text-left select-none",
                            isSelected
                              ? "bg-brand-50 dark:bg-brand-950/80 border-brand-500 ring-1 ring-brand-500 text-brand-700 dark:text-brand-300 font-bold"
                              : "bg-[#0C0C12] dark:bg-[#1A1A1E] border-[slate-200] dark:border-[white/[0.08]] text-[slate-900] dark:text-[#E4E4E7] hover:border-brand-400"
                          )}
                        >
                          <div
                            className={cn(
                              "w-6 h-6 rounded-md flex items-center justify-center shrink-0",
                              isSelected
                                ? "bg-brand-500 text-white"
                                : "bg-white dark:bg-[#0F0F16] text-[slate-500] dark:text-[#A1A1AA]"
                            )}
                          >
                            <IndustryIcon name={ind.iconName} className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-[11px] truncate leading-tight">{ind.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Business Name */}
                <div>
                  <label className="block font-bold text-[slate-900] dark:text-white mb-1">
                    Business / Practice Name *
                  </label>
                  <Input
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Dr. Mehta Dental Aesthetics"
                    className="bg-[#0C0C12] dark:bg-[#1A1A1E] border-[slate-200] dark:border-[white/[0.08]] text-[slate-900] dark:text-white h-10 text-xs"
                    required
                  />
                </div>

                {/* Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-[slate-900] dark:text-white mb-1">
                      Business Phone (WhatsApp)
                    </label>
                    <Input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98200 12345"
                      className="bg-[#0C0C12] dark:bg-[#1A1A1E] border-[slate-200] dark:border-[white/[0.08]] text-[slate-900] dark:text-white h-10 text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[slate-900] dark:text-white mb-1">
                      Contact Email
                    </label>
                    <Input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="contact@business.in"
                      type="email"
                      className="bg-[#0C0C12] dark:bg-[#1A1A1E] border-[slate-200] dark:border-[white/[0.08]] text-[slate-900] dark:text-white h-10 text-xs"
                    />
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block font-bold text-[slate-900] dark:text-white mb-1">
                    Location & Address
                  </label>
                  <Input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street, City, State"
                    className="bg-[#0C0C12] dark:bg-[#1A1A1E] border-[slate-200] dark:border-[white/[0.08]] text-[slate-900] dark:text-white h-10 text-xs"
                  />
                </div>

                {/* Currency & Timezone */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-[slate-900] dark:text-white mb-1">Currency</label>
                    <Input value={currency} disabled className="bg-[#0C0C12]/60 dark:bg-[#1A1A1E]/60 border-[slate-200] dark:border-[white/[0.08]] text-[slate-500] h-10 text-xs font-mono" />
                  </div>
                  <div>
                    <label className="block font-bold text-[slate-900] dark:text-white mb-1">Timezone</label>
                    <Input value={timezone} disabled className="bg-[#0C0C12]/60 dark:bg-[#1A1A1E]/60 border-[slate-200] dark:border-[white/[0.08]] text-[slate-500] h-10 text-xs font-mono" />
                  </div>
                </div>
              </div>

              {/* Next Action */}
              <div className="pt-3 flex justify-end">
                <Button
                  variant="brand"
                  size="md"
                  onClick={() => {
                    if (!businessName.trim()) {
                      toast.error("Missing Business Name", "Please enter your business name.");
                      return;
                    }
                    setStep(2);
                  }}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  className="font-bold shadow-xs text-xs px-6"
                >
                  Continue to Goals
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: Goals */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/80 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800 flex items-center justify-center mb-3.5 shadow-2xs">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[slate-900] dark:text-white tracking-tight">
                  What do you want FlowPilot to help with?
                </h2>
                <p className="text-xs sm:text-sm text-[slate-500] dark:text-[#A1A1AA] mt-1 leading-relaxed">
                  Select key operational goals for <strong>{businessName}</strong> ({activeIndustry.name}).
                </p>
              </div>

              <div className="space-y-2.5">
                {availableGoals.map((goal) => {
                  const isSelected = selectedGoals.includes(goal.id);
                  const Icon = goal.icon;

                  return (
                    <div
                      key={goal.id}
                      onClick={() => toggleGoal(goal.id)}
                      className={cn(
                        "p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between text-xs select-none",
                        isSelected
                          ? "bg-brand-50/70 dark:bg-brand-950/40 border-brand-500/80 text-[slate-900] dark:text-white shadow-2xs"
                          : "bg-[#0C0C12] dark:bg-[#1A1A1E] border-[slate-200] dark:border-[white/[0.08]] text-[slate-500] dark:text-[#A1A1AA] hover:border-brand-300"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                            isSelected
                              ? "bg-brand-500 text-white"
                              : "bg-white dark:bg-[#0F0F16] text-[slate-500] dark:text-[#A1A1AA]"
                          )}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-[slate-900] dark:text-white text-xs">{goal.label}</p>
                          <p className="text-[11px] text-[slate-500] dark:text-[#A1A1AA] mt-0.5">{goal.desc}</p>
                        </div>
                      </div>

                      <div
                        className={cn(
                          "w-5 h-5 rounded-md flex items-center justify-center border transition-all",
                          isSelected
                            ? "bg-brand-500 border-brand-500 text-white"
                            : "border-[slate-200] dark:border-[white/[0.08]] bg-white dark:bg-[#0F0F16]"
                        )}
                      >
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setStep(1)}
                  leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                  className="text-xs text-[slate-500] hover:text-[slate-900] dark:hover:text-white"
                >
                  Back
                </Button>
                <Button
                  variant="brand"
                  size="md"
                  onClick={() => setStep(3)}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  className="font-bold shadow-xs text-xs px-6"
                >
                  Initialize Workspace
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: Workspace Ready */}
          {step === 3 && (
            <div className="space-y-6 text-center py-4 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center mx-auto shadow-xs ring-4 ring-emerald-500/10">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950 px-2.5 py-1 rounded-full border border-brand-200 dark:border-brand-800">
                  <IndustryIcon name={activeIndustry.iconName} className="w-3 h-3" />
                  {activeIndustry.name.toUpperCase()} READY
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[slate-900] dark:text-white tracking-tight">
                  Your AI Workspace is Ready!
                </h2>
                <p className="text-xs sm:text-sm text-[slate-500] dark:text-[#A1A1AA] max-w-md mx-auto leading-relaxed">
                  We have configured <strong>{businessName}</strong> with {activeIndustry.name} pricing, AI safety guardrails, and loaded realistic conversation datasets.
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#0C0C12] dark:bg-[#1A1A1E] border border-[slate-200] dark:border-[white/[0.08]] text-left text-xs space-y-2.5 max-w-md mx-auto">
                <div className="flex items-center gap-2.5 text-[slate-900] dark:text-white font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Multi-factor AI lead scoring activated for {terminology.customerPluralLower}</span>
                </div>
                <div className="flex items-center gap-2.5 text-[slate-900] dark:text-white font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{terminology.guardrailBadge} guardrails enforced</span>
                </div>
                <div className="flex items-center gap-2.5 text-[slate-900] dark:text-white font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Revenue recovery queue ready ({activeIndustry.heroStats.revenueSubtext})</span>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  variant="brand"
                  size="lg"
                  onClick={handleFinish}
                  className="w-full font-bold shadow-xs text-sm h-11"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Enter FlowPilot Workspace
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 px-6 border-t border-[slate-200] dark:border-[white/[0.08]] text-center text-xs text-[slate-500] dark:text-[#71717A]">
        FlowPilot AI Operations Platform • Secure & Compliant
      </footer>
    </div>
  );
}
