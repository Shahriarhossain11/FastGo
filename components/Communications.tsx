
import React, { useState } from 'react';
import { Bell, Send, Users, Smartphone, Store, Bike as BikeIcon, History } from 'lucide-react';

const Communications: React.FC = () => {
  const [target, setTarget] = useState<'all' | 'users' | 'merchants' | 'riders'>('all');

  const history = [
    { title: 'Rain Alert!', body: 'Stay safe and drive slow. Demand is high!', target: 'riders', time: '2 hours ago' },
    { title: 'Friday Offer', body: 'Get 20% off on all restaurants today.', target: 'users', time: '5 hours ago' },
  ];

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Send className="text-orange-500" size={20} />
            Send Push Notification
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Target Audience</label>
              <div className="flex gap-2">
                {[
                  { id: 'all', label: 'All', icon: Users },
                  { id: 'users', label: 'Customers', icon: Smartphone },
                  { id: 'merchants', label: 'Merchants', icon: Store },
                  { id: 'riders', label: 'Riders', icon: BikeIcon },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTarget(t.id as any)}
                    className={`flex-1 py-3 px-2 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                      target === t.id ? 'bg-orange-500 text-white border-orange-600 shadow-lg' : 'bg-white text-slate-500 border-slate-200'
                    }`}
                  >
                    <t.icon size={20} />
                    <span className="text-[10px] font-bold">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Message Title</label>
              <input type="text" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" placeholder="e.g. Flash Sale Alert!" />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Message Body</label>
              <textarea rows={3} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none resize-none" placeholder="Enter your notification details here..."></textarea>
            </div>

            <button className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
              <Send size={18} />
              Broadcast Notification
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-bold flex items-center gap-2 mb-6">
            <History size={16} />
            Recent History
          </h3>
          <div className="space-y-4">
            {history.map((h, i) => (
              <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 uppercase text-slate-600">{h.target}</span>
                  <span className="text-[10px] text-slate-400">{h.time}</span>
                </div>
                <h4 className="text-sm font-bold">{h.title}</h4>
                <p className="text-xs text-slate-500 line-clamp-2 mt-1">{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Communications;
