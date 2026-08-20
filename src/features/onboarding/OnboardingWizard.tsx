import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
} from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { useDataStore } from '@/stores/useDataStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useToast } from '@/components/feedback/ToastContext';
import confetti from 'canvas-confetti';

export function OnboardingWizard() {
  const navigate = useNavigate();
  const { completeOnboarding, user } = useAuthStore();
  const { updateOrganization } = useDataStore();
  const toast = useToast();

  const [step, setStep] = useState<number>(1);

  // Step 1: Business Details
  const [clinicName, setClinicName] = useState('Dr. Sharma Aesthetic Dental Care');
  const [industry, setIndustry] = useState('dental');
  const [phone, setPhone] = useState('+91 98200 88776');
  const [email, setEmail] = useState(user?.email || 'contact@sharmadental.in');
  const [address, setAddress] = useState('Indiranagar, 100 Feet Road, Bengaluru, Karnataka');
  const [currency, setCurrency] = useState('INR (₹)');
  const [timezone, setTimezone] = useState('Asia/Kolkata (IST)');

  // Step 2: Selected Goals
  const availableGoals = [
    { id: 'leads', label: 'Capture & score more dental leads', desc: 'Identify high-intent patients ready for treatment', icon: Flame },
    { id: 'followups', label: 'Automate high-converting follow-ups', desc: 'Never lose a patient inquiry to competitor clinics', icon: Clock },
    { id: 'appointments', label: 'Fill open chair slots & calendar', desc: 'Convert WhatsApp chats directly into booked appointments', icon: Calendar },
    { id: 'repetitive', label: 'Handle repetitive patient pricing questions', desc: 'AI drafted answers on whitening, aligners, and root canals', icon: MessageSquare },
    { id: 'revenue', label: 'Quantify & recover lost clinic revenue', desc: 'Track abandoned quotes and at-risk opportunities', icon: TrendingUp },
  ];
  const [selectedGoals, setSelectedGoals] = useState<string[]>(['leads', 'followups', 'revenue']);

  const toggleGoal = (id: string) => {
    setSelectedGoals((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
  };

  const handleFinish = () => {
    // Trigger confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }

    updateOrganization({
      name: clinicName,
      phone,
      email,
      address,
    });

    completeOnboarding({
      clinicName,
      industry,
      phone,
      email,
      address,
      goals: selectedGoals,
    });

    toast.success('AI Workspace Initialized!', 'Welcome to FlowPilot. Your demo dataset and AI copilot are ready.');
    navigate('/app/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 sm:p-6">
      {/* Progress header */}
      <div className="w-full max-w-xl mb-6">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
          <span className="font-semibold text-brand-400 uppercase tracking-wider">
            FlowPilot Setup • Step {step} of 3
          </span>
          <span>{step === 1 ? 'Clinic Details' : step === 2 ? 'AI Goals' : 'Workspace Ready'}</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-brand-500 h-full rounded-full transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-xl bg-slate-800/90 border border-slate-700/80 rounded-2xl shadow-modal p-6 sm:p-8 backdrop-blur-sm">
        {/* STEP 1: Clinic Profile */}
        {step === 1 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div>
              <div className="w-10 h-10 rounded-xl bg-brand-600/20 text-brand-400 border border-brand-500/30 flex items-center justify-center mb-3">
                <Building2 className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-white">Tell us about your dental practice</h2>
              <p className="text-xs text-slate-400 mt-1">
                FlowPilot customizes AI lead scoring and treatment intelligence to your clinic profile.
              </p>
            </div>

            <div className="space-y-3.5 text-xs">
              <div>
                <label className="block font-medium text-slate-300 mb-1">Clinic / Business Name *</label>
                <Input
                  value={clinicName}
                  onChange={(e) => setClinicName(e.target.value)}
                  placeholder="e.g. Dr. Mehta Dental Aesthetics"
                  className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-300 mb-1">Clinic Phone (WhatsApp)</label>
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98200 12345"
                    className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-300 mb-1">Clinic Email</label>
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="clinic@example.com"
                    type="email"
                    className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-300 mb-1">Clinic Address & City</label>
                <Input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street, City, State"
                  className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-300 mb-1">Currency</label>
                  <Input value={currency} disabled className="bg-slate-900/60 border-slate-700 text-slate-400" />
                </div>
                <div>
                  <label className="block font-medium text-slate-300 mb-1">Timezone</label>
                  <Input value={timezone} disabled className="bg-slate-900/60 border-slate-700 text-slate-400" />
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <Button
                variant="brand"
                size="md"
                onClick={() => {
                  if (!clinicName.trim()) {
                    toast.error('Please enter your clinic name');
                    return;
                  }
                  setStep(2);
                }}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Continue to Goals
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2: Goals */}
        {step === 2 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div>
              <div className="w-10 h-10 rounded-xl bg-brand-600/20 text-brand-400 border border-brand-500/30 flex items-center justify-center mb-3">
                <Sparkles className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-white">What do you want FlowPilot to help with?</h2>
              <p className="text-xs text-slate-400 mt-1">
                Select key operational goals to prioritize in your dashboard and AI copilot.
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
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between text-xs ${
                      isSelected
                        ? 'bg-brand-900/40 border-brand-500/60 text-white'
                        : 'bg-slate-900/50 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          isSelected ? 'bg-brand-600 text-white' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-100">{goal.label}</p>
                        <p className="text-[11px] text-slate-400">{goal.desc}</p>
                      </div>
                    </div>

                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                        isSelected
                          ? 'bg-brand-600 border-brand-500 text-white'
                          : 'border-slate-600 bg-slate-800'
                      }`}
                    >
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setStep(1)}
                leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                className="text-slate-400 hover:text-white"
              >
                Back
              </Button>
              <Button
                variant="brand"
                size="md"
                onClick={() => setStep(3)}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Initialize Workspace
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: Workspace Ready */}
        {step === 3 && (
          <div className="space-y-6 text-center py-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-lg ring-4 ring-emerald-500/10">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-white tracking-tight">Your AI Workspace is Ready!</h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                We've configured <strong>{clinicName}</strong> with dental treatment pricing, AI safety guardrails, and loaded 30 realistic Indian patient leads.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-700 text-left text-xs space-y-2 max-w-md mx-auto">
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>Multi-factor AI lead scoring activated</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>Dental medical safety & non-diagnostic guardrail enforced</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>Revenue recovery queue ready (₹72,000 at risk)</span>
              </div>
            </div>

            <div className="pt-2">
              <Button
                variant="brand"
                size="lg"
                onClick={handleFinish}
                className="w-full font-semibold shadow-lg"
              >
                Enter FlowPilot Dashboard
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
