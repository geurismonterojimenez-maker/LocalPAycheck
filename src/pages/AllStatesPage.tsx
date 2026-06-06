import React, { useState } from 'react';
import { allStatesFullList, getStateTaxConfig } from '../data/statesData';
import AdSlot from '../components/AdSlot';
import { Search, Map, Globe, Landmark, ArrowRight, Sparkles, Filter } from 'lucide-react';

interface AllStatesPageProps {
  onNavigate: (tab: string) => void;
}

export default function AllStatesPage({ onNavigate }: AllStatesPageProps) {
  const [filterQuery, setFilterQuery] = useState('');
  const [activeTaxFilter, setActiveTaxFilter] = useState<'all' | 'no-tax' | 'flat' | 'progressive'>('all');

  const handleStateClick = (stateId: string) => {
    onNavigate(`state-${stateId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Compile detailed profiles on-the-fly for directories
  const fullDirectoryData = allStatesFullList.map(item => {
    const config = getStateTaxConfig(item.id);
    return {
      id: item.id,
      name: item.name,
      taxType: config.taxType,
      brief: config.facts.stateTaxBrief,
      deduction: config.standardDeduction,
      hasNoTax: item.hasNoTax
    };
  });

  const filteredStates = fullDirectoryData.filter(state => {
    const matchesSearch = state.name.toLowerCase().includes(filterQuery.toLowerCase());
    
    if (activeTaxFilter === 'all') return matchesSearch;
    if (activeTaxFilter === 'no-tax') return matchesSearch && state.taxType === 'none';
    if (activeTaxFilter === 'flat') return matchesSearch && state.taxType === 'flat';
    if (activeTaxFilter === 'progressive') return matchesSearch && state.taxType === 'progressive';
    
    return matchesSearch;
  });

  return (
    <div id="all-states-page-root" className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Upper header summary */}
      <div id="directory-header" className="text-center sm:text-left space-y-2 pb-6 border-b border-slate-200">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-none">
          Browse All <span className="text-blue-600 font-sans">50 State Paycheck Calculators</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-3xl leading-relaxed">
          Select your local state of residence to calculate salaries using fully customized local deductions, progressive marginal matrices, flat state withholdings, and distinct healthcare policies.
        </p>
      </div>

      {/* Ad 1: Upper Horizontal Banner */}
      <AdSlot variant="horizontal" id="ad-allstates-top" />

      {/* Search and Filters panel */}
      <div id="directory-controls" className="bg-slate-50 p-4 sm:p-6 rounded-2xl border border-slate-200 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        
        {/* Search bar inputs */}
        <div className="relative flex-1 flex items-center bg-white border border-slate-250 focus-within:border-blue-500 rounded-xl px-4 py-3 shadow-sm">
          <Search className="h-5 w-5 text-slate-400 mr-2 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search state calculator (e.g. Texas, Colorado)..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            className="w-full text-xs sm:text-sm focus:outline-none text-slate-850 placeholder-slate-400 font-semibold"
          />
        </div>

        {/* Filter categories tabs  */}
        <div className="flex flex-wrap items-center gap-1.5 self-center">
          <span className="text-xs font-bold text-slate-500 flex items-center mr-1 font-mono uppercase tracking-wider">
            <Filter className="h-3.5 w-3.5 text-slate-400 mr-1" />
            <span>Filter By Tax Schedule:</span>
          </span>
          <div className="bg-slate-200/55 p-1 rounded-lg border border-slate-250 flex flex-wrap gap-1">
            <button
              onClick={() => setActiveTaxFilter('all')}
              className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                activeTaxFilter === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              All States ({fullDirectoryData.length})
            </button>
            <button
              onClick={() => setActiveTaxFilter('no-tax')}
              className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                activeTaxFilter === 'no-tax'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-650 hover:bg-emerald-50 hover:text-emerald-700'
              }`}
            >
              0% Income Tax ({fullDirectoryData.filter(s => s.taxType === 'none').length})
            </button>
            <button
              onClick={() => setActiveTaxFilter('flat')}
              className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                activeTaxFilter === 'flat'
                  ? 'bg-indigo-650 bg-indigo-600 text-white'
                  : 'text-slate-650 hover:bg-slate-200'
              }`}
            >
              Flat tax ({fullDirectoryData.filter(s => s.taxType === 'flat').length})
            </button>
            <button
              onClick={() => setActiveTaxFilter('progressive')}
              className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                activeTaxFilter === 'progressive'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-650 hover:bg-slate-200'
              }`}
            >
              Progressive ({fullDirectoryData.filter(s => s.taxType === 'progressive').length})
            </button>
          </div>
        </div>

      </div>

      {/* Directory Grid output */}
      <div id="directory-grid-view" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredStates.length > 0 ? (
          filteredStates.map((st) => (
            <div
              key={st.id}
              onClick={() => handleStateClick(st.id)}
              className="border border-slate-200 hover:border-blue-400 bg-white rounded-2xl p-5 hover:shadow-md cursor-pointer transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono font-bold tracking-wider text-slate-400">US - {st.name.substring(0, 2).toUpperCase()}</span>
                  
                  {/* Tax Type Badge */}
                  {st.taxType === 'none' ? (
                    <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      0% Tax State
                    </span>
                  ) : st.taxType === 'flat' ? (
                    <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-800">
                      Flat Rate
                    </span>
                  ) : (
                    <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-blue-50 text-blue-800 font-sans">
                      Progressive
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors text-base sm:text-lg">
                  {st.name} Paycheck
                </h3>
                <p className="text-slate-500 text-xs leading-normal">
                  {st.brief}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                <span>View Calculator</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center bg-slate-50 border border-dashed border-slate-250 rounded-2xl space-y-2">
            <Globe className="h-8 w-8 text-slate-400 mx-auto animate-pulse" />
            <span className="block font-bold text-slate-700 text-sm">No state matching search filters.</span>
            <p className="text-xs text-slate-500">Try reviewing spelling or reset tax schedule selections.</p>
          </div>
        )}
      </div>

      {/* Ad 2: Middle In-Content Banner */}
      <AdSlot variant="inContent" id="ad-allstates-middle" />

      <div className="bg-slate-200 h-px" />

      {/* Directory Footnote */}
      <div className="flex items-start space-x-2 bg-blue-50/50 p-4 rounded-xl border border-dashed border-blue-200 text-xs text-slate-550 leading-relaxed max-w-4xl">
        <Sparkles className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" />
        <p>
          Each of our 50 US State paycheck calculations applies individual standard deductions (where valid) along with specific disability payroll withholding rates (such as California SDI and NY health requirements) mapped to the present tax schedules.
        </p>
      </div>

      {/* Ad 3: Bottom Footer Banner */}
      <AdSlot variant="footerBanner" id="ad-allstates-footer-banner" />

    </div>
  );
}
