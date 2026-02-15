
import React, { useState, useMemo } from 'react';
import { Product, ChannelType, LocationCluster } from '../types';
import { DEPARTMENTS } from '../constants';
import { 
  Plus, 
  Search, 
  ArrowRight, 
  X, 
  Check, 
  Layers, 
  Store, 
  DollarSign, 
  Sparkles,
  PieChart,
  ChevronRight
} from 'lucide-react';

const CLUSTERS = ['Flagship', 'Premium Mall', 'Outlet', 'Digital Only'];

// Updated interface to include channel and location props
interface AssortmentPlannerProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  channel: ChannelType;
  location: LocationCluster;
}

const AssortmentPlanner: React.FC<AssortmentPlannerProps> = ({ products, setProducts, channel, location }) => {
  const [activeDept, setActiveDept] = useState('all');
  const [activeSubCat, setActiveSubCat] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [planningProduct, setPlanningProduct] = useState<Product | null>(null);
  
  // Planning State
  const [plannedUnits, setPlannedUnits] = useState<number>(1000);
  const [selectedClusters, setSelectedClusters] = useState<string[]>(['Flagship', 'Digital Only']);
  const [sizeCurve, setSizeCurve] = useState<Record<string, number>>({
    'XS': 10, 'S': 25, 'M': 35, 'L': 20, 'XL': 10
  });

  // Current Subcategories based on Department
  const currentSubCats = useMemo(() => {
    const dept = DEPARTMENTS.find(d => d.id === activeDept);
    return dept ? dept.subCats : [];
  }, [activeDept]);

  // Handle department change - reset subcat to 'All'
  const handleDeptChange = (deptId: string) => {
    setActiveDept(deptId);
    setActiveSubCat('All');
  };

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Dynamic matching based on standardized category ID
      const matchesDept = activeDept === 'all' || product.category === activeDept;
      const matchesSubCat = activeSubCat === 'All' || product.subCategory === activeSubCat;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.brand.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesDept && matchesSubCat && matchesSearch;
    });
  }, [activeDept, activeSubCat, searchQuery, products]);

  // New Product Form State
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    brand: '',
    subCategory: 'Dresses',
    price: 0,
    cost: 0,
    color: '',
    fabric: '',
    status: 'Draft',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=600&fit=crop'
  });

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const productToAdd: Product = {
      ...newProduct as Product,
      id: Date.now().toString(),
      category: activeDept === 'all' ? 'women' : activeDept,
      forecastedDemand: Math.floor(Math.random() * 5000),
      inventory: 0,
      margin: Math.round(((newProduct.price! - newProduct.cost!) / (newProduct.price! || 1)) * 100),
      sellThrough: 0,
      returnRate: 0,
      turnoverRate: 0,
      trendScore: 50 + Math.floor(Math.random() * 50),
      customerRating: 0
    };

    setProducts([productToAdd, ...products]);
    setIsNewModalOpen(false);
  };

  const openPlanningModal = (product: Product) => {
    setPlanningProduct(product);
    setPlannedUnits(product.plannedUnits || product.forecastedDemand || 1000);
    setSelectedClusters(product.plannedClusters || ['Flagship', 'Digital Only']);
    setSizeCurve(product.sizeDistribution || { 'XS': 10, 'S': 25, 'M': 35, 'L': 20, 'XL': 10 });
  };

  const handleSavePlan = () => {
    if (!planningProduct) return;
    setProducts(prev => prev.map(p => 
      p.id === planningProduct.id 
        ? { ...p, isPlanned: true, plannedUnits, plannedClusters: selectedClusters, sizeDistribution: sizeCurve, status: 'Approved' } 
        : p
    ));
    setPlanningProduct(null);
  };

  const totalCost = planningProduct ? plannedUnits * planningProduct.cost : 0;
  const projectedRevenue = planningProduct ? plannedUnits * planningProduct.price : 0;
  const projectedGM = projectedRevenue - totalCost;

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500 relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-slate-900">Assortment Planner</h2>
          <p className="text-slate-500 mt-1">
            Planning for <span className="text-indigo-600 font-bold">{channel}</span> in <span className="text-indigo-600 font-bold">{location.name}</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search styles or brands..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-64 transition-all"
            />
          </div>
          <button 
            onClick={() => setIsNewModalOpen(true)}
            className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-slate-800 shadow-lg shadow-slate-200 transition-all"
          >
            <Plus size={20} />
            New Style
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
        <span>{filteredProducts.length} Results Found</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=600&fit=crop'; }}
              />
              <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm ${
                  product.isPlanned ? 'bg-emerald-500 text-white' :
                  product.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                  product.status === 'Draft' ? 'bg-amber-100 text-amber-700' :
                  'bg-indigo-100 text-indigo-700'
                }`}>
                  {product.isPlanned ? 'Planned' : product.status}
                </span>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 text-slate-700 shadow-sm backdrop-blur-sm">
                  {product.brand}
                </span>
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-1">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{product.subCategory}</p>
                <p className="text-sm font-bold text-slate-900">${product.price}</p>
              </div>
              <h4 className="font-bold text-slate-800 truncate mb-4" title={product.name}>{product.name}</h4>
              
              <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-50 mb-4 mt-auto">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Forecast</p>
                  <p className="text-sm font-bold text-slate-700">{product.forecastedDemand.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">IMU %</p>
                  <p className="text-sm font-bold text-emerald-600">{product.margin}%</p>
                </div>
              </div>

              <button 
                onClick={() => openPlanningModal(product)}
                className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-bold transition-all ${
                  product.isPlanned 
                    ? 'border-emerald-100 bg-emerald-50 text-emerald-700 hover:bg-emerald-100' 
                    : 'border-slate-100 text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
                }`}
              >
                {product.isPlanned ? 'Adjust Plan' : 'Plan Assortment'}
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}

        <button 
          onClick={() => setIsNewModalOpen(true)}
          className="aspect-[3/4] flex flex-col items-center justify-center gap-3 border-2 border-dashed border-slate-200 rounded-2xl hover:border-indigo-300 hover:bg-indigo-50/50 transition-all group"
        >
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-all">
            <Plus size={24} />
          </div>
          <span className="text-sm font-bold text-slate-400 group-hover:text-indigo-600">Add New Style</span>
        </button>
      </div>

      {/* Planning Modal */}
      {planningProduct && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setPlanningProduct(null)}></div>
          <div className="relative bg-white w-full max-w-5xl rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col h-[90vh]">
            <div className="flex items-center justify-between p-8 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-16 rounded-lg overflow-hidden border border-slate-200 shadow-sm">
                  <img src={planningProduct.image} className="w-full h-full object-cover" alt="" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-slate-900">Plan Style: {planningProduct.name}</h3>
                  <div className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                    <span>{planningProduct.brand}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <span>{planningProduct.subCategory}</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setPlanningProduct(null)}
                className="p-2 hover:bg-slate-200 rounded-full text-slate-400 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Left Column: Metrics & Clusters */}
              <div className="space-y-8">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                    <Layers size={14} className="text-indigo-500" />
                    Assortment Depth
                  </h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-bold text-slate-700">Total Buy Units</label>
                      <input 
                        type="number"
                        value={plannedUnits}
                        onChange={(e) => setPlannedUnits(parseInt(e.target.value) || 0)}
                        className="w-32 px-3 py-2 bg-white border border-slate-200 rounded-lg text-right font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500/20 outline-none"
                      />
                    </div>
                    <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-indigo-500 transition-all duration-500" 
                        style={{ width: `${Math.min(100, (plannedUnits / (planningProduct.forecastedDemand || 1)) * 100)}%` }}
                      ></div>
                    </div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">
                      Forecasted Demand: {planningProduct.forecastedDemand.toLocaleString()} units
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Store size={14} className="text-rose-500" />
                    Channel Allocation
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {CLUSTERS.map(cluster => (
                      <button
                        key={cluster}
                        onClick={() => {
                          setSelectedClusters(prev => 
                            prev.includes(cluster) ? prev.filter(c => c !== cluster) : [...prev, cluster]
                          );
                        }}
                        className={`flex items-center justify-between p-3 rounded-xl border font-bold text-sm transition-all ${
                          selectedClusters.includes(cluster)
                            ? 'bg-rose-50 border-rose-200 text-rose-700'
                            : 'bg-white border-slate-100 text-slate-500 hover:bg-slate-50'
                        }`}
                      >
                        {cluster}
                        {selectedClusters.includes(cluster) && <Check size={16} />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-indigo-50/50 p-6 rounded-2xl border border-indigo-100">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xs font-bold text-indigo-700 uppercase tracking-widest flex items-center gap-2">
                      <Sparkles size={14} />
                      AI Optimization Suggestion
                    </h4>
                  </div>
                  <p className="text-xs text-indigo-900/70 leading-relaxed font-medium mb-4">
                    Based on {planningProduct.trendScore} Trend Score and Spring '27 signals, we suggest increasing depth by 15% in Flagships and focusing on size 'M' & 'L' for this fabrication.
                  </p>
                  <button 
                    onClick={() => {
                      setPlannedUnits(Math.round(planningProduct.forecastedDemand * 1.15));
                      setSelectedClusters(['Flagship', 'Premium Mall', 'Digital Only']);
                    }}
                    className="text-xs font-bold text-indigo-600 underline hover:text-indigo-800"
                  >
                    Apply AI Suggestions
                  </button>
                </div>
              </div>

              {/* Right Column: Size Curve & Financials */}
              <div className="space-y-8">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                    <PieChart size={14} className="text-emerald-500" />
                    Size Distribution (%)
                  </h4>
                  <div className="flex items-end gap-3 h-40 pt-4">
                    {Object.entries(sizeCurve).map(([size, pct]) => (
                      <div key={size} className="flex-1 flex flex-col items-center gap-3">
                        <div 
                          className="w-full bg-emerald-100 rounded-lg relative group transition-all"
                          style={{ height: `${pct * 2.5}px` }}
                        >
                          <div className="absolute inset-0 bg-emerald-500 opacity-0 group-hover:opacity-10 rounded-lg transition-opacity"></div>
                        </div>
                        <div className="w-full space-y-2">
                          <input 
                            type="number"
                            value={pct}
                            onChange={(e) => setSizeCurve({...sizeCurve, [size]: parseInt(e.target.value) || 0})}
                            className="w-full text-center text-xs font-bold text-slate-900 bg-slate-50 border border-slate-200 py-1 rounded focus:outline-none focus:ring-1 focus:ring-emerald-500"
                          />
                          <span className="text-[10px] font-bold text-slate-400 uppercase">{size}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900 rounded-3xl p-8 text-white space-y-6 shadow-xl">
                  <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                    <DollarSign size={14} />
                    Projected Financial Impact
                  </h4>
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <p className="text-slate-400 text-[10px] font-bold uppercase tracking-tighter mb-1">Total Commitment</p>
                      <p className="text-2xl font-bold font-serif text-white">${totalCost.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 text-[10px] font-bold uppercase tracking-tighter mb-1">Projected Revenue</p>
                      <p className="text-2xl font-bold font-serif text-white">${projectedRevenue.toLocaleString()}</p>
                    </div>
                    <div className="col-span-2 p-4 bg-white/5 border border-white/10 rounded-2xl">
                      <div className="flex justify-between items-end">
                        <div>
                          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-tighter mb-1">Projected Gross Margin</p>
                          <p className="text-3xl font-bold text-emerald-400">${projectedGM.toLocaleString()}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-emerald-400 font-bold text-lg">{planningProduct.margin}%</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-slate-100 bg-slate-50 flex gap-4">
              <button 
                onClick={() => setPlanningProduct(null)}
                className="px-8 py-4 rounded-2xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-white transition-all"
              >
                Cancel Planning
              </button>
              <button 
                onClick={handleSavePlan}
                className="flex-1 px-8 py-4 rounded-2xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-200 transition-all flex items-center justify-center gap-2"
              >
                <Check size={20} />
                Save & Finalize Style Plan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Style Modal */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsNewModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-2xl rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-8 border-b border-slate-100">
              <div>
                <h3 className="text-2xl font-serif font-bold text-slate-900">Add New Style</h3>
                <p className="text-sm text-slate-500">Define attributes for the new collection piece.</p>
              </div>
              <button onClick={() => setIsNewModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="p-8 space-y-6 overflow-y-auto max-h-[70vh]">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Style Name</label>
                  <input required type="text" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Brand</label>
                  <input required type="text" value={newProduct.brand} onChange={(e) => setNewProduct({...newProduct, brand: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20" />
                </div>
              </div>
              <div className="pt-6 border-t border-slate-100 flex gap-4">
                <button type="button" onClick={() => setIsNewModalOpen(false)} className="flex-1 px-6 py-4 rounded-2xl border border-slate-200 text-sm font-bold text-slate-600">Cancel</button>
                <button type="submit" className="flex-1 px-6 py-4 rounded-2xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-200 flex items-center justify-center gap-2"><Check size={20} /> Add to Collection</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssortmentPlanner;
