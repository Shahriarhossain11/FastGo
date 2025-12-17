
import React from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Orders from './components/Orders';
import Riders from './components/Riders';
import Roadmap from './components/Roadmap';
import AIConsultant from './components/AIConsultant';
import Restaurants from './components/Restaurants';
import Marketing from './components/Marketing';
import Communications from './components/Communications';
import CustomerApp from './components/CustomerApp';
import RiderApp from './components/RiderApp';
import { View, AppMode } from './types';

const App: React.FC = () => {
  // We can set this mode via process.env.VITE_APP_MODE in Vercel
  // Defaulting to FULL_SYSTEM for local development
  const APP_MODE: AppMode = (process.env.VITE_APP_MODE as AppMode) || 'FULL_SYSTEM';
  
  const [currentView, setCurrentView] = React.useState<View>(
    APP_MODE === 'CUSTOMER' ? 'customer-app' : 
    APP_MODE === 'RIDER' ? 'rider-app' : 'dashboard'
  );

  // If in a specific mode, we don't need the full admin layout
  if (APP_MODE === 'CUSTOMER') return <div className="h-screen"><CustomerApp /></div>;
  if (APP_MODE === 'RIDER') return <div className="h-screen bg-slate-900"><RiderApp /></div>;

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'orders': return <Orders />;
      case 'riders': return <Riders />;
      case 'restaurants': return <Restaurants />;
      case 'marketing': return <Marketing />;
      case 'communications': return <Communications />;
      case 'roadmap': return <Roadmap />;
      case 'ai-consultant': return <AIConsultant />;
      case 'customer-app': return <CustomerApp />;
      case 'rider-app': return <RiderApp />;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout currentView={currentView} setView={setCurrentView}>
      {renderView()}
    </Layout>
  );
};

export default App;
