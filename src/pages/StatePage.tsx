import React, { useState, useEffect } from 'react';
import { getStateTaxConfig, allStatesFullList } from '../data/statesData';
import { calculatePaycheck } from '../utils/taxCalculator';
import { CalculatorInputs, CalculationResult } from '../types';
import CalculatorForm from '../components/CalculatorForm';
import ResultDisplay from '../components/ResultDisplay';
import FAQAccordion from '../components/FAQAccordion';
import AdSlot from '../components/AdSlot';
import PrintablePaycheckReport from '../components/PrintablePaycheckReport';
import { Landmark, ArrowLeft, Home, ChevronRight, Award, ShieldCheck, MapPin, Sparkles, TrendingUp, Info, Printer } from 'lucide-react';

interface StatePageProps {
  stateId: string;
  onNavigate: (tab: string) => void;
}

export default function StatePage({ stateId, onNavigate }: StatePageProps) {
  const stateConfig = getStateTaxConfig(stateId);

  // Set up inputs baseline, pre-selected to this state id
  const [inputs, setInputs] = useState<CalculatorInputs>({
    grossPayType: 'salary',
    annualSalary: 85000,
    hourlyRate: 35,
    hoursPerWeek: 40,
    weeksPerYear: 52,
    payFrequency: 'bi-weekly',
    filingStatus: 'single',
    stateId: stateId,
    dependents: 0,
    preTaxDeductions: {
      retirement401k: 5,
      retirement401kType: 'percent',
      healthInsurance: 150,
      otherPreTax: 0
    },
    postTaxDeductions: {
      roth401k: 0,
      roth401kType: 'percent',
      garnishments: 0,
      otherPostTax: 0
    },
    additionalWithholding: 0
  });

  // Keep stateId in sync if props shift
  useEffect(() => {
    setInputs(prev => {
      const updated = { ...prev, stateId: stateId };
      setCalculationResult(calculatePaycheck(updated));
      return updated;
    });
  }, [stateId]);

  const [calculationResult, setCalculationResult] = useState<CalculationResult>(
    calculatePaycheck(inputs)
  );

  // Re-run paycheck calculations when inputs adapt
  const handleInputChange = (newInputs: CalculatorInputs) => {
    setInputs(newInputs);
    setCalculationResult(calculatePaycheck(newInputs));
  };

  const handleCalculateTrigger = () => {
    setCalculationResult(calculatePaycheck(inputs));
  };

  const handleStateClick = (id: string) => {
    onNavigate(`state-${id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Select 4 related states for compare links
  const relatedStates = allStatesFullList
    .filter(s => s.id !== stateId)
    .slice(0, 4);

  // Fallback state FAQs
  const defaultStateFaqs = [
    {
      question: `Does ${stateConfig.name} have a state income tax on paycheck wages?`,
      answer: stateConfig.taxType === 'none'
        ? `${stateConfig.name} has no state individual wage income tax. Standard paycheck withholdings for state income tax is estimated at $0.00.`
        : stateConfig.taxType === 'flat'
        ? `Yes. ${stateConfig.name} levies a flat income tax rate of ${(stateConfig.flatRate! * 100).toFixed(2)}% on all taxable wage earnings, regardless of your income tier.`
        : `Yes. ${stateConfig.name} uses progressive income tax brackets. Taxes start lower and scale progressively as your annual wages climb higher.`
    },
    {
      question: `How does FICA work on my paycheck in ${stateConfig.name}?`,
      answer: `Regardless of your local state income tax rate, employees physically working in ${stateConfig.name} pay federal FICA payroll taxes. This represents a 6.2% withholding for Social Security (subject to the annual salary cap) and 1.45% for standard Medicare. Employers pay matching contributions behind the scenes.`
    },
    {
      question: `How can I lower my overall paycheck taxes in ${stateConfig.name}?`,
      answer: `You can reduce both state and federal paycheck withholdings by maximizing pre-tax workplace deductions. Participating in a traditional 401(k), enrolling in a high-deductible health insurance plan, or setting aside dollars in a Health Savings Account (HSA) directly lowers your taxable earnings baseline.`
    }
  ];

  const stateFaqs = stateConfig.faqs || defaultStateFaqs;

  return (
    <div id="state-page-root" className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      
      {/* Dynamic SEO Breadcrumbs */}
      <nav id="state-breadcrumbs" className="flex items-center space-x-2 text-xs sm:text-sm text-slate-500 font-medium select-none">
        <button onClick={() => onNavigate('home')} className="hover:text-blue-600 transition-colors cursor-pointer flex items-center space-x-1">
          <Home className="h-4 w-4" />
          <span>Home</span>
        </button>
        <ChevronRight className="h-4 w-4 text-slate-300" />
        <button onClick={() => onNavigate('states')} className="hover:text-blue-600 transition-colors cursor-pointer">
          States
        </button>
        <ChevronRight className="h-4 w-4 text-slate-300" />
        <span className="text-slate-800 font-bold">{stateConfig.name}</span>
      </nav>

      {/* Page Title & Slogan */}
      <div id="state-title-panel" className="text-center sm:text-left space-y-2">
        <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold font-mono">
          <Sparkles className="h-4 w-4" />
          <span>Local Tax Code Reference Updated for {new Date().getFullYear()}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-none">
          {stateConfig.name} <span className="text-blue-600 font-sans">Paycheck Gross-to-Net Calculator</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-4xl">
          Estimate your net cash salary after federal and {stateConfig.name} local withholdings. Enter your hourly or annual paycheck income blocks, health premiums, and dependents' allowances to display an itemised tax report.
        </p>
      </div>

      {/* State-specific Fast Facts Bento Grid */}
      <section id="state-fast-facts" className="bg-gradient-to-br from-slate-900 to-indigo-950 rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-6 relative z-10">
          <div className="flex items-center space-x-2">
            <MapPin className="h-6 w-6 text-blue-400" />
            <h3 className="text-lg font-bold uppercase tracking-wider font-mono text-blue-300">
              {stateConfig.name} Factual Tax Profile
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            {/* Fact 1 */}
            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 space-y-1.5 hover:bg-slate-800/60 transition-colors">
              <span className="text-slate-400 text-xs font-mono uppercase tracking-wider">State Payroll Tax</span>
              <p className="font-bold text-slate-50">{stateConfig.taxType === 'none' ? '0% Wage Income Tax' : stateConfig.taxType === 'flat' ? `Flat ${(stateConfig.flatRate! * 100).toFixed(2)}% Tax` : 'Progressive tax tiers'}</p>
              <p className="text-[11px] text-slate-400 leading-normal">{stateConfig.facts.stateTaxBrief}</p>
            </div>

            {/* Fact 2 */}
            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 space-y-1.5 hover:bg-slate-800/60 transition-colors">
              <span className="text-slate-400 text-xs font-mono uppercase tracking-wider">Average Sales Tax</span>
              <p className="font-bold text-slate-50">{stateConfig.facts.avgSalesTax.split(' is ')[1] || 'Varies locally'}</p>
              <p className="text-[11px] text-slate-400 leading-normal">{stateConfig.facts.avgSalesTax}</p>
            </div>

            {/* Fact 3 */}
            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 space-y-1.5 hover:bg-slate-800/60 transition-colors">
              <span className="text-slate-400 text-xs font-mono uppercase tracking-wider">Retiree Protection</span>
              <p className="font-bold text-slate-50">Friendly</p>
              <p className="text-[11px] text-slate-400 leading-normal">{stateConfig.facts.pensionFriendliness}</p>
            </div>

            {/* Fact 4 */}
            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 space-y-1.5 hover:bg-slate-800/60 transition-colors">
              <span className="text-slate-400 text-xs font-mono uppercase tracking-wider">Did You Know?</span>
              <p className="font-bold text-slate-50">Local Landmark Note</p>
              <p className="text-[11px] text-slate-400 leading-normal">{stateConfig.facts.funFact}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Form + Results Panel */}
      <section id="state-interactive-calculator" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Form panel left */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center space-x-1 border border-dashed border-slate-250 p-3 rounded-lg bg-blue-50/40">
            <Info className="h-4.5 w-4.5 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-[11px] text-slate-500 font-medium">
              Calculator prepopulated for <strong>{stateConfig.name}</strong>. Toggle fields to see live updates.
            </p>
          </div>

          <CalculatorForm
            inputs={inputs}
            onInputChange={handleInputChange}
            onCalculate={handleCalculateTrigger}
          />
        </div>

        {/* Results display panel right */}
        <div className="lg:col-span-7 space-y-6 lg:sticky lg:top-20">
          <ResultDisplay
            result={calculationResult}
            frequency={inputs.payFrequency}
            stateName={stateConfig.name}
          />

          {/* Action Call for printing */}
          <div className="flex justify-end no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 hover:bg-slate-100 hover:text-slate-900 transition-all rounded-xl shadow-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <Printer className="h-4 w-4 text-slate-600" />
              <span>Print / Save PDF Report</span>
            </button>
          </div>

          {/* Invisible component rendered for media print mode */}
          <PrintablePaycheckReport inputs={inputs} result={calculationResult} />

          <AdSlot variant="horizontal" id="ad-state-results-bottom" />
        </div>

      </section>

      {/* State custom contextual SEO description blocks */}
      {stateConfig.seoContent && (
        <section id="state-seo-information" className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200">
          
          {/* Main content */}
          <div className="lg:col-span-8 space-y-5">
            <h3 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
              Deep Dive: How Paycheck Taxes Work in {stateConfig.name}
            </h3>
            <p className="text-xs sm:text-sm text-slate-650 leading-relaxed">
              {stateConfig.seoContent.overview}
            </p>
            <h4 className="font-bold text-slate-800 text-sm">State Level Standard Deductions & Brackets</h4>
            <p className="text-xs sm:text-sm text-slate-650 leading-relaxed">
              {stateConfig.seoContent.bracketsExplanation}
            </p>
            <h4 className="font-bold text-slate-800 text-sm">State Disability Care & Insurance Levies</h4>
            <p className="text-xs sm:text-sm text-slate-650 leading-relaxed leading-normal">
              {stateConfig.seoContent.payrollContributions}
            </p>
          </div>

          {/* Ad column */}
          <div className="lg:col-span-4 self-stretch flex">
            <AdSlot placement="sidebar" />
          </div>

        </section>
      )}

      {/* State FAQs */}
      <section id="state-faq-accordion" className="space-y-6 max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold text-slate-900 text-center select-none font-sans">
          FAQs About {stateConfig.name} Paycheck Taxes
        </h3>
        <FAQAccordion faqs={stateFaqs} />
      </section>

      {/* Ad 3: Footer banner space before related configurations */}
      <AdSlot variant="footerBanner" id="ad-state-page-bottom" />

      {/* Footer Related States grid */}
      <section id="state-related-calculators" className="space-y-4 pt-6">
        <h4 className="text-sm font-semibold tracking-wider text-slate-400 uppercase font-mono">
          Compare Paychecks in other adjacent states
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {relatedStates.map((st) => (
            <button
              key={st.id}
              onClick={() => handleStateClick(st.id)}
              className="px-4 py-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl hover:border-blue-400 text-slate-700 text-xs sm:text-sm font-semibold transition-all shadow-sm cursor-pointer text-left flex justify-between items-center"
            >
              <span>{st.name} Paycheck</span>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </button>
          ))}
        </div>
      </section>

    </div>
  );
}
