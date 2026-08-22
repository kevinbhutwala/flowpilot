import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { CommandPaletteProvider } from "@/components/common/CommandPalette";
import { DemoHelperBar } from "@/components/common/DemoHelperBar";
import { IndustrySelectorModal } from "@/components/common/IndustrySelectorModal";
import { KeyboardShortcutsModal } from "@/components/common/KeyboardShortcutsModal";
import { AskFlowPilotModal } from "@/components/common/AskFlowPilotModal";
import { DemoWalkthroughTour } from "@/components/common/DemoWalkthroughTour";
import { useThemeStore } from "@/stores/useThemeStore";
import { X, Sparkles } from "lucide-react";

export function AppShell() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isIndustryModalOpen, setIsIndustryModalOpen] = useState(false);
  const [isShortcutsModalOpen, setIsShortcutsModalOpen] = useState(false);
  const [isAskAiModalOpen, setIsAskAiModalOpen] = useState(false);
  const { isDark, theme, setTheme } = useThemeStore();

  useEffect(() => {
    setTheme(theme);

    const handleKeyDown = (e: KeyboardEvent) => {
      // ⌘J or Ctrl+J to trigger Ask FlowPilot
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
        e.preventDefault();
        setIsAskAiModalOpen(true);
      }

      if (e.key === "?" && !e.metaKey && !e.ctrlKey) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag !== "INPUT" && tag !== "TEXTAREA") {
          e.preventDefault();
          setIsShortcutsModalOpen(true);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <CommandPaletteProvider>
      <div className="flex h-screen w-screen overflow-hidden bg-slate-50 dark:bg-[#08080C] text-slate-900 dark:text-slate-100 transition-colors duration-150 font-sans antialiased">
        {/* Desktop Sidebar (Fixed width) */}
        <div className="hidden md:flex h-full shrink-0">
          <Sidebar onOpenAskAi={() => setIsAskAiModalOpen(true)} />
        </div>

        {/* Mobile Drawer Backdrop & Sidebar */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-slate-950/60 dark:bg-black/80 backdrop-blur-xs animate-in fade-in"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <div className="relative w-64 h-full bg-white dark:bg-[#0F0F16] shadow-2xl z-10 flex flex-col animate-in slide-in-from-left duration-200 border-r border-slate-200 dark:border-white/[0.08]">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="absolute top-3 right-3 text-slate-400 hover:text-slate-900 dark:hover:text-white p-1 rounded-lg"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
              <Sidebar
                onCloseMobile={() => setMobileMenuOpen(false)}
                onOpenAskAi={() => {
                  setMobileMenuOpen(false);
                  setIsAskAiModalOpen(true);
                }}
              />
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex flex-col flex-1 min-w-0 h-full overflow-hidden">
          <Topbar
            onToggleMobileMenu={() => setMobileMenuOpen(true)}
            onOpenAskAi={() => setIsAskAiModalOpen(true)}
          />
          <DemoHelperBar onOpenIndustryModal={() => setIsIndustryModalOpen(true)} />
          <main className="flex-1 overflow-y-auto p-3 sm:p-5 lg:p-7 bg-slate-50 dark:bg-[#08080C] transition-colors">
            <Outlet />
          </main>
        </div>

        {/* Guided Demo Layer */}
        <DemoWalkthroughTour />

        {/* Global Modals */}
        <IndustrySelectorModal
          isOpen={isIndustryModalOpen}
          onClose={() => setIsIndustryModalOpen(false)}
        />
        <KeyboardShortcutsModal
          isOpen={isShortcutsModalOpen}
          onClose={() => setIsShortcutsModalOpen(false)}
        />
        <AskFlowPilotModal
          isOpen={isAskAiModalOpen}
          onClose={() => setIsAskAiModalOpen(false)}
        />
      </div>
    </CommandPaletteProvider>
  );
}
