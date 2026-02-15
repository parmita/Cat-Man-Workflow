
import React, { useState } from 'react';
import { analyzeTrend } from '../services/geminiService';
import { Sparkles, Send, Loader2, Palette, Zap, Map, ChevronRight } from 'lucide-react';

interface TrendForecasterProps {
  onComplete: () => void;
}

const TrendForecaster: React.FC<TrendForecasterProps> = ({ onComplete }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnalyze = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const data = await analyzeTrend(query);
      setResult(data);
    } catch (e) {
      alert("AI Analysis failed. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-top-4 duration-700">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold uppercase tracking-widest mb-2 border border-indigo-100">
          <Zap size={14} />
          Phase 1: Market Intelligence
        </div>
        <h2 className="text-4xl font-serif font-bold text-slate-900">Decode Market Signals</h2>
        <p className="text-slate-500 max-w-xl mx-auto text-lg">Input a theme to generate the SS27 blueprint. This intelligence forms the basis of your Strategic War Room.</p>
      </div>

      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-[32px] blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
        <div className="relative flex bg-white rounded-[32px] shadow-2xl overflow-hidden p-2 border border-slate-100">
          <input 
            type="text" 
            value={query} 
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
            placeholder="E.g., 'Elevated minimal workwear for North-East clusters SS27'"
            className="flex-1 px-8 py-5 text-xl bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none rounded-2xl"
          />
          <button 
            onClick={handleAnalyze}
            disabled={loading}
            className="bg-slate-900 text-white px-10 rounded-[24px] font-bold flex items-center gap-3 hover:bg-slate-800 transition-all disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
            Scout Trends
          </button>
        </div>
      </div>

      {result && !loading && (
        <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-[48px] border border-slate-100 shadow-sm space-y-8">
              <div>
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3 mb-6">
                  <Zap className="text-amber-500" size={24} />
                  Intelligence Themes
                </h3>
                <ul className="space-y-4">
                  {result.themes.map((theme: string, i: number) => (
                    <li key={i} className="flex items-start gap-4 text-slate-600 text-sm font-medium leading-relaxed">
                      <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2 shrink-0"></div>
                      {theme}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3 mb-6">
                  <Palette className="text-indigo-500" size={24} />
                  Color Map
                </h3>
                <div className="flex flex-wrap gap-6">
                  {result.colors.map((color: any, i: number) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                      <div className="w-16 h-16 rounded-[20px] shadow-inner border-4 border-white" style={{backgroundColor: color.hex}}></div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{color.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-slate-900 p-10 rounded-[48px] shadow-2xl text-white space-y-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-10 opacity-5">
                <Map size={200} />
              </div>
              <div className="relative z-10">
                <h3 className="text-xl font-bold flex items-center gap-3 mb-6 text-indigo-400">
                  <Map size={24} />
                  Assortment Gaps
                </h3>
                <div className="space-y-4">
                  {result.gaps.map((gap: string, i: number) => (
                    <div key={i} className="bg-white/5 p-5 rounded-3xl border border-white/10 hover:bg-white/10 transition-all">
                      <p className="text-sm text-indigo-100/90 leading-relaxed font-medium">{gap}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative z-10 pt-8 border-t border-white/10">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Consumer Sentiment Hub</p>
                <div className="flex items-center gap-6">
                  <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 w-[85%]"></div>
                  </div>
                  <span className="text-2xl font-bold text-emerald-400">85%</span>
                </div>
                <p className="text-sm text-slate-400 mt-4 leading-relaxed italic">"{result.sentiment}"</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-8">
            <button 
              onClick={onComplete}
              className="group flex items-center gap-3 bg-white border border-slate-200 text-slate-900 px-10 py-5 rounded-[24px] font-bold hover:bg-slate-50 transition-all shadow-xl shadow-slate-200/50"
            >
              Continue to Phase 2: Strategic Pivot
              <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrendForecaster;
