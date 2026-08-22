import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Sparkles,
  SlidersHorizontal,
  PhoneCall,
  Menu,
  CheckCircle2,
  Command,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
import { useCommandPalette } from "@/components/common/CommandPalette";
import { IndustryIcon } from "@/components/common/IndustryIcon";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { Button } from "@/components/ui/button";

interface TopbarProps {
  onToggleMobileMenu?: () => void;
  onOpenAskAi?: () => void;
}

export function Topbar({ onToggleMobileMenu, onOpenAskAi }: TopbarProps) {
  const { industry, organization } = useDataStore();
  const { setOpen: setOpenCommandPalette } = useCommandPalette();
  const navigate = useNavigate();

  return (
    <header className="h-14 border-b border-slate-200 dark:border-white/[0.08] bg-white/80 dark:bg-[#0C0C12]/80 backdrop-blur-xl px-4 lg:px-8 flex items-center justify-between select-none shrink-0 transition-colors z-20">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileMenu}
          className="md:hidden p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-white/[0.08]"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-500/20 to-indigo-500/10 border border-brand-500/20 flex items-center justify-center text-brand-500 shadow-2xs">
            <IndustryIcon iconName={industry.iconName} className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xs font-bold text-slate-900 dark:text-white tracking-tight">{organization.name}</h1>
              <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-brand-500 bg-brand-500/10 px-2 py-0.2 rounded-full border border-brand-500/20 hidden sm:inline">
                {industry.name}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>AI Operations Cockpit Active</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        {/* Quick Action Search */}
        <button
          onClick={() => setOpenCommandPalette(true)}
          className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/[0.08] text-xs font-medium transition-all hover:border-brand-500/30"
        >
          <Search className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-xs">Quick search...</span>
          <span className="text-[10px] font-mono bg-white dark:bg-black/50 px-1.5 py-0.5 rounded border border-slate-200 dark:border-white/10 shadow-2xs">⌘K</span>
        </button>

        {/* Theme Toggle Button */}
        <ThemeToggle variant="icon" />

        {/* AI Co-pilot Trigger Button */}
        <Button
          variant="glow"
          size="sm"
          onClick={onOpenAskAi}
          leftIcon={<Sparkles className="w-3.5 h-3.5 animate-pulse" />}
          className="h-8 text-xs font-bold px-3.5 shadow-glow"
        >
          <span>Ask Copilot</span>
          <span className="text-[9px] font-mono opacity-80 ml-1 hidden md:inline">⌘J</span>
        </Button>
      </div>
    </header>
  );
}
