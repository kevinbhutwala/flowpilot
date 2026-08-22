import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Users,
  MessageSquare,
  Plus,
  Phone,
  Mail,
  Calendar,
  Download,
  Flame,
  Clock,
  Sparkles,
  Eye,
  CheckCircle2,
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/feedback/ToastContext";
import { formatCurrencyINR, formatRelativeTime, cn } from "@/lib/utils";
import type { Customer } from "@/types";

export function CustomersPage() {
  const navigate = useNavigate();
  const {
    industry,
    customers,
    addCustomer,
    startConversationWithCustomer,
    setSelectedConversationId,
    appointments,
    leads,
  } = useDataStore();

  const terminology = industry.terminology;
  const toast = useToast();

  const [search, setSearch] = useState("");
  const [selectedCustomerFor360, setSelectedCustomerFor360] = useState<Customer | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Customer Form State
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("+91 ");
  const [newEmail, setNewEmail] = useState("");
  const [newNotes, setNewNotes] = useState("");
  const [newTag, setNewTag] = useState("New Inquiry");

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      (c.email && c.email.toLowerCase().includes(search.toLowerCase())) ||
      c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
  );

  const handleStartChat = (cust: Customer) => {
    const conv = startConversationWithCustomer(cust.id);
    setSelectedConversationId(conv.id);
    navigate("/app/inbox");
  };

  const handleCreateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const { customer, conversation } = addCustomer({
      name: newName.trim(),
      phone: newPhone.trim(),
      email: newEmail.trim() || undefined,
      notes: newNotes.trim() || undefined,
      tags: [newTag, "Inbound Contact"],
    });

    setIsAddModalOpen(false);
    setNewName("");
    setNewPhone("+91 ");
    setNewEmail("");
    setNewNotes("");

    toast.success(
      `${terminology.customer} Added`,
      `Created record for ${customer.name} and initialized conversation thread.`
    );
    setSelectedConversationId(conversation.id);
    navigate("/app/inbox");
  };

  const handleExportCSV = () => {
    const headers = ["Name", "Phone", "Email", "Tags", "Created At"];
    const rows = filtered.map((c) => [
      `"${c.name}"`,
      `"${c.phone}"`,
      `"${c.email || ""}"`,
      `"${c.tags.join("; ")}"`,
      `"${new Date(c.created_at).toLocaleDateString()}"`
    ].join(","));

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `flowpilot-${industry.id}-customers.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2 animate-in fade-in duration-150 text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[slate-200] dark:border-[white/[0.08]] pb-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[slate-500] dark:text-[#A1A1AA]">
            {"DIRECTORY • " + industry.name.toUpperCase()}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[slate-900] dark:text-white tracking-tight mt-1">
            {terminology.customers} Directory
          </h1>
          <p className="text-xs sm:text-sm text-[slate-500] dark:text-[#A1A1AA] mt-0.5">
            Complete memory of inquiries, customer history, and engagement touchpoints.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            leftIcon={<Download className="w-3.5 h-3.5" />}
            className="text-xs font-bold"
          >
            Export CSV
          </Button>
          <Button
            variant="brand"
            size="sm"
            onClick={() => setIsAddModalOpen(true)}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
            className="text-xs font-bold shadow-xs"
          >
            {"Add " + terminology.customer}
          </Button>
        </div>
      </div>

      {/* Search Input */}
      <div className="max-w-md">
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={"Search " + terminology.customerPluralLower + " by name, phone, email, or tag..."}
          leftIcon={<Search className="w-3.5 h-3.5 text-[slate-500]" />}
          className="h-9 text-xs bg-white dark:bg-[#0F0F16] border-[slate-200] dark:border-[white/[0.08]]"
        />
      </div>

      {/* Customers List Table */}
      <div className="bg-white dark:bg-[#0F0F16] rounded-2xl border border-[slate-200] dark:border-[white/[0.08]] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0C0C12] dark:bg-[#1A1A1E] text-[slate-500] font-semibold border-b border-[slate-200] dark:border-[white/[0.08]]">
              <tr>
                <th className="py-3 px-4">{terminology.customer}</th>
                <th className="py-3 px-3">Phone</th>
                <th className="py-3 px-3">Tags & Requirements</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[slate-200]/60 dark:divide-[white/[0.08]] text-slate-700 dark:text-slate-300">
              {filtered.map((cust) => (
                <tr key={cust.id} className="hover:bg-[#0C0C12]/80 dark:hover:bg-[#1A1A1E]/60 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      {cust.avatar_url ? (
                        <img src={cust.avatar_url} alt={cust.name} className="w-8 h-8 rounded-full object-cover ring-1 ring-[slate-200] dark:ring-[white/[0.08]]" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-brand-50 dark:bg-brand-950 font-bold text-xs text-brand-600 dark:text-brand-400 flex items-center justify-center">
                          {cust.name.charAt(0)}
                        </div>
                      )}
                      <div>
                        <span className="font-bold text-[slate-900] dark:text-white block">{cust.name}</span>
                        <span className="text-[10px] text-[slate-500]">{cust.email || "No email provided"}</span>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-3 font-mono">{cust.phone}</td>

                  <td className="py-3.5 px-3">
                    <div className="flex items-center gap-1 flex-wrap">
                      {cust.tags.map((t, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#0C0C12] dark:bg-[#1A1A1E] border border-[slate-200] dark:border-[white/[0.08]]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedCustomerFor360(cust)}
                        className="h-7 text-xs text-[slate-500] hover:text-[slate-900] dark:hover:text-white"
                        title="View Customer 360 memory"
                      >
                        <Eye className="w-3.5 h-3.5 mr-1" />
                        <span>360 View</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleStartChat(cust)}
                        className="h-7 text-xs border-[slate-200] dark:border-[white/[0.08]] font-bold"
                      >
                        Open Chat →
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Add Customer */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title={`Add New ${terminology.customer}`}
        description={`Register a new ${terminology.customerSingularLower} and start an AI-assisted conversation thread.`}
      >
        <form onSubmit={handleCreateCustomer} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-bold text-[slate-900] dark:text-white mb-1">
              Full Name *
            </label>
            <Input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Anand Mahindra"
              className="h-9 text-xs"
              required
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[slate-900] dark:text-white mb-1">
                WhatsApp Phone *
              </label>
              <Input
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="+91 98200 12345"
                className="h-9 text-xs font-mono"
                required
              />
            </div>
            <div>
              <label className="block font-bold text-[slate-900] dark:text-white mb-1">
                Email Address
              </label>
              <Input
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="contact@example.com"
                type="email"
                className="h-9 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[slate-900] dark:text-white mb-1">
              Primary Requirement / Service
            </label>
            <Input
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              placeholder={industry.services[0]?.name || "Inquiry requirement"}
              className="h-9 text-xs"
            />
          </div>

          <div>
            <label className="block font-bold text-[slate-900] dark:text-white mb-1">
              Initial Notes
            </label>
            <Input
              value={newNotes}
              onChange={(e) => setNewNotes(e.target.value)}
              placeholder="e.g. Inquired for weekend slots and package pricing"
              className="h-9 text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <Button variant="ghost" size="sm" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="brand" size="sm" type="submit" className="font-bold shadow-xs">
              Save & Open Chat
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal: Customer 360 Memory */}
      {selectedCustomerFor360 && (
        <Modal
          isOpen={Boolean(selectedCustomerFor360)}
          onClose={() => setSelectedCustomerFor360(null)}
          title={`${terminology.customer} 360 Memory - ${selectedCustomerFor360.name}`}
          description="Consolidated interaction history, appointments, and intent score."
          footer={
            <div className="flex justify-between w-full">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedCustomerFor360(null)}
              >
                Close
              </Button>
              <Button
                variant="brand"
                size="sm"
                onClick={() => {
                  const cust = selectedCustomerFor360;
                  setSelectedCustomerFor360(null);
                  handleStartChat(cust);
                }}
                className="font-bold shadow-xs"
              >
                Open Live Chat →
              </Button>
            </div>
          }
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-[#0C0C12] dark:bg-[#1A1A1E] border border-[slate-200] dark:border-[white/[0.08]] flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm text-[slate-900] dark:text-white">{selectedCustomerFor360.name}</h3>
                <p className="text-[slate-500] font-mono mt-0.5">{selectedCustomerFor360.phone}</p>
                <p className="text-[slate-500] mt-0.5">{selectedCustomerFor360.email || "No email on record"}</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-mono text-[slate-500] block">Member Since</span>
                <span className="font-bold text-[slate-900] dark:text-white">
                  {new Date(selectedCustomerFor360.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="font-bold text-[slate-900] dark:text-white block uppercase text-[10px]">
                Tags & Known Preferences:
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {selectedCustomerFor360.tags.map((t, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#0F0F16] border border-[slate-200] dark:border-[white/[0.08]] font-medium text-brand-600 dark:text-brand-400">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
