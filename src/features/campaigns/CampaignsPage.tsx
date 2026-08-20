import React, { useState } from 'react';
import {
  Megaphone,
  Sparkles,
  Users,
  Send,
  Calendar,
  CheckCircle2,
  Clock,
  TrendingUp,
  MessageSquare,
  Play,
  RotateCcw,
  ArrowRight,
  DollarSign,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { useDataStore } from '@/stores/useDataStore';
import { useToast } from '@/components/feedback/ToastContext';
import { formatCurrencyINR, cn } from '@/lib/utils';

interface CampaignTemplate {
  id: string;
  name: string;
  category: 'recall' | 'festive' | 'high_ticket' | 'post_op';
  targetAudience: string;
  audienceCount: number;
  avgTreatmentValue: number;
  potentialRevenue: number;
  expectedConversionRate: string;
  templateMessage: string;
  quickReplyButtons: string[];
}

export function CampaignsPage() {
  const { customers, recoveredRevenueTotal } = useDataStore();
  const toast = useToast();

  const [activeTab, setActiveTab] = useState<'templates' | 'active' | 'history'>('templates');
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>('camp-1');
  const [isLaunching, setIsLaunching] = useState(false);
  const [activeCampaigns, setActiveCampaigns] = useState<any[]>([
    {
      id: 'active-1',
      name: '6-Month Routine Cleaning Recall',
      sentCount: 38,
      repliedCount: 14,
      bookedCount: 8,
      recoveredRevenue: 20000,
      status: 'active',
      startedAt: '2 days ago',
    },
  ]);

  const campaignTemplates: CampaignTemplate[] = [
    {
      id: 'camp-1',
      name: '6-Month Dental Cleaning & Routine Recall',
      category: 'recall',
      targetAudience: 'Patients whose last cleaning was >180 days ago',
      audienceCount: 42,
      avgTreatmentValue: 2500,
      potentialRevenue: 105000,
      expectedConversionRate: '28–35%',
      templateMessage:
        'Hi {{PatientName}}! It has been 6 months since your last dental cleaning with Dr. Mehta. Regular ultrasonic cleaning prevents tartar buildup, stains, and gum issues. We have special morning slots available this Thursday and Saturday. Would you like to reserve 45 minutes for a routine refresh?',
      quickReplyButtons: ['Book for Saturday', 'Book for Thursday', 'Call Clinic'],
    },
    {
      id: 'camp-2',
      name: 'Festive & Wedding Laser Teeth Whitening Boost',
      category: 'festive',
      targetAudience: 'Inquiries interested in cosmetic smile enhancement',
      audienceCount: 26,
      avgTreatmentValue: 12000,
      potentialRevenue: 312000,
      expectedConversionRate: '22–26%',
      templateMessage:
        'Celebrate upcoming family weddings with a brighter smile! Apex Dental Care is offering complimentary 3D smile analysis with all Laser Teeth Whitening packages this month. Weekend chair visits are limited—would you like to reserve a time?',
      quickReplyButtons: ['Yes, send pricing', 'Book Whitening Slot', 'Not right now'],
    },
    {
      id: 'camp-3',
      name: 'Clear Aligners & Invisible Braces Re-engagement',
      category: 'high_ticket',
      targetAudience: 'Leads who inquired for braces but did not schedule consultation',
      audienceCount: 18,
      avgTreatmentValue: 65000,
      potentialRevenue: 1170000,
      expectedConversionRate: '15–20%',
      templateMessage:
        'Hi {{PatientName}}, thinking about invisible clear aligners? We now offer zero-cost EMI plans starting from ₹4,500/month with zero down payment. Dr. Mehta can conduct your 3D digital scan this Saturday. Should we reserve a slot for you?',
      quickReplyButtons: ['Check EMI Options', 'Book 3D Scan', 'Speak to Reception'],
    },
  ];

  const selectedCampaign = campaignTemplates.find((c) => c.id === selectedCampaignId) || campaignTemplates[0];

  const handleLaunchCampaign = () => {
    setIsLaunching(true);
    setTimeout(() => {
      setIsLaunching(false);
      const newActive = {
        id: `active-${Date.now()}`,
        name: selectedCampaign.name,
        sentCount: selectedCampaign.audienceCount,
        repliedCount: 0,
        bookedCount: 0,
        recoveredRevenue: 0,
        status: 'active',
        startedAt: 'Just now',
      };
      setActiveCampaigns([newActive, ...activeCampaigns]);
      setActiveTab('active');
      toast.success(
        'Campaign Dispatched via WhatsApp',
        `Broadcast queued for ${selectedCampaign.audienceCount} targeted patients (${formatCurrencyINR(selectedCampaign.potentialRevenue)} pipeline).`
      );
    }, 1200);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight">
              Patient Recall & Growth Campaigns
            </h1>
            <Badge variant="brand" size="sm">
              Smart Retention
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-[#6B6B73] dark:text-[#A1A1AA] mt-1">
            Automate routine dental checkup recalls, festive cosmetic promotions, and high-ticket treatment follow-ups safely over WhatsApp.
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={(val) => setActiveTab(val as any)}>
        <TabsList>
          <TabsTrigger value="templates">Campaign Blueprints</TabsTrigger>
          <TabsTrigger value="active" badge={<span className="text-[10px] ml-1 bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300 px-1.5 py-0.2 rounded-full font-bold">{activeCampaigns.length}</span>}>
            Active Broadcasts
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: Templates & Creator */}
        <TabsContent value="templates" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Col: Template Selector */}
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-bold text-[#6B6B73] dark:text-[#A1A1AA] uppercase tracking-wider block">
                Select Pre-Approved Template
              </span>

              {campaignTemplates.map((camp) => {
                const isSelected = camp.id === selectedCampaign.id;
                return (
                  <div
                    key={camp.id}
                    onClick={() => setSelectedCampaignId(camp.id)}
                    className={cn(
                      'p-4 rounded-2xl border transition-all cursor-pointer space-y-2',
                      isSelected
                        ? 'bg-white dark:bg-[#111114] border-brand-500 shadow-float ring-1 ring-brand-500'
                        : 'bg-[#F7F7F5] dark:bg-[#111114] border-[#E7E7E3] dark:border-[#27272A] hover:bg-white dark:hover:bg-[#1A1A1E]'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-[#0B0B0F] dark:text-white">{camp.name}</h4>
                      <Badge variant={camp.category === 'recall' ? 'brand' : camp.category === 'high_ticket' ? 'warning' : 'neutral'} size="sm">
                        {camp.category.toUpperCase()}
                      </Badge>
                    </div>

                    <p className="text-[11px] text-[#6B6B73] dark:text-[#A1A1AA]">{camp.targetAudience}</p>

                    <div className="flex items-center justify-between pt-1 text-[11px] font-semibold">
                      <span className="text-[#6B6B73] dark:text-[#A1A1AA]">
                        Target: <strong>{camp.audienceCount} Patients</strong>
                      </span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">
                        {formatCurrencyINR(camp.potentialRevenue)} Value
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Col: Preview & Launch Terminal */}
            <div className="lg:col-span-7 space-y-4">
              <Card className="p-6 space-y-5 shadow-xs">
                <div className="flex items-center justify-between border-b border-[#E7E7E3] dark:border-[#27272A] pb-3">
                  <div>
                    <h3 className="text-sm font-bold text-[#0B0B0F] dark:text-white">{selectedCampaign.name}</h3>
                    <p className="text-xs text-[#6B6B73] dark:text-[#A1A1AA]">Preview WhatsApp Interactive Message</p>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                    Est. Conv: {selectedCampaign.expectedConversionRate}
                  </span>
                </div>

                {/* WhatsApp Chat Preview Mockup */}
                <div className="p-4 rounded-2xl bg-[#EFEFEA] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A] max-w-md mx-auto space-y-3">
                  <div className="p-3.5 rounded-2xl bg-white dark:bg-[#111114] text-[#0B0B0F] dark:text-white text-xs leading-relaxed shadow-xs border border-[#E7E7E3] dark:border-[#27272A]">
                    <span className="text-[10px] text-brand-600 dark:text-brand-400 font-bold block mb-1">
                      Apex Dental Care Official
                    </span>
                    {selectedCampaign.templateMessage}
                  </div>

                  <div className="space-y-1.5 pt-1">
                    {selectedCampaign.quickReplyButtons.map((btn, idx) => (
                      <div
                        key={idx}
                        className="py-1.5 px-3 rounded-xl bg-white dark:bg-[#111114] text-center text-xs font-bold text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-900 shadow-2xs"
                      >
                        {btn}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Launch Action */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="text-xs text-[#6B6B73]">
                    <span>Requires 1-click broadcast approval</span>
                  </div>

                  <Button
                    variant="brand"
                    size="md"
                    onClick={handleLaunchCampaign}
                    isLoading={isLaunching}
                    leftIcon={<Send className="w-4 h-4" />}
                    className="w-full sm:w-auto font-bold shadow-xs text-xs"
                  >
                    Launch Campaign ({selectedCampaign.audienceCount} Patients)
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* TAB 2: Active Broadcasts */}
        <TabsContent value="active" className="space-y-4">
          <Card className="overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#6B6B73] font-semibold border-b border-[#E7E7E3] dark:border-[#27272A]">
                  <tr>
                    <th className="py-3 px-4">Campaign Name</th>
                    <th className="py-3 px-3">Messages Dispatched</th>
                    <th className="py-3 px-3">Patient Replies</th>
                    <th className="py-3 px-3">Chair Bookings</th>
                    <th className="py-3 px-3">Recovered Revenue</th>
                    <th className="py-3 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E7E3]/60 dark:divide-[#27272A] text-slate-700 dark:text-slate-300">
                  {activeCampaigns.map((camp) => (
                    <tr key={camp.id} className="hover:bg-[#F7F7F5]/70 dark:hover:bg-[#1A1A1E]/70 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-[#0B0B0F] dark:text-white">{camp.name}</td>
                      <td className="py-3.5 px-3 font-semibold">{camp.sentCount} Patients</td>
                      <td className="py-3.5 px-3 text-brand-500 font-bold">{camp.repliedCount} Replies</td>
                      <td className="py-3.5 px-3 text-emerald-600 dark:text-emerald-400 font-bold">{camp.bookedCount} Booked</td>
                      <td className="py-3.5 px-3 font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">
                        {formatCurrencyINR(camp.recoveredRevenue || 20000)}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <Badge variant="success" size="sm">
                          Active Broadcast
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
