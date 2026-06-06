import React, { useState } from 'react';
import { CalculatorInputs, CalculationResult } from '../types';
import { calculatePaycheck } from '../utils/taxCalculator';
import CalculatorForm from '../components/CalculatorForm';
import ResultDisplay from '../components/ResultDisplay';
import AdSlot from '../components/AdSlot';
import PrintablePaycheckReport from '../components/PrintablePaycheckReport';
import { getStateTaxConfig } from '../data/statesData';
import { Landmark, ArrowRight, ShieldCheck, FileText, BadgeInfo, Info, Printer } from 'lucide-react';

interface CalculatorPageProps {
  initialStateId?: string;
  defaultGross?: number;
  defaultType?: 'salary' | 'hourly';
}

export default function CalculatorPage({ initialStateId = 'california', defaultGross, defaultType }: CalculatorPageProps) {
  // Set up baseline initial states following types
  const [inputs, setInputs] = useState<CalculatorInputs>({
    grossPayType: defaultType || 'salary',
    annualSalary: defaultType === 'salary' ? (defaultGross || 85000) : 85000,
    hourlyRate: defaultType === 'hourly' ? (defaultGross || 35) : 35,
    hoursPerWeek: 40,
    weeksPerYear: 52,
    payFrequency: 'bi-weekly',
    filingStatus: 'single',
    stateId: initialStateId,
    dependents: 0,
    preTaxDeductions: {
      retirement401k: 5, // 5% matching
      retirement401kType: 'percent',
      healthInsurance: 150, // per pay period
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

  const [calculationResult, setCalculationResult] = useState<CalculationResult>(
    calculatePaycheck(inputs)
  );

  const handleInputChange = (newInputs: CalculatorInputs) => {
    setInputs(newInputs);
    // Instant calculate on modification for high performance and smooth SPA feels
    setCalculationResult(calculatePaycheck(newInputs));
  };

  const handleCalculateTrigger = () => {
    // Explicit manual calculate trigger callback
    setCalculationResult(calculatePaycheck(inputs));
  };

  const activeStateConfig = getStateTaxConfig(inputs.stateId);

  return (
    <div id="calculator-page-root" className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      
      {/* Page Header Headers & Intro */}
      <div id="calculator-page-header" className="text-center md:text-left space-y-2 border-b border-slate-200 pb-6">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          United States <span className="text-blue-600 font-sans">Paycheck Tax Calculator</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-3xl leading-relaxed">
          Comprehensive salary and hourly net paycheck calculator. Accounts for federal progressive tax brackets, state-specific progressive flat structures, child filing allowances, standard FICA Social Security limits, and workplace benefits deductions.
        </p>
      </div>

      {/* Main Form + Results Grid splitting */}
      <div id="calculator-main-split-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Form Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center space-x-1 border border-dashed border-slate-250 p-3 rounded-lg bg-blue-50/40 select-none">
            <Info className="h-4.5 w-4.5 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-[11px] text-slate-500 font-medium">
              Updating form fields will recalculate your paycheck results instantly on-the-fly.
            </p>
          </div>

          <CalculatorForm
            inputs={inputs}
            onInputChange={handleInputChange}
            onCalculate={handleCalculateTrigger}
          />
        </div>

        {/* Right Side: Results Display card */}
        <div className="lg:col-span-7 space-y-6 lg:sticky lg:top-20">
          <ResultDisplay
            result={calculationResult}
            frequency={inputs.payFrequency}
            stateName={activeStateConfig.name}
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

          {/* Ad 1: Below the result display box */}
          <AdSlot variant="horizontal" id="ad-calculator-result-bottom" />
        </div>

      </div>

      {/* Ad 2: Inline Content placeholder within layout bounds */}
      <AdSlot variant="inContent" id="ad-calculator-inline-seo" />

      <div className="bg-slate-200 h-px" />

      {/* Detailed Supplemental descriptions - ADP / NerdWallet standard */}
      <section id="tax-computations-faq" className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-1.5 font-sans">
            <BadgeInfo className="h-5 w-5 text-blue-500" />
            <span>How We Compute Your Paycheck Estimate</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-606 leading-relaxed bg-slate-50 dark:bg-slate-900 border border-slate-100 p-4 rounded-xl">
            First, your gross earnings are annualised based on your pay frequency to establish an annual tax base. Next, your Traditional 401(k), health premiums, and standard pre-tax itemised health allocations are subtracted. This gives us your <strong>Taxable Federal Income</strong>.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The tax engine then applies standard W-4 deductions: Single ($14,600), Married ($29,200), and Head of Household ($21,900) limits. Brackets ranging from 10% to 37% are applied progressiveness-wise. Any qualified child credits ($2,000 per dependent) are directly subtracted, lowering total income tax liabilities to a minimum of zero.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-1.5 font-sans">
            <FileText className="h-5 w-5 text-blue-500" />
            <span>FICA Social Security Limits</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-606 leading-relaxed bg-slate-50 dark:bg-slate-900 border border-slate-100 p-4 rounded-xl">
            Payroll FICA contributions are calculated separately. <strong>Social Security is capped on earnings over $168,600 (for tax year 2024)</strong>. Workers earning less pay 6.2%, but any gross earnings exceeding the maximum ceiling are exempt from the 6.2% withholding, boosting take-home pay check value.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Conversely, Medicare is uncapped. Workers pay 1.45% on all earnings, and salaries exceeding $200,000 (Single) incur an additional 0.9% federal Medicare payroll surcharge.
          </p>
        </div>
      </section>

      {/* Ad 3: Footer Banner spacing placeholder */}
      <AdSlot variant="footerBanner" id="ad-calculator-footer" />

    </div>
  );
}
