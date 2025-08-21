import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { CreateSitePage } from './pages/CreateSitePage';
import { TrackingPage } from './pages/TrackingPage';
import { PricingPage } from './pages/PricingPage';
import { SupabaseProvider } from './providers/SupabaseProvider';

function App() {
  return (
    <SupabaseProvider>
      <Router>
        <AppShell>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/create-site" element={<CreateSitePage />} />
            <Route path="/tracking" element={<TrackingPage />} />
            <Route path="/pricing" element={<PricingPage />} />
          </Routes>
        </AppShell>
      </Router>
    </SupabaseProvider>
  );
}

export default App;