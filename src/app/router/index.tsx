import { createBrowserRouter, Navigate } from "react-router-dom";
import { LandingPage } from "@/features/landing/LandingPage";
import { PricingPage } from "@/features/pricing/PricingPage";
import { LoginPage } from "@/features/auth/LoginPage";
import { SignupPage } from "@/features/auth/SignupPage";
import { OnboardingWizard } from "@/features/onboarding/OnboardingWizard";
import { AppShell } from "@/components/layout/AppShell";
import { AuthGuard } from "@/app/guards/AuthGuard";

import { DashboardPage } from "@/features/dashboard/DashboardPage";
import { InboxPage } from "@/features/inbox/InboxPage";
import { LeadsPage } from "@/features/leads/LeadsPage";
import { FollowupsPage } from "@/features/followups/FollowupsPage";
import { AppointmentsPage } from "@/features/appointments/AppointmentsPage";
import { CustomersPage } from "@/features/customers/CustomersPage";
import { AnalyticsPage } from "@/features/analytics/AnalyticsPage";
import { SettingsPage } from "@/features/settings/SettingsPage";
import { HelpPage } from "@/features/help/HelpPage";
import { VoiceAgentPage } from "@/features/voice/VoiceAgentPage";
import { CampaignsPage } from "@/features/campaigns/CampaignsPage";
import { LeadSandboxPage } from "@/features/sandbox/LeadSandboxPage";
import { IndustryExplorePage } from "@/features/demo/IndustryExplorePage";
import { RevenueRecoveryPage } from "@/features/revenue/RevenueRecoveryPage";

export const router = createBrowserRouter([
  // Public Marketing, Demo & Auth Routes
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/pricing",
    element: <PricingPage />,
  },
  {
    path: "/demo",
    element: <IndustryExplorePage />,
  },
  {
    path: "/demo/:industryId",
    element: <IndustryExplorePage />,
  },
  {
    path: "/explore",
    element: <IndustryExplorePage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignupPage />,
  },
  {
    path: "/onboarding",
    element: <OnboardingWizard />,
  },

  // Protected App Workspace
  {
    path: "/app",
    element: <AuthGuard />,
    children: [
      {
        element: <AppShell />,
        children: [
          {
            index: true,
            element: <Navigate to="/app/dashboard" replace />,
          },
          {
            path: "dashboard",
            element: <DashboardPage />,
          },
          {
            path: "inbox",
            element: <InboxPage />,
          },
          {
            path: "leads",
            element: <LeadsPage />,
          },
          {
            path: "followups",
            element: <FollowupsPage />,
          },
          {
            path: "appointments",
            element: <AppointmentsPage />,
          },
          {
            path: "revenue",
            element: <RevenueRecoveryPage />,
          },
          {
            path: "customers",
            element: <CustomersPage />,
          },
          {
            path: "analytics",
            element: <AnalyticsPage />,
          },
          {
            path: "voice-agent",
            element: <VoiceAgentPage />,
          },
          {
            path: "campaigns",
            element: <CampaignsPage />,
          },
          {
            path: "sandbox",
            element: <LeadSandboxPage />,
          },
          {
            path: "settings",
            element: <SettingsPage />,
          },
          {
            path: "help",
            element: <HelpPage />,
          },
        ],
      },
    ],
  },

  // Fallback 404
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);
