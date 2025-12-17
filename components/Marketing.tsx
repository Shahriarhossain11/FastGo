
import React from 'react';
import { INITIAL_PROMOS, INITIAL_BANNERS } from '../constants';
import { Tag, Image as ImageIcon, Plus, Percent, Clock } from 'lucide-react';

const Marketing: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Promo Codes Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Tag className="text-orange-500" size={20} />
            Active Promo Codes
          </h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-xl text-sm font-bold hover:bg-orange-600 transition-all">
            <Plus size={16} />
            New Promo
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INITIAL_PROMOS.map((promo) => (
            <div key={promo.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 bg-orange-50 rounded-bl-2xl">
                <Percent size={16} className="text-orange-500" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tighter">{promo.code}</h3>
              <p className="text-sm text-slate-500 mt-1">
                {promo.type === 'percentage' ? `${promo.discount}% Off` : `৳${promo.discount} Off`}
              </p>
              <div className="mt-6 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Usage Progress</span>
                  <span className="font-bold">{promo.used}/{promo.usageLimit}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-orange-500 h-full" 
                    style={{ width: `${(promo.used / promo.usageLimit) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Banners Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <ImageIcon className="text-blue-500" size={20} />
            Marketing Banners
          </h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all">
            <Plus size={16} />
            Add Banner
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {INITIAL_BANNERS.map((banner) => (
            <div key={banner.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden group hover:shadow-lg transition-all">
              <div className="h-40 overflow-hidden relative">
                <img src={banner.image} alt={banner.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="px-2 py-1 bg-green-500 text-white text-[10px] font-bold rounded uppercase">Active</span>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <h4 className="font-bold text-slate-800">{banner.title}</h4>
                <div className="flex gap-2">
                  <button className="text-xs font-bold text-slate-400 hover:text-slate-900">Edit</button>
                  <button className="text-xs font-bold text-rose-500 hover:text-rose-700">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Marketing;
