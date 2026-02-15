
import React from 'react';
import { UserRole } from '../types';
import { 
  UserCircle, 
  Terminal, 
  Store, 
  Truck, 
  ChevronRight, 
  ShieldCheck,
  Sparkles,
  Bot
} from 'lucide-react';

interface LoginPageProps {
  onLogin: (role: UserRole) => void;
}

const ROLES: { id: UserRole; title: string; desc: string; icon: any; color: string }[] = [
  { 
    id: 'Category Manager', 
    title: 'Category Manager', 
    desc: 'Seasonal assortment planning, AI collaborative drafting, and margin optimization.', 
    icon: UserCircle, 
    color: 'bg-indigo-600' 
  },
  { 
    id: 'Store Manager', 
    title: 'Store Manager', 
    desc: 'Local inventory tracking, cluster feedback, and floor set visualization.', 
    icon: Store, 
    color: 'bg-emerald-600' 
  },
  { 
    id: 'Supply Chain Analyst', 
    title: 'Supply Chain Analyst', 
    desc: 'Vendor commitments, logistics forecasting, and material scarcity audits.', 
    icon: Truck, 
    color: 'bg-amber-600' 
  },
  { 
    id: 'IT Admin', 
    title: 'IT & System Admin', 
    desc: 'Monitor agent logs, API health, and underlying LLM grounding sessions.', 
    icon: Terminal, 
    color: 'bg-slate-800' 
  }
];

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-white flex overflow-hidden font-sans">
      {/* Visual Side (Left) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 items-center justify-center p-20">
        <div className="absolute inset-0 opacity-40">
           <img 
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&h=1600&fit=crop" 
            className="w-full h-full object-cover grayscale" 
            alt="Fashion Editorial" 
           />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-lg">
           <div className="w-16 h-16 bg-indigo-600 rounded-[20px] flex items-center justify-center mb-8 shadow-2xl">
              <Sparkles className="text-white" size={32} />
           </div>
           <h1 className="text-6xl font-serif font-bold text-white mb-6 leading-tight">Fashion Intel</h1>
           <p className="text-xl text-slate-400 leading-relaxed font-medium">
             The world's first AI-native assortment engine for category managers at global fashion retailers.
           </p>
           
           <div className="mt-16 pt-16 border-t border-white/10 flex items-center gap-6">
              <div className="w-12 h-12 bg-indigo-600/20 rounded-2xl flex items-center justify-center text-indigo-400 border border-indigo-500/30">
                 <Bot size={24} />
              </div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
                I am here to help you orchestrate your next high-performance collection.
              </p>
           </div>
        </div>
      </div>

      {/* Role Selection Side (Right) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-12 bg-slate-50">
        <div className="max-w-md w-full space-y-10">
          <div className="space-y-2">
            <h2 className="text-3xl font-serif font-bold text-slate-900">Welcome Back</h2>
            <p className="text-slate-500 font-medium">Please select your primary operational role to continue.</p>
          </div>

          <div className="space-y-4">
            {ROLES.map((role) => (
              <button
                key={role.id}
                onClick={() => onLogin(role.id)}
                className="w-full group text-left bg-white p-6 rounded-[32px] border border-slate-200 hover:border-indigo-500 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all flex items-start gap-5 relative overflow-hidden"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${role.color} text-white shadow-lg`}>
                  <role.icon size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-slate-900 mb-1">{role.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{role.desc}</p>
                </div>
                <div className="self-center p-2 text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all">
                  <ChevronRight size={24} />
                </div>
              </button>
            ))}
          </div>

          <div className="pt-8 flex items-center justify-center gap-2 text-slate-400">
             <ShieldCheck size={18} />
             <span className="text-xs font-bold uppercase tracking-widest">Enterprise SSO Secured</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
