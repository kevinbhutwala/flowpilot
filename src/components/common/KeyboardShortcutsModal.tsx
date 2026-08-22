import React from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Command, Sparkles, MessageSquare, Zap, Search, LifeBuoy } from "lucide-react";

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function KeyboardShortcutsModal({ isOpen, onClose }: KeyboardShortcutsModalProps) {
  const shortcuts = [
    { key: "⌘K / Ctrl+K", desc: "Open global command palette & search", icon: Search },
    { key: "1 – 7", desc: "Navigate between workspace views", icon: Command },
    { key: "Esc", desc: "Close any modal or active sheet", icon: Zap },
    { key: "Shift + R", desc: "Simulate customer reply in Inbox", icon: MessageSquare },
    { key: "Shift + A", desc: "Approve and send AI draft reply", icon: Sparkles },
    { key: "?", desc: "Open keyboard shortcuts cheat-sheet", icon: LifeBuoy },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Keyboard Shortcuts"
      description="Power shortcuts to navigate FlowPilot at maximum speed."
      footer={
        <Button variant="brand" size="sm" onClick={onClose} className="font-bold text-xs">
          Got It
        </Button>
      }
    >
      <div className="space-y-2.5 py-2 text-xs">
        {shortcuts.map((sc, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-2.5 rounded-xl bg-[#0C0C12] dark:bg-[#1A1A1E] border border-[slate-200] dark:border-[white/[0.08]]"
          >
            <div className="flex items-center gap-2.5 text-[slate-900] dark:text-white font-medium">
              <sc.icon className="w-3.5 h-3.5 text-brand-500" />
              <span>{sc.desc}</span>
            </div>
            <kbd className="px-2 py-1 rounded bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] font-mono text-[11px] font-bold text-[slate-900] dark:text-white shadow-2xs">
              {sc.key}
            </kbd>
          </div>
        ))}
      </div>
    </Modal>
  );
}
