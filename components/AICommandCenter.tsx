
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { 
  Send, 
  User, 
  Sparkles, 
  Trash2, 
  Cpu, 
  DollarSign, 
  Terminal,
  MessagesSquare,
  Target,
  LineChart,
  Layers,
  Truck,
  Palette,
  Monitor,
  Store,
  MapPin
} from 'lucide-react';
import { ChannelType, LocationCluster } from '../types';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

interface AICommandCenterProps {
  channel: ChannelType;
  location: LocationCluster;
}

const AGENTS = [
  { id: 'strategic', name: 'Strategic Planner', icon: Target },
  { id: 'trend', name: 'Trend & Fashion Scout', icon: Sparkles },
  { id: 'forecaster', name: 'Demand Forecaster', icon: LineChart },
  { id: 'finance', name: 'Financial Auditor', icon: DollarSign },
  { id: 'inventory', name: 'Inventory Analyst', icon: Layers },
  { id: 'sourcing', name: 'Sourcing Strategist', icon: Truck },
  { id: 'visual', name: 'Visual Merchandiser', icon: Palette }
];

const AICommandCenter: React.FC<AICommandCenterProps> = ({ channel, location }) => {
  const [activeAgent, setActiveAgent] = useState(AGENTS[0]);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const systemInstruction = `You are the AI ${activeAgent.name} for a US fashion retailer. 
      CURRENT CONTEXT:
      - ACTIVE CHANNEL: ${channel}
      - LOCATION CLUSTER: ${location.name}
      
      Ensure your responses are specifically grounded in ${channel}-first strategies and address the localized needs of ${location.name}.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages, userMsg].map(m => ({
          parts: [{ text: m.text }],
          role: m.role === 'user' ? 'user' : 'model'
        })),
        config: { systemInstruction, temperature: 0.7 }
      });

      setMessages(prev => [...prev, { role: 'assistant', text: response.text || "No response." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', text: "ERROR: Connection failed." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-[calc(100vh-160px)] flex gap-8 animate-in fade-in duration-700">
      <div className="w-80 flex flex-col gap-6">
        <div className="bg-white p-6 rounded-[40px] border border-slate-100 shadow-sm flex flex-col h-full overflow-hidden">
           <div className="flex items-center gap-3 mb-8 px-2">
              <MessagesSquare className="text-indigo-600" size={20} />
              <h3 className="text-lg font-serif font-bold text-slate-900">Agents</h3>
           </div>
           
           <div className="space-y-2 flex-1 overflow-y-auto no-scrollbar pr-1">
              {AGENTS.map(agent => (
                <button 
                  key={agent.id}
                  onClick={() => setActiveAgent(agent)}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all border text-left group ${
                    activeAgent.id === agent.id 
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-xl shadow-indigo-100' 
                      : 'bg-slate-50 border-slate-100 text-slate-600 hover:bg-white hover:border-slate-200'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${activeAgent.id === agent.id ? 'bg-white/20' : 'bg-white shadow-sm'}`}>
                    <agent.icon size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-xs truncate">{agent.name}</p>
                    <p className={`text-[9px] uppercase font-bold tracking-tighter truncate ${activeAgent.id === agent.id ? 'text-indigo-200' : 'text-slate-400'}`}>Specialist</p>
                  </div>
                </button>
              ))}
           </div>

           <div className="pt-6 border-t border-slate-100 mt-6">
              <button onClick={() => setMessages([])} className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-rose-50 text-rose-600 rounded-xl text-[10px] font-bold uppercase hover:bg-rose-100 transition-all">
                <Trash2 size={12} /> Clear Dossier
              </button>
           </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col bg-slate-900 rounded-[48px] shadow-2xl relative overflow-hidden border border-slate-800">
        <div className="h-20 border-b border-slate-800 flex items-center justify-between px-10 relative z-10 bg-slate-900/50 backdrop-blur-xl">
           <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white">
                 <activeAgent.icon size={22} />
              </div>
              <div>
                 <h4 className="font-bold text-white text-lg">{activeAgent.name}</h4>
                 <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">{channel} Context: {location.name}</span>
                 </div>
              </div>
           </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-10 space-y-8 no-scrollbar scroll-smooth relative z-10">
           {messages.length === 0 && (
             <div className="h-full flex flex-col items-center justify-center text-center max-w-sm mx-auto space-y-6">
                <div className="w-24 h-24 bg-slate-800 rounded-[32px] flex items-center justify-center text-indigo-400 mb-4">
                   <Terminal size={48} />
                </div>
                <div>
                   <h3 className="text-2xl font-serif font-bold text-white">Strategic Command</h3>
                   <p className="text-slate-500 text-sm leading-relaxed mt-2">Dossier for {location.name} - {channel} view ready. Consult for lifecycle optimizations.</p>
                </div>
             </div>
           )}

           {messages.map((msg, i) => (
             <div key={i} className={`flex gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-indigo-400'}`}>
                  {msg.role === 'user' ? <User size={24} /> : <activeAgent.icon size={24} />}
                </div>
                <div className={`max-w-2xl p-6 rounded-[32px] text-sm leading-relaxed ${msg.role === 'user' ? 'bg-slate-800 text-slate-200 rounded-tr-none' : 'bg-slate-800/50 text-slate-300 border border-slate-800 rounded-tl-none'}`}>
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
             </div>
           ))}

           {isTyping && (
             <div className="flex gap-6 animate-in fade-in duration-300">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-indigo-400"><activeAgent.icon size={24} /></div>
                <div className="bg-slate-800/50 p-6 rounded-[32px] rounded-tl-none border border-slate-800">
                   <div className="flex gap-1.5 items-center px-4"><div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></div><div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div><div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></div></div>
                </div>
             </div>
           )}
        </div>

        <div className="p-8 relative z-10 bg-slate-900">
           <div className="max-w-4xl mx-auto relative group">
              <div className="relative bg-slate-800 rounded-[32px] flex items-center p-2 border border-slate-700 shadow-2xl">
                 <input 
                  type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={`Command ${activeAgent.name}...`} className="flex-1 bg-transparent px-6 py-4 text-white text-lg placeholder:text-slate-600 focus:outline-none"
                 />
                 <button onClick={handleSend} disabled={!input.trim() || isTyping} className="w-14 h-14 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl flex items-center justify-center transition-all disabled:opacity-50"><Send size={24} /></button>
              </div>
           </div>
        </div>

        <div className="absolute inset-0 pointer-events-none opacity-[0.02] flex items-center justify-center"><Cpu size={600} /></div>
      </div>
    </div>
  );
};

export default AICommandCenter;
