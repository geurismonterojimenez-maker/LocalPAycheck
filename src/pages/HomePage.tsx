import React, { useState } from 'react';
import { allStatesFullList } from '../data/statesData';
import AdSlot from '../components/AdSlot';
import FAQAccordion from '../components/FAQAccordion';
import { Landmark, ArrowRight, ShieldCheck, HelpCircle as HelpIcon, FileText } from 'lucide-react';

interface HomePageProps {
  onNavigate: (tab: string) => void;
  onQuickCalculate: (stateId: string, income: number, type: 'salary' | 'hourly') => void;
}

export default function HomePage({ onNavigate, onQuickCalculate }: HomePageProps) {
  const [quickIncome, setQuickIncome] = useState<number>(75000);
  const [quickType, setQuickType] = useState<'salary' | 'hourly'>('salary');
  const [quickState, setQuickState] = useState<string>('california');

  const handleTypeChange = (type: 'salary' | 'hourly') => {
    setQuickType(type);
    // Auto-adjust default income to keep numbers realistic for the input field
    if (type === 'hourly') {
      setQuickIncome(35);
    } else {
      setQuickIncome(75000);
    }
  };

  const handleQuickEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickCalculate(quickState, quickIncome, quickType);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStateClick = (stateId: string) => {
    onNavigate(`state-${stateId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const popularStates = [
    { id: 'california', name: 'California', desc: 'Progressive tax (1% - 13.3%)', brief: 'Estimated progressive state tiers.' },
    { id: 'texas', name: 'Texas', desc: '0% State Income Tax', brief: 'No state income taxes withheld.' },
    { id: 'new-york', name: 'New York', desc: 'Progressive (4% - 10.9%)', brief: 'Statewide progressive structure.' },
    { id: 'florida', name: 'Florida', desc: '0% State Income Tax', brief: 'Zero state income withholding.' },
    { id: 'illinois', name: 'Illinois', desc: '4.95% Flat Income Tax', brief: 'Predictable flat tax calculation.' },
    { id: 'ohio', name: 'Ohio', desc: 'Tiered tax rates (0% - 3.75%)', brief: 'Consolidated income tiers.' },
  ];

  // Standard safe FAQs for homepage
  const homeFaqs = [
    {
      question: 'How is take-home pay estimated in the United States?',
      answer: 'Your estimated take-home pay (net pay) is determined by subtracting estimated federal income tax, standard federal FICA taxes (6.2% Social Security and 1.45% Medicare), and applicable progressive or flat state taxes from your gross pay. Deductions for employer health insurance premiums or retirement plans can also apply.'
    },
    {
      question: 'Do states without state income tax have other payroll deductions?',
      answer: 'Yes, although states like Texas, Florida, and Nevada do not have state-level income withholdings ($0.00 in state tax), your salary remains fully subject to Federal Income Taxes and standard FICA payroll taxes.'
    },
    {
      question: 'What is the purpose of adjusting pre-tax deductions?',
      answer: 'Pre-tax deductions (such as Traditional 401k allocations or medical insurance benefits) reduce your taxable federal income. This decreases the total federal and state income tax withheld from your paycheck.'
    },
    {
      question: 'Are payroll calculations legally binding or guaranteed?',
      answer: 'No. All results are estimated calculations based on standard IRS guidelines and broad state tax structures. Your actual paycheck may vary depending on local city municipality adjustments, specific employer benefit policies, and your official Form W-4 elections.'
    }
  ];

  return (
    <div id="homepage-root" className="space-y-12">
      
      {/* Top Ad banner placeholder */}
      <div className="max-w-4xl mx-auto px-4 mt-4 sm:px-6 lg:px-8">
        <AdSlot variant="horizontal" id="ad-home-top-banner" />
      </div>

      {/* Simplified, High-Focus Hero Section */}
      <section id="hero-section" className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-4 sm:pt-8">
        <div className="space-y-6 max-w-2xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Free Paycheck Calculator by State
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
            Estimate your take-home pay after federal, state, and payroll taxes in seconds.
          </p>

          {/* Instant Estimator Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-md text-left mt-8">
            <form onSubmit={handleQuickEstimate} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Where do you live & work? */}
                <div className="space-y-1.5">
                  <label htmlFor="quick-state-select" className="block text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                    State of Employment
                  </label>
                  <select
                    id="quick-state-select"
                    value={quickState}
                    onChange={(e) => setQuickState(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none transition-all cursor-pointer"
                  >
                    {allStatesFullList.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.name} {st.hasNoTax ? '(0% State Tax)' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Salary vs Hourly Toggler */}
                <div className="space-y-1.5">
                  <span className="block text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                    Income Type
                  </span>
                  <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => handleTypeChange('salary')}
                      className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        quickType === 'salary'
                          ? 'bg-white text-blue-600 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Annual Salary
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTypeChange('hourly')}
                      className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        quickType === 'hourly'
                          ? 'bg-white text-blue-600 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Hourly Wage
                    </button>
                  </div>
                </div>

              </div>

              {/* Gross Income Input */}
              <div className="space-y-1.5">
                <label htmlFor="quick-income-input" className="block text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                  {quickType === 'salary' ? 'Annual Gross Salary ($)' : 'Hourly Wage Rate ($)'}
                </label>
                <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
                  <span className="text-slate-400 font-bold font-mono mr-1.5">$</span>
                  <input
                    id="quick-income-input"
                    type="number"
                    min="0"
                    step={quickType === 'salary' ? '500' : '0.50'}
                    placeholder={quickType === 'salary' ? 'e.g. 75000' : 'e.g. 35.00'}
                    value={quickIncome || ''}
                    onChange={(e) => setQuickIncome(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full bg-transparent border-none text-slate-800 font-bold focus:outline-none font-mono text-sm sm:text-base"
                    required
                  />
                </div>
                <p className="text-[10px] text-slate-450 font-sans mt-1">
                  {quickType === 'salary' 
                    ? 'Total gross earnings before taxes are deducted over a 12-month period.'
                    : 'Standard wage. Computations assume a regular forty-hour scheduled work week.'}
                </p>
              </div>

              {/* CTA button (Calculate Paycheck) */}
              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 py-3.5 bg-emerald-650 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer text-sm sm:text-base border border-emerald-500/10"
              >
                <span>Calculate My Paycheck</span>
                <ArrowRight className="h-4 sm:h-5 w-4 sm:w-5" />
              </button>
            </form>
            
            {/* Small Grey Trust and Disclaimer Footnote */}
            <div className="text-center mt-4">
              <span className="text-[10px] sm:text-xs text-slate-405 text-slate-400 font-sans block">
                Updated for 2026 estimates. Informational use only.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* popular States Grid */}
      <section id="popular-states-section" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <div className="text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Popular US State Calculators
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Select an individual state to locate localized paycheck structures and zero-deduction hubs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {popularStates.map((st) => (
              <div 
                key={st.id} 
                onClick={() => handleStateClick(st.id)}
                className="group border border-slate-200 hover:border-blue-400 bg-white rounded-xl p-4 shadow-xs hover:shadow-sm cursor-pointer transition-all flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 group-hover:bg-blue-50 text-slate-400 group-hover:text-blue-600 transition-colors">
                    <Landmark className="h-4.5 w-4.5" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm group-hover:text-blue-650 transition-colors">
                    {st.name} Paycheck Calc
                  </h4>
                  <p className="text-[11px] text-slate-500 font-sans">{st.desc}</p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-blue-600 font-bold font-sans">
                  <span>Open Calculator</span>
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            ))}
          </div>

          {/* Directory Action bar */}
          <div className="text-center pt-2">
            <button
              onClick={() => onNavigate('states')}
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer transition-all"
            >
              <span>Explore All 50 States Directory</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Simple, intuitive steps */}
      <section id="how-it-works" className="bg-white border-y border-slate-200 py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">How It Works</h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Calculate your take-home pay in three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="space-y-2 text-center md:text-left">
              <div className="bg-slate-100 text-slate-800 h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs mx-auto md:mx-0 border border-slate-200">1</div>
              <h4 className="font-bold text-slate-800 text-sm">Enter Pay & Location</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                Type in your regular earnings and pick the state where you work to establish standard federal and state brackets.
              </p>
            </div>

            <div className="space-y-2 text-center md:text-left">
              <div className="bg-slate-100 text-slate-800 h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs mx-auto md:mx-0 border border-slate-200">2</div>
              <h4 className="font-bold text-slate-800 text-sm">Outline Your Profile</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                Adjust filing statuses, claim child credits, or add optional pre-tax allocations like traditional retirement accounts.
              </p>
            </div>

            <div className="space-y-2 text-center md:text-left">
              <div className="bg-slate-100 text-slate-800 h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs mx-auto md:mx-0 border border-slate-200">3</div>
              <h4 className="font-bold text-slate-800 text-sm">Analyze Estimated Cash</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                Obtain a clean, itemized breakdown highlighting gross periods, FICA, healthcare benefits, and net take-home pay.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mid Page Ad placeholder */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdSlot variant="inContent" id="ad-home-mid-banner" />
      </div>

      {/* Editorial explanations */}
      <section id="tax-educational-content" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-8 space-y-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Understanding United States Paycheck Withholdings
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Every payday, employees across America evaluate the discrepancy between their gross contract wages and their actual net pay. This is the result of statutory withholdings, classified primarily into Federal/State Income Taxes and standard FICA Payroll Contributions.
            </p>

            <h3 className="text-sm font-bold text-slate-805 uppercase tracking-wider font-mono">
              Federal Income taxes & W-4 Specifications
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Federal income taxes are computed based on progressive rates outlined by the internal revenue service. Your filing status (Single, Married Jointly, Head of Household) determines your baseline standard deduction—an initial portion of earnings that is completely exempt from federal income income brackets.
            </p>

            <h3 className="text-sm font-bold text-slate-805 uppercase tracking-wider font-mono">
              Understanding FICA Payroll Contributions
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Separate from standard state and federal brackets, employees pay FICA contributions toward federal retirement and medical insurance systems. Standard withholdings consist of 6.2% for Social Security (subject to annual max wage limitations) and 1.45% for Medicare. Medicare rates carry no cap, and higher income levels are subject to a standard federal surtax of 0.9%.
            </p>

            <div className="border border-slate-250 border-slate-200 rounded-xl p-4 bg-slate-50 space-y-2 border-dashed">
              <h4 className="font-bold text-slate-900 text-xs flex items-center space-x-1 hover:text-blue-600 font-sans uppercase tracking-wider font-mono">
                <FileText className="h-4 w-4 text-blue-500" />
                <span>Pre-Tax vs. Post-Tax Retirement Adjustments</span>
              </h4>
              <p className="text-xs text-slate-550 leading-relaxed font-sans">
                Elected pre-tax benefits (such as Traditional 401k plans or group health insurance) are deducted before federal income withholding is applied, thereby lowering aggregate tax bases. Conversely, post-tax deductions like typical Roth retirement savings are subtracted after-tax, giving you future tax savings in retirement but no immediate paycheck cash impact.
              </p>
            </div>
          </div>

          {/* Sidebar Area with static premium AdSense offer */}
          <div className="md:col-span-4 self-stretch font-sans">
            <AdSlot variant="sidebar" id="ad-home-sidebar" />
          </div>

        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="homepage-faq-section" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="text-center max-w-xl mx-auto space-y-2 mb-6">
          <HelpIcon className="h-8 w-8 text-blue-500 mx-auto" />
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-sans">Frequently Asked Questions</h2>
          <p className="text-xs text-slate-500 font-sans">
            Find answers to common questions about payroll definitions and estimated paycheck calculations.
          </p>
        </div>
        <FAQAccordion faqs={homeFaqs} />
      </section>

      {/* Footer Banner spacing placeholder */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <AdSlot variant="footerBanner" id="ad-home-footer-banner" />
      </div>

    </div>
  );
}
