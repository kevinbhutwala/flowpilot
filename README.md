# FlowPilot — AI Business Operations & Lead Recovery SaaS

[![CI Status](https://github.com/kevinbhutwala/flowpilot/actions/workflows/ci.yml/badge.svg)](https://github.com/kevinbhutwala/flowpilot/actions)
[![Vercel Deployment](https://img.shields.io/badge/Vercel-Live%20Demo-black?logo=vercel)](https://flowpilot-seven-theta.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

> **Turn missed leads into booked customers.**  
> An AI employee sitting on top of customer operations for dental clinics and high-intent appointment-based SMBs.

🌐 **Live Demo Application**: [https://flowpilot-seven-theta.vercel.app](https://flowpilot-seven-theta.vercel.app)  
📁 **Repository**: [https://github.com/kevinbhutwala/flowpilot](https://github.com/kevinbhutwala/flowpilot)

---

## 🌟 Executive Summary

FlowPilot solves the primary leak in dental clinic revenue: **inquiries that arrive via WhatsApp, Instagram, or Web Chat where staff forget to follow up, price inquiries drop off, or high-value cosmetic opportunities get lost in the noise.**

FlowPilot continuously analyzes incoming conversations, transparently scores lead purchase intent (e.g. `🔥 87`), drafts medical-safe responses, identifies lost revenue opportunities (e.g. `₹72,000 at risk`), and manages follow-ups with strict human-in-the-loop approval.

---

## 🚀 Core Features

1. **Executive Dashboard & Attention Center**:
   - Immediate visibility into what needs attention today (overdue follow-ups, today's appointments, at-risk revenue).
   - Priority Leads table ranked by AI score and estimated INR value.
   - Revenue overview area charts and actionable AI operational insights.

2. **AI Inbox & Real-time Copilot**:
   - Two-panel responsive inbox supporting WhatsApp, Instagram, Web Chat, and Demo channels.
   - Live AI draft replies with transparent context explanation, one-click **Approve & Send**, **Edit**, and **Regenerate**.
   - Enforced **Medical Ethics Guardrail** (strictly prevents diagnostic claims and directs patients to in-clinic consultations with X-rays).

3. **Transparent Lead Scoring Engine**:
   - Multi-factor valuation: Intent (+30), Appointment Interest (+25), Budget Discovery (+15), Engagement Latency (+10), Urgency (+10).
   - Interactive inspector modal explaining every score point to the clinic manager.

4. **Smart Follow-up Queue**:
   - Categorized by Today, Overdue (>24h), Upcoming, and Completed.
   - Generates contextual messages designed to recover lost inquiries.

5. **Chair Appointment Scheduling**:
   - Track confirmed, pending, completed, and no-show appointments with associated procedure values (₹2,500 to ₹85,000).

6. **Customer 360 & Interaction Memory**:
   - Complete timeline memory recording patient symptoms, past replies, and visit history.

7. **Revenue Recovery Intelligence**:
   - Differentiator quantifying at-risk revenue and calculating rescued conversion totals.
   - Interactive clinic ROI estimator.

8. **1-Click Demo Mode & Onboarding Wizard**:
   - 3-step setup wizard with goal selection and confetti celebration.
   - Pre-loaded with 30 realistic Indian dental patients (Rahul Shah, Priya Patel, etc.), 50 leads, and threaded conversations.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript & Vite
- **Routing**: React Router v7
- **Styling**: Tailwind CSS, PostCSS, Lucide React
- **State Management**: Zustand with persistent storage
- **Data Fetching & Caching**: TanStack Query
- **Charts & Visualizations**: Recharts
- **Validation**: Zod
- **Animations & Feedback**: Canvas Confetti, custom Toast notification system

### Backend & Multi-Tenancy
- **Database**: PostgreSQL (Supabase)
- **Security**: Row Level Security (RLS) policies isolating data by `organization_id`
- **Migrations**: Fully indexed SQL migration files in `supabase/migrations/`

### AI Architecture
- **Provider-Agnostic Abstraction**: `AIService` supporting Gemini, OpenAI, Anthropic, or local engine.
- **Validation**: Schema-validated JSON outputs via Zod (`LeadScoreSchema`, `ReplySchema`, `FollowupSchema`, `ConversationAnalysisSchema`).
- **Medical Safety Engine**: Enforces non-diagnostic clinical language across all suggestions.

---

## 📂 Project Architecture

```text
src/
├── app/
│   ├── guards/          # AuthGuard & Onboarding state guards
│   ├── providers/       # TanStack Query & Toast providers
│   └── router/          # Centralized React Router configuration
│
├── components/
│   ├── common/          # ScoreBreakdownModal & shared widgets
│   ├── feedback/        # ToastContext and notifications
│   ├── layout/          # AppShell, Dark Sidebar, Topbar, Drawers
│   └── ui/              # Button, Badge, Card, Modal, Input, Select, Tabs, Skeleton
│
├── constants/           # Dental treatment catalog, medical safety rules, pricing tiers
├── features/
│   ├── analytics/       # Revenue Recovery & Conversion Funnel
│   ├── appointments/    # Chair appointment calendar & schedule
│   ├── auth/            # Login & Signup with Demo mode triggers
│   ├── customers/       # Customer 360 memory & interaction timeline
│   ├── dashboard/       # Executive Dashboard & Attention Center
│   ├── followups/       # Follow-up Queue with approval workflows
│   ├── help/            # Medical ethics & operational guides
│   ├── inbox/           # Two-panel AI Inbox & Copilot
│   ├── landing/         # Marketing landing page with hero product mock
│   ├── leads/           # Priority Leads table with score inspector
│   ├── onboarding/      # 3-step clinic onboarding wizard
│   ├── pricing/         # Pricing tiers (₹) and ROI calculator
│   └── settings/        # Clinic profile, AI preferences, team & integrations
│
├── lib/                 # Tailwind utility `cn()` & INR formatters
├── schemas/             # Zod validation schemas for AI outputs
├── services/
│   ├── ai/              # AIService with medical safety guardrail
│   ├── data/            # 30-patient Indian dental seed dataset
│   └── supabase/        # Supabase client with offline fallback
├── stores/              # useDataStore & useAuthStore
└── types/               # Master TypeScript interfaces
```

---

## 💻 Local Development Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
*(FlowPilot runs out-of-the-box in Demo Mode without requiring any external keys).*

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Run Automated Tests
```bash
npm run test
```

### 5. Build for Production
```bash
npm run build
```

---

## 🔒 Supabase PostgreSQL Migration

To deploy with Supabase:
1. Create a project at [supabase.com](https://supabase.com).
2. Execute `supabase/migrations/20260821000000_init_flowpilot.sql` in the SQL Editor.
3. Add your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env`.
