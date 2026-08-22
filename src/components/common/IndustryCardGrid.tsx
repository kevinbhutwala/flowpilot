import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { ALL_INDUSTRIES } from "@/config/industries";
import { IndustryIcon } from "@/components/common/IndustryIcon";
import { cn } from "@/lib/utils";
import type { IndustryConfig } from "@/types/industry";

interface IndustryCardGridProps {
  currentIndustryId?: string;
  onSelectIndustry: (industry: IndustryConfig) => void;
  className?: string;
}

export function IndustryCardGrid({
  currentIndustryId,
  onSelectIndustry,
  className,
}: IndustryCardGridProps) {
  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4", className)}>
      {ALL_INDUSTRIES.map((ind) => {
        const isSelected = ind.id === currentIndustryId;

        return (
          <div
            key={ind.id}
            onClick={() => onSelectIndustry(ind)}
            className={cn(
              "group relative p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between select-none text-left",
              isSelected
                ? "bg-white dark:bg-[#1A1A1E] border-brand-500 ring-2 ring-brand-500/20 shadow-md"
                : "bg-white dark:bg-[#0F0F16] border-[slate-200] dark:border-[white/[0.08]] hover:border-brand-300 dark:hover:border-brand-700/60 hover:shadow-xs"
            )}
          >
            <div>
              {/* Header Icon & Active Indicator */}
              <div className="flex items-center justify-between mb-3.5">
                <div
                  className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                    isSelected
                      ? "bg-brand-500 text-white shadow-xs"
                      : "bg-[#0C0C12] dark:bg-[#1A1A1E] text-[slate-900] dark:text-white group-hover:bg-brand-50 dark:group-hover:bg-brand-950/60 group-hover:text-brand-600 dark:group-hover:text-brand-400"
                  )}
                >
                  <IndustryIcon name={ind.iconName} className="w-5 h-5" />
                </div>

                {isSelected && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-950/60 px-2 py-0.5 rounded-full border border-brand-200 dark:border-brand-800">
                    <Check className="w-3 h-3" />
                    Active Demo
                  </span>
                )}
              </div>

              {/* Title & Tagline */}
              <h3 className="text-sm font-bold text-[slate-900] dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                {ind.name}
              </h3>
              <p className="text-xs text-[slate-500] dark:text-[#A1A1AA] mt-1.5 leading-relaxed">
                {ind.tagline}
              </p>
            </div>

            {/* Bottom Affordance */}
            <div className="mt-4 pt-3 border-t border-[slate-200]/60 dark:border-[white/[0.08]] flex items-center justify-between text-[11px] font-semibold">
              <span className="text-[slate-500] dark:text-[#71717A] text-[10px] font-mono uppercase tracking-wider">
                {ind.businessName}
              </span>
              <span className={cn(
                "inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5",
                isSelected ? "text-brand-600 dark:text-brand-400 font-bold" : "text-[slate-900] dark:text-[#E4E4E7]"
              )}>
                <span>Explore demo</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
