import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Lock, Mail, PlayCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { useThemeStore } from '@/stores/useThemeStore';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/feedback/ToastContext';

export function LoginPage() {
  const navigate = useNavigate();
  const { login, enableDemoMode } = useAuthStore();
  const toast = useToast();

  const [email, setEmail] = useState('dr.mehta@aestheticsdental.in');
  const [password, setPassword] = useState('flowpilot123');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(email, password);
      toast.success('Welcome back!', 'Logged into FlowPilot.');
      navigate('/app/dashboard');
    } catch {
      toast.error('Login Failed', 'Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExploreDemo = () => {
    enableDemoMode();
    toast.info('Demo Mode Activated', 'Exploring Dr. Mehta Dental Aesthetics with 30 realistic patient leads.');
    navigate('/app/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#08080C] text-slate-100 flex flex-col justify-between selection:bg-brand-500 selection:text-white relative overflow-hidden font-sans antialiased">
      {/* Ambient background glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-bl from-brand-600/20 via-indigo-600/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-500/15 via-blue-500/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Header */}
      <header className="px-6 sm:px-12 py-4 flex items-center justify-between border-b border-white/[0.08] bg-[#08080C]/80 backdrop-blur-xl sticky top-0 z-30">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-glow group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="text-lg font-black text-white tracking-tight">FlowPilot</span>
        </Link>

        <div className="flex items-center gap-3">
          <ThemeToggle variant="icon" />
          <Link to="/signup">
            <Button variant="outline" size="sm" className="font-bold text-xs bg-white/5 border-white/10 text-white hover:bg-white/10">
              Start Free Trial →
            </Button>
          </Link>
        </div>
      </header>

      {/* Center Auth Card */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 z-10 my-8 sm:my-12">
        <div className="w-full max-w-md bg-[#0F0F16]/95 border border-white/[0.08] rounded-3xl p-6 sm:p-10 shadow-float backdrop-blur-2xl relative">
          <div className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-[10px] font-mono font-bold mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Enterprise Grade Security</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Sign in to your practice
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
                Access your real-time patient inbox, priority scoring, and revenue recovery queue.
              </p>
            </div>

            {/* Instant Demo Quick Launcher */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-brand-600/20 via-indigo-600/10 to-brand-600/5 border border-brand-500/30 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-white">Explore Instant Demo</p>
                <p className="text-[11px] text-slate-400">Preloaded with 30 leads & ₹72,000 revenue pipeline.</p>
              </div>
              <Button
                variant="glow"
                size="sm"
                onClick={handleExploreDemo}
                leftIcon={<PlayCircle className="w-3.5 h-3.5" />}
                className="text-xs shrink-0 font-bold shadow-glow"
              >
                Launch Demo
              </Button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-200 mb-1.5">Email Address</label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="dr.mehta@clinic.com"
                  leftIcon={<Mail className="w-4 h-4 text-slate-500" />}
                  className="bg-black/30 border-white/10 text-white placeholder:text-slate-600 focus:border-brand-500 h-10 text-xs rounded-xl"
                  required
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="font-bold text-slate-200">Password</label>
                  <a href="#" className="text-[11px] text-brand-400 hover:text-brand-300 font-semibold">
                    Forgot password?
                  </a>
                </div>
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

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="glow"
                  size="md"
                  isLoading={isLoading}
                  className="w-full font-black shadow-glow h-11 text-xs sm:text-sm tracking-wide"
                >
                  Sign In to FlowPilot →
                </Button>
              </div>
            </form>

            <div className="pt-4 border-t border-white/[0.08] text-center text-xs text-slate-400">
              Don't have an account?{' '}
              <Link to="/signup" className="text-brand-400 hover:text-brand-300 font-bold">
                Start 14-day free trial
              </Link>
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
