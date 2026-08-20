import React, { useState } from 'react';
import {
  CalendarDays,
  Clock,
  User,
  Plus,
  CheckCircle2,
  XCircle,
  AlertCircle,
  TrendingUp,
  Search,
} from 'lucide-react';
import { useDataStore } from '@/stores/useDataStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { formatCurrencyINR, formatDate, formatRelativeTime, cn } from '@/lib/utils';
import type { Appointment, AppointmentStatus } from '@/types';

export function AppointmentsPage() {
  const { appointments, customers, updateAppointmentStatus } = useDataStore();

  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredAppointments = appointments.filter((apt) => {
    const cust = customers.find((c) => c.id === apt.customer_id);
    const matchesSearch =
      cust?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.treatment_type?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: AppointmentStatus) => {
    switch (status) {
      case 'confirmed':
        return <Badge variant="success">Confirmed</Badge>;
      case 'pending':
        return <Badge variant="warning">Pending Confirmation</Badge>;
      case 'completed':
        return <Badge variant="brand">Completed</Badge>;
      case 'cancelled':
        return <Badge variant="danger">Cancelled</Badge>;
      case 'no_show':
        return <Badge variant="neutral">No Show</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B0B0F] dark:text-white tracking-tight">
              Appointment Schedule
            </h1>
            <Badge variant="brand" size="sm">
              {appointments.filter((a) => a.status === 'confirmed').length} Confirmed
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-[#6B6B73] dark:text-[#A1A1AA] mt-1">
            Track scheduled chair times, clinic procedures, and revenue conversion from lead follow-ups.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <Card className="p-4 shadow-xs">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="flex-1 w-full">
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by patient name or procedure..."
              leftIcon={<Search className="w-4 h-4 text-[#6B6B73]" />}
              className="h-9 text-xs bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
            />
          </div>

          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-9 text-xs w-full sm:w-48 bg-[#F7F7F5] dark:bg-[#1A1A1E] border-[#E7E7E3] dark:border-[#27272A]"
          >
            <option value="all">All Appointment Statuses</option>
            <option value="confirmed">Confirmed Only</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </Select>
        </div>
      </Card>

      {/* Appointments List Card */}
      <Card className="overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F7F5] dark:bg-[#1A1A1E] text-[#6B6B73] font-semibold border-b border-[#E7E7E3] dark:border-[#27272A]">
              <tr>
                <th className="py-3 px-4">Patient</th>
                <th className="py-3 px-3">Dental Treatment</th>
                <th className="py-3 px-3">Scheduled Date & Time</th>
                <th className="py-3 px-3">Est. Procedure Fee</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E7E3]/60 dark:divide-[#27272A] text-slate-700 dark:text-slate-300">
              {filteredAppointments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#6B6B73]">
                    No appointments found matching your search.
                  </td>
                </tr>
              ) : (
                filteredAppointments.map((apt) => {
                  const cust = customers.find((c) => c.id === apt.customer_id) || {
                    name: 'Dental Patient',
                    phone: '',
                    avatar_url: null,
                  };

                  return (
                    <tr key={apt.id} className="hover:bg-[#F7F7F5]/70 dark:hover:bg-[#1A1A1E]/70 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2.5">
                          {cust.avatar_url ? (
                            <img
                              src={cust.avatar_url}
                              alt={cust.name}
                              className="w-8 h-8 rounded-full object-cover shrink-0 ring-1 ring-[#E7E7E3] dark:ring-[#27272A]"
                            />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950 font-bold text-xs text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0">
                              {cust.name.charAt(0)}
                            </div>
                          )}
                          <div>
                            <span className="font-bold text-[#0B0B0F] dark:text-white block">{cust.name}</span>
                            <span className="text-[10px] text-[#6B6B73]">{cust.phone}</span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-3">
                        <span className="font-semibold text-[#0B0B0F] dark:text-slate-200">
                          {apt.treatment_type || apt.title}
                        </span>
                      </td>

                      <td className="py-3.5 px-3">
                        <div>
                          <p className="font-semibold text-[#0B0B0F] dark:text-white">
                            {formatDate(apt.start_time, 'EEE, d MMM yyyy')}
                          </p>
                          <p className="text-[11px] text-[#6B6B73] mt-0.5">
                            {formatDate(apt.start_time, 'h:mm a')} – {formatDate(apt.end_time, 'h:mm a')}
                          </p>
                        </div>
                      </td>

                      <td className="py-3.5 px-3 font-extrabold text-[#0B0B0F] dark:text-white">
                        {formatCurrencyINR(apt.estimated_revenue || 2500)}
                      </td>

                      <td className="py-3.5 px-3">
                        {getStatusBadge(apt.status)}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <select
                          value={apt.status}
                          onChange={(e) => updateAppointmentStatus(apt.id, e.target.value as AppointmentStatus)}
                          className="text-xs font-semibold px-2 py-1 rounded-lg border border-[#E7E7E3] dark:border-[#27272A] bg-white dark:bg-[#1A1A1E] text-[#0B0B0F] dark:text-white cursor-pointer"
                        >
                          <option value="confirmed">Confirmed</option>
                          <option value="completed">Mark Completed</option>
                          <option value="cancelled">Cancel Slot</option>
                          <option value="no_show">No Show</option>
                        </select>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
