
import React from 'react';
import { Hammer, ArrowLeft, Construction, Zap } from 'lucide-react';
import { UserRole } from '../types';

interface UnderConstructionProps {
  role: UserRole;
  onBack: () => void;
}

const UnderConstruction: React.FC<UnderConstructionProps> = ({ role, onBack }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-10 font-sans">
      <div className="max-w-2xl w-full text-center space-y-10 animate-in fade-in zoom-in-95 duration-700">
        <div className="relative inline-block">
          <div className="w-32 h-32 bg-white rounded-[40px] shadow-2xl border border-slate-100 flex items-center justify-center mx-auto text-indigo-600">
             <Construction size={64} className="animate-bounce" />
          </div>
          <div className="absolute -top-4 -right-4 w-12 h-12 bg-amber-400 rounded-2xl shadow-lg flex items-center justify-center text-amber-900 border-4 border-white">
             <Zap size={24} />
          </div>
        </div>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-200 text-slate-600 rounded-full text-[10px] font-bold uppercase tracking-widest mb-2">
            Module Locked
          </div>
          <h2 className="text-5xl font-serif font-bold text-slate-900">Module Under Construction</h2>
          <p className="text-xl text-slate-500 leading-relaxed max-w-lg mx-auto font-medium">
            The workspace for <span className="text-slate-900 font-bold">{role}</span> is currently being synthesized. 
            Expected deployment: Q3 2027.
          </p>
        </div>

        <div className="pt-10 flex flex-col items-center gap-6">
           <button 
            onClick={onBack}
            className="flex items-center gap-3 px-10 py-5 bg-slate-900 text-white rounded-[28px] font-bold text-lg hover:bg-slate-800 shadow-2xl shadow-slate-200 transition-all active:scale-95"
           >
             <ArrowLeft size={24} />
             Return to Headquarters
           </button>
           
           <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">Contact Platform Ops for Beta Access</p>
        </div>
      </div>
    </div>
  );
};

export default UnderConstruction;
