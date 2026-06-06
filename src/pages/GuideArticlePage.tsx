import React, { useEffect } from 'react';
import { getGuideArticleBySlug, GuideArticle, guidesList } from '../data/guides';
import AdSlot from '../components/AdSlot';
import { 
  ArrowLeft, 
  Home, 
  ChevronRight, 
  Clock, 
  Calendar, 
  Bookmark, 
  HelpCircle, 
  Calculator, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface GuideArticlePageProps {
  slug: string;
  onNavigate: (tab: string) => void;
}

export default function GuideArticlePage({ slug, onNavigate }: GuideArticlePageProps) {
  const article: GuideArticle | undefined = getGuideArticleBySlug(slug);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  // If article slug doesn't exist, present a polite 404
  if (!article) {
    return (
      <div id="guide-404-canvas" className="max-w-3xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="inline-flex p-4 bg-amber-50 rounded-full text-amber-600">
          <HelpCircle className="h-12 w-12" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Article Not Found</h1>
        <p className="text-slate-500 text-sm">
          We couldn't locate the personal finance guide article you are seeking: <code className="bg-slate-100 px-2 py-1 rounded text-amber-600 font-mono text-xs">{slug}</code>.
        </p>
        <div className="pt-4">
          <button
            onClick={() => onNavigate('guides')}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-sm cursor-pointer"
          >
            Return to Educational Guides
          </button>
        </div>
      </div>
    );
  }

  // Related guides (other guides from database, excluding current one)
  const otherGuides: GuideArticle[] = guidesList
    .filter(g => g.slug !== article.slug)
    .slice(0, 3);

  // Popular state calculators for quick internal links
  const popularStates = [
    { name: 'California', slug: 'california' },
    { name: 'Texas', slug: 'texas' },
    { name: 'Florida', slug: 'florida' },
    { name: 'New York', slug: 'new-york' },
    { name: 'Illinois', slug: 'illinois' }
  ];

  // Active state jump list click
  const handleStateClick = (stateSlug: string) => {
    onNavigate(`state-${stateSlug}`);
  };

  return (
    <div id={`guide-article-${article.slug}`} className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* 1. Breadcrumb Navigation */}
      <nav id="guide-seo-breadcrumbs" className="flex flex-wrap items-center space-x-2 text-xs sm:text-sm text-slate-500 font-medium select-none">
        <button onClick={() => onNavigate('home')} className="hover:text-blue-600 transition-colors cursor-pointer flex items-center space-x-1">
          <Home className="h-4 w-4" />
          <span>Home</span>
        </button>
        <ChevronRight className="h-4 w-4 text-slate-300 pointer-events-none" />
        <button onClick={() => onNavigate('guides')} className="hover:text-blue-600 transition-colors cursor-pointer">
          Guides
        </button>
        <ChevronRight className="h-4 w-4 text-slate-300 pointer-events-none" />
        <span className="text-slate-800 font-bold max-w-[200px] sm:max-w-none truncate">{article.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Article Content canvas */}
        <article className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-6">
          
          {/* Metadata structures */}
          <div className="space-y-4 pb-6 border-b border-slate-200">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-blue-600 px-3 py-1 rounded bg-blue-50">
              {article.category}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 font-sans">
              <span className="flex items-center space-x-1">
                <Calendar className="h-4 w-4 text-slate-400" />
                <span>Updated for {article.updatedAt}</span>
              </span>
              <span className="flex items-center space-x-1 font-mono">
                <Clock className="h-4 w-4 text-slate-400" />
                <span>{article.readingTime}</span>
              </span>
              <span className="text-slate-400">| Written by LocalPaycheck Wealth Staff</span>
            </div>
          </div>

          {/* Intro Section (First Sections of text described as introduction) */}
          <div className="text-slate-705 leading-relaxed text-sm sm:text-base space-y-4 font-sans">
            <p className="font-semibold text-slate-800 text-base sm:text-lg">
              Navigating payroll math does not need to be complicated. Whether you are reviewing a recent pay stub, preparing for salary negotiations, or adjusting standard withholdings on your Form W-4, understanding these fundamental payroll structures is the first step toward masterminding your personal finances.
            </p>
            <p>
              In this custom educational guide, we break down standard concepts cleanly, offering representative illustrations, common questions, and practical tips designed to clarify how taxes and standard benefits interact with your gross paycheck earnings.
            </p>
          </div>

          {/* ADSENSE INTEGRATION: AFTER INTRODUCTION */}
          <AdSlot variant="inContent" id="ad-article-intro" />

          {/* Quick Table of Contents box */}
          <div className="p-4 bg-slate-55 border border-slate-200 rounded-xl space-y-2">
            <span className="text-xs font-bold font-mono tracking-wide text-slate-500 uppercase">
              Table of Contents
            </span>
            <ul className="space-y-1.5 text-xs sm:text-sm text-blue-600 font-semibold list-decimal pl-4">
              {article.sections.map((section, idx) => (
                <li key={idx}>
                  <a href={`#section-${idx}`} className="hover:underline">
                    {section.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#section-faqs" className="hover:underline">
                  Common FAQs Explained
                </a>
              </li>
            </ul>
          </div>

          {/* Render Sections */}
          <div className="space-y-8 pt-4">
            {article.sections.map((section, idx) => {
              const isHalfway = idx === Math.floor(article.sections.length / 2);
              return (
                <div key={idx} id={`section-${idx}`} className="space-y-3 scroll-mt-20">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    {section.title}
                  </h2>
                  <p className="text-slate-650 leading-relaxed text-sm sm:text-base font-sans">
                    {section.content}
                  </p>

                  {/* ADSENSE INTEGRATION: AT MIDPOINT AFTER A SECTION H2 */}
                  {isHalfway && (
                    <div className="my-6">
                      <AdSlot variant="inContent" id="ad-article-midpoint" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* CTA: Free Calculator recommendation */}
          <div className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl space-y-4 border border-slate-800">
            <div className="flex items-center gap-1.5 text-blue-400 font-semibold font-mono text-xs uppercase tracking-wider">
              <Sparkles className="h-4 w-4" />
              <span>Interactive Take-Home Modeling</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold">
              Want to see these concepts applied to your actual income?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              Estimate your federal and state payroll taxes instantly with our general, simplified paycheck model. Adjust pre-tax pension benefits, dependents, and additional withholding sums to preview your net pay.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onNavigate('calculator')}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs sm:text-sm cursor-pointer transition-all flex items-center justify-center gap-1"
              >
                <Calculator className="h-4 w-4" />
                <span>Estimate Your Paycheck Now</span>
              </button>
              <button
                onClick={() => onNavigate('states')}
                className="px-5 py-2.5 bg-slate-850 hover:bg-slate-800 text-white border border-slate-700 font-bold rounded-xl text-xs sm:text-sm cursor-pointer transition-all flex items-center justify-center gap-1"
              >
                <span>Browse All States</span>
                <ArrowRight className="h-4 w-4 text-blue-400" />
              </button>
            </div>
            <p className="text-[10px] text-slate-400 font-mono">
              * Estimate your paycheck with the free LocalPaycheck.com calculator.
            </p>
          </div>

          {/* ADSENSE INTEGRATION: PRE-FAQ BLOCK */}
          <AdSlot variant="rectangle" id="ad-article-pre-faq" />

          {/* FAQ Sections */}
          <div id="section-faqs" className="pt-6 border-t border-slate-100 space-y-4 scroll-mt-20">
            <div className="flex items-center space-x-2">
              <HelpCircle className="h-6 w-6 text-blue-600" />
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Common Questions & FAQ
              </h2>
            </div>
            <div className="space-y-4 divide-y divide-slate-100">
              {article.faqItems.map((faq, fIdx) => (
                <div key={fIdx} className={`space-y-2 ${fIdx > 0 ? 'pt-4' : ''}`}>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    {faq.question}
                  </h4>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Internal linking to popular states */}
          <div className="pt-6 border-t border-slate-100 space-y-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono block">
              In-Demand State Paycheck Calculators
            </span>
            <p className="text-xs text-slate-500">
              State rules play an immeasurable role in deciding final paycheck withholdings. If your paycheck depends on where you work, try calculating your salary with our:
            </p>
            <div className="flex flex-wrap gap-2">
              {popularStates.map(st => (
                <button
                  key={st.slug}
                  onClick={() => handleStateClick(st.slug)}
                  className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-blue-500 hover:bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer transition-all"
                >
                  {st.name} Paycheck Calculator
                </button>
              ))}
              <button
                onClick={() => onNavigate('states')}
                className="px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-lg text-blue-600 hover:text-blue-700 font-bold text-xs cursor-pointer transition-all"
              >
                Browse All 50 States
              </button>
            </div>
          </div>

          {/* Final Disclaimer */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-[10px] sm:text-[11px] text-slate-500 italic flex items-center space-x-2">
            <Bookmark className="h-4.5 w-4.5 text-indigo-500 flex-shrink-0" />
            <span>
              <strong>Disclaimer:</strong> This guide is for informational purposes only and does not provide tax, legal, or financial advice.
            </span>
          </div>

        </article>

        {/* Right Side: Sidebar with related articles & ads */}
        <aside className="lg:col-span-4 space-y-6">
          
          {/* Related Tools Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-xs">
            <span className="text-xs font-bold text-slate-400 tracking-wider uppercase font-mono block">
              Recommended Tools
            </span>
            <div className="space-y-3">
              {article.relatedCalculators.map((calc, cIdx) => (
                <button
                  key={cIdx}
                  onClick={() => {
                    if (calc.href === '/states') onNavigate('states');
                    else onNavigate('calculator');
                  }}
                  className="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-slate-50/50 cursor-pointer transition-all flex items-center justify-between group"
                >
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-slate-800">{calc.label}</span>
                    <span className="text-[10px] text-slate-400 block font-mono">Free 2026 Calculator</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-blue-500 group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Related Guides card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-xs">
            <span className="text-xs font-bold text-slate-400 tracking-wider uppercase font-mono block">
              More Financial Guides
            </span>
            <div className="space-y-3.5">
              {otherGuides.map(guide => (
                <div 
                  key={guide.slug}
                  onClick={() => {
                    onNavigate(`guide-${guide.slug}`);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="space-y-1.5 cursor-pointer group hover:text-blue-600"
                >
                  <span className="text-[10px] font-bold text-blue-600 font-mono block uppercase tracking-wider">
                    {guide.category}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors leading-tight">
                    {guide.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                    {guide.excerpt}
                  </p>
                  <div className="border-b border-slate-100 pt-2" />
                </div>
              ))}
            </div>
          </div>

          {/* Elegant persistent ad slot in sidebar */}
          <div className="p-1 bg-white border border-slate-200 rounded-2xl shadow-xs">
            <AdSlot variant="sidebar" id="ad-article-sidebar" />
          </div>

        </aside>

      </div>

      {/* ADSENSE INTEGRATION: PRE-FOOTER */}
      <AdSlot variant="footerBanner" id="ad-article-footer" />

    </div>
  );
}
