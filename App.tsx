
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AssortmentPlanner from './components/AssortmentPlanner';
import RangeReview from './components/RangeReview';
import AgentPlanning from './components/AgentPlanning';
import DemandForecasting from './components/DemandForecasting';
import PostReviewSummary from './components/PostReviewSummary';
import AICommandCenter from './components/AICommandCenter';
import LoginPage from './components/LoginPage';
import UnderConstruction from './components/UnderConstruction';
import { ViewType, Product, UserRole, ChannelType, LocationCluster } from './types';
import { MOCK_PRODUCTS, CURRENT_SEASON, LOCATION_CLUSTERS } from './constants';
import { Bell, LogOut, Globe, Store, Monitor, MapPin } from 'lucide-react';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('login');
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [channel, setChannel] = useState<ChannelType>('Omni');
  const [location, setLocation] = useState<LocationCluster>(LOCATION_CLUSTERS[0]);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS.map(p => ({
    ...p,
    actualSales: Math.floor(p.forecastedDemand * (0.8 + Math.random() * 0.4))
  })));

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    if (role === 'Category Manager') {
      setActiveView('dashboard');
    }
  };

  const handleLogout = () => {
    setUserRole(null);
    setActiveView('login');
  };

  const handleViewChange = (view: ViewType) => {
    if (view === 'login') {
      handleLogout();
    } else {
      setActiveView(view);
    }
  };

  const handleNextPhase = (view: ViewType) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveView(view);
  };

  if (activeView === 'login') {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (userRole !== 'Category Manager') {
    return <UnderConstruction role={userRole!} onBack={handleLogout} />;
  }

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard channel={channel} location={location} />;
      case 'planner':
        return <AssortmentPlanner products={products} setProducts={setProducts} channel={channel} location={location} />;
      case 'review':
        return <RangeReview products={products} onComplete={() => handleNextPhase('post-review')} />;
      case 'agent-planning':
        return <AgentPlanning onComplete={() => handleNextPhase('planner')} channel={channel} location={location} />;
      case 'forecasting':
        return <DemandForecasting products={products} setProducts={setProducts} onComplete={() => handleNextPhase('review')} />;
      case 'post-review':
        return <PostReviewSummary products={products} />;
      case 'chat':
        return <AICommandCenter channel={channel} location={location} />;
      default:
        return <Dashboard channel={channel} location={location} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfcfd]">
      <Sidebar 
        activeView={activeView} 
        onViewChange={handleViewChange} 
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      
      <main className={`${isSidebarCollapsed ? 'pl-20' : 'pl-72'} transition-all duration-300 min-h-screen`}>
        <header className="h-20 bg-white/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-10 border-b border-slate-100">
          <div className="flex items-center gap-6">
             <div className="bg-slate-900 px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-3 shadow-lg shadow-indigo-200">
                <span className="opacity-60">PLANNING CYCLE</span>
                <span>{CURRENT_SEASON.name}</span>
             </div>

             <div className="h-8 w-px bg-slate-100"></div>

             {/* Channel Selector */}
             <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-100">
                {[
                  { id: 'Omni', icon: Globe },
                  { id: 'Online', icon: Monitor },
                  { id: 'Store', icon: Store }
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setChannel(c.id as ChannelType)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                      channel === c.id ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    <c.icon size={12} />
                    {c.id}
                  </button>
                ))}
             </div>

             {/* Location Cluster Selector */}
             <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl">
                <MapPin size={14} className="text-slate-400" />
                <select 
                  value={location.id}
                  onChange={(e) => setLocation(LOCATION_CLUSTERS.find(l => l.id === e.target.value)!)}
                  className="bg-transparent text-[10px] font-bold text-slate-600 uppercase tracking-widest outline-none cursor-pointer"
                >
                  {LOCATION_CLUSTERS.map(l => (
                    <option key={l.id} value={l.id}>{l.name}</option>
                  ))}
                </select>
             </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-2.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-all border border-slate-100 shadow-sm bg-white">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>

            <div className="h-10 w-px bg-slate-100 mx-2"></div>

            <div className="flex items-center gap-3 group cursor-pointer bg-white p-1.5 pr-4 rounded-xl border border-slate-100 shadow-sm hover:border-indigo-100 transition-all relative">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 p-0.5 shadow-md">
                <img src="https://picsum.photos/id/64/100/100" className="w-full h-full rounded-[7px] object-cover border border-white/20" />
              </div>
              <div className="text-left pr-8">
                <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">Sarah Jenkins</p>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{userRole}</p>
              </div>
              <button onClick={handleLogout} className="absolute right-2 p-1.5 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"><LogOut size={14} /></button>
            </div>
          </div>
        </header>

        <div className="p-10 max-w-[1600px] mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
