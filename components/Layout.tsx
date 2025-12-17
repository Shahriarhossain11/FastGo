
import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Utensils, 
  Bike, 
  Sparkles, 
  CheckSquare,
  Megaphone,
  Bell,
  Smartphone,
  Navigation,
  Menu,
  X
} from 'lucide-react';
import { View, AppMode } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: View;
  setView: (view: View) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, setView }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  
  // Safe env check
  const getAppMode = (): AppMode => {
    try {
      if (typeof process !== 'undefined' && process.env && process.env.VITE_APP_MODE) {
        return process.env.VITE_APP_MODE as AppMode;
      }
    } catch (e) {}
    return 'FULL_SYSTEM';
  };
  
  const APP_MODE = getAppMode();

  const allItems = [
    { id: 'dashboard' as View, label: 'Overview', icon: LayoutDashboard },
    { id: 'customer-app' as View, label: 'Customer Sim', icon: Smartphone },
    { id: 'rider-app' as View, label: 'Rider Sim', icon: Navigation },
    { id: 'orders' as View, label: 'Live Orders', icon: ShoppingBag },
    { id: 'riders' as View, label: 'Fleet', icon: Bike },
    { id: 'restaurants' as View, label: 'Merchants', icon: Utensils },
    { id: 'marketing' as View, label: 'Marketing', icon: Megaphone },
    { id: 'communications' as View, label: 'Push & Alerts', icon: Bell },
    { id: 'roadmap' as View, label: 'Roadmap', icon: CheckSquare },
    { id: 'ai-consultant' as View, label: 'AI Strategy', icon: Sparkles },
  ];

  const navItems = APP_MODE === 'ADMIN' 
    ? allItems.filter(item => item.id !== 'customer-app' && item.id !== 'rider-app')
    : allItems;

  return (
    <div className="flex h-screen bg-slate-50">
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 text-white transition-all duration-300 flex flex-col z-20`}>
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center font-bold text-xl shrink-0">F</div>
          {isSidebarOpen && <span className="font-bold text-xl tracking-tight">FastGo</span>}
        </div>
        
        <nav className="flex-1 mt-6 px-3 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
                currentView === item.id 
                  ? 'bg-orange-500 text-white' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={22} />
              {isSidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-6 border-t border-slate-800 text-slate-400 hover:text-white flex items-center gap-3"
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          {isSidebarOpen && <span>Collapse</span>}
        </button>
      </aside>

      <main className="flex-1 overflow-auto flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10 shrink-0">
          <h1 className="text-xl font-semibold text-slate-800">
            {allItems.find(n => n.id === currentView)?.label || 'FastGo'}
          </h1>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-sm font-medium">FastGo Hub</span>
              <span className="text-xs text-slate-400">Dhaka, Bangladesh</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-200 ring-2 ring-white"></div>
          </div>
        </header>
        <div className="p-8 flex-1">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
