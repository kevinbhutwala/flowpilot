import React, { useState } from "react";
import {
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Plus,
  ArrowRight,
  Download,
  Filter,
} from "lucide-react";
import { useDataStore } from "@/stores/useDataStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/feedback/ToastContext";
import { formatCurrencyINR, formatRelativeTime, cn } from "@/lib/utils";
import type { AppointmentStatus, Appointment } from "@/types";

export function AppointmentsPage() {
  const { industry, appointments, customers, bookAppointment, updateAppointmentStatus } = useDataStore();
  const terminology = industry.terminology;
  const toast = useToast();

  const [tabFilter, setTabFilter] = useState<"all" | "confirmed" | "completed" | "cancelled">("all");
  const [isNewBookingModalOpen, setIsNewBookingModalOpen] = useState(false);

  // New Booking Form State
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(customers[0]?.id || "");
  const [bookingService, setBookingService] = useState<string>(industry.services[0]?.name || "");
  const [bookingDate, setBookingDate] = useState<string>(new Date(Date.now() + 86400000).toISOString().split("T")[0]);
  const [bookingRevenue, setBookingRevenue] = useState<number>(industry.services[0]?.avgValue || 10000);
  const [bookingNotes, setBookingNotes] = useState<string>("Scheduled from Calendar");

  const filteredAppointments = appointments.filter((a) => {
    if (tabFilter === "all") return true;
    return a.status === tabFilter;
  });

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    const cust = customers.find((c) => c.id === selectedCustomerId);
    if (!cust) return;

    bookAppointment({
      customer_id: cust.id,
      title: `${bookingService} - ${cust.name}`,
      treatment_type: bookingService,
      start_time: `${bookingDate}T11:00:00Z`,
      end_time: `${bookingDate}T12:00:00Z`,
      status: "confirmed",
      notes: bookingNotes,
      estimated_revenue: Number(bookingRevenue) || 10000,
    });

    setIsNewBookingModalOpen(false);
    toast.success(
      `${terminology.appointment} Booked!`,
      `Confirmed ${bookingService} for ${cust.name} on ${bookingDate}.`
    );
  };

  const handleExportCSV = () => {
    const headers = ["Customer", "Service / Package", "Date & Time", "Status", "Estimated Revenue (INR)"];
    const rows = filteredAppointments.map((a) => {
      const cust = customers.find((c) => c.id === a.customer_id);
      return [
        `"${cust?.name || "Client"}"`,
        `"${a.treatment_type || a.title}"`,
        `"${new Date(a.start_time).toLocaleString()}"`,
        `"${a.status}"`,
        a.estimated_revenue
      ].join(",");
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `flowpilot-${industry.id}-appointments.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2 animate-in fade-in duration-150 text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/0.08 pb-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-[#A1A1AA]">
            {"SCHEDULE & CALENDAR • " + industry.name.toUpperCase()}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
            {terminology.appointments + " Calendar"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A1A1AA] mt-0.5">
            {"Confirmed " + terminology.appointments.toLowerCase() + " and estimated revenue pipeline."}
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
            Export Schedule
          </Button>
          <Button
            variant="brand"
            size="sm"
            onClick={() => setIsNewBookingModalOpen(true)}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
            className="text-xs font-bold shadow-xs"
          >
            {"New " + terminology.appointment}
          </Button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-white/0.08 pb-3 text-xs">
        {["all", "confirmed", "completed", "cancelled"].map((st) => (
          <button
            key={st}
            onClick={() => setTabFilter(st as any)}
            className={cn(
              "px-3 py-1.5 rounded-lg font-bold capitalize transition-all",
              tabFilter === st
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-2xs"
                : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            {st} ({appointments.filter((a) => (st === "all" ? true : a.status === st)).length})
          </button>
        ))}
      </div>

      {/* Appointment Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAppointments.length === 0 ? (
          <div className="col-span-full p-12 text-center text-slate-500 space-y-2">
            <Calendar className="w-6 h-6 mx-auto text-brand-500" />
            <p className="font-bold text-xs text-slate-900 dark:text-white">No bookings in this tab</p>
            <p className="text-[11px]">Click "New {terminology.appointment}" to schedule a slot.</p>
          </div>
        ) : (
          filteredAppointments.map((apt) => {
            const cust = customers.find((c) => c.id === apt.customer_id) || {
              name: terminology.customer,
              phone: "",
              avatar_url: null,
            };

            return (
              <div
                key={apt.id}
                className="p-5 rounded-2xl bg-white dark:bg-[#0F0F16] border border-slate-200 dark:border-white/0.08 shadow-xs space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase font-bold text-slate-500">
                      {new Date(apt.start_time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                    <Badge variant={apt.status === "confirmed" ? "brand" : apt.status === "completed" ? "success" : "warning"} size="sm">
                      {apt.status}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">{cust.name}</h3>
                    <p className="text-xs text-brand-600 dark:text-brand-400 font-semibold mt-0.5">
                      {apt.treatment_type || apt.title}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1 font-mono">{cust.phone}</p>
                    {apt.notes && (
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 italic mt-1 bg-slate-50 dark:bg-white/[0.04] p-1.5 rounded border border-slate-200 dark:border-white/[0.08]">
                        "{apt.notes}"
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-white/[0.08] flex items-center justify-between">
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 text-xs">
                    {formatCurrencyINR(apt.estimated_revenue)}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {apt.status !== "completed" && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          updateAppointmentStatus(apt.id, "completed");
                          toast.success("Completed", `Marked ${terminology.appointment} done.`);
                        }}
                        className="h-7 text-[11px] font-bold border-slate-200 dark:border-white/[0.08]"
                      >
                        Mark Done
                      </Button>
                    )}
                    {apt.status !== "cancelled" && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          updateAppointmentStatus(apt.id, "cancelled");
                          toast.info("Cancelled", `Cancelled slot for ${cust.name}.`);
                        }}
                        className="h-7 text-[11px] text-rose-500 hover:text-rose-700"
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal: New Booking */}
      <Modal
        isOpen={isNewBookingModalOpen}
        onClose={() => setIsNewBookingModalOpen(false)}
        title={`Schedule ${terminology.appointment}`}
        description={`Book a confirmed ${terminology.appointment.toLowerCase()} into the schedule.`}
      >
        <form onSubmit={handleCreateAppointment} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-bold text-slate-900 dark:text-white mb-1">
              Select {terminology.customer} *
            </label>
            <Select
              value={selectedCustomerId}
              onChange={(e) => setSelectedCustomerId(e.target.value)}
              className="h-9 text-xs"
            >
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.phone})
                </option>
              ))}
            </Select>
          </div>

          <div>
            <label className="block font-bold text-slate-900 dark:text-white mb-1">
              {terminology.serviceLabel} *
            </label>
            <Select
              value={bookingService}
              onChange={(e) => {
                const srv = industry.services.find((s) => s.name === e.target.value);
                setBookingService(e.target.value);
                if (srv) setBookingRevenue(srv.avgValue);
              }}
              className="h-9 text-xs"
            >
              {industry.services.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name} ({formatCurrencyINR(s.avgValue)})
                </option>
              ))}
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-900 dark:text-white mb-1">Date *</label>
              <Input
                type="date"
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
                className="h-9 text-xs"
                required
              />
            </div>
            <div>
              <label className="block font-bold text-slate-900 dark:text-white mb-1">Deal Value (INR)</label>
              <Input
                type="number"
                value={bookingRevenue}
                onChange={(e) => setBookingRevenue(Number(e.target.value))}
                className="h-9 text-xs font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-900 dark:text-white mb-1">Notes</label>
            <Input
              value={bookingNotes}
              onChange={(e) => setBookingNotes(e.target.value)}
              className="h-9 text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <Button variant="ghost" size="sm" onClick={() => setIsNewBookingModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="brand" size="sm" type="submit" className="font-bold shadow-xs">
              Confirm Booking
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
