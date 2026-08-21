import React from "react";
import {
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Plus,
  ArrowRight,
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrencyINR, formatRelativeTime } from "@/lib/utils";
import type { AppointmentStatus } from "@/types";

export function AppointmentsPage() {
  const { industry, appointments, customers, updateAppointmentStatus } = useDataStore();
  const terminology = industry.terminology;

  const confirmed = appointments.filter((a) => a.status === "confirmed");
  const pending = appointments.filter((a) => a.status === "pending");

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2 animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E7E3] dark:border-[#27272A] pb-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B73] dark:text-[#A1A1AA]">
            {"SCHEDULE & BOOKINGS • " + industry.name.toUpperCase()}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight mt-1">
            {terminology.appointments + " Calendar"}
          </h1>
          <p className="text-xs sm:text-sm text-[#6B6B73] dark:text-[#A1A1AA] mt-0.5">
            {"Confirmed " + terminology.appointments.toLowerCase() + " and estimated revenue pipeline."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="brand" size="md">
            {confirmed.length + " Confirmed Today"}
          </Badge>
        </div>
      </div>

      {/* Appointment Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {appointments.map((apt) => {
          const cust = customers.find((c) => c.id === apt.customer_id) || {
            name: terminology.customer,
            phone: "",
            avatar_url: null,
          };

          return (
            <div
              key={apt.id}
              className="p-5 rounded-2xl bg-white dark:bg-[#111114] border border-[#E7E7E3] dark:border-[#27272A] shadow-xs space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase font-bold text-[#6B6B73]">
                    {new Date(apt.start_time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                  <Badge variant={apt.status === "confirmed" ? "brand" : "warning"} size="sm">
                    {apt.status}
                  </Badge>
                </div>

                <div>
                  <h3 className="font-bold text-sm text-[#0B0B0F] dark:text-white">{cust.name}</h3>
                  <p className="text-xs text-brand-600 dark:text-brand-400 font-semibold mt-0.5">
                    {apt.treatment_type || apt.title}
                  </p>
                  <p className="text-[11px] text-[#6B6B73] mt-1">{cust.phone}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E7E7E3]/60 dark:border-[#27272A] flex items-center justify-between">
                <span className="font-bold text-emerald-600 text-xs">
                  {formatCurrencyINR(apt.estimated_revenue)}
                </span>

                <div className="flex items-center gap-1.5">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateAppointmentStatus(apt.id, "completed")}
                    className="h-7 text-[11px]"
                  >
                    Mark Done
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
