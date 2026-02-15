
import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  LogOut, 
  Bot, 
  LineChart, 
  MessagesSquare,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  ListTodo,
  BarChartHorizontal,
  Settings,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { ViewType } from '../types';

interface SidebarProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  isCollapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange, isCollapsed, onToggle }) => {
  const sections = [
    {
      label: 'Strategic Overview',
      items: [
        { id: 'dashboard', label: 'Executive Dashboard', icon: LayoutDashboard },
      ]
    },
    {
      label: 'Planning & Execution',
      items: [
        { id: 'agent-planning', label: '1. AI Co-worker', icon: Bot },
        { id: 'planner', label: '2. Assortment Planner', icon: ShoppingBag },
      ]
    },
    {
      label: 'Performance & Review',
      items: [
        { id: 'forecasting', label: '3. Demand Recalibration', icon: LineChart },
        { id: 'review', label: '4. Range Review', icon: ListTodo },
        { id: 'post-review', label: '5. Post-Review Summary', icon: BarChartHorizontal },
      ]
    },
    {
      label: 'Command & Control',
      items: [
        { id: 'chat', label: 'AI Command Center', icon: MessagesSquare },
      ]
    }
  ];

  return (
    <div className={`${isCollapsed ? 'w-20' : 'w-72'} bg-slate-900 h-screen fixed left-0 top-0 flex flex-col text-slate-300 border-r border-slate-800 transition-all duration-300 z-50`}>
      <div className="flex items-center justify-between p-6">
        <button 
          onClick={() => onViewChange('dashboard')}
          className="text-left group focus:outline-none flex items-center gap-3"
        >
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center font-sans text-sm font-bold text-white shadow-lg shadow-indigo-500/20 shrink-0">
            FR
          </div>
          {!isCollapsed && (
            <div className="animate-in fade-in slide-in-from-left-2 duration-300">
              <h1 className="text-xl font-serif font-bold text-white tracking-tight">Fashion Intel</h1>
            </div>
          )}
        </button>
        <button 
          onClick={onToggle}
          className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-white transition-colors"
        >
          {isCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
      </div>

      <div className="flex-1 px-3 space-y-8 overflow-y-auto no-scrollbar pb-10">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-1">
            {!isCollapsed && (
              <p className="px-4 text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-3 animate-in fade-in duration-300">
                {section.label}
              </p>
            )}
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id as ViewType)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 group relative ${
                    isActive 
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40' 
                      : 'hover:bg-slate-800 hover:text-white'
                  }`}
                  title={isCollapsed ? item.label : ''}
                >
                  <div className={`flex items-center gap-3 ${isCollapsed ? 'w-full justify-center' : ''}`}>
                    <Icon size={18} className={isActive ? 'text-white' : 'text-slate-500 group-hover:text-indigo-400'} />
                    {!isCollapsed && (
                      <span className="font-semibold text-sm whitespace-nowrap animate-in fade-in slide-in-from-left-2 duration-300">
                        {item.label}
                      </span>
                    )}
                  </div>
                  {!isCollapsed && isActive && <ChevronRight size={14} className="text-indigo-200" />}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="p-3 mt-auto border-t border-slate-800 space-y-1 bg-slate-900/50 backdrop-blur-md">
        <div className={`flex items-center gap-3 px-4 py-3 text-emerald-500 transition-all ${isCollapsed ? 'justify-center' : ''}`}>
           <ShieldCheck size={18} className="shrink-0" />
           {!isCollapsed && <span className="text-[10px] font-bold uppercase tracking-widest animate-in fade-in duration-300">Secured</span>}
        </div>
        <button className={`w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 hover:text-white transition-all text-sm font-bold ${isCollapsed ? 'justify-center' : ''}`}>
          <Settings size={18} className="shrink-0" />
          {!isCollapsed && <span className="animate-in fade-in duration-300">Settings</span>}
        </button>
        <button 
          onClick={() => onViewChange('login')}
          className={`w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-500/10 hover:text-red-400 transition-all text-sm font-bold ${isCollapsed ? 'justify-center' : ''}`}
        >
          <LogOut size={18} className="shrink-0" />
          {!isCollapsed && <span className="animate-in fade-in duration-300">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
