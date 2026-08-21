import React from "react";
import { Modal } from "@/components/ui/modal";
import { IndustryCardGrid } from "@/components/common/IndustryCardGrid";
import { useDataStore } from "@/stores/useDataStore";
import { useToast } from "@/components/feedback/ToastContext";
import type { IndustryConfig } from "@/types/industry";

interface IndustrySelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCallback?: (industry: IndustryConfig) => void;
}

export function IndustrySelectorModal({
  isOpen,
  onClose,
  onSelectCallback,
}: IndustrySelectorModalProps) {
  const { currentIndustryId, setIndustry } = useDataStore();
  const toast = useToast();

  const handleSelectIndustry = (ind: IndustryConfig) => {
    setIndustry(ind.id);
    toast.success(
      `Loaded ${ind.name} Workspace`,
      `Configured demo for ${ind.businessName} with industry-tailored terminology and conversations.`
    );
    if (onSelectCallback) {
      onSelectCallback(ind);
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Switch Demo Industry"
      description="Select an industry to explore customized AI conversations, lead pipeline, terminology, and revenue metrics."
      maxWidth="4xl"
    >
      <div className="py-2">
        <IndustryCardGrid
          currentIndustryId={currentIndustryId}
          onSelectIndustry={handleSelectIndustry}
          className="max-h-[65vh] overflow-y-auto pr-1"
        />
      </div>
    </Modal>
  );
}
