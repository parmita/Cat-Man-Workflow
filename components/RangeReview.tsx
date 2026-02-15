
import React, { useState, useMemo, useEffect } from 'react';
import { Product } from '../types';
import { DEPARTMENTS } from '../constants';
import { 
  HelpCircle, 
  Sparkles, 
  TrendingUp, 
  TrendingDown, 
  CheckCircle2, 
  XCircle, 
  Info, 
  ArrowRight,
  Check,
  Loader2,
  AlertCircle,
  ChevronRight,
  BrainCircuit
} from 'lucide-react';

interface RangeReviewProps {
  products: Product[];
  onComplete: () => void;
}

interface AiRecommendation {
  decision: 'keep' | 'exit' | 'evolve';
  rationale: string;
}

const RangeReview: React.FC<RangeReviewProps> = ({ products, onComplete }) => {
  const [activeDept, setActiveDept] = useState('all');
  const [activeSubCat, setActiveSubCat] = useState('All');
  const [decisions, setDecisions] = useState<Record<string, 'keep' | 'exit' | 'evolve' | 'pending'>>({});
  const [aiRecs, setAiRecs] = useState<Record<string, AiRecommendation>>({});
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [showFinalizeSuccess, setShowFinalizeSuccess] = useState(false);
  const [hoveredRec, setHoveredRec] = useState<string | null>(null);

  // Initialize decisions when products change
  useEffect(() => {
    setDecisions(prev => {
      const newDecisions = { ...prev };
      products.forEach(p => {
        if (!newDecisions[p.id]) {
          newDecisions[p.id] = 'pending';
        }
      });
      return newDecisions;
    });
  }, [products]);

  // Current Subcategories based on Department
  const currentSubCats = useMemo(() => {
    const dept = DEPARTMENTS.find(d => d.id === activeDept);
    return dept ? dept.subCats : [];
  }, [activeDept]);

  // Handle department change
  const handleDeptChange = (deptId: string) => {
    setActiveDept(deptId);
    setActiveSubCat('All');
  };

  // Filtered Products for the table
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesDept = activeDept === 'all' || product.category.toLowerCase() === activeDept.toLowerCase();
      const matchesSubCat = activeSubCat === 'All' || product.subCategory === activeSubCat;
      return matchesDept && matchesSubCat;
    });
  }, [activeDept, activeSubCat, products]);

  const handleDecision = (id: string, decision: 'keep' | 'exit' | 'evolve') => {
    setDecisions(prev => ({ ...prev, [id]: prev[id] === decision ? 'pending' : decision }));
  };

  const handleAiSuggest = () => {
    setIsAiProcessing(true);
    setTimeout(() => {
      const newDecisions = { ...decisions };
      const newAiRecs: Record<string, AiRecommendation> = {};

      filteredProducts.forEach(p => {
        let decision: 'keep' | 'exit' | 'evolve' = 'evolve';
        let rationale = '';

        if (p.sellThrough > 75 && p.trendScore > 75 && p.returnRate < 10) {
          decision = 'keep';
          rationale = `High Velocity Hero: Performance exceeds targets with ${p.sellThrough}% sell-through and top-tier ${p.trendScore} trend resonance. Low return rate indicates strong quality fit.`;
        } else if (p.returnRate > 15) {
          decision = 'exit';
          rationale = `Margin Drain: Return rate of ${p.returnRate}% is eroding net profitability. Persistent fit/quality issues detected in customer feedback.`;
        } else if (p.trendScore < 50) {
          decision = 'exit';
          rationale = `Waning Demand: Low trend score (${p.trendScore}) signals aesthetic fatigue. Limited SS27 lifecycle potential.`;
        } else {
          decision = 'evolve';
          rationale = `Strategic Update: Reliable performance, but requires silhouette or fabrication refresh to align with incoming SS27 "Modern Curated" pivot.`;
        }

        newDecisions[p.id] = decision;
        newAiRecs[p.id] = { decision, rationale };
      });

      setDecisions(newDecisions);
      setAiRecs(newAiRecs);
      setIsAiProcessing(false);
    }, 1500);
  };

  const handleFinalize = () => {
    const pendingCount = filteredProducts.filter(p => decisions[p.id] === 'pending').length;
    if (pendingCount > 0) {
      alert(`Please make decisions for the remaining ${pendingCount} styles in this view before finalizing.`);
      return;
    }
    setShowFinalizeSuccess(true);
  };

  const getPerformanceColor = (val: number, threshold: number) => {
    if (val >= threshold) return 'text-emerald-600 bg-emerald-50';
    if (val < threshold / 2) return 'text-rose-600 bg-rose-50';
    return 'text-amber-600 bg-amber-50';
  };

  // Stats for the footer (based on filtered products)
  const stats = useMemo(() => {
    return {
      keep: filteredProducts.filter(p => decisions[p.id] === 'keep').length,
      evolve: filteredProducts.filter(p => decisions[p.id] === 'evolve').length,
      exit: filteredProducts.filter(p => decisions[p.id] === 'exit').length,
      pending: filteredProducts.filter(p => decisions[p.id] === 'pending').length,
    };
  }, [filteredProducts, decisions]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20 relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-slate-900">Range Planning Review</h2>
          <p className="text-slate-500 mt-1 text-lg">Step 4: Lifecycle Decisions & Final Commitments.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleAiSuggest}
            disabled={isAiProcessing}
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all disabled:opacity-50 shadow-lg shadow-indigo-100"
          >
            {isAiProcessing ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
            AI Auto-Suggest Decisions
          </button>
          <button 
            onClick={handleFinalize}
            className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 shadow-xl shadow-slate-200 transition-all border border-slate-700"
          >
            Finalize Seasonal Range
          </button>
        </div>
      </div>

      {/* Level 1: Departments */}
      <div className="bg-white p-1 rounded-2xl border border-slate-100 shadow-sm overflow-x-auto no-scrollbar flex gap-1">
        {DEPARTMENTS.map((dept) => (
          <button 
            key={dept.id} 
            onClick={() => handleDeptChange(dept.id)}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
              activeDept === dept.id 
                ? 'bg-slate-900 text-white shadow-md' 
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            {dept.label}
          </button>
        ))}
      </div>

      {/* Level 2: Sub-Categories (Contextual) */}
      {currentSubCats.length > 0 && (
        <div className="flex gap-2 pb-2 overflow-x-auto no-scrollbar animate-in fade-in slide-in-from-left-4 duration-300">
          <button 
            onClick={() => setActiveSubCat('All')}
            className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
              activeSubCat === 'All' 
                ? 'bg-indigo-50 border-indigo-200 text-indigo-700' 
                : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
            }`}
          >
            All Categories
          </button>
          {currentSubCats.map((sub) => (
            <button 
              key={sub} 
              onClick={() => setActiveSubCat(sub)}
              className={`px-4 py-2 rounded-full text-xs font-bold border transition-all whitespace-nowrap ${
                activeSubCat === sub 
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-700' 
                  : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      {/* Results Count & Current Filter Label */}
      <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest px-2">
        <div className="flex items-center gap-2">
          <span>{DEPARTMENTS.find(d => d.id === activeDept)?.label}</span>
          {activeSubCat !== 'All' && (
            <>
              <ChevronRight size={12} />
              <span className="text-indigo-600">{activeSubCat}</span>
            </>
          )}
        </div>
        <span>{filteredProducts.length} Items for Evaluation</span>
      </div>

      {/* Attributes Table */}
      <div className="bg-white rounded-[40px] border border-slate-100 shadow-2xl shadow-slate-200/40 overflow-visible min-h-[400px]">
        {filteredProducts.length > 0 ? (
          <div className="overflow-visible">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest min-w-[320px]">Product Identity</th>
                  <th className="px-4 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Economics</th>
                  <th className="px-4 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">
                    Sell-Through
                  </th>
                  <th className="px-4 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center text-rose-500">
                    Returns
                  </th>
                  <th className="px-4 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Trend Signal</th>
                  <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Commitment Decision</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className={`hover:bg-slate-50/80 transition-colors ${decisions[product.id] === 'pending' ? '' : 'bg-slate-50/40'}`}>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-5">
                        <div className="w-16 h-22 rounded-xl overflow-hidden bg-slate-100 shadow-sm shrink-0 border border-slate-200/50">
                          <img 
                            src={product.image} 
                            className="w-full h-full object-cover" 
                            alt={product.name}
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=200&h=300&fit=crop&q=80`;
                            }}
                          />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-tighter mb-1">{product.brand}</p>
                          <h4 className="font-bold text-slate-900 mb-2 leading-tight text-base">{product.name}</h4>
                          <div className="flex flex-wrap gap-2">
                            <span className="px-2.5 py-1 bg-white border border-slate-200 text-[10px] font-bold text-slate-500 rounded-lg uppercase shadow-sm">{product.fabric}</span>
                            <span className="px-2.5 py-1 bg-white border border-slate-200 text-[10px] font-bold text-slate-500 rounded-lg uppercase shadow-sm">{product.color}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-6 text-center">
                      <p className="font-bold text-slate-900 text-lg">${product.price}</p>
                      <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{product.margin}% IMU</p>
                    </td>
                    <td className="px-4 py-6 text-center">
                      <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold ${getPerformanceColor(product.sellThrough, 75)}`}>
                        {product.sellThrough}%
                      </div>
                    </td>
                    <td className="px-4 py-6 text-center">
                      <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold ${product.returnRate > 12 ? 'text-rose-600 bg-rose-50' : 'text-slate-500 bg-slate-100'}`}>
                        {product.returnRate}%
                      </div>
                    </td>
                    <td className="px-4 py-6 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {product.trendScore > 80 ? <TrendingUp className="text-emerald-500" size={18} /> : 
                         product.trendScore < 50 ? <TrendingDown className="text-rose-500" size={18} /> : 
                         <div className="w-2 h-2 rounded-full bg-slate-300" />}
                        <span className="text-sm font-bold text-slate-700">{product.trendScore}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right relative overflow-visible">
                      <div className="flex flex-col items-end gap-3">
                        <div className="flex items-center gap-2">
                          {/* AI Rationale Indicator */}
                          {aiRecs[product.id] && (
                            <div 
                              className="relative group z-20"
                              onMouseEnter={() => setHoveredRec(product.id)}
                              onMouseLeave={() => setHoveredRec(null)}
                            >
                              <div className={`p-2 rounded-xl border animate-pulse cursor-help transition-all ${
                                decisions[product.id] === aiRecs[product.id].decision 
                                  ? 'bg-indigo-50 border-indigo-200 text-indigo-600' 
                                  : 'bg-slate-50 border-slate-200 text-slate-400'
                              }`}>
                                <BrainCircuit size={18} />
                              </div>
                              
                              {/* Rationale Tooltip */}
                              {hoveredRec === product.id && (
                                <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 w-80 bg-slate-900 text-white p-6 rounded-[24px] shadow-2xl border border-slate-700 z-[100] animate-in fade-in slide-in-from-right-2 duration-300 pointer-events-none">
                                  <div className="flex items-center gap-2 mb-3 text-indigo-400">
                                    <Sparkles size={16} />
                                    <span className="text-[10px] font-bold uppercase tracking-widest">AI Synthesis Engine</span>
                                  </div>
                                  <p className="text-sm leading-relaxed text-indigo-50 font-medium">
                                    {aiRecs[product.id].rationale}
                                  </p>
                                  <div className="mt-4 pt-3 border-t border-white/10 flex justify-between items-center text-[10px] font-bold uppercase tracking-tighter text-slate-400">
                                    <span>Grounded Analytics</span>
                                    <span className="text-indigo-400">Rec: {aiRecs[product.id].decision}</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}

                          <div className="flex gap-1.5 p-1 bg-slate-100 rounded-2xl">
                            <button 
                              onClick={() => handleDecision(product.id, 'keep')}
                              className={`p-3 rounded-xl transition-all ${decisions[product.id] === 'keep' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                              title="Keep / Invest"
                            >
                              <CheckCircle2 size={20} />
                            </button>
                            <button 
                              onClick={() => handleDecision(product.id, 'evolve')}
                              className={`p-3 rounded-xl transition-all ${decisions[product.id] === 'evolve' ? 'bg-amber-500 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                              title="Evolve Silhouette"
                            >
                              <ArrowRight size={20} />
                            </button>
                            <button 
                              onClick={() => handleDecision(product.id, 'exit')}
                              className={`p-3 rounded-xl transition-all ${decisions[product.id] === 'exit' ? 'bg-rose-500 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                              title="Exit / Mark down"
                            >
                              <XCircle size={20} />
                            </button>
                          </div>
                        </div>
                        {decisions[product.id] === 'pending' && (
                          <span className="text-[9px] font-bold text-indigo-500 uppercase tracking-widest animate-pulse pr-1">Pending Strategic Decision</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-slate-400">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
              <AlertCircle size={40} className="opacity-20" />
            </div>
            <p className="font-bold text-lg">No segment data available for the current filter.</p>
            <button 
              onClick={() => handleDeptChange('all')}
              className="mt-6 px-6 py-2 border border-indigo-100 bg-indigo-50 text-indigo-600 rounded-xl text-sm font-bold hover:bg-indigo-100 transition-all"
            >
              Reset Pipeline Filters
            </button>
          </div>
        )}
      </div>

      {/* Summary Decision Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-6">
          <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
            <CheckCircle2 size={32} />
          </div>
          <div>
            <p className="text-4xl font-bold text-slate-900 leading-tight">{stats.keep}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Core Carryover</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-6">
          <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600">
            <ArrowRight size={32} />
          </div>
          <div>
            <p className="text-4xl font-bold text-slate-900 leading-tight">{stats.evolve}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">SS27 Evolution</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-6">
          <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-600">
            <XCircle size={32} />
          </div>
          <div>
            <p className="text-4xl font-bold text-slate-900 leading-tight">{stats.exit}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Exiting Styles</p>
          </div>
        </div>
        <div className="bg-slate-900 p-8 rounded-[32px] shadow-2xl flex items-center gap-6 text-white border border-slate-800">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-900/40">
            <AlertCircle size={32} />
          </div>
          <div>
            <p className="text-4xl font-bold leading-tight">{stats.pending}</p>
            <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest mb-1">Awaiting Review</p>
          </div>
        </div>
      </div>

      {/* Finalize Dialog */}
      {showFinalizeSuccess && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xl" onClick={() => setShowFinalizeSuccess(false)}></div>
          <div className="relative bg-white w-full max-w-xl rounded-[64px] shadow-2xl p-16 text-center animate-in zoom-in-95 duration-300">
            <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-[32px] flex items-center justify-center mx-auto mb-10 shadow-lg">
              <Check size={48} />
            </div>
            <h3 className="text-4xl font-serif font-bold text-slate-900 mb-4">Pipeline Committed</h3>
            <p className="text-slate-500 text-lg mb-12">All lifecycle decisions for this segment have been synchronized with the Global Sourcing Hub. Retained {stats.keep} styles for Spring '27.</p>
            <button 
              onClick={onComplete}
              className="w-full py-6 bg-slate-900 text-white rounded-[28px] font-bold text-xl hover:bg-slate-800 transition-all shadow-2xl shadow-slate-300"
            >
              Continue to Range Analysis
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RangeReview;
