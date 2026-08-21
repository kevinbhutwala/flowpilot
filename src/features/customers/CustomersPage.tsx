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
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { formatCurrencyINR } from "@/lib/utils";
import type { Customer } from "@/types";

export function CustomersPage() {
  const navigate = useNavigate();
  const { industry, customers, startConversationWithCustomer, setSelectedConversationId } = useDataStore();
  const terminology = industry.terminology;

  const [search, setSearch] = useState("");

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      (c.email && c.email.toLowerCase().includes(search.toLowerCase()))
  );

  const handleStartChat = (cust: Customer) => {
    const conv = startConversationWithCustomer(cust.id);
    setSelectedConversationId(conv.id);
    navigate("/app/inbox");
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2 animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E7E3] dark:border-[#27272A] pb-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B73] dark:text-[#A1A1AA]">
            {"DIRECTORY • " + industry.name.toUpperCase()}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight mt-1">
            {terminology.customers}
          </h1>
          <p className="text-xs sm:text-sm text-[#6B6B73] dark:text-[#A1A1AA] mt-0.5">
            Complete memory of inquiries, history, and engagement.
          </p>
        </div>

        <Badge variant="brand" size="md">
          {customers.length + " " + terminology.customers}
        </Badge>
      </div>

      {/* Search Input */}
      <div className="max-w-md">
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={"Search " + terminology.customerPluralLower + " by name, phone, or email..."}
          leftIcon={<Search className="w-3.5 h-3.5 text-[#6B6B73]" />}
          className="h-9 text-xs bg-white dark:bg-[#111114] border-[#E7E7E3] dark:border-[#27272A]"
        />
      </div>

      {/* Customers List Table */}
      <div className="bg-white dark:bg-[#111114] rounded-2xl border border-[#E7E7E3] dark:border-[#27272A] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#6B6B73] font-semibold border-b border-[#E7E7E3] dark:border-[#27272A]">
              <tr>
                <th className="py-3 px-4">{terminology.customer}</th>
                <th className="py-3 px-3">Phone</th>
                <th className="py-3 px-3">Tags</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E7E3]/60 dark:divide-[#27272A] text-slate-700 dark:text-slate-300">
              {filtered.map((cust) => (
                <tr key={cust.id} className="hover:bg-[#F7F7F5]/80 dark:hover:bg-[#1A1A1E]/60 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      {cust.avatar_url ? (
                        <img src={cust.avatar_url} alt={cust.name} className="w-8 h-8 rounded-full object-cover" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-brand-50 dark:bg-brand-950 font-bold text-xs text-brand-600 dark:text-brand-400 flex items-center justify-center">
                          {cust.name.charAt(0)}
                        </div>
                      )}
                      <div>
                        <span className="font-bold text-[#0B0B0F] dark:text-white block">{cust.name}</span>
                        <span className="text-[10px] text-[#6B6B73]">{cust.email || "No email provided"}</span>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-3 font-mono">{cust.phone}</td>

                  <td className="py-3.5 px-3">
                    <div className="flex items-center gap-1 flex-wrap">
                      {cust.tags.map((t, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#F7F7F5] dark:bg-[#1A1A1E] border border-[#E7E7E3] dark:border-[#27272A]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleStartChat(cust)}
                      className="h-7 text-xs border-[#E7E7E3] dark:border-[#27272A] font-bold"
                    >
                      Open Chat →
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
