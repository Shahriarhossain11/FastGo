
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { ShoppingBag, Users, DollarSign, ShieldCheck, Database, Wifi } from 'lucide-react';

const data = [
  { name: '08:00', orders: 12, revenue: 3500 },
  { name: '10:00', orders: 45, revenue: 12000 },
  { name: '12:00', orders: 120, revenue: 32000 },
  { name: '14:00', orders: 85, revenue: 21000 },
  { name: '16:00', orders: 60, revenue: 15000 },
  { name: '18:00', orders: 150, revenue: 42000 },
  { name: '20:00', orders: 180, revenue: 55000 },
];

const StatCard = ({ title, value, icon: Icon, color, trend }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
      <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend >= 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
        {trend > 0 ? '+' : ''}{trend}%
      </span>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold mt-1 tracking-tight">{value}</p>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* DB Connection Status Bar */}
      <div className="flex items-center justify-between bg-slate-900 text-white px-6 py-3 rounded-2xl border border-white/10">
        <div className="flex items-center gap-3">
          <Database size={18} className="text-blue-400" />
          <span className="text-sm font-bold">Supabase Real-time:</span>
          <span className="flex items-center gap-2 text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full font-black uppercase tracking-tighter">
            <Wifi size={12} /> Connected
          </span>
        </div>
        <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          Vercel Multi-Deployment Mode: ACTIVE
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Today's Orders" value="652" icon={ShoppingBag} color="bg-orange-500" trend={12} />
        <StatCard title="Admin Commission" value="৳21,375" icon={ShieldCheck} color="bg-indigo-500" trend={15} />
        <StatCard title="Active Riders" value="48" icon={Users} color="bg-blue-500" trend={-2} />
        <StatCard title="Avg. Order Value" value="৳420" icon={DollarSign} color="bg-green-500" trend={5} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Revenue Analytics</h3>
            <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1 text-xs font-bold outline-none">
              <option>Today</option>
              <option>Last 7 Days</option>
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} style={{fontSize: '12px'}} />
                <YAxis axisLine={false} tickLine={false} style={{fontSize: '12px'}} />
                <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}} />
                <Area type="monotone" dataKey="revenue" stroke="#f97316" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold mb-6">Commission Structure</h3>
          <div className="space-y-4">
            {[
              { label: 'Restaurant Commission', value: '15%', desc: 'Base commission on every order', color: 'bg-orange-100 text-orange-600' },
              { label: 'Service Fee', value: '৳10', desc: 'Flat fee per order from customers', color: 'bg-blue-100 text-blue-600' },
              { label: 'Rider Pay Ratio', value: '70%', desc: 'Percentage of delivery fee to rider', color: 'bg-green-100 text-green-600' },
            ].map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 flex items-center justify-between group hover:bg-white hover:border-orange-200 transition-all">
                <div className="flex gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold ${item.color}`}>
                    {item.value}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{item.label}</h4>
                    <p className="text-xs text-slate-500">{item.desc}</p>
                  </div>
                </div>
                <button className="text-xs font-bold text-slate-400 group-hover:text-orange-500">Edit</button>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Global Admin Commission</span>
            <span className="text-sm font-black text-slate-900">৳2.4M (Monthly Projected)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
