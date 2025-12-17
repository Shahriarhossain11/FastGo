
import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Star, 
  ShoppingBag, 
  ChevronLeft, 
  Plus, 
  Minus,
  CheckCircle,
  Clock,
  Bike
} from 'lucide-react';
import { INITIAL_RESTAURANTS } from '../constants';

const MENU_ITEMS = [
  { id: 'm1', name: 'Kacchi Biryani', price: 350, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=400&q=80' },
  { id: 'm2', name: 'Chicken Roast', price: 180, image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=400&q=80' },
  { id: 'm3', name: 'Borhani', price: 60, image: 'https://images.unsplash.com/photo-1544145945-f904253d0c7e?auto=format&fit=crop&w=400&q=80' },
];

const CustomerApp: React.FC = () => {
  const [screen, setScreen] = useState<'home' | 'menu' | 'cart' | 'success'>('home');
  const [selectedRes, setSelectedRes] = useState<any>(null);
  const [cart, setCart] = useState<{item: any, qty: number}[]>([]);

  const addToCart = (item: any) => {
    setCart(prev => {
      const existing = prev.find(i => i.item.id === item.id);
      if (existing) return prev.map(i => i.item.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { item, qty: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.map(i => i.item.id === itemId ? { ...i, qty: Math.max(0, i.qty - 1) } : i).filter(i => i.qty > 0));
  };

  const cartTotal = cart.reduce((sum, i) => sum + (i.item.price * i.qty), 0);

  const renderHomeScreen = () => (
    <div className="animate-in fade-in duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-orange-100 rounded-lg">
            <MapPin size={18} className="text-orange-600" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase leading-none">Deliver To</p>
            <p className="text-sm font-bold text-slate-800 truncate w-32">Gulshan-1, Dhaka</p>
          </div>
        </div>
        <div className="relative">
          <ShoppingBag size={24} className="text-slate-800" />
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
              {cart.reduce((sum, i) => sum + i.qty, 0)}
            </span>
          )}
        </div>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
        <input 
          type="text" 
          placeholder="Search for biryani, burgers..."
          className="w-full pl-10 pr-4 py-3 bg-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
        />
      </div>

      <h2 className="text-lg font-black text-slate-900 mb-4 tracking-tight">Popular Near You</h2>
      <div className="space-y-4">
        {INITIAL_RESTAURANTS.map((res) => (
          <div 
            key={res.id} 
            onClick={() => { setSelectedRes(res); setScreen('menu'); }}
            className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm active:scale-[0.98] transition-all cursor-pointer"
          >
            <div className="h-40 bg-slate-200 overflow-hidden relative">
              <img 
                src={`https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80`} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute top-3 right-3 px-2 py-1 bg-white/90 backdrop-blur rounded-lg flex items-center gap-1 shadow-sm">
                <Star size={12} className="text-yellow-500 fill-yellow-500" />
                <span className="text-[10px] font-black">{res.rating}</span>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-bold text-slate-800">{res.name}</h3>
                <span className="text-[10px] font-bold text-green-600">৳৳৳</span>
              </div>
              <div className="flex items-center gap-3 text-[10px] font-medium text-slate-400">
                <span className="flex items-center gap-1"><Clock size={10} /> 25-35 min</span>
                <span>•</span>
                <span>Free Delivery</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMenuScreen = () => (
    <div className="animate-in slide-in-from-right duration-300">
      <button onClick={() => setScreen('home')} className="mb-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors">
        <ChevronLeft size={20} />
      </button>
      
      <div className="mb-6">
        <h2 className="text-2xl font-black text-slate-900 leading-tight">{selectedRes?.name}</h2>
        <div className="flex items-center gap-2 mt-2">
          <Star size={14} className="text-yellow-500 fill-yellow-500" />
          <span className="text-sm font-bold">{selectedRes?.rating} (500+ ratings)</span>
        </div>
      </div>

      <div className="space-y-4 pb-24">
        {MENU_ITEMS.map((item) => {
          const inCart = cart.find(i => i.item.id === item.id);
          return (
            <div key={item.id} className="flex gap-4 p-4 bg-white rounded-3xl border border-slate-100">
              <div className="w-20 h-20 bg-slate-100 rounded-2xl overflow-hidden shrink-0">
                <img src={item.image} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-slate-800">{item.name}</h4>
                  <p className="text-sm font-black text-orange-600 mt-0.5">৳{item.price}</p>
                </div>
                <div className="flex items-center justify-end">
                  {inCart ? (
                    <div className="flex items-center gap-3 bg-orange-500 text-white rounded-full px-1 py-1">
                      <button onClick={() => removeFromCart(item.id)} className="w-6 h-6 flex items-center justify-center hover:bg-orange-600 rounded-full transition-colors">
                        <Minus size={14} />
                      </button>
                      <span className="text-xs font-black">{inCart.qty}</span>
                      <button onClick={() => addToCart(item)} className="w-6 h-6 flex items-center justify-center hover:bg-orange-600 rounded-full transition-colors">
                        <Plus size={14} />
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => addToCart(item)}
                      className="p-1.5 bg-orange-100 text-orange-600 rounded-full hover:bg-orange-200 transition-colors"
                    >
                      <Plus size={20} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {cart.length > 0 && (
        <div className="absolute bottom-4 left-4 right-4 animate-in slide-in-from-bottom duration-300">
          <button 
            onClick={() => setScreen('cart')}
            className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black flex items-center justify-between px-6 shadow-2xl active:scale-95 transition-all"
          >
            <div className="flex items-center gap-2">
              <span className="bg-white/20 px-2 py-0.5 rounded text-xs">{cart.reduce((sum, i) => sum + i.qty, 0)}</span>
              <span>View Cart</span>
            </div>
            <span>৳{cartTotal}</span>
          </button>
        </div>
      )}
    </div>
  );

  const renderCartScreen = () => (
    <div className="animate-in slide-in-from-bottom duration-300">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => setScreen('menu')} className="p-2 bg-slate-100 rounded-full">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-xl font-black text-slate-900">Your Cart</h2>
      </div>

      <div className="space-y-6">
        {cart.map((item) => (
          <div key={item.item.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-slate-100 rounded-xl overflow-hidden">
                <img src={item.item.image} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">{item.item.name}</h4>
                <p className="text-xs font-medium text-slate-400">৳{item.item.price} x {item.qty}</p>
              </div>
            </div>
            <p className="font-black text-slate-800">৳{item.item.price * item.qty}</p>
          </div>
        ))}

        <div className="pt-8 border-t border-slate-100 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 font-medium">Subtotal</span>
            <span className="font-bold">৳{cartTotal}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 font-medium">Delivery Fee</span>
            <span className="text-green-600 font-bold">Free</span>
          </div>
          <div className="flex justify-between text-lg pt-4">
            <span className="font-black text-slate-900">Total</span>
            <span className="font-black text-orange-600">৳{cartTotal}</span>
          </div>
        </div>

        <div className="pt-8">
          <button 
            onClick={() => { setScreen('success'); setCart([]); }}
            className="w-full py-4 bg-orange-500 text-white rounded-3xl font-black shadow-xl shadow-orange-200 active:scale-95 transition-all"
          >
            Checkout with bKash
          </button>
        </div>
      </div>
    </div>
  );

  const renderSuccessScreen = () => (
    <div className="h-full flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
        <CheckCircle size={40} className="text-green-600" />
      </div>
      <h2 className="text-2xl font-black text-slate-900 leading-tight">FastGo Order Confirmed!</h2>
      <p className="text-sm text-slate-400 mt-2 px-8">Your food from {selectedRes?.name} will be delivered in 30 minutes.</p>
      
      <div className="mt-12 p-6 bg-slate-50 rounded-3xl border border-slate-100 w-full">
         <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-slate-100">
               <Bike size={24} className="text-orange-500" />
            </div>
            <div className="text-left">
               <p className="text-xs font-black text-slate-400 uppercase tracking-widest leading-none">Your Rider</p>
               <h4 className="font-bold text-slate-800">Sakib Ahmed</h4>
            </div>
         </div>
         <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div className="bg-orange-500 h-full w-1/3 animate-pulse"></div>
         </div>
         <p className="text-[10px] font-black text-slate-400 uppercase mt-2">Rider is picking up your order...</p>
      </div>

      <button 
        onClick={() => setScreen('home')}
        className="mt-8 text-orange-600 font-black hover:underline"
      >
        Order More?
      </button>
    </div>
  );

  return (
    <div className="flex justify-center py-4 bg-slate-100 min-h-full">
      {/* Phone Frame */}
      <div className="w-[360px] h-[720px] bg-white rounded-[3rem] border-[8px] border-slate-900 shadow-2xl relative overflow-hidden flex flex-col">
        {/* Status Bar */}
        <div className="h-8 w-full bg-white flex items-center justify-between px-8 pt-2">
          <span className="text-[10px] font-bold">12:30</span>
          <div className="flex gap-1 items-center">
            <div className="w-2 h-2 bg-slate-800 rounded-full"></div>
            <div className="w-3 h-2 bg-slate-800 rounded-sm"></div>
          </div>
        </div>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-auto p-6 scrollbar-hide">
          {screen === 'home' && renderHomeScreen()}
          {screen === 'menu' && renderMenuScreen()}
          {screen === 'cart' && renderCartScreen()}
          {screen === 'success' && renderSuccessScreen()}
        </div>

        {/* Bottom Bar Indicator */}
        <div className="h-8 w-full bg-white flex items-center justify-center">
          <div className="w-24 h-1 bg-slate-200 rounded-full"></div>
        </div>
      </div>
      
      {/* Help Panel */}
      <div className="hidden xl:block ml-12 max-w-xs space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-black text-slate-400 uppercase mb-4 tracking-tighter">Simulation Guide</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            This is the **Customer App Pillar**. Use this to test the end-to-end ordering flow. 
          </p>
          <ul className="mt-4 space-y-2">
            <li className="text-xs font-bold flex items-center gap-2"><div className="w-1 h-1 bg-orange-500 rounded-full"></div> Select Restaurant</li>
            <li className="text-xs font-bold flex items-center gap-2"><div className="w-1 h-1 bg-orange-500 rounded-full"></div> Add items to Cart</li>
            <li className="text-xs font-bold flex items-center gap-2"><div className="w-1 h-1 bg-orange-500 rounded-full"></div> Sim Checkout</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CustomerApp;
