import React, { useState } from 'react';
import { CalculationResult, PayFrequency } from '../types';
import { Printer, Share2, ClipboardCheck, ArrowRight, ShieldCheck, TrendingUp, Info } from 'lucide-react';

interface ResultDisplayProps {
  result: CalculationResult;
  frequency: PayFrequency;
  stateName: string;
}

export default function ResultDisplay({ result, frequency, stateName }: ResultDisplayProps) {
  const [activeTab, setActiveTab] = useState<'period' | 'annual'>('period');
  const [copied, setCopied] = useState(false);

  const printPaycheck = () => {
    window.print();
  };

  const sharePaycheck = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isPeriod = activeTab === 'period';
  const gross = isPeriod ? result.grossPayPeriod : result.grossPayAnnual;
  const fedTax = isPeriod ? result.federalTaxPeriod : result.federalTaxAnnual;
  const stateTax = isPeriod ? result.stateTaxPeriod : result.stateTaxAnnual;
  const ss = isPeriod ? result.socialSecurityPeriod : result.socialSecurityAnnual;
  const medicare = isPeriod ? result.medicarePeriod : result.medicareAnnual;
  const sdi = isPeriod ? result.sdiPeriod : result.sdiAnnual;
  const preTax = isPeriod ? result.preTaxDeductionsPeriod : result.preTaxDeductionsAnnual;
  const postTax = isPeriod ? result.postTaxDeductionsPeriod : result.postTaxDeductionsAnnual;
  const net = isPeriod ? result.netPayPeriod : result.netPayAnnual;

  const totalTaxes = fedTax + stateTax + ss + medicare + sdi;
  const totalDeductions = preTax + postTax;

  // Percentage estimations for visual gauge
  const fedPerc = gross > 0 ? (fedTax / gross) * 100 : 0;
  const statePerc = gross > 0 ? (stateTax / gross) * 100 : 0;
  const ficaPerc = gross > 0 ? ((ss + medicare + sdi) / gross) * 100 : 0;
  const dedPerc = gross > 0 ? (totalDeductions / gross) * 100 : 0;
  const netPerc = gross > 0 ? (net / gross) * 100 : 0;

  const getFreqLabelInLower = (freq: PayFrequency) => {
    switch (freq) {
      case 'weekly': return 'per paycheck (weekly)';
      case 'bi-weekly': return 'per paycheck (bi-weekly)';
      case 'semi-monthly': return 'per paycheck (semi-monthly)';
      case 'monthly': return 'per paycheck (monthly)';
      case 'annually': return 'per year';
    }
  };

  const getComparativeGrid = () => {
    const annualGross = result.grossPayAnnual;
    const annualFed = result.federalTaxAnnual;
    const annualState = result.stateTaxAnnual;
    const annualSS = result.socialSecurityAnnual;
    const annualMed = result.medicareAnnual;
    const annualSDI = result.sdiAnnual;
    const annualPre = result.preTaxDeductionsAnnual;
    const annualPost = result.postTaxDeductionsAnnual;
    const annualNet = result.netPayAnnual;

    const frequencies: { id: PayFrequency; label: string; periods: number }[] = [
      { id: 'annually', label: 'Annually', periods: 1 },
      { id: 'monthly', label: 'Monthly', periods: 12 },
      { id: 'semi-monthly', label: 'Semi-monthly', periods: 24 },
      { id: 'bi-weekly', label: 'Bi-weekly', periods: 26 },
      { id: 'weekly', label: 'Weekly', periods: 52 }
    ];

    return frequencies.map(f => ({
      label: f.label,
      gross: annualGross / f.periods,
      taxes: (annualFed + annualState + annualSS + annualMed + annualSDI) / f.periods,
      deductions: (annualPre + annualPost) / f.periods,
      net: annualNet / f.periods
    }));
  };

  const comparativeData = getComparativeGrid();

  return (
    <div id="results-display-panel" className="space-y-6">
      
      {/* 1. PRIMARY RESULT SUMMARY CARD */}
      <div id="results-primary-box" className="bg-slate-900 text-white rounded-2xl p-6 sm:p-7 shadow-xs border border-slate-800 flex flex-col justify-between gap-5 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-48 h-48 bg-emerald-600/15 rounded-full blur-2xl pointer-events-none" />
        
        <div className="space-y-1.5 relative z-10">
          <span className="text-[10px] font-bold font-mono text-emerald-400 uppercase tracking-widest block">
            Estimated Take-Home Pay
          </span>
          <div className="flex items-baseline space-x-1">
            <h2 id="net-pay-val" className="text-3xl sm:text-4xl font-extrabold text-[#16A34A] tracking-tight">
              ${net.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h2>
            <span className="text-slate-400 text-xs sm:text-xs font-semibold font-sans">
              / {isPeriod ? getFreqLabelInLower(frequency) : 'year'}
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Calculated paycheck earnings after all federal, {stateName} state, and payroll withholdings.
          </p>
        </div>

        {/* Mini stats dashboard */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-800 pt-4 relative z-10 text-[11px] font-sans">
          <div>
            <span className="text-slate-500 block font-semibold">Gross Wages:</span>
            <p className="font-bold text-slate-200">${gross.toLocaleString('en-US', { maximumFractionDigits: 2 })}</p>
          </div>
          <div>
            <span className="text-slate-500 block font-semibold">Total Deducted:</span>
            <p className="font-bold text-red-400">${(totalTaxes + totalDeductions).toLocaleString('en-US', { maximumFractionDigits: 2 })}</p>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <span className="text-slate-500 block font-semibold">Effective Tax Rate:</span>
            <p className="font-bold text-blue-400 flex items-center space-x-0.5 font-mono">
              <TrendingUp className="h-3 w-3 text-blue-400 mr-1" />
              <span>{(result.effectiveTaxRate * 100).toFixed(1)}%</span>
            </p>
          </div>
        </div>
      </div>

      {/* Audit Warning Alerts */}
      {(result.stateTaxEstimateLimited || net <= 0) && (
        <div id="results-audit-warning-alerts" className="space-y-2.5">
          {result.stateTaxEstimateLimited && (
            <div className="bg-amber-50 text-amber-950 border border-amber-200 rounded-xl p-3.5 text-xs font-medium font-sans">
              ⚠️ State tax estimate may be limited for this state.
            </div>
          )}
          {net <= 0 && (
            <div className="bg-red-50 text-red-955 border border-red-200 rounded-xl p-3.5 text-xs font-medium font-sans">
              ⚠️ Your take-home net pay has reached $0.00. Please review your deduction, health benefits, and retirement contribution structures to ensure your inputs are correct.
            </div>
          )}
        </div>
      )}

      {/* 2. ITEMIZATIONS AND TABBED VISUALIZERS */}
      <div id="results-itemized-box" className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 tracking-tight">Paycheck Breakdown</h3>
            <p className="text-slate-500 text-[11px]">Toggle your earnings review timeframe below.</p>
          </div>

          {/* Timeframe Switcher Options */}
          <div className="bg-slate-100 p-1 rounded-xl flex border border-slate-200 self-stretch sm:self-auto text-xs">
            <button
              onClick={() => setActiveTab('period')}
              className={`flex-1 sm:flex-initial px-4.5 py-1.5 font-bold rounded-lg transition-all cursor-pointer ${
                isPeriod ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-550 hover:text-slate-850'
              }`}
            >
              This Paycheck
            </button>
            <button
              onClick={() => setActiveTab('annual')}
              className={`flex-1 sm:flex-initial px-4.5 py-1.5 font-bold rounded-lg transition-all cursor-pointer ${
                !isPeriod ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-550 hover:text-slate-850'
              }`}
            >
              Annualized Forecast
            </button>
          </div>
        </div>

        {/* Stacked Percentage bar */}
        <div className="space-y-2.5">
          <div className="flex h-3.5 w-full rounded-full overflow-hidden bg-slate-100">
            {netPerc > 0 && (
              <div 
                style={{ width: `${netPerc}%` }} 
                className="bg-emerald-600 h-full transition-all"
                title={`Take-Home Cash: ${netPerc.toFixed(1)}%`}
              />
            )}
            {fedPerc > 0 && (
              <div 
                style={{ width: `${fedPerc}%` }} 
                className="bg-blue-600 h-full transition-all"
                title={`Federal Taxes: ${fedPerc.toFixed(1)}%`}
              />
            )}
            {statePerc > 0 && (
              <div 
                style={{ width: `${statePerc}%` }} 
                className="bg-amber-500 h-full transition-all"
                title={`${stateName} State Taxes: ${statePerc.toFixed(1)}%`}
              />
            )}
            {ficaPerc > 0 && (
              <div 
                style={{ width: `${ficaPerc}%` }} 
                className="bg-indigo-500 h-full transition-all"
                title={`FICA (SS & Medicare): ${ficaPerc.toFixed(1)}%`}
              />
            )}
            {dedPerc > 0 && (
              <div 
                style={{ width: `${dedPerc}%` }} 
                className="bg-slate-400 h-full transition-all"
                title={`Benefits & Deductions: ${dedPerc.toFixed(1)}%`}
              />
            )}
          </div>

          {/* Styled Color Indicators */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-[10px] sm:text-xs">
            <div className="flex items-center space-x-1.5 font-medium text-slate-600">
              <span className="h-2 w-2 rounded bg-emerald-600 block" />
              <span>Net Pay ({netPerc.toFixed(0)}%)</span>
            </div>
            <div className="flex items-center space-x-1.5 font-medium text-slate-600">
              <span className="h-2 w-2 rounded bg-blue-600 block" />
              <span>Federal Tax ({fedPerc.toFixed(0)}%)</span>
            </div>
            {stateTax > 0 && (
              <div className="flex items-center space-x-1.5 font-medium text-slate-600">
                <span className="h-2 w-2 rounded bg-amber-500 block" />
                <span>State Tax ({statePerc.toFixed(0)}%)</span>
              </div>
            )}
            <div className="flex items-center space-x-1.5 font-medium text-slate-600">
              <span className="h-2 w-2 rounded bg-indigo-500 block" />
              <span>FICA ({ficaPerc.toFixed(0)}%)</span>
            </div>
            {totalDeductions > 0 && (
              <div className="flex items-center space-x-1.5 font-medium text-slate-600">
                <span className="h-2 w-2 rounded bg-slate-400 block" />
                <span>Deductions ({dedPerc.toFixed(0)}%)</span>
              </div>
            )}
          </div>
        </div>

        <div className="bg-slate-100 h-px" />

        {/* CLEAN ITEMIZED LIST (No cluttered big spreadsheets, pure elegant items) */}
        <div className="space-y-3 pt-1">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
            Earnings & Deductions Summary
          </h4>
          
          <div className="space-y-2 text-xs sm:text-sm font-medium">
            {/* Gross Wages Row */}
            <div className="flex justify-between items-center py-2.5 bg-slate-50 rounded-xl px-3 border border-slate-100">
              <span className="font-bold text-slate-900">Gross Period Wages</span>
              <span className="font-bold text-slate-900 font-mono">
                ${gross.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            {/* Federal Wage Tax Row */}
            <div className="flex justify-between items-center py-2 border-b border-slate-100 px-1">
              <span className="text-slate-600 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                <span>Federal Tax Withholding</span>
              </span>
              <span className="text-slate-800 font-mono leading-none">
                -${fedTax.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            {/* State Wage Tax Row (If applicable) */}
            {stateTax > 0 && (
              <div className="flex justify-between items-center py-2 border-b border-slate-100 px-1">
                <span className="text-slate-600 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  <span>State Tax Withholding ({stateName})</span>
                </span>
                <span className="text-slate-800 font-mono leading-none">
                  -${stateTax.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            )}

            {/* SS FICA Row */}
            <div className="flex justify-between items-center py-2 border-b border-slate-100 px-1">
              <span className="text-slate-600 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                <span>Social Security (FICA)</span>
              </span>
              <span className="text-slate-800 font-mono leading-none">
                -${ss.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            {/* Medicare FICA Row */}
            <div className="flex justify-between items-center py-2 border-b border-slate-100 px-1">
              <span className="text-slate-600 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                <span>Medicare (FICA)</span>
              </span>
              <span className="text-slate-800 font-mono leading-none">
                -${medicare.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            {/* CA SDI (If California and present) */}
            {sdi > 0 && (
              <div className="flex justify-between items-center py-2 border-b border-slate-100 px-1">
                <span className="text-slate-600 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-pink-500" />
                  <span>California SDI Payroll Tax</span>
                </span>
                <span className="text-slate-800 font-mono leading-none">
                  -${sdi.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            )}

            {/* Voluntary Pre-tax or Post-tax Deductions combined Row */}
            {totalDeductions > 0 && (
              <div className="flex justify-between items-center py-2 border-b border-slate-100 px-1">
                <span className="text-slate-600 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                  <span>Work Benefits & Deductions (401k, Health)</span>
                </span>
                <span className="text-slate-800 font-mono leading-none">
                  -${totalDeductions.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            )}

            {/* Net Take-Home Row */}
            <div className="flex justify-between items-center py-3 bg-emerald-50 text-emerald-900 rounded-xl px-3 border border-emerald-100 mt-2">
              <span className="font-extrabold flex items-center gap-1.5">
                <ShieldCheck className="h-4.5 w-4.5 text-emerald-600 flex-shrink-0" />
                <span>Net Take-Home Pay</span>
              </span>
              <span className="font-extrabold font-mono text-emerald-700 text-sm sm:text-base leading-none">
                ${net.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </div>

        {/* Safe Copy and Print Action button triggers (WITHOUT popup window alert failures) */}
        <div id="results-action-buttons-wrapper" className="flex flex-wrap gap-2 pt-2 justify-end text-[11px] font-bold font-sans">
          <button 
            type="button" 
            onClick={printPaycheck}
            className="flex items-center space-x-1 border border-slate-300 hover:bg-slate-50 text-slate-700 px-3.5 py-2 rounded-lg cursor-pointer transition-all"
          >
            <Printer className="h-3.5 w-3.5 text-slate-400" />
            <span>Print Paystub Summary</span>
          </button>
          
          <button 
            type="button" 
            onClick={sharePaycheck}
            className={`flex items-center space-x-1 text-white px-3.5 py-2 rounded-lg shadow-xs cursor-pointer transition-all ${
              copied ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {copied ? <ClipboardCheck className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5 text-white" />}
            <span>{copied ? 'Copied Link!' : 'Share Calculation'}</span>
          </button>
        </div>

        {/* INLINE FISCAL DISCLAIMER FOOTNOTE TEXT */}
        <p className="text-[10px] text-slate-500 bg-slate-50/75 p-3.5 rounded-xl border border-dashed border-slate-200 leading-relaxed font-sans">
          This calculator provides estimates for informational purposes only. Actual paycheck amounts may vary based on your W-4, benefits, local taxes, employer deductions, and current tax rules. LocalPaycheck.com does not provide tax, legal, or financial advice. Using 2026 federal payroll assumptions. State and local tax estimates may be limited and may vary.
        </p>

      </div>

      {/* 3. MULTI-FREQUENCY STANDARD COMPARISONS MODULE */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-7 space-y-4">
        <div>
          <h3 className="text-xs font-bold text-slate-900 tracking-tight uppercase tracking-wider font-mono">Alternative Pay Period Estimates</h3>
          <p className="text-slate-500 text-[11px]">Compare what your pay looks like across standard corporate pay frequencies.</p>
        </div>

        <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
          <table className="w-full text-left font-sans">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-550 font-bold font-mono">
                <th className="px-3.5 py-2">Frequency Schedule</th>
                <th className="px-3.5 py-2 text-right">Gross Period</th>
                <th className="px-3.5 py-2 text-right text-red-500">Taxes & Deduct.</th>
                <th className="px-3.5 py-2 text-right text-emerald-600 font-bold">Estimated Net Pay</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 text-slate-750 font-mono text-[11px]">
              {comparativeData.map((row, index) => (
                <tr key={index} className="hover:bg-slate-50/50">
                  <td className="px-3.5 py-2.5 font-bold text-slate-900 font-sans">{row.label}</td>
                  <td className="px-3.5 py-2.5 text-right">${row.gross.toLocaleString('en-US', { maximumFractionDigits: 0 })}</td>
                  <td className="px-3.5 py-2.5 text-right text-red-500">${(row.gross - row.net).toLocaleString('en-US', { maximumFractionDigits: 0 })}</td>
                  <td className="px-3.5 py-2.5 text-right font-bold text-emerald-600 font-sans">${row.net.toLocaleString('en-US', { maximumFractionDigits: 0 })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-start space-x-1.5 bg-blue-50/30 p-2.5 rounded-lg border border-dashed border-blue-200 text-[10px] text-slate-500 leading-normal">
          <Info className="h-3.5 w-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
          <p>
            Standard multi-frequency estimates assume equal period distributions without accounting for variable payroll anomalies or overtime peaks.
          </p>
        </div>
      </div>

    </div>
  );
}
