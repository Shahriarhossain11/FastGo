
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
  // Safe access to environment variables to prevent "process is not defined" error
  const getAppMode = (): AppMode => {
    try {
      if (typeof process !== 'undefined' && process.env && process.env.VITE_APP_MODE) {
        return process.env.VITE_APP_MODE as AppMode;
      }
    } catch (e) {
      console.warn("Process.env not accessible, defaulting to FULL_SYSTEM");
    }
    return 'FULL_SYSTEM';
  };

  const APP_MODE = getAppMode();
  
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
