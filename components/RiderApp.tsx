
import React, { useState, useEffect } from 'react';
import { 
  Power, 
  MapPin, 
  Navigation, 
  Clock, 
  Wallet, 
  User, 
  Bell, 
  CheckCircle,
  Package,
  ArrowRight,
  Phone,
  MessageSquare,
  // Added Signal icon to resolve "Cannot find name 'Signal'" error
  Signal
} from 'lucide-react';

const RiderApp: React.FC = () => {
  const [isOnline, setIsOnline] = useState(false);
  const [newOrderAlert, setNewOrderAlert] = useState(false);
  const [deliveryState, setDeliveryState] = useState<'idle' | 'accepted' | 'picked_up' | 'completed'>('idle');
  const [countdown, setCountdown] = useState(30);

  // Simulate incoming order after going online
  useEffect(() => {
    let timer: any;
    if (isOnline && deliveryState === 'idle' && !newOrderAlert) {
      timer = setTimeout(() => {
        setNewOrderAlert(true);
        setCountdown(30);
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [isOnline, deliveryState, newOrderAlert]);

  // Alert countdown
  useEffect(() => {
    let timer: any;
    if (newOrderAlert && countdown > 0) {
      timer = setInterval(() => setCountdown(c => c - 1), 1000);
    } else if (countdown === 0) {
      setNewOrderAlert(false);
    }
    return () => clearInterval(timer);
  }, [newOrderAlert, countdown]);

  const handleAccept = () => {
    setNewOrderAlert(false);
    setDeliveryState('accepted');
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Header Stat */}
      <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700 shadow-xl">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Today's Earnings</p>
          <Wallet size={16} className="text-orange-500" />
        </div>
        <h2 className="text-3xl font-black text-white tracking-tight">৳845.50</h2>
        <div className="mt-4 flex gap-4">
          <div className="flex-1 bg-slate-900/50 p-3 rounded-2xl">
            <p className="text-[10px] text-slate-500 font-bold uppercase">Trips</p>
            <p className="text-lg font-bold text-white">12</p>
          </div>
          <div className="flex-1 bg-slate-900/50 p-3 rounded-2xl">
            <p className="text-[10px] text-slate-500 font-bold uppercase">Hours</p>
            <p className="text-lg font-bold text-white">4.5</p>
          </div>
        </div>
      </div>

      {/* Online Toggle */}
      <div className={`p-6 rounded-3xl border flex items-center justify-between transition-all duration-500 ${isOnline ? 'bg-green-500/10 border-green-500/20' : 'bg-slate-800 border-slate-700'}`}>
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-2xl ${isOnline ? 'bg-green-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
            <Power size={24} />
          </div>
          <div>
            <h3 className={`font-black text-lg ${isOnline ? 'text-green-500' : 'text-slate-400'}`}>
              {isOnline ? 'You are Online' : 'You are Offline'}
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              {isOnline ? 'Waiting for nearby orders...' : 'Go online to start earning'}
            </p>
          </div>
        </div>
        <button 
          onClick={() => setIsOnline(!isOnline)}
          className={`w-14 h-8 rounded-full relative transition-colors ${isOnline ? 'bg-green-500' : 'bg-slate-600'}`}
        >
          <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${isOnline ? 'left-7' : 'left-1'}`}></div>
        </button>
      </div>

      {/* Recent History */}
      <div>
        <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest mb-4 px-2">Recent Trips</h3>
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="bg-slate-800 p-4 rounded-2xl border border-slate-700 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-700 rounded-lg">
                  <Package size={16} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Sultan's Dine</p>
                  <p className="text-[10px] text-slate-500 font-medium">Completed • 2:30 PM</p>
                </div>
              </div>
              <p className="font-black text-white">৳65</p>
            </div>
          ))}
        </div>
      </div>

      {/* Incoming Order Overlay */}
      {newOrderAlert && (
        <div className="absolute inset-0 z-50 p-4 flex items-end animate-in slide-in-from-bottom duration-500">
          <div className="bg-white rounded-[2.5rem] w-full p-8 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] border-t-4 border-orange-500">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="px-3 py-1 bg-orange-100 text-orange-600 text-[10px] font-black rounded-full uppercase tracking-tighter">New Order Nearby</span>
                <h4 className="text-2xl font-black text-slate-900 mt-2 tracking-tight">৳95.00 Earn</h4>
              </div>
              <div className="relative w-12 h-12 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle cx="24" cy="24" r="20" fill="none" stroke="#f1f5f9" strokeWidth="4" />
                  <circle 
                    cx="24" cy="24" r="20" fill="none" stroke="#f97316" strokeWidth="4" 
                    strokeDasharray="125.6" 
                    strokeDashoffset={125.6 * (1 - countdown/30)}
                    className="transition-all duration-1000"
                  />
                </svg>
                <span className="text-sm font-black text-orange-500">{countdown}s</span>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase leading-none">Pick Up</p>
                  <p className="text-sm font-bold text-slate-800">Sultan's Dine, Gulshan-1</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-orange-500 mt-1.5 shrink-0"></div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase leading-none">Deliver To</p>
                  <p className="text-sm font-bold text-slate-800">Banani Road 11, Dhaka</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setNewOrderAlert(false)}
                className="flex-1 py-4 bg-slate-100 text-slate-500 font-black rounded-2xl hover:bg-slate-200 transition-colors"
              >
                Pass
              </button>
              <button 
                onClick={handleAccept}
                className="flex-[2] py-4 bg-orange-500 text-white font-black rounded-2xl shadow-xl shadow-orange-200 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                Accept Order
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderActiveDelivery = () => (
    <div className="h-full flex flex-col animate-in fade-in duration-500">
      <div className="flex-1 -mx-6 -mt-6 bg-slate-200 relative overflow-hidden">
         {/* Map Simulation */}
         <img 
           src="https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/90.4125,23.8103,14,0/400x400?access_token=pk.eyJ1IjoiYmFyYWtrb2JhbWEiLCJhIjoiY2p4eG96M2RxMDM4ZjN4cDZ1MHR6eXJ6eCJ9.6YqE1lM_D6J5p5_E4x-6pA" 
           className="w-full h-full object-cover grayscale" 
         />
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-10 h-10 bg-orange-500 rounded-full border-2 border-white flex items-center justify-center shadow-2xl animate-pulse">
               <Navigation size={20} className="text-white" />
            </div>
         </div>
      </div>

      <div className="bg-slate-900 -mx-6 p-8 rounded-t-[2.5rem] border-t border-slate-800 shadow-2xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-1">
              {deliveryState === 'accepted' ? 'Picking Up from Sultan\'s Dine' : 'Delivering to Customer'}
            </p>
            <h4 className="text-xl font-black text-white leading-none">
              {deliveryState === 'accepted' ? 'Reach in 5 min' : 'Reach in 12 min'}
            </h4>
          </div>
          <div className="flex gap-2">
            <button className="p-3 bg-slate-800 rounded-full text-blue-400 border border-slate-700">
              <Phone size={20} />
            </button>
            <button className="p-3 bg-slate-800 rounded-full text-orange-400 border border-slate-700">
              <MessageSquare size={20} />
            </button>
          </div>
        </div>

        <div className="space-y-6 mb-8">
          <div className={`flex items-center gap-4 transition-opacity ${deliveryState === 'picked_up' ? 'opacity-30' : 'opacity-100'}`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${deliveryState === 'accepted' ? 'bg-orange-500 text-white' : 'bg-slate-800 text-slate-500'}`}>
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Sultan's Dine</p>
              <p className="text-xs text-slate-500 font-medium">House 14, Road 1, Gulshan-1</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${deliveryState === 'picked_up' ? 'bg-green-500 text-white' : 'bg-slate-800 text-slate-500'}`}>
              <User size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Ariful Islam</p>
              <p className="text-xs text-slate-500 font-medium">Banani Road 11, Block C</p>
            </div>
          </div>
        </div>

        <button 
          onClick={() => {
            if (deliveryState === 'accepted') setDeliveryState('picked_up');
            else if (deliveryState === 'picked_up') {
              setDeliveryState('completed');
              setTimeout(() => {
                setDeliveryState('idle');
              }, 2000);
            }
          }}
          className="w-full py-5 bg-white text-slate-900 font-black rounded-3xl shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-2 uppercase tracking-tight text-sm"
        >
          {deliveryState === 'accepted' ? 'Slide to Pick Up' : 'Slide to Complete'}
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );

  const renderSuccess = () => (
    <div className="h-full flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
      <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
        <CheckCircle size={48} className="text-green-500" />
      </div>
      <h2 className="text-3xl font-black text-white tracking-tight">Trip Completed!</h2>
      <p className="text-lg font-black text-orange-500 mt-2">+ ৳95.00 Earned</p>
      <div className="mt-8 px-8 py-2 bg-slate-800 rounded-full text-[10px] font-black text-slate-400 uppercase tracking-widest">
        Updating Wallet...
      </div>
    </div>
  );

  return (
    <div className="flex justify-center py-4 bg-slate-900/10 min-h-full">
      {/* Phone Frame - Dark Theme */}
      <div className="w-[360px] h-[720px] bg-slate-900 rounded-[3rem] border-[8px] border-slate-950 shadow-2xl relative overflow-hidden flex flex-col">
        {/* Status Bar */}
        <div className="h-8 w-full bg-slate-900 flex items-center justify-between px-8 pt-2">
          <span className="text-[10px] font-bold text-slate-400 tracking-tight">12:30</span>
          <div className="flex gap-2 items-center">
            <Signal size={12} className="text-slate-500" />
            <div className="w-4 h-2 bg-slate-500 rounded-[2px]"></div>
          </div>
        </div>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-auto p-6 scrollbar-hide">
          {deliveryState === 'completed' ? renderSuccess() : 
           (deliveryState === 'accepted' || deliveryState === 'picked_up') ? renderActiveDelivery() : 
           renderDashboard()}
        </div>

        {/* Bottom Bar Indicator */}
        <div className="h-8 w-full bg-slate-900 flex items-center justify-center">
          <div className="w-24 h-1 bg-slate-800 rounded-full"></div>
        </div>
      </div>

      {/* Logic Documentation */}
      <div className="hidden xl:block ml-12 max-w-sm space-y-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-orange-100 rounded-2xl text-orange-600">
              <Bell size={24} />
            </div>
            <h3 className="text-lg font-black text-slate-900 leading-tight">Order Accept Flow</h3>
          </div>
          
          <div className="space-y-6">
            <div className="relative pl-8">
              <div className="absolute left-0 top-1 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold">1</div>
              <p className="text-sm font-bold text-slate-800">WebSocket Broadcast</p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">Admin finds riders within 5km. Server broadcasts "Order Request" to those specific rider app IDs via Socket.io.</p>
            </div>
            
            <div className="relative pl-8">
              <div className="absolute left-0 top-1 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold">2</div>
              <p className="text-sm font-bold text-slate-800">Rider Handshake</p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">The first rider to tap "Accept" sends a response. The Server locks the order to that rider and cancels notifications for others.</p>
            </div>
            
            <div className="relative pl-8">
              <div className="absolute left-0 top-1 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold">3</div>
              <p className="text-sm font-bold text-slate-800">Status Sync</p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">As the rider slides "Pick Up," the Customer App UI updates in real-time to show "Rider has picked up your food."</p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-100">
             <button 
              onClick={() => setIsOnline(true)}
              className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-colors"
             >
               Test Online Trigger
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiderApp;
