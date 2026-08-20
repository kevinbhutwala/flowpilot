import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from '@/app/router';
import { AppProviders } from '@/app/providers/AppProviders';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

export function App() {
  return (
    <AppProviders>
      <RouterProvider router={router} />
      <Analytics />
      <SpeedInsights />
    </AppProviders>
  );
}

export default App;

