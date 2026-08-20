import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserRole } from '@/types';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isOnboarded: boolean;
  currentRole: UserRole;
  trialDaysRemaining: number;
  isDemoMode: boolean;
  selectedGoals: string[];

  // Actions
  login: (email: string, password?: string) => Promise<boolean>;
  signup: (email: string, password: string, fullName: string) => Promise<boolean>;
  logout: () => void;
  completeOnboarding: (businessData: {
    clinicName: string;
    industry: string;
    phone: string;
    email: string;
    address: string;
    goals: string[];
  }) => void;
  enableDemoMode: () => void;
}

const DEFAULT_DEMO_USER: AuthUser = {
  id: 'user-mehta-demo',
  email: 'dr.mehta@aestheticsdental.in',
  fullName: 'Dr. Sameer Mehta',
  avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80',
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: DEFAULT_DEMO_USER,
      isAuthenticated: true, // Seamless demo access out-of-the-box
      isOnboarded: true,
      currentRole: 'owner',
      trialDaysRemaining: 14,
      isDemoMode: true,
      selectedGoals: ['Capture more leads', 'Follow up with customers', 'Understand missed revenue'],

      login: async (email: string) => {
        set({
          isAuthenticated: true,
          user: {
            id: `user-${Date.now()}`,
            email,
            fullName: email.split('@')[0].replace('.', ' '),
            avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
          },
          isOnboarded: true,
          isDemoMode: false,
        });
        return true;
      },

      signup: async (email: string, _password: string, fullName: string) => {
        set({
          isAuthenticated: true,
          user: {
            id: `user-${Date.now()}`,
            email,
            fullName,
            avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
          },
          isOnboarded: false, // Triggers onboarding wizard
          isDemoMode: false,
        });
        return true;
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          isOnboarded: false,
          isDemoMode: false,
        });
      },

      completeOnboarding: (businessData) => {
        set((state) => ({
          isOnboarded: true,
          selectedGoals: businessData.goals,
          user: state.user
            ? { ...state.user, fullName: state.user.fullName || businessData.clinicName }
            : {
                id: `user-${Date.now()}`,
                email: businessData.email,
                fullName: businessData.clinicName,
              },
        }));
      },

      enableDemoMode: () => {
        set({
          user: DEFAULT_DEMO_USER,
          isAuthenticated: true,
          isOnboarded: true,
          isDemoMode: true,
          currentRole: 'owner',
        });
      },
    }),
    {
      name: 'flowpilot_auth_session',
    }
  )
);
