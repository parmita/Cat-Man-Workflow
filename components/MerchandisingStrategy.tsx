
import React, { useState, useEffect } from 'react';
import { generateMerchandisingStrategy } from '../services/geminiService';
import { MerchandisingStrategyResponse } from '../types';
import { COMPETITOR_BENCHMARKS } from '../constants';
import { 
  BrainCircuit, 
  Target, 
  TrendingUp, 
  Users, 
  ShieldAlert, 
  Zap, 
  ArrowRight, 
  Loader2, 
  CheckCircle2, 
  ExternalLink,
  ChevronRight,
  PieChart,
  BarChart3
} from 'lucide-react';

interface MerchandisingStrategyProps {
  onComplete: () => void;
}

const MerchandisingStrategy: React.FC<MerchandisingStrategyProps> = ({ onComplete }) => {
  const [loading, setLoading] = useState(true);
  const [strategy, setStrategy] = useState<MerchandisingStrategyResponse | null>(null);
  const [logIndex, setLogIndex] = useState(0);

  const compNames = COMPETITOR_BENCHMARKS.map(c => c.name).join(' and ');
  const intelligenceLogs = [
    `Grounding SS27 signals into competitive share analysis...`,
    `Scanning ${compNames} positioning vulnerabilities...`,
    "Calculating the Strategic Pivot from 'Volume-Led' to 'Curation-Led'...",
    "Synthesizing the Attribute Heatmap for North-East clusters...",
    "Finalizing Execution Mandate..."
  ];

  useEffect(() => {
    const fetchStrategy = async () => {
      try {
        const data = await generateMerchandisingStrategy('Women\'s Apparel', 'Spring/Summer 2027');
        setStrategy(data);
        setLoading(false);
      } catch (error) {
        console.error("Strategy generation failed", error);
        setLoading(false);
      }
    };

    fetchStrategy();

    const interval = setInterval(() => {
      setLogIndex(prev => (prev < intelligenceLogs.length - 1 ? prev + 1 : prev));
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto py-20 text-center space-y-12">
        <div className="w-40 h-40 bg-indigo-100 rounded-[48px] flex items-center justify-center mx-auto animate-pulse">
          <BrainCircuit size={80} className="text-indigo-600" />
        </div>
        <div className="space-y-6">
          <h3 className="text-3xl font-serif font-bold text-slate-900">Synthesizing Strategic Dossier</h3>
          <div className="bg-slate-900 rounded-[40px] p-10 shadow-2xl border border-slate-800 text-left font-mono space-y-4 h-64 overflow-hidden relative">
            {intelligenceLogs.slice(0, logIndex + 1).map((log, i) => (
              <div key={i} className="flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <span className="text-indigo-500 font-bold">INTEL:</span>
                <p className="text-slate-300 font-medium">{log}</p>
              </div>
            ))}
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-slate-900 to-transparent"></div>
          </div>
          <div className="flex justify-center items-center gap-3 text-slate-400">
            <Loader2 className="animate-spin" size={18} />
            <span className="text-sm font-bold uppercase tracking-widest">Grounding in Market Data</span>
          </div>
        </div>
      </div>
    );
  }

  if (!strategy) return <div>Failed to load strategy.</div>;

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
      {/* Header section with Pivot */}
      <div className="bg-white rounded-[56px] p-12 border border-slate-100 shadow-sm flex flex-col lg:flex-row gap-12 items-center">
        <div className="lg:w-1/3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-50 text-rose-600 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6 border border-rose-100">
            <ShieldAlert size={14} />
            Strategic Pivot Required
          </div>
          <h2 className="text-4xl font-serif font-bold text-slate-900 leading-tight">The War Room Mandate</h2>
          <p className="text-slate-500 mt-4 text-lg">Transitioning the collection from volume-driven ubiquity to curated market authority.</p>
        </div>
        
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          <div className="p-8 bg-slate-50 rounded-[40px] border border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Historical Stance</p>
            <p className="text-xl font-bold text-slate-700">{strategy.strategicPivot.from}</p>
          </div>
          <div className="p-8 bg-indigo-600 rounded-[40px] shadow-xl shadow-indigo-100 text-white relative overflow-hidden">
            <Zap className="absolute top-4 right-4 text-white/20" size={48} />
            <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest mb-4">Target SS27 Stance</p>
            <p className="text-xl font-bold">{strategy.strategicPivot.to}</p>
          </div>
          <div className="md:col-span-2 p-8 bg-slate-900 rounded-[40px] text-white">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Rationale & Market Signal</p>
            <p className="text-lg font-medium leading-relaxed">{strategy.strategicPivot.rationale}</p>
            <div className="mt-4 flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase">
               <TrendingUp size={14} />
               Signal: {strategy.strategicPivot.marketSignal}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Target Persona */}
        <div className="bg-white p-10 rounded-[56px] border border-slate-100 shadow-sm space-y-8">
           <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
             <Users className="text-indigo-600" size={28} />
             Target Persona
           </h3>
           <div className="space-y-6">
              <div>
                <p className="text-xl font-bold text-indigo-600">{strategy.targetPersona.name}</p>
                <p className="text-slate-500 mt-2 text-sm leading-relaxed">{strategy.targetPersona.description}</p>
              </div>
              <div className="pt-6 border-t border-slate-50">
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Visual Aesthetic</p>
                 <div className="p-4 bg-slate-50 rounded-2xl text-sm font-bold text-slate-700 italic">
                   "{strategy.targetPersona.visualAesthetic}"
                 </div>
              </div>
              <div>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Key Purchase Drivers</p>
                 <div className="flex flex-wrap gap-2">
                    {strategy.targetPersona.keyDrivers.map((driver, i) => (
                      <span key={i} className="px-3 py-1.5 bg-white border border-slate-100 text-xs font-bold text-slate-600 rounded-xl shadow-sm">
                        {driver}
                      </span>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        {/* Middle: Market Vulnerabilities */}
        <div className="bg-slate-900 p-10 rounded-[56px] text-white space-y-8">
           <h3 className="text-2xl font-bold flex items-center gap-3 text-indigo-400">
             <Target size={28} />
             Competitor Vulnerabilities
           </h3>
           <div className="space-y-6">
              {strategy.marketAnalysis.competitorVulnerability.map((comp, i) => (
                <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all">
                   <p className="text-lg font-bold text-white mb-1">{comp.name}</p>
                   <p className="text-xs text-rose-400 font-bold uppercase mb-3">Weakness: {comp.weakness}</p>
                   <div className="flex items-center gap-2 text-sm text-indigo-200">
                      <ArrowRight size={14} className="text-indigo-500" />
                      Strike: {comp.strategicStrikePoint}
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Right: Growth Attributes */}
        <div className="bg-white p-10 rounded-[56px] border border-slate-100 shadow-sm space-y-8">
           <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
             <BarChart3 className="text-emerald-500" size={28} />
             Growth Attributes
           </h3>
           <div className="space-y-6">
              {strategy.attribution.growthAttributes?.map((attr, i) => (
                <div key={i} className="space-y-3">
                   <div className="flex justify-between items-end">
                      <span className="text-sm font-bold text-slate-700">{attr.label}</span>
                      <span className={`text-[10px] font-bold uppercase ${attr.trend === 'rising' ? 'text-emerald-500' : 'text-slate-400'}`}>
                        {attr.trend}
                      </span>
                   </div>
                   <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${attr.trend === 'rising' ? 'bg-emerald-500' : 'bg-slate-400'} rounded-full transition-all duration-1000`}
                        style={{ width: `${attr.score}%` }}
                      ></div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Range Planning & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
         <div className="bg-indigo-50/50 p-12 rounded-[56px] border border-indigo-100">
            <h3 className="text-2xl font-bold text-indigo-900 flex items-center gap-3 mb-8">
              <PieChart size={28} className="text-indigo-600" />
              Range Breadth vs Depth
            </h3>
            <div className="grid grid-cols-2 gap-8 mb-8">
               <div className="text-center p-8 bg-white rounded-[40px] shadow-sm">
                  <p className="text-4xl font-bold text-indigo-600 mb-2">{strategy.rangePlanning.breadthVsDepth.breadthRatio}%</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Breadth (Styles)</p>
               </div>
               <div className="text-center p-8 bg-white rounded-[40px] shadow-sm">
                  <p className="text-4xl font-bold text-emerald-600 mb-2">{strategy.rangePlanning.breadthVsDepth.depthRatio}%</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Depth (Units/Style)</p>
               </div>
            </div>
            <p className="text-indigo-900/70 font-medium leading-relaxed italic">
              Strategy: "{strategy.rangePlanning.breadthVsDepth.strategy}"
            </p>
         </div>

         <div className="bg-white p-12 rounded-[56px] border border-slate-100 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-3 mb-8">
              <CheckCircle2 size={28} className="text-emerald-500" />
              Critical Recommendations
            </h3>
            <div className="space-y-4">
               {strategy.recommendations.map((rec, i) => (
                 <div key={i} className="flex items-center justify-between p-5 bg-slate-50 rounded-3xl border border-slate-100">
                    <div className="flex items-center gap-4">
                       <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs ${
                         rec.priority === 'High' ? 'bg-rose-100 text-rose-600' : 
                         rec.priority === 'Medium' ? 'bg-amber-100 text-amber-600' : 
                         'bg-emerald-100 text-emerald-600'
                       }`}>
                         {rec.priority.charAt(0)}
                       </div>
                       <div>
                          <p className="font-bold text-slate-900">{rec.item}</p>
                          <p className="text-xs text-slate-500">{rec.action} • {rec.type}</p>
                       </div>
                    </div>
                    <div className="group relative">
                       <div className="p-2 text-slate-400 hover:text-indigo-600 cursor-help">
                          <BarChart3 size={18} />
                       </div>
                       <div className="absolute bottom-full right-0 mb-2 w-64 bg-slate-900 text-white p-4 rounded-2xl text-xs opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-50 shadow-2xl">
                         {rec.rationale}
                       </div>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </div>

      {/* Grounding Sources */}
      {strategy.groundingSources && (
        <div className="bg-slate-50 p-8 rounded-[40px] border border-slate-200">
           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6 px-2 flex items-center gap-2">
             <ExternalLink size={14} />
             Grounding Market Intelligence Sources
           </p>
           <div className="flex flex-wrap gap-3">
              {strategy.groundingSources.map((source, i) => (
                <a 
                  key={i} 
                  href={source.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:text-indigo-600 hover:border-indigo-200 transition-all flex items-center gap-2 shadow-sm"
                >
                  {source.title}
                  <ExternalLink size={12} />
                </a>
              ))}
           </div>
        </div>
      )}

      {/* Action Plan & Transition */}
      <div className="bg-indigo-600 p-12 rounded-[64px] shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-12 text-white">
         <div className="max-w-xl text-center lg:text-left">
           <h4 className="text-4xl font-serif font-bold mb-4">Authorize Mandate</h4>
           <p className="text-lg text-indigo-100 leading-relaxed font-medium">Proceeding will transition these strategic signals into the AI Assortment Co-worker for tactical planning.</p>
         </div>
         <button 
           onClick={onComplete}
           className="group flex items-center gap-3 bg-white text-indigo-700 px-12 py-6 rounded-[32px] font-bold text-xl hover:bg-indigo-50 transition-all shadow-2xl shadow-indigo-900/40"
         >
           Transition to Tactical Planning
           <ChevronRight className="group-hover:translate-x-1 transition-transform" size={24} />
         </button>
      </div>
    </div>
  );
};

export default MerchandisingStrategy;
