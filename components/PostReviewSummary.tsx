
import React, { useState, useMemo } from 'react';
import { Product, KPI } from '../types';
import { DEPARTMENTS } from '../constants';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart as RePieChart,
  Pie,
} from 'recharts';
import { 
  CheckCircle2, 
  Zap, 
  TrendingUp, 
  ShieldCheck, 
  DollarSign, 
  Package, 
  BrainCircuit, 
  ChevronRight,
  Filter,
  BarChart3,
  PieChart
} from 'lucide-react';

interface PostReviewSummaryProps {
  products: Product[];
}

const PostReviewSummary: React.FC<PostReviewSummaryProps> = ({ products }) => {
  const [activeDept, setActiveDept] = useState('all');
  const [activeSubCat, setActiveSubCat] = useState('All');

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesDept = activeDept === 'all' || p.category === activeDept;
      const matchesSubCat = activeSubCat === 'All' || p.subCategory === activeSubCat;
      return matchesDept && matchesSubCat;
    });
  }, [products, activeDept, activeSubCat]);

  const stats = useMemo(() => {
    const totalRev = filteredProducts.reduce((acc, p) => acc + (p.plannedUnits || p.forecastedDemand) * p.price, 0);
    const totalCost = filteredProducts.reduce((acc, p) => acc + (p.plannedUnits || p.forecastedDemand) * p.cost, 0);
    const totalUnits = filteredProducts.reduce((acc, p) => acc + (p.plannedUnits || p.forecastedDemand), 0);
    const avgIMU = totalRev > 0 ? ((totalRev - totalCost) / totalRev) * 100 : 0;
    
    // GMROI Formula: (Gross Margin / Average Inventory Cost) * Turnover
    const avgTurnover = filteredProducts.reduce((acc, p) => acc + p.turnoverRate, 0) / (filteredProducts.length || 1);
    const gmroi = totalCost > 0 ? ((totalRev - totalCost) / totalCost) * (avgTurnover / 4) : 0;

    return {
      units: totalUnits,
      imu: avgIMU.toFixed(1),
      revenue: (totalRev / 1000000).toFixed(1),
      gmroi: gmroi.toFixed(1)
    };
  }, [filteredProducts]);

  const segmentData = [
    { name: 'Core', value: 45, color: '#4f46e5' },
    { name: 'Trend', value: 35, color: '#10b981' },
    { name: 'Test', value: 20, color: '#f59e0b' },
  ];

  const currentSubCats = DEPARTMENTS.find(d => d.id === activeDept)?.subCats || [];

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
        <div>
          <h2 className="text-4xl font-serif font-bold text-slate-900 leading-tight">Post-Review Range Summary</h2>
          <p className="text-slate-500 mt-2 text-lg font-medium">Validation of National Buy Commitment</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4 bg-white p-2 rounded-[28px] border border-slate-100 shadow-sm">
           <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-2xl border border-slate-100">
             <Filter size={16} className="text-slate-400" />
             <select 
               value={activeDept} 
               onChange={(e) => { setActiveDept(e.target.value); setActiveSubCat('All'); }}
               className="bg-transparent text-sm font-bold text-slate-700 outline-none"
             >
               {DEPARTMENTS.map(d => <option key={d.id} value={d.id}>{d.label}</option>)}
             </select>
           </div>
           {currentSubCats.length > 0 && (
             <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-2xl border border-slate-100">
                <select 
                  value={activeSubCat} 
                  onChange={(e) => setActiveSubCat(e.target.value)}
                  className="bg-transparent text-sm font-bold text-slate-700 outline-none"
                >
                  <option value="All">All Sub-Categories</option>
                  {currentSubCats.map(sc => <option key={sc} value={sc}>{sc}</option>)}
                </select>
             </div>
           )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Total Buy Units', value: stats.units.toLocaleString(), icon: Package, color: 'bg-indigo-50 text-indigo-600' },
          { label: 'Projected IMU %', value: `${stats.imu}%`, icon: DollarSign, color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Assortment Value', value: `$${stats.revenue}M`, icon: TrendingUp, color: 'bg-amber-50 text-amber-600' },
          { label: 'Estimated GMROI', value: `${stats.gmroi}x`, icon: Zap, color: 'bg-rose-50 text-rose-600' }
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex items-center gap-6">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.color}`}>
              <item.icon size={28} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
              <h3 className="text-3xl font-bold text-slate-900 font-serif">{item.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 bg-white p-10 rounded-[56px] shadow-sm border border-slate-100">
           <div className="flex items-center justify-between mb-10">
              <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                 <BarChart3 className="text-indigo-600" size={28} />
                 Composition by Tier (National)
              </h3>
              <div className="px-4 py-2 bg-slate-50 rounded-xl text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                 Volume Distribution
              </div>
           </div>

           <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={[
                   { name: 'Entry', units: 450000, margin: 72 },
                   { name: 'Mid', units: 1200000, margin: 68 },
                   { name: 'Premium', units: 350000, margin: 62 },
                   { name: 'Luxury', units: 80000, margin: 55 },
                 ]}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} tickFormatter={(val) => `${val/1000}k`} />
                    <Tooltip 
                      cursor={{fill: '#f8fafc'}}
                      contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '15px' }}
                    />
                    <Bar dataKey="units" radius={[10, 10, 0, 0]}>
                       <Cell fill="#6366f1" />
                       <Cell fill="#4f46e5" />
                       <Cell fill="#4338ca" />
                       <Cell fill="#3730a3" />
                    </Bar>
                 </BarChart>
              </ResponsiveContainer>
           </div>
           
           <div className="mt-10 pt-10 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Planned Style Width</p>
                 <p className="text-2xl font-bold text-slate-900">{filteredProducts.length} Options</p>
              </div>
              <div className="space-y-2">
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Avg. Depth per Store</p>
                 <p className="text-2xl font-bold text-slate-900">{Math.round((stats.units / (filteredProducts.length || 1)) / 500)} Units</p>
              </div>
              <div className="space-y-2">
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">National OTB Hit</p>
                 <p className="text-2xl font-bold text-emerald-600">${stats.revenue}M</p>
              </div>
           </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
           <div className="bg-slate-900 p-10 rounded-[56px] text-white shadow-2xl relative overflow-hidden flex flex-col h-full">
              <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none"><PieChart size={160} /></div>
              <h3 className="text-xl font-bold mb-10 flex items-center gap-3 relative z-10">
                 <Zap size={24} className="text-amber-400" />
                 AI Range Analysis
              </h3>
              
              <div className="flex-1 space-y-8 relative z-10">
                 <div className="flex items-center justify-between">
                    <div className="h-[140px] w-[140px]">
                       <ResponsiveContainer width="100%" height="100%">
                          <RePieChart>
                             <Pie data={segmentData} cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={8} dataKey="value">
                                {segmentData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                             </Pie>
                          </RePieChart>
                       </ResponsiveContainer>
                    </div>
                    <div className="space-y-3">
                       {segmentData.map((item, i) => (
                         <div key={i} className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                            <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">{item.name}</span>
                            <span className="text-sm font-bold ml-auto">{item.value}%</span>
                         </div>
                       ))}
                    </div>
                 </div>

                 <div className="space-y-4 pt-6 border-t border-white/10">
                    <div className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                       <ShieldCheck className="text-emerald-400 mt-1 shrink-0" size={18} />
                       <div>
                          <p className="font-bold text-sm text-white">Market Relevance: 94%</p>
                          <p className="text-xs text-indigo-100/60 leading-relaxed mt-1">This range aligns with Macy's mission for "curated affordable luxury." Predicted GMROI is top-quartile.</p>
                       </div>
                    </div>
                 </div>
              </div>

              <button className="w-full mt-10 py-5 bg-white text-slate-900 rounded-[28px] font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all shadow-xl shadow-slate-900/40">
                 Commit to Production
                 <ChevronRight size={18} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PostReviewSummary;
