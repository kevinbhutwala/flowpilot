import React, { useState } from "react";
import {
  Save,
  Sparkles,
  ShieldCheck,
  Building,
  Plus,
  Trash2,
  Edit2,
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
import { useAuthStore } from "@/stores/useAuthStore";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { useToast } from "@/components/feedback/ToastContext";
import { formatCurrencyINR } from "@/lib/utils";

export function SettingsPage() {
  const { industry, organization, aiPreferences, updateAiPreferences, updateOrganization } = useDataStore();
  const terminology = industry.terminology;
  const { user } = useAuthStore();
  const toast = useToast();

  const [bizName, setBizName] = useState(organization.name);
  const [bizPhone, setBizPhone] = useState(organization.phone || "");
  const [bizEmail, setBizEmail] = useState(organization.email || "");
  const [bizAddress, setBizAddress] = useState(organization.address || "");

  const [tone, setTone] = useState(aiPreferences.tone);
  const [responseLength, setResponseLength] = useState(aiPreferences.responseLength);
  const [businessInstructions, setBusinessInstructions] = useState(industry.aiInstructions || aiPreferences.businessInstructions);

  const [customServices, setCustomServices] = useState(industry.services);
  const [newServiceName, setNewServiceName] = useState("");
  const [newServicePrice, setNewServicePrice] = useState<number>(5000);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateOrganization({
      name: bizName,
      phone: bizPhone,
      email: bizEmail,
      address: bizAddress,
    });
    toast.success("Profile Updated", `Saved settings for ${bizName}.`);
  };

  const handleSaveAi = (e: React.FormEvent) => {
    e.preventDefault();
    updateAiPreferences({
      tone,
      responseLength,
      businessInstructions,
    });
    toast.success("AI Guardrails Saved", "FlowPilot will now adapt all reply suggestions to these parameters.");
  };

  const handleAddCustomService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newServiceName.trim()) return;
    const newEntry = {
      id: `srv-${Date.now()}`,
      name: newServiceName.trim(),
      category: "Custom",
      avgValue: newServicePrice,
      durationMins: 45,
      highIntentKeywords: [newServiceName.toLowerCase(), "price", "book"],
    };
    setCustomServices([...customServices, newEntry]);
    setNewServiceName("");
    toast.success("Service Catalog Updated", `Added ${newEntry.name} (${formatCurrencyINR(newServicePrice)})`);
  };

  const handleRemoveService = (id: string) => {
    setCustomServices(customServices.filter((s) => s.id !== id));
    toast.info("Removed Service", "Updated service catalog.");
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-in fade-in duration-200 text-xs">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-white/0.08 pb-5">
        <span className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-[#A1A1AA]">
          WORKSPACE SETTINGS • {industry.name.toUpperCase()}
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
          Settings & Knowledge Configuration
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A1A1AA] mt-0.5">
          Configure business details, catalog pricing, AI tone, and compliance guardrails.
        </p>
      </div>

      {/* Profile Settings */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#0F0F16] border border-slate-200 dark:border-white/0.08 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Business Profile</h3>
        <form onSubmit={handleSaveProfile} className="space-y-3.5">
          <div>
            <label className="block font-bold text-slate-900 dark:text-white mb-1">Business Name</label>
            <Input value={bizName} onChange={(e) => setBizName(e.target.value)} className="h-9 text-xs" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-900 dark:text-white mb-1">Phone</label>
              <Input value={bizPhone} onChange={(e) => setBizPhone(e.target.value)} className="h-9 text-xs" />
            </div>
            <div>
              <label className="block font-bold text-slate-900 dark:text-white mb-1">Email</label>
              <Input value={bizEmail} onChange={(e) => setBizEmail(e.target.value)} className="h-9 text-xs" />
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <Button type="submit" variant="brand" size="sm" className="font-bold text-xs">
              Save Profile
            </Button>
          </div>
        </form>
      </div>

      {/* Services Catalog */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#0F0F16] border border-slate-200 dark:border-white/0.08 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            {terminology.servicesLabel} & Pricing Knowledge Base
          </h3>
          <Badge variant="brand" size="sm">
            {customServices.length} {terminology.servicesLabel}
          </Badge>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-white/[0.06] border border-slate-200 dark:border-white/[0.08] rounded-2xl overflow-hidden">
          {customServices.map((srv) => (
            <div key={srv.id} className="p-3.5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-white/[0.04] transition-colors">
              <div>
                <span className="font-bold text-xs text-slate-900 dark:text-white block">{srv.name}</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">{srv.category || "General"}</span>
              </div>
              <div className="flex items-center gap-3">
                <strong className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{formatCurrencyINR(srv.avgValue)}</strong>
                <button onClick={() => handleRemoveService(srv.id)} className="text-rose-500 hover:text-rose-700 p-1">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
