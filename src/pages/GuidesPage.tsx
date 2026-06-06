import React, { useState } from 'react';
import { guidesList, GuideArticle } from '../data/guides';
import AdSlot from '../components/AdSlot';
import { 
  BookOpen, 
  Search, 
  Clock, 
  Calendar, 
  ChevronRight, 
  HelpCircle,
  TrendingUp,
  Award
} from 'lucide-react';

interface GuidesPageProps {
  onNavigate: (tab: string) => void;
}

export default function GuidesPage({ onNavigate }: GuidesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // 5 required categories + All option
  const categories = [
    'All', 
    'Paycheck Basics', 
    'Tax Withholding', 
    'Deductions', 
    'Salary & Hourly', 
    'State Taxes'
  ];

  // Filtering implementation (Search Query + Selected Category)
  const filteredGuides = guidesList.filter(guide => {
    const matchesCategory = selectedCategory === 'All' || guide.category === selectedCategory;
    const matchesSearch = 
      guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleReadGuide = (slug: string) => {
    onNavigate(`guide-${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="guides-portal-root" className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* 1. Header & Subtitle */}
      <div id="guides-portal-header" className="text-center sm:text-left space-y-3 pb-6 border-b border-slate-200">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-none">
          Paycheck & Tax <span className="text-blue-600">Guides</span>
        </h1>
        <p className="text-slate-500 max-w-3xl text-sm sm:text-base leading-relaxed font-sans">
          Simple guides to help you understand your paycheck, taxes, deductions, and take-home pay. Read comprehensive articles updated with 2026 payroll assumptions.
        </p>
      </div>

      {/* COMPACT ADSENSE BANNER AFTER HEADER */}
      <AdSlot variant="horizontal" id="ad-guides-top-banner" />

      {/* 2. Search & Categories Filters Layout */}
      <div id="guides-filters-dashboard" className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        
        {/* Search Input */}
        <div className="md:col-span-4 relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search guides (e.g. FICA, net pay...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-xs sm:text-sm text-slate-800"
          />
        </div>

        {/* Categories Tab Pillboxes */}
        <div className="md:col-span-8 flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 select-none">
          <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest mr-1 flex items-center">
            <BookOpen className="h-3.5 w-3.5 mr-1 text-slate-400" />
            Category:
          </span>
          <div className="bg-slate-200/55 p-1 rounded-xl border border-slate-250 flex flex-wrap gap-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* 3. Main Bento-Grid Layout (Left: Columns, Right: Sidebar Ad/Offers) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Card Deck Column */}
        <div className="lg:col-span-8 space-y-8">
          
          {filteredGuides.length === 0 ? (
            <div className="p-12 text-center border border-dashed border-slate-200 rounded-2xl bg-white space-y-3">
              <HelpCircle className="h-10 w-10 text-slate-300 mx-auto" />
              <h3 className="font-bold text-slate-800">No Guides Match Your Criteria</h3>
              <p className="text-xs text-slate-500">
                Try modifying your search keywords or choosing a different category to see more personal finance resources.
              </p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-all cursor-pointer border border-slate-200"
              >
                Reset Search
              </button>
            </div>
          ) : (
            // Render articles list
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {filteredGuides.map((guide, idx) => {
                // If there are many articles, we could split with an advertisement.
                // We inject a clean inside advertisement slot in the layout array after the 4th item.
                const shouldInjectAd = idx === 4;

                return (
                  <React.Fragment key={guide.slug}>
                    <div
                      onClick={() => handleReadGuide(guide.slug)}
                      className="border border-slate-200 hover:border-blue-400 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer transition-all flex flex-col justify-between group h-full"
                    >
                      <div className="p-5 sm:p-6 space-y-3">
                        <span className="text-[10px] font-bold font-mono uppercase tracking-widest text-blue-600 px-2 py-0.5 rounded bg-blue-50 inline-block">
                          {guide.category}
                        </span>
                        <h3 className="font-extrabold text-slate-900 group-hover:text-blue-600 text-sm sm:text-base leading-snug tracking-tight transition-colors">
                          {guide.title}
                        </h3>
                        <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                          {guide.excerpt}
                        </p>
                      </div>

                      <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-slate-50 flex items-center justify-between text-xs text-slate-500 select-none">
                        <div className="flex items-center space-x-1.5">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          <span className="font-semibold">{guide.readingTime}</span>
                          <span className="text-slate-300">|</span>
                          <span className="text-[10px] font-mono text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                            <Award className="h-3 w-3" /> Updated 2026
                          </span>
                        </div>
                        <span className="flex items-center space-x-0.5 text-blue-600 font-bold group-hover:translate-x-0.5 transition-all">
                          <span>Read Guide</span>
                          <ChevronRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>

                    {shouldInjectAd && (
                      <div className="sm:col-span-2 my-2">
                        <AdSlot variant="inContent" id="ad-guides-grid-inline" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}

            </div>
          )}

          {/* ADSENSE INTEGRATION: BETWEEN GROUPS OF CARDS (At the bottom of the left column) */}
          {filteredGuides.length > 0 && <AdSlot variant="rectangle" id="ad-guides-grid-fallback" />}

        </div>

        {/* Right Sidebar Column */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Trending Articles Widget */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold tracking-wider text-slate-400 uppercase font-mono flex items-center gap-1">
              <TrendingUp className="h-4 w-4 text-emerald-500" />
              <span>Trending Guides</span>
            </h3>
            <ul className="space-y-3.5">
              {guidesList.slice(0, 3).map((trend, tIdx) => (
                <li 
                  key={trend.slug}
                  onClick={() => handleReadGuide(trend.slug)}
                  className="cursor-pointer group space-y-1"
                >
                  <span className="text-[10px] text-blue-500 font-extrabold tracking-wide uppercase block">
                    #{tIdx + 1} {trend.category}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors leading-tight">
                    {trend.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 line-clamp-1">{trend.excerpt}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Ad Slot in sidebar layout */}
          <div className="p-1 bg-white border border-slate-200 rounded-2xl shadow-xs">
            <AdSlot variant="sidebar" id="ad-guides-sidebar" />
          </div>

        </div>

      </div>

      {/* FINAL AD BEFORE FOOTER CONTAINER */}
      <AdSlot variant="footerBanner" id="ad-guides-footer" />

    </div>
  );
}
