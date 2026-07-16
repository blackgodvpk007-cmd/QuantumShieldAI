import React, { useState } from 'react';
import { SecurityProvider, useSecurity } from './context/SecurityContext';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { CinematicIntro } from './pages/CinematicIntro';
import { Dashboard } from './pages/Dashboard';
import { LiveAlerts } from './pages/LiveAlerts';
import { AlertDetails } from './pages/AlertDetails';
import { Analytics } from './pages/Analytics';
import { ThreatIntelligence } from './pages/ThreatIntelligence';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import { FraudPredictor } from './pages/FraudPredictor';
import { AnimatePresence, motion } from 'framer-motion';

const AppContent: React.FC = () => {
  const { user, activeTab } = useSecurity();
  const [showIntro, setShowIntro] = useState(true);

  // Cinematic intro overlay
  if (showIntro) {
    return <CinematicIntro onComplete={() => setShowIntro(false)} />;
  }

  // Render Login page if unauthorized
  if (!user) {
    return <Login />;
  }

  // Page switcher
  const renderPage = () => {
    switch (activeTab) {
      case 'Dashboard':
        return <Dashboard />;
      case 'Live Alerts':
        return <LiveAlerts />;
      case 'Investigations':
        return <AlertDetails />; // Handles both Details (Diagnostics) & Network Graph!
      case 'Analytics':
        return <Analytics />;
      case 'Threat Intelligence':
        return <ThreatIntelligence />;
      case 'Reports':
        return <Reports />;
      case 'Settings':
        return <Settings />;
      case 'Fraud Predictor':
        return <FraudPredictor />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="h-full"
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
};

function App() {
  return (
    <SecurityProvider>
      <AppContent />
    </SecurityProvider>
  );
}

export default App;
