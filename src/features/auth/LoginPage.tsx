import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Lock, Mail, PlayCircle, Sun, Moon } from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { useThemeStore } from '@/stores/useThemeStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/feedback/ToastContext';

export function LoginPage() {
  const navigate = useNavigate();
  const { login, enableDemoMode } = useAuthStore();
  const { isDark, toggleTheme } = useThemeStore();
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
    <div className="min-h-screen bg-[#F7F7F5] dark:bg-[#09090B] text-[#0B0B0F] dark:text-[#F4F4F5] flex flex-col justify-between selection:bg-[#0B0B0F] selection:text-white dark:selection:bg-white dark:selection:text-[#09090B] relative overflow-hidden transition-colors duration-200">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-gradient-to-bl from-indigo-50 via-purple-50/60 to-transparent dark:from-indigo-950/20 dark:via-purple-950/10 dark:to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-50/70 via-blue-50/40 to-transparent dark:from-emerald-950/15 dark:via-blue-950/10 dark:to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Header */}
      <header className="px-6 sm:px-12 py-4 flex items-center justify-between border-b border-[#E7E7E3] dark:border-[#27272A] bg-white/80 dark:bg-[#09090B]/80 backdrop-blur-md sticky top-0 z-30 transition-colors">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-[#0B0B0F] dark:bg-white flex items-center justify-center text-white dark:text-[#0B0B0F] shadow-xs group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="text-lg font-bold text-[#0B0B0F] dark:text-white tracking-tight">FlowPilot</span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white rounded-lg hover:bg-[#EFEFEA] dark:hover:bg-[#1A1A1E] transition-colors"
            title="Toggle theme"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <Link to="/signup">
            <Button variant="outline" size="sm" className="font-semibold text-xs border-[#E7E7E3] dark:border-[#27272A]">
              Start Free Trial →
            </Button>
          </Link>
        </div>
      </header>

      {/* Center Auth Card */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 z-10 my-8 sm:my-12">
        <div className="w-full max-w-md bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] rounded-3xl p-6 sm:p-10 shadow-xl dark:shadow-2xl dark:shadow-black/60 relative transition-colors">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight">
                Sign in to your practice
              </h2>
              <p className="text-xs sm:text-sm text-[#6B6B73] dark:text-[#A1A1AA] mt-1.5">
                Access your real-time patient inbox, priority scoring, and revenue recovery queue.
              </p>
            </div>

            {/* Instant Demo Quick Launcher */}
            <div className="p-4 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 flex items-center justify-between gap-3 transition-colors">
              <div>
                <p className="text-xs font-bold text-indigo-950 dark:text-indigo-200">Explore Live Demo</p>
                <p className="text-[11px] text-indigo-700 dark:text-indigo-400">Preloaded with 30 dental leads & ₹72k pipeline.</p>
              </div>
              <Button
                variant="brand"
                size="sm"
                onClick={handleExploreDemo}
                leftIcon={<PlayCircle className="w-3.5 h-3.5" />}
                className="text-xs shrink-0 font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs"
              >
                Launch Demo
              </Button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#0B0B0F] dark:text-[#E4E4E7] mb-1">Email Address</label>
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
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-[#0B0B0F] dark:text-[#E4E4E7]">Password</label>
                  <a href="#" className="text-[11px] text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-semibold">
                    Forgot password?
                  </a>
                </div>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  leftIcon={<Lock className="w-4 h-4 text-[#6B6B73] dark:text-[#A1A1AA]" />}
                  className="bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A] text-[#0B0B0F] dark:text-white focus:bg-white dark:focus:bg-[#16161A] h-10 text-xs"
                  required
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="brand"
                  size="md"
                  isLoading={isLoading}
                  className="w-full font-bold shadow-lg shadow-indigo-500/25 h-11 text-sm bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white"
                >
                  Sign In to FlowPilot
                </Button>
              </div>
            </form>

            <div className="pt-4 border-t border-[#E7E7E3] dark:border-[#27272A] text-center text-xs text-[#6B6B73] dark:text-[#A1A1AA]">
              Don't have an account?{' '}
              <Link to="/signup" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-bold">
                Start 14-day free trial
              </Link>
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
