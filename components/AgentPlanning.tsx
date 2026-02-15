
import React, { useState, useMemo } from 'react';
import { generateAgentAssortmentPlan, PlanningContext } from '../services/geminiService';
import { DEPARTMENTS } from '../constants';
import { 
  Bot, 
  Sparkles, 
  ThumbsUp, 
  TrendingUp,
  DollarSign,
  Monitor,
  Store,
  MapPin,
  Target,
  Package,
  Users,
  Database,
  Search,
  Activity,
  LayoutGrid,
  ClipboardList,
  Palette
} from 'lucide-react';
import { ChannelType, LocationCluster } from '../types';

interface AgentPlanningProps {
  onComplete: () => void;
  channel: ChannelType;
  location: LocationCluster;
}

const SUCCESS_METRICS = [
  "Maximize Gross Margin %",
  "Optimize GMROI",
  "Full-Price Sell-Through (ST%)",
  "Stock-to-Sales Ratio",
  "Markdown Optimization",
  "Market Share Capture",
  "Brand Equity Index",
  "Sustainability Score",
  "New Customer Penetration"
];

const AgentPlanning: React.FC<AgentPlanningProps> = ({ onComplete, channel, location }) => {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<number>(0); 
  const [activeDeptId, setActiveDeptId] = useState('women');
  const [selectedSubCat, setSelectedSubCat] = useState('Dresses');
  const [goal, setGoal] = useState(SUCCESS_METRICS[0]);
  const [userInstructions, setUserInstructions] = useState('');
  
  const [plan, setPlan] = useState<any>(null);
  const [activeLayer, setActiveLayer] = useState<'constraints' | 'collaboration' | 'data'>('data');
  const [logs, setLogs] = useState<string[]>([]);
  const [approved, setApproved] = useState(false);

  const availableSubCats = useMemo(() => {
    const dept = DEPARTMENTS.find(d => d.id === activeDeptId);
    return dept ? dept.subCats : [];
  }, [activeDeptId]);

  const simulateLogs = () => {
    const messages = [
      `Initializing AI Assortment Co-worker for ${location.name}...`,
      `Scanning entire POS data portfolio for lifecycle signals...`,
      `Synthesizing Brand Strategy & Inventory Management inputs...`,
      `Auditing Assortment Mix & Price point constraints...`,
      `Finalizing Co-worker Tactical Blueprint...`
    ];
    setLogs([]);
    messages.forEach((msg, i) => {
      setTimeout(() => setLogs(prev => [...prev, msg]), i * 800);
    });
  };

  const handleStartSession = async () => {
    setLoading(true);
    setStep(1);
    simulateLogs();
    
    // Create a minimum wait promise for the animation to feel intentional
    const minWait = new Promise(resolve => setTimeout(resolve, 3500));
    
    try {
      const fullCategory = `${DEPARTMENTS.find(d => d.id === activeDeptId)?.label} > ${selectedSubCat}`;
      const context: PlanningContext = {
        category: fullCategory,
        goal,
        channel,
        location: location.name,
        userInstructions
      };
      
      // Parallelize the AI call and the minimum wait time
      const [result] = await Promise.all([
        generateAgentAssortmentPlan(context),
        minWait
      ]);
      
      setPlan(result);
      setStep(2);
      setLoading(false);
    } catch (error) {
      console.error("Critical error in planning session:", error);
      setLoading(false);
      setStep(0);
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
      {/* Header Context */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-600 uppercase tracking-[0.2em]">
            <Bot size={14} />
            AI Assortment Partner
          </div>
          <h2 className="text-4xl font-serif font-bold text-slate-900">Co-worker Strategy Hub</h2>
        </div>
        <div className="flex gap-4">
           <div className="bg-white px-5 py-2.5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
              <MapPin size={16} className="text-rose-500" />
              <span className="text-xs font-bold text-slate-700 uppercase tracking-widest">{location.name}</span>
           </div>
           <div className="bg-slate-900 px-5 py-2.5 rounded-2xl text-white shadow-lg flex items-center gap-3">
              {channel === 'Online' ? <Monitor size={16} /> : <Store size={16} />}
              <span className="text-xs font-bold uppercase tracking-widest">{channel} Context</span>
           </div>
        </div>
      </div>

      {step === 0 && (
        <div className="max-w-4xl mx-auto bg-white p-12 rounded-[56px] border border-slate-100 shadow-2xl space-y-10">
          <div className="flex items-center gap-4 mb-2">
             <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                <Target size={24} />
             </div>
             <div>
                <h3 className="text-2xl font-serif font-bold text-slate-900">Configure Co-worker Intent</h3>
                <p className="text-sm text-slate-500">Define your seasonal goals for the AI to analyze.</p>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Department Portfolio</label>
              <select 
                value={activeDeptId} 
                onChange={(e) => setActiveDeptId(e.target.value)} 
                className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-3xl text-slate-900 font-bold outline-none appearance-none cursor-pointer"
              >
                {DEPARTMENTS.filter(d => d.id !== 'all').map(d => <option key={d.id} value={d.id}>{d.label}</option>)}
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Product Category</label>
              <select 
                value={selectedSubCat} 
                onChange={(e) => setSelectedSubCat(e.target.value)} 
                className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-3xl text-slate-900 font-bold outline-none appearance-none cursor-pointer"
              >
                {availableSubCats.map(sub => <option key={sub} value={sub}>{sub}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Primary Success Metric</label>
            <div className="relative">
              <select 
                value={goal} 
                onChange={(e) => setGoal(e.target.value)} 
                className="w-full px-8 py-6 bg-indigo-50/50 border border-indigo-100 rounded-[32px] text-indigo-700 font-bold text-lg outline-none appearance-none cursor-pointer shadow-sm focus:ring-4 focus:ring-indigo-500/10 transition-all"
              >
                {SUCCESS_METRICS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
              <Search className="absolute right-8 top-1/2 -translate-y-1/2 text-indigo-400 pointer-events-none" size={20} />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Specific Co-worker Directives</label>
            <textarea 
              value={userInstructions}
              onChange={(e) => setUserInstructions(e.target.value)}
              placeholder="e.g. 'Push for higher trend mix' or 'Balance neutrals for high-performing clusters'..."
              className="w-full px-8 py-6 bg-slate-50 border border-slate-100 rounded-[32px] text-slate-900 font-medium outline-none focus:ring-4 focus:ring-indigo-500/5 min-h-[120px]"
            />
          </div>

          <button 
            onClick={handleStartSession} 
            className="w-full bg-slate-900 text-white py-8 rounded-[36px] font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-4 text-xl shadow-2xl shadow-slate-200 group"
          >
            <Sparkles size={24} className="text-indigo-400 group-hover:animate-spin" />
            Trigger the Co-worker
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="max-w-3xl mx-auto py-20 text-center space-y-12">
           <div className="w-48 h-48 bg-indigo-50 rounded-[64px] flex items-center justify-center mx-auto animate-pulse">
             <Bot size={96} className="text-indigo-600" />
           </div>
           <div className="space-y-4">
              <h3 className="text-3xl font-serif font-bold text-slate-900">AI Co-worker Synthesizing...</h3>
              <p className="text-slate-500 font-medium">Crunching historical POS and localized assortment constraints...</p>
           </div>
           <div className="bg-slate-900 rounded-[48px] p-10 shadow-3xl border border-slate-800 text-left font-mono space-y-4 h-64 overflow-hidden relative">
              {logs.map((log, i) => (
                <div key={i} className="flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <span className="text-indigo-500 font-bold">ANALYSIS:</span>
                  <p className="text-slate-300 font-medium">{log}</p>
                </div>
              ))}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-slate-900 to-transparent"></div>
           </div>
        </div>
      )}

      {step === 2 && plan && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-in slide-in-from-bottom-8 duration-700">
          {/* Left Side: Strategic Output */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white p-12 rounded-[56px] border border-slate-100 shadow-sm space-y-10">
               <div className="flex items-center justify-between">
                  <h4 className="text-2xl font-serif font-bold text-slate-900 flex items-center gap-3">
                    <Sparkles className="text-indigo-600" size={28} />
                    Proposed Style Mix
                  </h4>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                     Goal: {goal}
                  </div>
               </div>

               <div className="grid grid-cols-1 gap-6">
                  {(plan?.proposedStyles ?? []).map((style: any, i: number) => (
                    <div key={i} className="p-8 rounded-[40px] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-indigo-500/5 transition-all flex flex-col md:flex-row items-center gap-8">
                       <div className="w-32 h-40 bg-slate-200 rounded-3xl overflow-hidden shadow-inner border border-slate-200">
                          <img src={`https://picsum.photos/seed/${style?.name ?? i}/300/400`} className="w-full h-full object-cover grayscale" />
                       </div>
                       <div className="flex-1 space-y-4">
                          <div className="flex justify-between items-start">
                             <h5 className="text-xl font-bold text-slate-900">{style?.name ?? 'Planned Style'}</h5>
                             <span className="px-3 py-1 bg-white border border-slate-200 text-[10px] font-bold text-slate-600 rounded-lg uppercase">{style?.depth ?? 'Standard'} Buy</span>
                          </div>
                          <p className="text-sm text-slate-500 leading-relaxed italic">"{style?.rationale ?? 'Optimization reasoning synthetic.'}"</p>
                          <div className="flex items-center gap-4 pt-4 border-t border-slate-200">
                             <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
                                <TrendingUp size={16} /> {style?.projectedSellThrough ?? 0}% ST
                             </div>
                             <div className="h-4 w-px bg-slate-200"></div>
                             <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Co-worker Confidence: High</div>
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="bg-slate-900 p-12 rounded-[56px] text-white shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-10">
               <div className="space-y-8">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Optimized Assortment Mix</p>
                  <div className="space-y-6">
                    {[
                      { label: 'Core Fundamentals', value: plan?.styleMix?.core ?? 0, color: 'bg-indigo-500' },
                      { label: 'Seasonal Trends', value: plan?.styleMix?.trend ?? 0, color: 'bg-emerald-400' },
                      { label: 'Strategic Tests', value: plan?.styleMix?.test ?? 0, color: 'bg-rose-400' }
                    ].map((item, i) => (
                      <div key={i}>
                        <div className="flex justify-between items-end mb-2 font-bold">
                          <span className="text-[10px] text-slate-400 uppercase tracking-widest">{item.label}</span>
                          <span className="text-lg font-serif">{item.value}%</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.value}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
               </div>
               <div className="flex flex-col justify-center space-y-6">
                  <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                     <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">Target Revenue</p>
                     <p className="text-3xl font-serif font-bold">{plan?.financials?.revenue ?? '$0'}</p>
                  </div>
                  <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                     <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-1">Target GMROI</p>
                     <p className="text-3xl font-serif font-bold">{plan?.financials?.gmroi ?? '0x'}</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Right Side: AI Intelligence Suite */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-1 rounded-[48px] border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full sticky top-24">
               {/* Intelligence Tabs */}
               <div className="p-2 flex gap-1 bg-slate-50 rounded-[44px] m-4">
                  {[
                    { id: 'data', label: 'Evidence', icon: Database },
                    { id: 'constraints', label: 'Assortment Constraints', icon: ClipboardList },
                    { id: 'collaboration', label: 'Team Sync', icon: Users }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveLayer(tab.id as any)}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-[36px] text-[10px] font-bold uppercase transition-all ${
                        activeLayer === tab.id ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      <tab.icon size={14} />
                      {tab.label}
                    </button>
                  ))}
               </div>

               {/* Layer Content */}
               <div className="flex-1 p-10 space-y-10 overflow-y-auto no-scrollbar">
                  {activeLayer === 'data' && (
                    <div className="space-y-10 animate-in fade-in duration-500">
                       <div className="flex items-center gap-4 text-indigo-600">
                          <Activity size={24} />
                          <h5 className="text-xl font-serif font-bold">Deep Data Synthesis</h5>
                       </div>
                       <div className="space-y-8">
                          <div className="p-8 bg-slate-50 rounded-[40px] border border-slate-100 relative group overflow-hidden">
                             <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Database size={60} /></div>
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Historical Evidence</p>
                             <p className="text-sm text-slate-700 leading-relaxed font-medium">"{plan?.intelligenceLayers?.dataEvidence?.historicalSignal ?? 'No signal detected.'}"</p>
                          </div>
                          <div className="p-8 bg-slate-50 rounded-[40px] border border-slate-100 relative group overflow-hidden">
                             <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Target size={60} /></div>
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Competitor Movement</p>
                             <p className="text-sm text-slate-700 leading-relaxed font-medium">"{plan?.intelligenceLayers?.dataEvidence?.competitorObservation ?? 'No observation recorded.'}"</p>
                          </div>
                       </div>
                    </div>
                  )}

                  {activeLayer === 'constraints' && (
                    <div className="space-y-10 animate-in fade-in duration-500">
                       <div className="flex items-center gap-4 text-rose-500">
                          <ClipboardList size={24} />
                          <h5 className="text-xl font-serif font-bold">Assortment Constraints</h5>
                       </div>
                       <div className="space-y-8">
                          <div className="p-8 bg-slate-50 rounded-[40px] border border-slate-100">
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                                <LayoutGrid size={12} className="text-rose-500" /> Mix & Balance
                             </p>
                             <p className="text-sm text-slate-700 leading-relaxed font-medium">"{plan?.intelligenceLayers?.assortmentConstraints?.mixBalance ?? 'Mix balance within target.'}"</p>
                          </div>
                          <div className="p-8 bg-slate-50 rounded-[40px] border border-slate-100">
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                                <Palette size={12} className="text-rose-500" /> Attribute Variety
                             </p>
                             <p className="text-sm text-slate-700 leading-relaxed font-medium">"{plan?.intelligenceLayers?.assortmentConstraints?.attributeVariety ?? 'Variety score optimal.'}"</p>
                          </div>
                          <div className="p-8 bg-slate-50 rounded-[40px] border border-slate-100">
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                                <DollarSign size={12} className="text-rose-500" /> Price point Coverage
                             </p>
                             <p className="text-sm text-slate-700 leading-relaxed font-medium">"{plan?.intelligenceLayers?.assortmentConstraints?.pricePointCoverage ?? 'Full coverage across tiers.'}"</p>
                          </div>
                       </div>
                    </div>
                  )}

                  {activeLayer === 'collaboration' && (
                    <div className="space-y-10 animate-in fade-in duration-700">
                       <div className="flex items-center gap-4 text-emerald-500">
                          <Users size={24} />
                          <h5 className="text-xl font-serif font-bold">Collaborative Feedback</h5>
                       </div>
                       <div className="space-y-8">
                          <div className="flex gap-6 p-8 bg-indigo-50/50 rounded-[40px] border border-indigo-100">
                             <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-indigo-600 shrink-0">
                                <Sparkles size={20} />
                             </div>
                             <div>
                                <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-1">Brand Team Input</p>
                                <p className="text-sm text-slate-700 font-medium leading-relaxed">"{plan?.intelligenceLayers?.collaborationInputs?.brandTeamFeedback ?? 'No directive provided.'}"</p>
                             </div>
                          </div>
                          <div className="flex gap-6 p-8 bg-emerald-50/50 rounded-[40px] border border-emerald-100">
                             <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-emerald-600 shrink-0">
                                <Package size={20} />
                             </div>
                             <div>
                                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Inventory Management</p>
                                <p className="text-sm text-slate-700 font-medium leading-relaxed">"{plan?.intelligenceLayers?.collaborationInputs?.inventoryManagementNote ?? 'Stock levels monitored.'}"</p>
                             </div>
                          </div>
                       </div>
                    </div>
                  )}
               </div>

               {/* Bottom Control */}
               <div className="p-8 border-t border-slate-100 bg-slate-50 flex gap-4">
                  <button onClick={() => setStep(0)} className="flex-1 py-5 rounded-3xl border border-slate-200 font-bold text-slate-600 hover:bg-white transition-all text-xs">Recalculate Session</button>
                  <button 
                    onClick={() => setApproved(true)} 
                    className="flex-1 py-5 rounded-3xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-200 transition-all text-xs flex items-center justify-center gap-2"
                  >
                    Lock Tactical Plan <ThumbsUp size={16} />
                  </button>
               </div>
            </div>
          </div>
        </div>
      )}

      {approved && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-xl" onClick={() => setApproved(false)}></div>
          <div className="relative bg-white w-full max-w-xl rounded-[64px] shadow-3xl p-16 text-center animate-in zoom-in-95 duration-300">
             <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-[32px] flex items-center justify-center mx-auto mb-10 shadow-lg border-4 border-white"><ThumbsUp size={48} /></div>
             <h3 className="text-4xl font-serif font-bold text-slate-900 mb-4">Strategic Blueprint Committed</h3>
             <p className="text-slate-500 text-lg mb-12">The Co-worker's plan for <span className="text-slate-900 font-bold">{location.name}</span> has been successfully synthesized and pushed to the planner.</p>
             <button onClick={onComplete} className="w-full py-7 bg-slate-900 text-white rounded-[32px] font-bold text-xl hover:bg-slate-800 transition-all shadow-2xl shadow-slate-300">Proceed to Planner</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgentPlanning;
