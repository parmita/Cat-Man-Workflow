
import React, { useState, useMemo } from 'react';
import { CURRENT_SEASON, DEPARTMENTS, MOCK_PRODUCTS } from '../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Wallet, 
  Sparkles, 
  ArrowRight, 
  BrainCircuit, 
  Filter,
  Monitor,
  Store,
  MapPin
} from 'lucide-react';
import { ChannelType, LocationCluster } from '../types';

interface DashboardProps {
  channel: ChannelType;
  location: LocationCluster;
}

const Dashboard: React.FC<DashboardProps> = ({ channel, location }) => {
  const [activeDept, setActiveDept] = useState('all');

  const channelData = [
    { name: 'Online', value: 42000000, color: '#6366f1' },
    { name: 'Store', value: 83000000, color: '#10b981' }
  ];

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => activeDept === 'all' || p.category === activeDept);
  }, [activeDept]);

  const dynamicKPIs = useMemo(() => {
    // Logic scaled based on channel and location context
    const scaleFactor = channel === 'Online' ? 0.4 : channel === 'Store' ? 0.6 : 1.0;
    const locationShift = location.id === 'digital' ? 1.2 : 0.95;

    const totalRev = filteredProducts.reduce((acc, p) => acc + (p.price * p.inventory), 0) * scaleFactor * locationShift;
    const avgMargin = 68.4;

    return [
      { label: `${channel} Value`, value: `$${(totalRev / 1000000).toFixed(1)}M`, change: 12.5, trend: 'up' },
      { label: 'Forecast Accuracy', value: `94.2%`, change: 2.1, trend: 'up' },
      { label: 'Avg. Margin', value: `${avgMargin}%`, change: -1.4, trend: 'down' },
      { label: 'Inventory Turnover', value: `4.5x`, change: 0.5, trend: 'up' },
    ];
  }, [filteredProducts, channel, location]);

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-serif font-bold text-slate-900 leading-tight">Intelligence Hub: {location.name}</h2>
          <div className="flex items-center gap-4 mt-2">
             <div className="flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-bold uppercase">
                {channel === 'Online' ? <Monitor size={12} /> : channel === 'Store' ? <Store size={12} /> : <Target size={12} />}
                {channel} Operations
             </div>
             <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-bold uppercase">
                <MapPin size={12} />
                {location.type} Cluster
             </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-2xl border border-slate-100 shadow-sm">
           <Filter size={16} className="text-slate-400" />
           <select 
             value={activeDept} 
             onChange={(e) => setActiveDept(e.target.value)}
             className="bg-transparent text-sm font-bold text-slate-700 outline-none cursor-pointer"
           >
             {DEPARTMENTS.map(d => <option key={d.id} value={d.id}>{d.label}</option>)}
           </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {dynamicKPIs.map((kpi, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 group hover:shadow-xl hover:shadow-indigo-500/5 transition-all">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">{kpi.label}</p>
            <div className="flex items-end justify-between">
              <h3 className="text-4xl font-bold text-slate-900 font-serif">{kpi.value}</h3>
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold ${kpi.trend === 'up' ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'}`}>
                {kpi.change}%
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
        <div className="xl:col-span-8 bg-white p-10 rounded-[56px] shadow-sm border border-slate-100">
           <div className="flex items-center justify-between mb-12">
              <h3 className="text-2xl font-bold flex items-center gap-3">
                 <Target className="text-indigo-600" size={28} />
                 Revenue Flow: {location.name}
              </h3>
              <div className="flex gap-4">
                 <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-slate-400">
                    <div className="w-3 h-3 rounded bg-indigo-600"></div> Online
                 </div>
                 <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-slate-400">
                    <div className="w-3 h-3 rounded bg-emerald-500"></div> Stores
                 </div>
              </div>
           </div>
           
           <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={[
                   { name: 'Feb', online: 4200, store: 8100 },
                   { name: 'Mar', online: 4800, store: 9200 },
                   { name: 'Apr', online: 5100, store: 9400 },
                   { name: 'May', online: 5900, store: 10500 },
                   { name: 'Jun', online: 6800, store: 12200 },
                 ]}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} dy={15} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} />
                    <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '20px' }} />
                    <Bar dataKey="online" stackId="a" fill="#6366f1" radius={[0, 0, 0, 0]} />
                    <Bar dataKey="store" stackId="a" fill="#10b981" radius={[10, 10, 0, 0]} />
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </div>

        <div className="xl:col-span-4 bg-slate-900 p-10 rounded-[56px] text-white flex flex-col relative overflow-hidden">
           <div className="absolute top-0 right-0 p-10 opacity-5"><BrainCircuit size={160} /></div>
           <div className="flex items-center gap-4 mb-10 relative z-10">
              <Sparkles className="text-indigo-400" size={24} />
              <h3 className="text-xl font-bold">Location Insight</h3>
           </div>
           <div className="space-y-8 flex-1 relative z-10">
              <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                 <p className="text-xs text-indigo-300 font-bold uppercase tracking-widest mb-2">Demand Signal</p>
                 <p className="font-bold text-lg mb-2">Cluster-Specific Velocity</p>
                 <p className="text-sm text-slate-400 leading-relaxed">
                   In the <span className="text-white">{location.name}</span> region, {activeDept !== 'all' ? activeDept : 'aggregate'} demand is trending 14% higher than national benchmarks due to localized SS27 adoption cycles.
                 </p>
              </div>
              
              <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                 <p className="text-xs text-emerald-300 font-bold uppercase tracking-widest mb-2">Omni Strategy</p>
                 <p className="font-bold text-lg mb-2">Inventory Positioning</p>
                 <p className="text-sm text-slate-400 leading-relaxed">
                   Recommend shifting 15% of safety stock from central DCs to regional nodes to support 'Buy Online, Pick Up in Store' (BOPIS) growth in flagship clusters.
                 </p>
              </div>
           </div>
           <button className="w-full mt-10 py-5 bg-indigo-600 rounded-[28px] font-bold flex items-center justify-center gap-2">
              Optimize Location Depth <ArrowRight size={18} />
           </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
