
import React from 'react';
import { RoadmapItem } from '../types';
import { INITIAL_ROADMAP } from '../constants';
import { CheckCircle2, Circle, AlertCircle, Database } from 'lucide-react';

const Roadmap: React.FC = () => {
  const [items, setItems] = React.useState<RoadmapItem[]>([
    ...INITIAL_ROADMAP,
    { id: 'sb-1', category: 'Technical', task: 'Supabase Project Setup', completed: false, details: 'Create DB tables and enable real-time.' },
    { id: 'v-1', category: 'Technical', task: 'Vercel Multi-Site Deploy', completed: false, details: 'Deploy Admin, Rider, and Customer apps separately.' }
  ]);

  const toggleTask = (id: string) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const progress = Math.round((items.filter(i => i.completed).length / items.length) * 100);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Launch Roadmap</h2>
            <p className="text-slate-500 mt-1">Track your progress toward going live in Bangladesh.</p>
          </div>
          <div className="text-right">
            <span className="text-3xl font-bold text-orange-500">{progress}%</span>
            <p className="text-xs text-slate-400 font-medium tracking-wider uppercase">Complete</p>
          </div>
        </div>
        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
          <div className="bg-orange-500 h-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="space-y-4">
        {['Technical', 'Business', 'Operations'].map((cat) => (
          <div key={cat} className="space-y-3">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest pl-2">{cat}</h3>
            {items.filter(i => i.category === cat).map((item) => (
              <div 
                key={item.id}
                onClick={() => toggleTask(item.id)}
                className={`flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                  item.completed 
                    ? 'bg-green-50 border-green-100 opacity-75' 
                    : 'bg-white border-slate-200 hover:border-orange-200 hover:shadow-md'
                }`}
              >
                <div className="mt-0.5">
                  {item.completed ? (
                    <CheckCircle2 className="text-green-500" size={24} />
                  ) : (
                    <Circle className="text-slate-300" size={24} />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className={`font-semibold ${item.completed ? 'line-through text-slate-500' : 'text-slate-800'}`}>
                    {item.task}
                  </h4>
                  <p className="text-sm text-slate-500 mt-1">{item.details}</p>
                </div>
                {!item.completed && cat === 'Business' && (
                  <div className="flex items-center gap-1 text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded">
                    <AlertCircle size={14} />
                    High Priority
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
      
      <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        <Database className="absolute -right-4 -bottom-4 text-white/5" size={120} />
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <AlertCircle className="text-orange-500" />
          Multi-App Architecture Tip
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed mb-6">
          আপনার ৩টি আলাদা অ্যাপকে কানেক্ট করার জন্য **Supabase Real-time** ব্যবহার করুন। যখনই Customer App থেকে ডাটাবেসে নতুন রো ইনসার্ট হবে, সাথে সাথে Admin এবং Rider অ্যাপ সেটি জানতে পারবে কোনো রিফ্রেশ ছাড়াই! 
        </p>
        <div className="bg-white/10 p-4 rounded-xl border border-white/10">
           <code className="text-orange-400 text-xs font-mono">
             // SQL for Orders Table <br/>
             CREATE TABLE orders (id uuid, status text, price numeric);
           </code>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
