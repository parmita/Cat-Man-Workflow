
import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { 
  LineChart, 
  TrendingUp, 
  AlertCircle, 
  RefreshCcw, 
  ArrowUpRight, 
  ArrowDownRight,
  ChevronRight,
  Search,
  CheckCircle2,
  DollarSign,
  Package
} from 'lucide-react';
import { DEPARTMENTS } from '../constants';

interface DemandForecastingProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  // Added onComplete to fix type error in App.tsx
  onComplete: () => void;
}

const DemandForecasting: React.FC<DemandForecastingProps> = ({ products, setProducts, onComplete }) => {
  const [activeDept, setActiveDept] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [adjustments, setAdjustments] = useState<Record<string, number>>({});

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesDept = activeDept === 'all' || p.category === activeDept;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesDept && matchesSearch;
    });
  }, [products, activeDept, searchQuery]);

  const handleAdjust = (id: string, value: string) => {
    const num = parseInt(value) || 0;
    setAdjustments(prev => ({ ...prev, [id]: num }));
  };

  const handleApplyAdjustments = () => {
    setProducts(prev => prev.map(p => {
      if (adjustments[p.id] !== undefined) {
        return { ...p, forecastedDemand: adjustments[p.id], isPlanned: true };
      }
      return p;
    }));
    setAdjustments({});
    alert("Forecasts adjusted and units recalculated successfully.");
    // Call onComplete to transition to the next phase as specified in App.tsx
    onComplete();
  };

  const calculateVariance = (actual: number, forecast: number) => {
    if (!forecast) return 0;
    return ((actual - forecast) / forecast) * 100;
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-serif font-bold text-slate-900">Demand Forecasting & Adjustment</h2>
          <p className="text-slate-500 mt-1">Sync forecasted projections with actual sales data and recalibrate buy units.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Filter styles..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm w-64 focus:ring-2 focus:ring-indigo-500/10"
            />
          </div>
          <button 
            onClick={handleApplyAdjustments}
            disabled={Object.keys(adjustments).length === 0}
            className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-all shadow-lg disabled:opacity-50"
          >
            <RefreshCcw size={18} />
            Recollect Units
          </button>
        </div>
      </div>

      <div className="bg-white p-1 rounded-2xl border border-slate-100 shadow-sm flex gap-1 overflow-x-auto no-scrollbar">
        {DEPARTMENTS.map(dept => (
          <button 
            key={dept.id} 
            onClick={() => setActiveDept(dept.id)}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
              activeDept === dept.id 
                ? 'bg-slate-900 text-white' 
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            {dept.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Style Intelligence</th>
                  <th className="px-4 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Historical Forecast</th>
                  <th className="px-4 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Actual Sales</th>
                  <th className="px-4 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Variance %</th>
                  <th className="px-4 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Recalibrated Buy</th>
                  <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Adjust Forecast</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredProducts.map(product => {
                  const currentForecast = adjustments[product.id] !== undefined ? adjustments[product.id] : product.forecastedDemand;
                  const variance = calculateVariance(product.actualSales || 0, product.forecastedDemand);
                  const isPositive = variance >= 0;

                  return (
                    <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <img src={product.image} className="w-12 h-16 rounded-lg object-cover border border-slate-100 shadow-sm" alt="" />
                          <div>
                            <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-tighter">{product.brand}</p>
                            <h4 className="font-bold text-slate-900">{product.name}</h4>
                            <p className="text-[10px] text-slate-400 font-bold uppercase">{product.subCategory}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-6 text-center font-bold text-slate-900">
                        {product.forecastedDemand.toLocaleString()}
                      </td>
                      <td className="px-4 py-6 text-center font-bold text-indigo-600">
                        {product.actualSales?.toLocaleString() || 'N/A'}
                      </td>
                      <td className="px-4 py-6 text-center">
                        <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${isPositive ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'}`}>
                          {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                          {Math.abs(variance).toFixed(1)}%
                        </div>
                      </td>
                      <td className="px-4 py-6 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-lg font-bold text-slate-900">{currentForecast.toLocaleString()}</span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Target Units</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <div className="flex flex-col gap-1 items-end">
                             <input 
                              type="number"
                              value={currentForecast}
                              onChange={(e) => handleAdjust(product.id, e.target.value)}
                              className="w-24 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-right font-bold text-sm focus:ring-2 focus:ring-indigo-500/20"
                             />
                             {adjustments[product.id] !== undefined && (
                               <span className="text-[10px] font-bold text-amber-500 animate-pulse">Pending Recalculation</span>
                             )}
                          </div>
                          <div className={`p-2 rounded-lg ${adjustments[product.id] !== undefined ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-400'}`}>
                            <AlertCircle size={16} />
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-slate-900 rounded-[40px] p-8 text-white flex items-center gap-6 shadow-2xl">
           <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-indigo-400">
              <Package size={32} />
           </div>
           <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Total Adjusted Units</p>
              <p className="text-3xl font-serif font-bold">
                {products.reduce((acc, p) => acc + (adjustments[p.id] !== undefined ? adjustments[p.id] : p.forecastedDemand), 0).toLocaleString()}
              </p>
           </div>
        </div>

        <div className="bg-white rounded-[40px] p-8 border border-slate-100 flex items-center gap-6 shadow-sm">
           <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
              <DollarSign size={32} />
           </div>
           <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Budget Impact</p>
              <p className="text-3xl font-serif font-bold text-slate-900">
                ${(products.reduce((acc, p) => acc + (adjustments[p.id] !== undefined ? adjustments[p.id] : p.forecastedDemand) * p.cost, 0) / 1000000).toFixed(2)}M
              </p>
           </div>
        </div>

        <div className="bg-white rounded-[40px] p-8 border border-slate-100 flex items-center gap-6 shadow-sm">
           <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
              <TrendingUp size={32} />
           </div>
           <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Projected GMROI</p>
              <p className="text-3xl font-serif font-bold text-slate-900">4.2x</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DemandForecasting;
