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
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
import { useCommandPalette } from "@/components/common/CommandPalette";
import { IndustryIcon } from "@/components/common/IndustryIcon";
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
    <header className="h-14 border-b border-[#E7E7E3] dark:border-[#27272A] bg-white dark:bg-[#111114] px-4 lg:px-8 flex items-center justify-between select-none shrink-0 transition-colors">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileMenu}
          className="md:hidden p-1 text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white rounded-lg"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A] flex items-center justify-center">
            <IndustryIcon iconName={industry.iconName} className="w-3.5 h-3.5 text-brand-500" />
          </div>
          <div>
            <h1 className="text-xs font-bold text-[#0B0B0F] dark:text-white">{organization.name}</h1>
            <span className="text-[10px] text-[#6B6B73] block">{industry.name} Workspace</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setOpenCommandPalette(true)}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#6B6B73] hover:text-[#0B0B0F] dark:hover:text-white border border-[#E7E7E3] dark:border-[#27272A] text-xs font-medium transition-colors"
        >
          <Search className="w-3.5 h-3.5" />
          <span>Quick actions & search</span>
          <span className="text-[10px] font-mono bg-white dark:bg-[#111114] px-1 py-0.2 rounded border border-[#E7E7E3] dark:border-[#27272A]">⌘K</span>
        </button>

        <Button
          variant="outline"
          size="sm"
          onClick={onOpenAskAi}
          leftIcon={<Sparkles className="w-3.5 h-3.5 text-brand-500" />}
          className="h-8 text-xs font-bold border-brand-200 dark:border-brand-800 bg-brand-50/50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300"
        >
          <span>Ask AI</span>
          <span className="text-[9px] font-mono opacity-60 ml-1 hidden sm:inline">⌘J</span>
        </Button>
      </div>
    </header>
  );
}
