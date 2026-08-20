import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Lock,
  Mail,
  User,
  ShieldCheck,
  Building2,
  PlayCircle,
  TrendingUp,
  Star,
  Zap,
  Sun,
  Moon,
} from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { useThemeStore } from '@/stores/useThemeStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/feedback/ToastContext';

export function SignupPage() {
  const navigate = useNavigate();
  const { signup, enableDemoMode } = useAuthStore();
  const { isDark, toggleTheme } = useThemeStore();
  const toast = useToast();

  const [fullName, setFullName] = useState('');
  const [clinicName, setClinicName] = useState('');
  const [practiceType, setPracticeType] = useState('dental');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      toast.error('Missing fields', 'Please fill in all required fields.');
      return;
    }
    setIsLoading(true);
    try {
      await signup(email, password, fullName);
      toast.success('Account Created', 'Let’s configure your clinic.');
      navigate('/onboarding');
    } catch {
      toast.error('Signup Failed', 'Could not create account.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLaunchDemo = () => {
    enableDemoMode();
    toast.info('Demo Mode Active', 'Logged into Dr. Mehta Aesthetic Dental practice.');
    navigate('/app/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] dark:bg-[#09090B] text-[#0B0B0F] dark:text-[#F4F4F5] flex flex-col justify-between selection:bg-[#0B0B0F] selection:text-white dark:selection:bg-white dark:selection:text-[#09090B] relative overflow-hidden transition-colors duration-200">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-gradient-to-bl from-indigo-50 via-purple-50/60 to-transparent dark:from-indigo-950/20 dark:via-purple-950/10 dark:to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-50/70 via-blue-50/40 to-transparent dark:from-emerald-950/15 dark:via-blue-950/10 dark:to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Top Navigation */}
      <header className="px-6 sm:px-12 py-4 flex items-center justify-between border-b border-[#E7E7E3] dark:border-[#27272A] bg-white/80 dark:bg-[#09090B]/80 backdrop-blur-md sticky top-0 z-30 transition-colors">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-[#0B0B0F] dark:bg-white flex items-center justify-center text-white dark:text-[#0B0B0F] shadow-xs group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-lg font-bold text-[#0B0B0F] dark:text-white tracking-tight">FlowPilot</span>
            <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800">
              SaaS
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3 text-xs">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white rounded-lg hover:bg-[#EFEFEA] dark:hover:bg-[#1A1A1E] transition-colors"
            title="Toggle theme"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <span className="text-[#6B6B73] dark:text-[#A1A1AA] hidden sm:inline">Already registered?</span>
          <Link to="/login">
            <Button variant="outline" size="sm" className="font-semibold text-xs border-[#E7E7E3] dark:border-[#27272A]">
              Sign In
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8 lg:p-12 z-10">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Left Column: Modern Registration Form (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] rounded-3xl p-6 sm:p-10 shadow-xl dark:shadow-2xl dark:shadow-black/60 relative transition-colors">
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold mb-3">
                  <Zap className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>14-Day Full Access Trial • No Card Required</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight">
                  Start recovering lost clinic leads
                </h1>
                <p className="text-xs sm:text-sm text-[#6B6B73] dark:text-[#A1A1AA] mt-1.5">
                  Automate patient inquiry triage, prioritize high-value treatments, and book more chair visits.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block font-semibold text-[#0B0B0F] dark:text-[#E4E4E7] mb-1">Doctor / Practice Manager *</label>
                    <Input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Dr. Sameer Mehta"
                      leftIcon={<User className="w-4 h-4 text-[#6B6B73] dark:text-[#A1A1AA]" />}
                      className="bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A] text-[#0B0B0F] dark:text-white focus:bg-white dark:focus:bg-[#16161A] h-10 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-[#0B0B0F] dark:text-[#E4E4E7] mb-1">Clinic / Practice Name</label>
                    <Input
                      type="text"
                      value={clinicName}
                      onChange={(e) => setClinicName(e.target.value)}
                      placeholder="Mehta Aesthetic Dental"
                      leftIcon={<Building2 className="w-4 h-4 text-[#6B6B73] dark:text-[#A1A1AA]" />}
                      className="bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A] text-[#0B0B0F] dark:text-white focus:bg-white dark:focus:bg-[#16161A] h-10 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block font-semibold text-[#0B0B0F] dark:text-[#E4E4E7] mb-1">Work Email Address *</label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="dr.mehta@clinic.com"
                      leftIcon={<Mail className="w-4 h-4 text-[#6B6B73] dark:text-[#A1A1AA]" />}
                      className="bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A] text-[#0B0B0F] dark:text-white focus:bg-white dark:focus:bg-[#16161A] h-10 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-[#0B0B0F] dark:text-[#E4E4E7] mb-1">Practice Specialty</label>
                    <select
                      value={practiceType}
                      onChange={(e) => setPracticeType(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A] text-[#0B0B0F] dark:text-white text-xs focus:outline-none focus:bg-white dark:focus:bg-[#16161A] focus:border-brand-500 cursor-pointer font-medium transition-colors"
                    >
                      <option value="dental">🦷 Dental Clinic & Orthodontics</option>
                      <option value="salon">💇‍♀️ Aesthetic Salon & MedSpa</option>
                      <option value="gym">🏋️ Premium Fitness Center</option>
                      <option value="other">🏥 Other Healthcare & SMB</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#0B0B0F] dark:text-[#E4E4E7] mb-1">Create Password *</label>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    leftIcon={<Lock className="w-4 h-4 text-[#6B6B73] dark:text-[#A1A1AA]" />}
                    className="bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A] text-[#0B0B0F] dark:text-white focus:bg-white dark:focus:bg-[#16161A] h-10 text-xs"
                    required
                  />
                </div>

                <div className="pt-2 space-y-3">
                  <Button
                    type="submit"
                    variant="brand"
                    size="md"
                    isLoading={isLoading}
                    className="w-full font-bold shadow-lg shadow-indigo-500/25 h-11 text-sm bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white"
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Create Free Clinic Account
                  </Button>

                  {/* Instant Demo Launcher */}
                  <button
                    type="button"
                    onClick={handleLaunchDemo}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#EFEFEA] hover:bg-[#E5E5DE] dark:bg-[#1A1A1E] dark:hover:bg-[#27272A] text-[#0B0B0F] dark:text-white font-semibold text-xs transition-colors border border-[#E7E7E3] dark:border-[#27272A]"
                  >
                    <PlayCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>Or Explore Instant Live Demo with 30 Dental Patients</span>
                  </button>
                </div>
              </form>

              <div className="pt-4 border-t border-[#E7E7E3] dark:border-[#27272A] flex items-center justify-between text-[11px] text-[#6B6B73] dark:text-[#A1A1AA]">
                <span className="flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Medical ethics guardrails active
                </span>
                <span>Cancel anytime in 1-click</span>
              </div>
            </div>
          </div>

          {/* Right Column: Value Showcase Card (5 cols - visible on lg) */}
          <div className="lg:col-span-5 space-y-5 hidden lg:block">
            {/* Feature Showcase Card */}
            <div className="p-7 rounded-3xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xl dark:shadow-2xl space-y-4 relative transition-colors">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-100 dark:border-emerald-900 shadow-xs">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  +₹1,18,500 Recovered
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-[#0B0B0F] dark:text-white">Never let high-ticket inquiries drop</h3>
                <p className="text-xs text-[#6B6B73] dark:text-[#A1A1AA] mt-1.5 leading-relaxed">
                  FlowPilot detects cosmetic and surgical inquiries (veneers, root canals, aligners), scores intent, and drafts doctor-approved follow-ups.
                </p>
              </div>

              {/* Dynamic Simulated Patient Record */}
              <div className="p-3.5 rounded-2xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A] flex items-center justify-between text-xs transition-colors">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs shadow-xs">
                    R
                  </div>
                  <div>
                    <span className="font-bold text-[#0B0B0F] dark:text-white block">Rahul Shah</span>
                    <span className="text-[11px] text-[#6B6B73] dark:text-[#A1A1AA]">Laser Whitening • Saturday Slot</span>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/60 px-2 py-0.5 rounded-lg border border-red-200 dark:border-red-900/50">
                  🔥 87 Score
                </span>
              </div>
            </div>

            {/* Testimonial Box */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-50/80 via-white to-purple-50/50 dark:from-indigo-950/30 dark:via-[#141418] dark:to-purple-950/20 border border-indigo-100 dark:border-indigo-900/40 shadow-md space-y-2.5 transition-colors">
              <div className="flex items-center gap-1 text-amber-500 text-sm">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              </div>
              <p className="text-xs text-[#0B0B0F] dark:text-[#D4D4D8] italic leading-relaxed">
                "FlowPilot helped our 4-chair clinic rescue over ₹85,000 in missed inquiries in the first 30 days without adding any front-desk burden."
              </p>
              <div className="pt-1 flex items-center gap-2 text-xs">
                <span className="font-bold text-[#0B0B0F] dark:text-white">Dr. Sameer Mehta, BDS, MDS</span>
                <span className="text-[#6B6B73] dark:text-[#A1A1AA]">• Aesthetic Dental Care</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 sm:px-12 py-5 text-center text-xs text-[#6B6B73] dark:text-[#A1A1AA] border-t border-[#E7E7E3] dark:border-[#27272A] bg-white dark:bg-[#09090B] transition-colors">
        © 2026 FlowPilot Inc. Practice intelligence secured with Supabase PostgreSQL Row Level Security.
      </footer>
    </div>
  );
}
