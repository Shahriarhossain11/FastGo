
import React, { useState } from 'react';
import { INITIAL_RESTAURANTS } from '../constants';
import { Restaurant } from '../types';
import { 
  Search, 
  Plus, 
  Star, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  X,
  CheckCircle2,
  AlertCircle,
  Percent
} from 'lucide-react';

const Restaurants: React.FC = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>(INITIAL_RESTAURANTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingRestaurant, setEditingRestaurant] = useState<Restaurant | null>(null);
  const [newRestaurant, setNewRestaurant] = useState({ name: '', status: 'open' as const });

  const filteredRestaurants = restaurants.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddRestaurant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRestaurant.name) return;

    const restaurant: Restaurant = {
      id: `RES-0${restaurants.length + 1}`,
      name: newRestaurant.name,
      rating: 5.0,
      activeOrders: 0,
      status: newRestaurant.status,
      commissionRate: 15,
    };

    setRestaurants([...restaurants, restaurant]);
    setNewRestaurant({ name: '', status: 'open' });
    setIsAddModalOpen(false);
  };

  const handleEditRestaurant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRestaurant) return;

    setRestaurants(restaurants.map(r => 
      r.id === editingRestaurant.id ? editingRestaurant : r
    ));
    setEditingRestaurant(null);
  };

  const toggleStatus = (id: string) => {
    setRestaurants(restaurants.map(r => 
      r.id === id ? { ...r, status: r.status === 'open' ? 'closed' : 'open' } : r
    ));
  };

  const handleDeleteRestaurant = (id: string) => {
    if (window.confirm('Are you sure you want to remove this merchant?')) {
      setRestaurants(restaurants.filter(r => r.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search merchants..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
          />
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center justify-center gap-2 px-6 py-2 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 shadow-sm transition-all active:scale-95"
        >
          <Plus size={18} />
          Add Merchant
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Partners</p>
            <p className="text-2xl font-bold">{restaurants.length}</p>
          </div>
          <div className="p-2 bg-orange-50 rounded-lg text-orange-500">
            <CheckCircle2 size={24} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Today</p>
            <p className="text-2xl font-bold">{restaurants.filter(r => r.status === 'open').length}</p>
          </div>
          <div className="p-2 bg-green-50 rounded-lg text-green-500">
            <AlertCircle size={24} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avg. Rating</p>
            <p className="text-2xl font-bold">
              {(restaurants.reduce((acc, r) => acc + r.rating, 0) / (restaurants.length || 1)).toFixed(1)}
            </p>
          </div>
          <div className="p-2 bg-yellow-50 rounded-lg text-yellow-500">
            <Star size={24} fill="currentColor" />
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Merchant Name</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Rating</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Active Orders</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Commission</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRestaurants.map((restaurant) => (
                <tr key={restaurant.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-slate-500 uppercase">
                        {restaurant.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-800">{restaurant.name}</div>
                        <div className="text-[10px] text-slate-400 font-medium">ID: {restaurant.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star size={16} fill="currentColor" />
                      <span>{restaurant.rating.toFixed(1)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className={`font-bold ${restaurant.activeOrders > 0 ? 'text-orange-500' : 'text-slate-400'}`}>
                        {restaurant.activeOrders} Orders
                      </span>
                      {restaurant.activeOrders > 0 && (
                        <span className="text-[10px] text-green-500 font-medium">Processing</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 group/comm">
                      <span className="font-bold text-slate-700">{restaurant.commissionRate}%</span>
                      <button 
                        onClick={() => setEditingRestaurant(restaurant)}
                        className="p-1 text-slate-400 hover:text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Edit Commission"
                      >
                        <Edit2 size={12} />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => toggleStatus(restaurant.id)}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
                        restaurant.status === 'open' 
                          ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                          : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                      }`}
                    >
                      {restaurant.status}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => setEditingRestaurant(restaurant)}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDeleteRestaurant(restaurant.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-slate-600">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Restaurant Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsAddModalOpen(false)}></div>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800">Onboard New Merchant</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAddRestaurant} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Restaurant Name</label>
                <input 
                  autoFocus
                  type="text" 
                  value={newRestaurant.name}
                  onChange={(e) => setNewRestaurant({...newRestaurant, name: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="e.g. Chillox"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Initial Status</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setNewRestaurant({...newRestaurant, status: 'open'})}
                    className={`flex-1 py-2 rounded-xl border font-bold text-sm transition-all ${
                      newRestaurant.status === 'open' ? 'bg-green-500 text-white border-green-600' : 'bg-white text-slate-500 border-slate-200'
                    }`}
                  >
                    Open
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewRestaurant({...newRestaurant, status: 'closed'})}
                    className={`flex-1 py-2 rounded-xl border font-bold text-sm transition-all ${
                      newRestaurant.status === 'closed' ? 'bg-rose-500 text-white border-rose-600' : 'bg-white text-slate-500 border-slate-200'
                    }`}
                  >
                    Closed
                  </button>
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-3 text-slate-600 font-bold hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 shadow-lg shadow-orange-200 transition-all active:scale-95"
                >
                  Onboard
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Restaurant Modal */}
      {editingRestaurant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setEditingRestaurant(null)}></div>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800">Edit Merchant Details</h3>
              <button onClick={() => setEditingRestaurant(null)} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleEditRestaurant} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Restaurant Name</label>
                <input 
                  autoFocus
                  type="text" 
                  value={editingRestaurant.name}
                  onChange={(e) => setEditingRestaurant({...editingRestaurant, name: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="e.g. Chillox"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Rating</label>
                  <input 
                    type="number" 
                    step="0.1"
                    min="0"
                    max="5"
                    value={editingRestaurant.rating}
                    onChange={(e) => setEditingRestaurant({...editingRestaurant, rating: parseFloat(e.target.value)})}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Commission (%)</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      min="0"
                      max="100"
                      value={editingRestaurant.commissionRate}
                      onChange={(e) => setEditingRestaurant({...editingRestaurant, commissionRate: parseInt(e.target.value) || 0})}
                      className="w-full pl-4 pr-10 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    <Percent size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Status</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingRestaurant({...editingRestaurant, status: 'open'})}
                    className={`flex-1 py-2 rounded-xl border font-bold text-sm transition-all ${
                      editingRestaurant.status === 'open' ? 'bg-green-500 text-white border-green-600' : 'bg-white text-slate-500 border-slate-200'
                    }`}
                  >
                    Open
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingRestaurant({...editingRestaurant, status: 'closed'})}
                    className={`flex-1 py-2 rounded-xl border font-bold text-sm transition-all ${
                      editingRestaurant.status === 'closed' ? 'bg-rose-500 text-white border-rose-600' : 'bg-white text-slate-500 border-slate-200'
                    }`}
                  >
                    Closed
                  </button>
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setEditingRestaurant(null)}
                  className="flex-1 py-3 text-slate-600 font-bold hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 shadow-lg shadow-orange-200 transition-all active:scale-95"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Restaurants;
