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
} from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/feedback/ToastContext';

export function SignupPage() {
  const navigate = useNavigate();
  const { signup, enableDemoMode } = useAuthStore();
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
      toast.success('Account Created', 'Let’s configure your workspace.');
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
    <div className="min-h-screen bg-[#08080C] text-slate-100 flex flex-col justify-between selection:bg-brand-500 selection:text-white relative overflow-hidden font-sans antialiased">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-brand-600/20 via-indigo-600/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-500/15 via-blue-500/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Top Navigation */}
      <header className="px-6 sm:px-12 py-4 flex items-center justify-between border-b border-white/[0.08] bg-[#08080C]/80 backdrop-blur-xl sticky top-0 z-30">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-glow group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-black text-white tracking-tight">FlowPilot</span>
            <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20">
              AI OS
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3 text-xs">
          <ThemeToggle variant="icon" />
          <span className="text-slate-400 hidden sm:inline">Already registered?</span>
          <Link to="/login">
            <Button variant="outline" size="sm" className="font-bold text-xs bg-white/5 border-white/10 text-white hover:bg-white/10">
              Sign In
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8 lg:p-12 z-10">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Left Column: Modern Registration Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#0F0F16]/95 border border-white/[0.08] rounded-3xl p-6 sm:p-10 shadow-float backdrop-blur-2xl relative">
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-[10px] font-mono font-bold mb-3">
                  <Zap className="w-3.5 h-3.5 text-brand-400" />
                  <span>14-Day Full Access Trial • No Card Required</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Start recovering lost leads
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
                  Automate inquiry triage, prioritize high-value bookings, and convert missed revenue.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block font-bold text-slate-200 mb-1">Your Full Name</label>
                    <Input
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Dr. Sameer Mehta"
                      leftIcon={<User className="w-4 h-4 text-slate-500" />}
                      className="bg-black/30 border-white/10 text-white placeholder:text-slate-600 focus:border-brand-500 h-10 text-xs rounded-xl"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-200 mb-1">Practice / Business Name</label>
                    <Input
                      value={clinicName}
                      onChange={(e) => setClinicName(e.target.value)}
                      placeholder="Mehta Dental & Aesthetics"
                      leftIcon={<Building2 className="w-4 h-4 text-slate-500" />}
                      className="bg-black/30 border-white/10 text-white placeholder:text-slate-600 focus:border-brand-500 h-10 text-xs rounded-xl"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-200 mb-1">Practice Specialization</label>
                  <select
                    value={practiceType}
                    onChange={(e) => setPracticeType(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-black/30 border border-white/10 text-white text-xs focus:outline-none focus:border-brand-500"
                  >
                    <option value="dental" className="bg-[#0F0F16] text-white">Dental & Orthodontics (High-ticket Veneers, Implants)</option>
                    <option value="dermatology" className="bg-[#0F0F16] text-white">Dermatology & Aesthetics (Botox, Laser, Hydrafacials)</option>
                    <option value="realestate" className="bg-[#0F0F16] text-white">Real Estate & Luxury Properties</option>
                    <option value="education" className="bg-[#0F0F16] text-white">Higher Education & EdTech Admissions</option>
                    <option value="legal" className="bg-[#0F0F16] text-white">Legal & Corporate Advisory</option>
                    <option value="other" className="bg-[#0F0F16] text-white">Other Premium Client Service</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block font-bold text-slate-200 mb-1">Work Email</label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="dr.sameer@clinic.com"
                      leftIcon={<Mail className="w-4 h-4 text-slate-500" />}
                      className="bg-black/30 border-white/10 text-white placeholder:text-slate-600 focus:border-brand-500 h-10 text-xs rounded-xl"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-200 mb-1">Choose Password</label>
                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      leftIcon={<Lock className="w-4 h-4 text-slate-500" />}
                      className="bg-black/30 border-white/10 text-white placeholder:text-slate-600 focus:border-brand-500 h-10 text-xs rounded-xl"
                      required
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="brand"
                    size="md"
                    isLoading={isLoading}
                    className="w-full font-black shadow-glow h-11 text-xs sm:text-sm tracking-wide"
                  >
                    Create Workspace & Start 14-Day Trial →
                  </Button>
                </div>

                <div className="pt-1 text-center">
                  <span className="text-[11px] text-slate-400">or explore immediately: </span>
                  <button
                    type="button"
                    onClick={handleLaunchDemo}
                    className="text-[11px] font-bold text-brand-400 hover:text-brand-300 underline ml-1"
                  >
                    Launch Interactive Demo (No signup needed)
                  </button>
                </div>
              </form>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5 font-medium text-emerald-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Medical ethics guardrails active
                </span>
                <span>Cancel anytime in 1-click</span>
              </div>
            </div>
          </div>

          {/* Right Column: Value Showcase Card (5 cols - visible on lg) */}
          <div className="lg:col-span-5 space-y-5 hidden lg:block">
            {/* Feature Showcase Card */}
            <div className="p-7 rounded-3xl bg-[#0F0F16]/95 border border-white/[0.08] shadow-float space-y-4 relative">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20 shadow-glowEmerald">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono">
                  +₹1,18,500 Recovered
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-white">Never let high-ticket inquiries drop</h3>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  FlowPilot detects cosmetic and surgical inquiries (veneers, root canals, aligners), scores intent, and drafts doctor-approved follow-ups.
                </p>
              </div>

              {/* Dynamic Simulated Patient Record */}
              <div className="p-3.5 rounded-2xl bg-black/40 border border-white/[0.08] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center text-xs shadow-glow">
                    R
                  </div>
                  <div>
                    <span className="font-bold text-white block">Rahul Shah</span>
                    <span className="text-[11px] text-slate-400">Laser Whitening • Saturday Slot</span>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-lg border border-rose-500/30 font-mono">
                  🔥 87 Score
                </span>
              </div>
            </div>

            {/* Testimonial Box */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-brand-600/10 via-[#0F0F16] to-indigo-600/10 border border-brand-500/20 shadow-card space-y-2.5">
              <div className="flex items-center gap-1 text-amber-400 text-sm">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              </div>
              <p className="text-xs text-slate-300 italic leading-relaxed">
                "FlowPilot helped our 4-chair clinic rescue over ₹85,000 in missed inquiries in the first 30 days without adding any front-desk burden."
              </p>
              <div className="pt-1 flex items-center gap-2 text-xs">
                <span className="font-bold text-white">Dr. Sameer Mehta, BDS, MDS</span>
                <span className="text-slate-400">• Aesthetic Dental Care</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 sm:px-12 py-5 text-center text-xs text-slate-500 border-t border-white/[0.08] bg-[#08080C]/80">
        © 2026 FlowPilot Inc. Practice intelligence secured with Supabase PostgreSQL Row Level Security.
      </footer>
    </div>
  );
}
