import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format, formatDistanceToNow, isToday, isYesterday } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formats a number into Indian Rupee notation (e.g., ₹72,000 or ₹3.84L)
 */
export function formatCurrencyINR(amount: number, compact = false): string {
  if (compact && amount >= 100000) {
    const lakhs = (amount / 100000).toFixed(2);
    return `₹${lakhs.replace(/\.00$/, '')}L`;
  }
  
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Friendly timestamp formatter (e.g., '2m ago', 'Yesterday, 4:30 PM', '18 Aug')
 */
export function formatRelativeTime(dateInput: string | Date | null | undefined): string {
  if (!dateInput) return 'Just now';
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  
  if (isNaN(date.getTime())) return 'Recently';

  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;

  if (isToday(date)) {
    return format(date, 'h:mm a');
  }
  if (isYesterday(date)) {
    return `Yesterday, ${format(date, 'h:mm a')}`;
  }
  return format(date, 'd MMM, h:mm a');
}

/**
 * Format standard date
 */
export function formatDate(dateInput: string | Date | null | undefined, pattern = 'MMM d, yyyy'): string {
  if (!dateInput) return '-';
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (isNaN(date.getTime())) return '-';
  return format(date, pattern);
}

/**
 * Determine score theme and fire emoji based on lead temperature
 */
export function getScoreDetails(score: number): {
  emoji: string;
  label: string;
  badgeClass: string;
  borderClass: string;
  bgClass: string;
  textClass: string;
} {
  if (score >= 80) {
    return {
      emoji: '🔥',
      label: 'Hot Lead',
      badgeClass: 'bg-red-50 text-red-700 border-red-200',
      borderClass: 'border-red-500',
      bgClass: 'bg-red-50',
      textClass: 'text-red-600',
    };
  }
  if (score >= 60) {
    return {
      emoji: '⚡',
      label: 'Warm Lead',
      badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
      borderClass: 'border-amber-500',
      bgClass: 'bg-amber-50',
      textClass: 'text-amber-600',
    };
  }
  if (score >= 40) {
    return {
      emoji: '🟢',
      label: 'Nurturing',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      borderClass: 'border-emerald-500',
      bgClass: 'bg-emerald-50',
      textClass: 'text-emerald-600',
    };
  }
  return {
    emoji: '❄️',
    label: 'Cold',
    badgeClass: 'bg-slate-50 text-slate-600 border-slate-200',
    borderClass: 'border-slate-300',
    bgClass: 'bg-slate-50',
    textClass: 'text-slate-500',
  };
}

/**
 * Get visual classes for lead status
 */
export function getLeadStatusConfig(status: string): { label: string; className: string } {
  switch (status) {
    case 'new':
      return { label: 'New Lead', className: 'bg-blue-50 text-blue-700 border-blue-200' };
    case 'contacted':
      return { label: 'Contacted', className: 'bg-indigo-50 text-indigo-700 border-indigo-200' };
    case 'qualified':
      return { label: 'Qualified', className: 'bg-purple-50 text-purple-700 border-purple-200' };
    case 'appointment_booked':
      return { label: 'Appointment Booked', className: 'bg-emerald-50 text-emerald-700 border-emerald-200 font-medium' };
    case 'converted':
      return { label: 'Converted', className: 'bg-green-100 text-green-800 border-green-300 font-semibold' };
    case 'lost':
      return { label: 'Lost Opportunity', className: 'bg-rose-50 text-rose-700 border-rose-200' };
    default:
      return { label: status, className: 'bg-slate-50 text-slate-700 border-slate-200' };
  }
}
