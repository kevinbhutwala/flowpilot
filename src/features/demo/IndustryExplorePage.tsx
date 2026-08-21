import React, { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Sparkles, ArrowLeft, ArrowRight, ShieldCheck, Play } from "lucide-react";
import { IndustryCardGrid } from "@/components/common/IndustryCardGrid";
import { useDataStore } from "@/stores/useDataStore";
import { useAuthStore } from "@/stores/useAuthStore";
import { ALL_INDUSTRIES, getIndustryConfig } from "@/config/industries";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/feedback/ToastContext";
import type { IndustryConfig } from "@/types/industry";

export function IndustryExplorePage() {
  const { industryId } = useParams<{ industryId?: string }>();
  const navigate = useNavigate();
  const { currentIndustryId, setIndustry, industry } = useDataStore();
  const { enableDemoMode } = useAuthStore();
  const toast = useToast();

  useEffect(() => {
    if (industryId) {
      const match = ALL_INDUSTRIES.find((ind) => ind.id === industryId);
      if (match) {
        setIndustry(match.id);
        enableDemoMode();
      }
    }
  }, [industryId]);

  const handleSelectIndustry = (selected: IndustryConfig) => {
    setIndustry(selected.id);
    enableDemoMode();
    navigate(`/app/dashboard`);
    toast.success(
      `Loaded ${selected.name} Demo`,
      `Explore conversations, lead scoring, and bookings for ${selected.businessName}.`
    );
  };

  const handleEnterActiveWorkspace = () => {
    enableDemoMode();
    navigate("/app/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] dark:bg-[#09090B] text-[#0B0B0F] dark:text-[#F4F4F5] font-sans selection:bg-[#0B0B0F] selection:text-white dark:selection:bg-white dark:selection:text-[#09090B] transition-colors duration-200">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#F7F7F5]/80 dark:bg-[#09090B]/80 backdrop-blur-md border-b border-[#E7E7E3] dark:border-[#27272A]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-[#0B0B0F] dark:bg-white flex items-center justify-center text-white dark:text-[#0B0B0F] shadow-xs group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-lg font-bold tracking-tight text-[#0B0B0F] dark:text-white">FlowPilot</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link to="/">
              <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="w-3.5 h-3.5" />} className="text-xs">
                Back to Home
              </Button>
            </Link>
            <Button
              variant="brand"
              size="sm"
              onClick={handleEnterActiveWorkspace}
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              className="text-xs font-bold shadow-xs"
            >
              Open Active Demo ({industry.name})
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content Hero */}
      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-12 sm:py-16 space-y-12">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-brand-600 dark:text-brand-400 font-bold bg-brand-50 dark:bg-brand-950/60 px-2.5 py-1 rounded-full border border-brand-200 dark:border-brand-800">
            <ShieldCheck className="w-3.5 h-3.5" />
            MULTI-INDUSTRY INTERACTIVE WORKSPACE
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight leading-tight">
            Explore FlowPilot for your business
          </h1>
          <p className="text-base sm:text-lg text-[#6B6B73] dark:text-[#A1A1AA] leading-relaxed">
            See how FlowPilot understands customer conversations, identifies opportunities, and helps businesses convert more leads across different industries.
          </p>
        </div>

        {/* 12 Industry Grid */}
        <div className="pt-2">
          <IndustryCardGrid
            currentIndustryId={currentIndustryId}
            onSelectIndustry={handleSelectIndustry}
          />
        </div>

        {/* Informative Note */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-bold text-[#0B0B0F] dark:text-white">
              Looking for a custom business workflow?
            </h4>
            <p className="text-xs text-[#6B6B73] dark:text-[#A1A1AA] mt-0.5">
              FlowPilot dynamically adapts terminology, pipeline stages, custom fields, and AI response parameters to match any appointment, reservation, or quote-driven business.
            </p>
          </div>
          <Link to="/signup" className="shrink-0">
            <Button variant="outline" size="sm" className="text-xs border-[#E7E7E3] dark:border-[#27272A]">
              Start Free Trial →
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
