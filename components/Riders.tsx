
import React from 'react';
import { INITIAL_RIDERS } from '../constants';
import { Bike, Battery, MapPin, Signal, Wallet, ArrowUpRight } from 'lucide-react';

const Riders: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Rider List */}
      <div className="lg:col-span-1 space-y-4 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
        {INITIAL_RIDERS.map((rider) => (
          <div key={rider.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-orange-500 hover:shadow-md transition-all cursor-pointer group">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-orange-50 transition-colors">
                  <Bike className="text-slate-500 group-hover:text-orange-500" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{rider.name}</h4>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{rider.id}</p>
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                rider.status === 'on-delivery' ? 'bg-indigo-100 text-indigo-700' :
                rider.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
              }`}>
                {rider.status}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 my-4 p-3 bg-slate-50 rounded-lg">
              <div className="space-y-1">
                <p className="text-[9px] font-black text-slate-400 uppercase">Wallet</p>
                <p className="text-sm font-bold text-slate-800 flex items-center gap-1">
                  ৳{rider.wallet}
                  <ArrowUpRight size={12} className="text-green-500" />
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[9px] font-black text-slate-400 uppercase">Battery</p>
                <div className="flex items-center gap-1 text-sm font-bold text-slate-800">
                   <Battery size={14} className={rider.battery < 20 ? 'text-red-500' : 'text-green-500'} />
                   {rider.battery}%
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <Signal size={12} className="text-blue-500" />
                Online Since 08:30 AM
              </div>
              <button className="text-xs font-bold text-orange-500 hover:underline">Manage Rider</button>
            </div>
          </div>
        ))}
      </div>

      {/* Map Simulation */}
      <div className="lg:col-span-2 bg-slate-200 rounded-2xl relative overflow-hidden h-[700px] border border-slate-300">
        <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/90.4125,23.8103,13,0/800x600?access_token=pk.eyJ1IjoiYmFyYWtrb2JhbWEiLCJhIjoiY2p4eG96M2RxMDM4ZjN4cDZ1MHR6eXJ6eCJ9.6YqE1lM_D6J5p5_E4x-6pA')] bg-cover bg-center opacity-80">
          {/* Animated Pings */}
          {INITIAL_RIDERS.map((rider, idx) => (
            <div 
              key={rider.id}
              className="absolute group"
              style={{
                top: `${30 + (idx * 20)}%`,
                left: `${40 + (idx * 15)}%`
              }}
            >
              <div className="relative">
                <div className="w-12 h-12 bg-orange-500/20 rounded-full animate-ping absolute -inset-1"></div>
                <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-white border-2 border-white relative shadow-2xl transition-transform hover:scale-125 z-10 cursor-pointer">
                  <Bike size={20} className={rider.status === 'on-delivery' ? 'text-orange-500' : 'text-green-400'} />
                </div>
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 invisible group-hover:visible whitespace-nowrap bg-slate-900 text-white text-[10px] px-3 py-2 rounded-xl shadow-2xl z-20">
                  <p className="font-black">{rider.name}</p>
                  <p className="text-slate-400">Order: {rider.status === 'on-delivery' ? 'FG-1024' : 'Awaiting'}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur p-4 rounded-xl border border-slate-200 shadow-xl max-w-xs">
           <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Zone Statistics</h4>
           <div className="space-y-2">
              <div className="flex justify-between items-center">
                 <span className="text-xs font-medium text-slate-600">Total Rides</span>
                 <span className="text-sm font-bold">128</span>
              </div>
              <div className="flex justify-between items-center">
                 <span className="text-xs font-medium text-slate-600">Pending</span>
                 <span className="text-sm font-bold text-orange-500">12</span>
              </div>
              <div className="flex justify-between items-center">
                 <span className="text-xs font-medium text-slate-600">Average ETA</span>
                 <span className="text-sm font-bold text-blue-500">22 min</span>
              </div>
           </div>
        </div>

        <div className="absolute bottom-6 left-6 right-6 bg-slate-900/95 backdrop-blur-md p-5 rounded-2xl border border-white/10 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-500 rounded-xl">
               <MapPin className="text-white" size={24} />
            </div>
            <div>
              <h4 className="text-white font-black tracking-tight">Gulshan-1 Operations</h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase">48 Active Hubs Across Dhaka</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="text-center border-r border-white/10 pr-6">
              <p className="text-xl font-black text-white">32</p>
              <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Online</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-black text-orange-500">16</p>
              <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest">Busy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Riders;
