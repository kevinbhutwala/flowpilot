import React, { useState } from 'react';
import {
  Save,
  Sparkles,
  ShieldCheck,
  Building,
  Plus,
  Trash2,
  Edit2,
} from 'lucide-react';
import { useDataStore } from '@/stores/useDataStore';
import { useAuthStore } from '@/stores/useAuthStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { useToast } from '@/components/feedback/ToastContext';
import { MEDICAL_SAFETY_SYSTEM_PROMPT, DENTAL_TREATMENTS } from '@/constants';
import { formatCurrencyINR } from '@/lib/utils';

export function SettingsPage() {
  const { organization, aiPreferences, updateAiPreferences, updateOrganization } = useDataStore();
  const { user } = useAuthStore();
  const toast = useToast();

  // Clinic Form
  const [clinicName, setClinicName] = useState(organization.name);
  const [clinicIndustry, setClinicIndustry] = useState(organization.industry || 'dental');
  const [clinicPhone, setClinicPhone] = useState(organization.phone || '');
  const [clinicEmail, setClinicEmail] = useState(organization.email || '');
  const [clinicAddress, setClinicAddress] = useState(organization.address || '');

  // AI Preferences Form
  const [tone, setTone] = useState(aiPreferences.tone);
  const [responseLength, setResponseLength] = useState(aiPreferences.responseLength);
  const [operatingHours, setOperatingHours] = useState(aiPreferences.operatingHours);
  const [businessInstructions, setBusinessInstructions] = useState(aiPreferences.businessInstructions);

  // Custom Service Catalog Editor
  const [customServices, setCustomServices] = useState(DENTAL_TREATMENTS);
  const [newServiceName, setNewServiceName] = useState('');
  const [newServicePrice, setNewServicePrice] = useState<number>(5000);

  const handleSaveClinic = (e: React.FormEvent) => {
    e.preventDefault();
    updateOrganization({
      name: clinicName,
      industry: clinicIndustry,
      phone: clinicPhone,
      email: clinicEmail,
      address: clinicAddress,
    });
    toast.success('Clinic Details Updated', `Updated clinic settings for ${clinicIndustry.toUpperCase()} practice.`);
  };

  const handleSaveAi = (e: React.FormEvent) => {
    e.preventDefault();
    updateAiPreferences({
      tone,
      responseLength,
      operatingHours,
      businessInstructions,
    });
    toast.success('AI Guardrails & Tone Saved', 'FlowPilot will now adapt all reply suggestions to these parameters.');
  };

  const handleAddCustomService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newServiceName.trim()) return;
    const newEntry = {
      id: `srv-${Date.now()}`,
      name: newServiceName.trim(),
      avgValue: newServicePrice,
      durationMins: 45,
      highIntentKeywords: [newServiceName.toLowerCase(), 'price', 'consult'],
    };
    setCustomServices([...customServices, newEntry]);
    setNewServiceName('');
    toast.success('Service Catalog Updated', `Added ${newEntry.name} (${formatCurrencyINR(newServicePrice)})`);
  };

  const handleRemoveService = (id: string) => {
    setCustomServices(customServices.filter((s) => s.id !== id));
    toast.info('Removed Service', 'Updated procedure knowledge base.');
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-200">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight">
          Settings & Workspace Control
        </h1>
        <p className="text-xs sm:text-sm text-[#6B6B73] dark:text-[#A1A1AA] mt-1">
          Configure clinic profile, multi-industry intelligence, custom procedure catalog, AI personality tone, and safety guardrails.
        </p>
      </div>

      <Tabs defaultValue="business">
        <TabsList>
          <TabsTrigger value="business">Clinic Profile</TabsTrigger>
          <TabsTrigger value="ai">AI Personality & Tone</TabsTrigger>
          <TabsTrigger value="catalog">Treatment Catalog ({customServices.length})</TabsTrigger>
          <TabsTrigger value="safety">Medical Guardrails</TabsTrigger>
          <TabsTrigger value="team">Team & Roles</TabsTrigger>
        </TabsList>

        {/* TAB 1: Clinic Profile */}
        <TabsContent value="business">
          <Card className="p-6">
            <form onSubmit={handleSaveClinic} className="space-y-4 text-xs">
              <div className="border-b border-[#E7E7E3] dark:border-[#27272A] pb-3">
                <h3 className="text-sm font-bold text-[#0B0B0F] dark:text-white">Organization & Practice Information</h3>
                <p className="text-xs text-[#6B6B73] dark:text-[#A1A1AA]">Used for branding outgoing WhatsApp and SMS messages.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-[#0B0B0F] dark:text-white mb-1">Clinic Name</label>
                  <Input
                    value={clinicName}
                    onChange={(e) => setClinicName(e.target.value)}
                    required
                    className="bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#0B0B0F] dark:text-white mb-1">Industry Focus</label>
                  <Select
                    value={clinicIndustry}
                    onChange={(e) => setClinicIndustry(e.target.value)}
                    className="bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
                  >
                    <option value="dental">Dental Practice (Specialized)</option>
                    <option value="dermatology">Dermatology & Skin Clinic</option>
                    <option value="physiotherapy">Physiotherapy & Wellness</option>
                    <option value="healthcare">General Healthcare / Polyclinic</option>
                  </Select>
                </div>

                <div>
                  <label className="block font-semibold text-[#0B0B0F] dark:text-white mb-1">Official WhatsApp Phone</label>
                  <Input
                    value={clinicPhone}
                    onChange={(e) => setClinicPhone(e.target.value)}
                    placeholder="+91 98200 12345"
                    className="bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#0B0B0F] dark:text-white mb-1">Clinic Email</label>
                  <Input
                    value={clinicEmail}
                    onChange={(e) => setClinicEmail(e.target.value)}
                    placeholder="contact@dentalclinic.com"
                    type="email"
                    className="bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#0B0B0F] dark:text-white mb-1">Clinic Address & Location Details</label>
                <Input
                  value={clinicAddress}
                  onChange={(e) => setClinicAddress(e.target.value)}
                  placeholder="e.g. 2nd Floor, Apex Medical Complex, Bandra West, Mumbai"
                  className="bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <Button type="submit" variant="brand" size="sm" leftIcon={<Save className="w-3.5 h-3.5" />} className="shadow-xs font-bold">
                  Save Changes
                </Button>
              </div>
            </form>
          </Card>
        </TabsContent>

        {/* TAB 2: AI Personality & Tone */}
        <TabsContent value="ai">
          <Card className="p-6">
            <form onSubmit={handleSaveAi} className="space-y-4 text-xs">
              <div className="border-b border-[#E7E7E3] dark:border-[#27272A] pb-3">
                <h3 className="text-sm font-bold text-[#0B0B0F] dark:text-white">AI Suggestion Personality & Tone</h3>
                <p className="text-xs text-[#6B6B73] dark:text-[#A1A1AA]">
                  Customize how FlowPilot sounds when drafting replies for doctor and receptionist approval.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-[#0B0B0F] dark:text-white mb-1">Communication Tone</label>
                  <Select
                    value={tone}
                    onChange={(e) => setTone(e.target.value as any)}
                    className="bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
                  >
                    <option value="warm">Warm & Empathetic (Recommended)</option>
                    <option value="professional">Strictly Professional & Formal</option>
                    <option value="concise">Fast, Direct & Concise</option>
                    <option value="casual">Casual & Friendly</option>
                  </Select>
                </div>

                <div>
                  <label className="block font-semibold text-[#0B0B0F] dark:text-white mb-1">Response Length</label>
                  <Select
                    value={responseLength}
                    onChange={(e) => setResponseLength(e.target.value as any)}
                    className="bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
                  >
                    <option value="short">Short & Punchy (WhatsApp Optimized)</option>
                    <option value="medium">Balanced (2-3 Sentences)</option>
                    <option value="detailed">Detailed with Full Information</option>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#0B0B0F] dark:text-white mb-1">Custom Practice Instructions</label>
                <Textarea
                  value={businessInstructions}
                  onChange={(e) => setBusinessInstructions(e.target.value)}
                  placeholder="e.g. Always mention that digital X-rays are free with our initial comprehensive checkup package..."
                  className="min-h-[80px] bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <Button type="submit" variant="brand" size="sm" leftIcon={<Save className="w-3.5 h-3.5" />} className="shadow-xs font-bold">
                  Save AI Tone Settings
                </Button>
              </div>
            </form>
          </Card>
        </TabsContent>

        {/* TAB 3: Custom Treatment Catalog */}
        <TabsContent value="catalog">
          <Card className="p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E7E7E3] dark:border-[#27272A] pb-3">
              <div>
                <h3 className="text-sm font-bold text-[#0B0B0F] dark:text-white">Custom Procedure Catalog & Pricing</h3>
                <p className="text-xs text-[#6B6B73] dark:text-[#A1A1AA]">
                  FlowPilot uses this catalog to estimate lead deal size and automatically recommend quotes.
                </p>
              </div>
            </div>

            {/* Add New Service Form */}
            <form onSubmit={handleAddCustomService} className="flex flex-col sm:flex-row items-center gap-3 p-3 bg-[#F7F7F5] dark:bg-[#1A1A1E] rounded-xl text-xs">
              <Input
                value={newServiceName}
                onChange={(e) => setNewServiceName(e.target.value)}
                placeholder="Procedure Name (e.g. Wisdom Tooth Extraction)"
                className="flex-1 bg-white dark:bg-[#111114] border-[#E7E7E3] dark:border-[#27272A]"
                required
              />
              <Input
                type="number"
                value={newServicePrice}
                onChange={(e) => setNewServicePrice(Number(e.target.value))}
                placeholder="Average Fee (INR)"
                className="w-full sm:w-40 bg-white dark:bg-[#111114] border-[#E7E7E3] dark:border-[#27272A]"
                required
              />
              <Button type="submit" variant="brand" size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />} className="w-full sm:w-auto font-bold shadow-xs">
                Add Procedure
              </Button>
            </form>

            {/* Catalog List */}
            <div className="divide-y divide-[#E7E7E3]/60 dark:divide-[#27272A] border border-[#E7E7E3] dark:border-[#27272A] rounded-xl overflow-hidden text-xs">
              {customServices.map((service) => (
                <div key={service.id} className="p-3 flex items-center justify-between hover:bg-[#F7F7F5] dark:hover:bg-[#1A1A1E]">
                  <div>
                    <span className="font-bold text-[#0B0B0F] dark:text-white block">{service.name}</span>
                    <span className="text-[11px] text-[#6B6B73]">Typical Duration: {service.durationMins || 45} mins</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400">
                      {formatCurrencyINR(service.avgValue)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveService(service.id)}
                      className="text-[#6B6B73] hover:text-red-500 p-1"
                      title="Remove procedure"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* TAB 4: Medical Safety Guardrails */}
        <TabsContent value="safety">
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-3 border-b border-[#E7E7E3] dark:border-[#27272A] pb-3">
              <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              <div>
                <h3 className="text-sm font-bold text-[#0B0B0F] dark:text-white">Active Medical Ethics Guardrails</h3>
                <p className="text-xs text-[#6B6B73] dark:text-[#A1A1AA]">
                  Hard-coded rules enforced across all conversational analysis and response drafting.
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A]">
                <strong className="text-emerald-600 dark:text-emerald-400 block mb-1">Rule 1: Never Remotely Diagnose</strong>
                <p className="text-[#6B6B73] dark:text-[#A1A1AA]">
                  If a patient asks "Do I have a cavity?", the AI will explicitly state that only in-person clinical examination with digital X-rays can diagnose dental conditions.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A]">
                <strong className="text-emerald-600 dark:text-emerald-400 block mb-1">Rule 2: Human In The Loop</strong>
                <p className="text-[#6B6B73] dark:text-[#A1A1AA]">
                  All follow-up recommendations and promotional campaign dispatches require explicit staff or doctor click approval before delivery.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A]">
                <strong className="text-emerald-600 dark:text-emerald-400 block mb-1">Rule 3: Strict Organization Isolation (PostgreSQL RLS)</strong>
                <p className="text-[#6B6B73] dark:text-[#A1A1AA]">
                  Patient data is strictly isolated per clinic database tenant. No other practice can view your conversation logs.
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* TAB 5: Team Access */}
        <TabsContent value="team">
          <Card className="p-6 space-y-4">
            <div className="border-b border-[#E7E7E3] dark:border-[#27272A] pb-3">
              <h3 className="text-sm font-bold text-[#0B0B0F] dark:text-white">Clinic Team & Permissions</h3>
              <p className="text-xs text-[#6B6B73] dark:text-[#A1A1AA]">Manage staff access and role-based permissions.</p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A] flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#0B0B0F] dark:text-white block">{user?.fullName || 'Dr. Mehta'}</span>
                  <span className="text-[11px] text-[#6B6B73]">{user?.email || 'doctor@apexcare.in'}</span>
                </div>
                <Badge variant="brand" size="sm">
                  Clinic Owner (Full Access)
                </Badge>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
