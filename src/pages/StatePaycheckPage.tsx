import React, { useState, useEffect } from 'react';
import { getStateSEOConfig, StateSEOConfig, statesSEOList } from '../data/states';
import { getStateTaxConfig } from '../data/statesData';
import { calculatePaycheck } from '../utils/taxCalculator';
import { CalculatorInputs, CalculationResult } from '../types';
import CalculatorForm from '../components/CalculatorForm';
import ResultDisplay from '../components/ResultDisplay';
import FAQAccordion from '../components/FAQAccordion';
import AdSlot from '../components/AdSlot';
import PrintablePaycheckReport from '../components/PrintablePaycheckReport';
import { Home, ChevronRight, MapPin, Sparkles, AlertCircle, Info, Bookmark, HelpCircle, Printer } from 'lucide-react';

interface StatePaycheckPageProps {
  stateId: string;
  onNavigate: (tab: string) => void;
}

export default function StatePaycheckPage({ stateId, onNavigate }: StatePaycheckPageProps) {
  // Load SEO database configuration
  const stateSEO = getStateSEOConfig(stateId);
  // Load tax engine configuration 
  const stateTaxConfig = getStateTaxConfig(stateId);

  // If state is not found in the 50 states database, show 404
  if (!stateSEO) {
    return (
      <div id="state-404-container" className="max-w-3xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="inline-flex p-4 bg-red-55 rounded-full text-red-600">
          <AlertCircle className="h-12 w-12" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">State Profile Not Found</h1>
        <p className="text-slate-500 text-sm">
          We couldn't locate tax or paycheck estimation definitions for the requested state slug: <code className="bg-slate-100 px-2 py-1 rounded text-red-600 font-mono text-xs">{stateId}</code>.
        </p>
        <div className="pt-4">
          <button
            onClick={() => onNavigate('states')}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-sm cursor-pointer"
          >
            Browse All 50 States
          </button>
        </div>
      </div>
    );
  }

  // Set up inputs baseline, pre-selected to this state id
  const [inputs, setInputs] = useState<CalculatorInputs>({
    grossPayType: 'salary',
    annualSalary: 75000,
    hourlyRate: 35,
    hoursPerWeek: 40,
    weeksPerYear: 52,
    payFrequency: 'bi-weekly',
    filingStatus: 'single',
    stateId: stateSEO.slug,
    dependents: 0,
    preTaxDeductions: {
      retirement401k: 5,
      retirement401kType: 'percent',
      healthInsurance: 120,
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

  // Keep stateId/inputs in sync if props shift
  useEffect(() => {
    setInputs(prev => {
      const updated = { ...prev, stateId: stateSEO.slug };
      setCalculationResult(calculatePaycheck(updated));
      return updated;
    });
  }, [stateSEO.slug]);

  const [calculationResult, setCalculationResult] = useState<CalculationResult>(
    calculatePaycheck(inputs)
  );

  // Re-run calculations on input changes
  const handleInputChange = (newInputs: CalculatorInputs) => {
    setInputs(newInputs);
    setCalculationResult(calculatePaycheck(newInputs));
  };

  const handleCalculateTrigger = () => {
    setCalculationResult(calculatePaycheck(inputs));
  };

  // Internal linking navigate
  const handleStateClick = (slug: string) => {
    onNavigate(`state-${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Determine dynamic tax model naming for Quick Facts Card
  let taxModelName = 'Progressive estimate';
  if (stateSEO.taxType === 'none') {
    taxModelName = 'No state income tax';
  } else if (stateSEO.taxType === 'flat') {
    taxModelName = 'Flat estimate';
  }

  // Render related state popular list
  const popularStateSlugList = ['california', 'texas', 'florida', 'new-york', 'illinois'];
  const popularStatesLinked = statesSEOList.filter(s => popularStateSlugList.includes(s.slug) && s.slug !== stateSEO.slug);

  // Build programmatic FAQ specific to this state
  const localizedFaqs = [
    {
      question: `Does ${stateSEO.name} have state income tax?`,
      answer: !stateSEO.hasStateIncomeTax
        ? `${stateSEO.name} does not have a state income tax on wages in this estimate. Federal income tax, Social Security, Medicare, and deductions may still apply.`
        : `${stateSEO.name} has state income tax rules that may affect your paycheck. This calculator uses a simplified estimate, and actual withholding may vary.`
    },
    {
      question: `How much tax is taken from a paycheck in ${stateSEO.name}?`,
      answer: `The amount depends on gross pay, filing status, pay frequency, deductions, federal taxes, payroll taxes, and any applicable state or local tax assumptions.`
    },
    {
      question: `How precise is this ${stateSEO.name} paycheck estimation?`,
      answer: `No. It provides an informational estimate only. Actual paycheck amounts may vary based on your W-4, benefits, local taxes, employer deductions, and current tax rules.`
    },
    {
      question: 'What is take-home pay?',
      answer: 'Take-home pay is the estimated amount left after taxes and deductions are subtracted from gross pay.'
    },
    {
      question: `Can I use this calculator for hourly wages in ${stateSEO.name}?`,
      answer: `Yes. You can enter an hourly wage, hours per week, and pay frequency to estimate your paycheck.`
    }
  ];

  return (
    <div id={`state-${stateSEO.slug}-viewport`} className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      
      {/* A. Breadcrumb Nav */}
      <nav id="state-seo-breadcrumbs" className="flex items-center space-x-2 text-xs sm:text-sm text-slate-500 font-medium select-none">
        <button onClick={() => onNavigate('home')} className="hover:text-blue-600 transition-colors cursor-pointer flex items-center space-x-1">
          <Home className="h-4 w-4" />
          <span>Home</span>
        </button>
        <ChevronRight className="h-4 w-4 text-slate-300" />
        <button onClick={() => onNavigate('states')} className="hover:text-blue-600 transition-colors cursor-pointer">
          States
        </button>
        <ChevronRight className="h-4 w-4 text-slate-300" />
        <span className="text-slate-800 font-bold">{stateSEO.name}</span>
        <ChevronRight className="h-4 w-4 text-slate-300" />
        <span className="text-slate-500 font-normal">Paycheck Calculator</span>
      </nav>

      {/* COMPACT ADSENSE BANNER AFTER BREADCRUMBS/BEFORE HERO */}
      <AdSlot variant="horizontal" id="ad-state-top-banner" />

      {/* B. H1 and C. Subtitle */}
      <div id="state-seo-hero-heading" className="text-center sm:text-left space-y-3">
        <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold font-mono">
          <Sparkles className="h-4 w-4" />
          <span>Using 2026 federal payroll assumptions. State and local tax estimates may be limited and may vary.</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-none font-sans">
          {stateSEO.name} Paycheck Calculator 2026
        </h1>
        <p className="text-slate-500 max-w-4xl text-sm sm:text-base leading-relaxed">
          {stateSEO.shortDescription} Enter your annual salary or hourly wages, select your filing frequency, and add any standard deductions to review a granular breakdown of your estimated net income.
        </p>
      </div>

      {/* D. & E. Main Interactive Calculator and Results Widget */}
      <section id="state-programmatic-calculator" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Form Entry Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center space-x-2 border border-dashed border-slate-200 p-3.5 rounded-xl bg-blue-50/20">
            <Info className="h-4.5 w-4.5 text-blue-600 flex-shrink-0" />
            <p className="text-[11px] text-slate-600 font-medium">
              Tax rules calibrated for <strong>{stateSEO.name}</strong>. Adjust values below to run real-time paycheck calculations.
            </p>
          </div>

          <CalculatorForm
            inputs={inputs}
            onInputChange={handleInputChange}
            onCalculate={handleCalculateTrigger}
          />
        </div>

        {/* Results Visualizer Sticky Panel */}
        <div className="lg:col-span-7 space-y-6 lg:sticky lg:top-20">
          <ResultDisplay
            result={calculationResult}
            frequency={inputs.payFrequency}
            stateName={stateSEO.name}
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

          {/* Ad 2: After the calculator result */}
          <AdSlot variant="horizontal" id="ad-state-results-bottom" />
        </div>

      </section>

      {/* Ad 3: Horizontal space inside content layouts */}
      <AdSlot variant="horizontal" id="ad-state-mid-banner" />

      {/* F. State Quick Facts Card & Popular Cities Bento */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Quick Facts Card */}
        <div id="state-facts-card" className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-md flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 pb-2 border-b border-slate-800">
              <MapPin className="h-5 w-5 text-blue-400" />
              <h3 className="font-bold text-sm tracking-widest font-mono text-cyan-400 uppercase">
                {stateSEO.name} Quick Facts Card
              </h3>
            </div>
            <ul className="space-y-3 font-sans text-xs">
              <li className="flex justify-between pb-1 border-b border-slate-800/65 text-slate-300">
                <span>State income tax:</span>
                <span className="font-semibold text-white">{stateSEO.hasStateIncomeTax ? 'Yes' : 'No'}</span>
              </li>
              <li className="flex justify-between pb-1 border-b border-slate-800/65 text-slate-300">
                <span>Tax model:</span>
                <span className="font-semibold text-white">{taxModelName}</span>
              </li>
              <li className="flex justify-between pb-1 border-b border-slate-800/65 text-slate-300">
                <span>Federal payroll taxes:</span>
                <span className="font-semibold text-white">Social Security and Medicare</span>
              </li>
              <li className="flex justify-between pb-1 border-b border-slate-800/65 text-slate-300">
                <span>Tax year:</span>
                <span className="font-semibold text-white">2026</span>
              </li>
            </ul>
          </div>
          <div className="mt-5 p-3 rounded-lg bg-slate-800/50 text-[10px] text-slate-400 leading-normal border border-slate-800/40">
            <strong>Estimate notice:</strong> State and local tax estimates may vary depending on local municipality brackets, additional county withholdings, and specific employee scenario details.
          </div>
        </div>

        {/* Popular Cities Deck */}
        <div id="state-cities-card" className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-1.5 font-sans">
              <Bookmark className="h-4.5 w-4.5 text-blue-600" />
              <span>Popular {stateSEO.name} Local Payroll Cities</span>
            </h3>
            <p className="text-xs text-slate-500">
              Tax withholdings apply uniformly across state jurisdictions, though local wage levels and municipal taxes may influence net take-home ratios within these popular centers:
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {stateSEO.popularCities.map((city, cIdx) => (
                <span key={city} className="px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg">
                  {city}, {stateSEO.code}
                </span>
              ))}
            </div>
          </div>
          <div className="text-[11px] text-slate-400 mt-4 italic font-sans">
            * Check local municipality laws for secondary county/city utility rates that might apply to your paycheck stub.
          </div>
        </div>

      </div>

      {/* G. Structured Rich SEO Information Blocks */}
      <section id="state-seo-text-block" className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-6">
        
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            How the {stateSEO.name} paycheck calculator works
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
            Our {stateSEO.name} paycheck calculator is designed for clarity, giving you a reasonable estimate of your take-home pay. Simply key in your baseline earnings—such as periodic hourly rates or gross annual salary—and align the pay periods with your active frequency (options: weekly, bi-weekly, semi-monthly, monthly, or annually). 
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
            The estimator then dynamically subtracts standard pre-tax withholdings (such as healthcare premiums, traditional 401(k) contributions, or retirement structures) to isolate taxable wages, applies progressive or flat federal tax brackets, integrates state tax rules, and factors additional individual selections like dependent credits or garnishments to output your take-home cash.
          </p>
        </div>

        {/* ADSENSE INSERTED BETWEEEN SEO CONTENT SEGMENTS */}
        <AdSlot variant="inContent" id="ad-state-seo-content" />

        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            What taxes are included in a {stateSEO.name} paycheck?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
            Every standard pay stub withheld under {stateSEO.name} jurisdiction features a variety of payroll contributions. These typically comprise:
          </p>
          <ul className="list-disc pl-5 text-xs sm:text-sm text-slate-600 space-y-2 font-sans">
            <li>
              <strong>Federal Income Tax Estimate:</strong> Determined based on standard IRS wage brackish progressions, taxable gross balances, and your chosen filing status (single, joint, separate, or head of household).
            </li>
            <li>
              <strong>Social Security:</strong> Standard federal paycheck contribution rate of 6.2% withheld from employees' qualified wages, up to the annual limit of $184,500.
            </li>
            <li>
              <strong>Medicare:</strong> Under 2026 guidelines, a standard employee withholding rate of 1.45% is levied uncapped on all earned payroll wages. Individuals earning above the premium thresholds are subject to an additional 0.9% federal Medicare surcharge.
            </li>
            {stateSEO.hasStateIncomeTax && (
              <li>
                <strong>State Income Tax Estimate:</strong> Conforms to {stateSEO.name}'s specific withholding rates, leveraging simplified standard deductions to determine the state paycheck slice.
              </li>
            )}
            <li>
              <strong>Common Deductions:</strong> Post-tax allocations such as Roth retirement accounts, municipal wage garnishments, or voluntary workplace savings.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {stateSEO.name} salary vs hourly paycheck
          </h2>
          <p className="text-xs sm:text-sm text-slate-650 leading-relaxed font-sans">
            A salary configuration offers a rigid, recurring gross income base divided evenly across filing frequencies. In contrast, an hourly calculator factors fluctuations in weekly hours worked, holiday overtime, or total work weeks per year to compute a variable baseline. Regardless of your payment schedule, this interface standardizes both models into equivalent annual equivalents before running progressive tax math.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Example paycheck calculation in {stateSEO.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-650 leading-relaxed font-sans">
            For example, if you earn $60,000 per year in {stateSEO.name}, your take-home pay depends on your filing status, deductions, pay frequency, and tax assumptions. This custom interface automates that conversion instantly, allowing you to easily model different scenarios side-by-side to visualize how different factors directly alter your net bottom line.
          </p>
        </div>

      </section>

      {/* ADSENSE BANNER PRE FAQ BLOCK */}
      <AdSlot variant="rectangle" id="ad-state-pre-faq" />

      {/* I. Structured Dynamic FAQ Accordions */}
      <section id="state-seo-faqs-panel" className="max-w-4xl mx-auto space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 text-center select-none font-sans flex items-center justify-center gap-1.5">
          <HelpCircle className="h-6 w-6 text-blue-600" />
          <span>Frequently Asked Questions – {stateSEO.name}</span>
        </h2>
        <FAQAccordion faqs={localizedFaqs} />
      </section>

      {/* H. Related Calculators (Compare & Internal Linking) */}
      <section id="state-internal-linking" className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        <h4 className="text-sm font-bold tracking-wider text-slate-500 uppercase font-mono">
          Related Calculators & Other State Tools
        </h4>
        
        {/* Dynamic State Specific Related list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
          {stateSEO.relatedTools.map((toolName) => (
            <div key={toolName} className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
              <span className="text-xs font-bold text-slate-800 block leading-tight">{toolName}</span>
              <span className="text-[10px] text-slate-400 font-mono">2026 Model Estimate</span>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-200 pt-5 space-y-4">
          <span className="text-xs font-bold text-slate-500 uppercase font-mono block">
            Popular States Directory Links
          </span>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            {popularStatesLinked.map((st) => (
              <button
                key={st.slug}
                onClick={() => handleStateClick(st.slug)}
                className="px-4 py-3 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl hover:border-blue-400 text-slate-700 text-xs font-semibold tracking-tight transition-all shadow-xs cursor-pointer text-left flex justify-between items-center"
              >
                <span>{st.name} Paycheck</span>
                <ChevronRight className="h-4 w-4 text-blue-500 flex-shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Fast links back to main states page & guides */}
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-blue-600 pt-2 border-t border-slate-200/60 font-sans">
          <button onClick={() => onNavigate('states')} className="hover:underline cursor-pointer">
            ← Browse All States
          </button>
          <span className="text-slate-300">|</span>
          <button onClick={() => onNavigate('calculator')} className="hover:underline cursor-pointer">
            General Paycheck Calculator
          </button>
          <span className="text-slate-300">|</span>
          <button onClick={() => onNavigate('guides')} className="hover:underline cursor-pointer">
            View Payroll Guides
          </button>
          <span className="text-slate-300">|</span>
          <button onClick={() => onNavigate('home')} className="hover:underline cursor-pointer font-bold">
            LocalPaycheck Home Page
          </button>
        </div>
      </section>

      {/* BEFORE FOOTER AD BLOCK */}
      <AdSlot variant="footerBanner" id="ad-state-footer-banner" />

    </div>
  );
}
