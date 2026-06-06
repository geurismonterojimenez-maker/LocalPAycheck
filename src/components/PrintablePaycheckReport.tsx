import React from 'react';
import { CalculatorInputs, CalculationResult } from '../types';
import { getStateTaxConfig } from '../data/statesData';

interface PrintablePaycheckReportProps {
  inputs: CalculatorInputs;
  result: CalculationResult;
}

export default function PrintablePaycheckReport({ inputs, result }: PrintablePaycheckReportProps) {
  const stateConfig = getStateTaxConfig(inputs.stateId);
  const formattedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(val);
  };

  const formatPercent = (val: number) => {
    return `${(val * 100).toFixed(1)}%`;
  };

  // Safe checks for SDI and withholding values
  const sdiValue = result.sdiPeriod || 0;
  const healthInsuranceVal = inputs.preTaxDeductions.healthInsurance || 0;
  const retirementVal = result.preTaxDeductionsPeriod - healthInsuranceVal;

  // Calculate percentages
  const effectiveTaxRateNum = result.effectiveTaxRate || 0;
  const totalDeductions = result.preTaxDeductionsPeriod + result.postTaxDeductionsPeriod;
  const totalTaxes = result.federalTaxPeriod + result.stateTaxPeriod + result.socialSecurityPeriod + result.medicarePeriod + sdiValue;
  
  const netPayPercent = result.grossPayPeriod > 0 ? (result.netPayPeriod / result.grossPayPeriod) : 0;
  const taxesPercent = result.grossPayPeriod > 0 ? (totalTaxes / result.grossPayPeriod) : 0;
  const deductionsPercent = result.grossPayPeriod > 0 ? (totalDeductions / result.grossPayPeriod) : 0;

  return (
    <div className="print-only single-page-print w-full bg-white text-slate-900 p-2 border-t-4 border-slate-900 mt-2 font-sans select-none">
      
      {/* 1. Header Banner */}
      <div className="flex justify-between items-start pb-4 border-b border-slate-300">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
            LocalPaycheck<span className="text-blue-600">.com</span>
          </h2>
          <p className="text-xs text-slate-500 font-mono mt-0.5">Automated Payroll Calculation Report</p>
        </div>
        <div className="text-right font-mono text-[9px] text-slate-500 space-y-0.5">
          <p>Generated: <span className="text-slate-800 font-medium">{formattedDate}</span></p>
          <p>Tax Year: <span className="text-slate-800 font-medium">2026 (Assumed)</span></p>
          <p>Report ID: LP-{inputs.stateId.substring(0, 3).toUpperCase()}-{Math.floor(100000 + Math.random() * 900000)}</p>
        </div>
      </div>

      {/* 2. Metadata Columns Block */}
      <div className="grid grid-cols-4 gap-4 py-3 bg-slate-50 rounded-lg px-3 my-4 border border-slate-100 text-[10px] sm:text-xs">
        <div>
          <span className="block text-[8px] uppercase font-mono text-slate-400 font-semibold tracking-wider">Payroll State</span>
          <span className="font-bold text-slate-900">{stateConfig?.name || inputs.stateId}</span>
        </div>
        <div>
          <span className="block text-[8px] uppercase font-mono text-slate-400 font-semibold tracking-wider">Filing Status</span>
          <span className="font-bold text-slate-900 capitalize">{inputs.filingStatus.replace('-', ' ')}</span>
        </div>
        <div>
          <span className="block text-[8px] uppercase font-mono text-slate-400 font-semibold tracking-wider">Pay Frequency</span>
          <span className="font-bold text-slate-900 capitalize">{inputs.payFrequency}</span>
        </div>
        <div>
          <span className="block text-[8px] uppercase font-mono text-slate-400 font-semibold tracking-wider">Gross Pay Formula</span>
          <span className="font-bold text-slate-900 capitalize">
            {inputs.grossPayType === 'salary' 
              ? `${formatCurrency(inputs.annualSalary)}/Yr` 
              : `${formatCurrency(inputs.hourlyRate)}/Hr (${inputs.hoursPerWeek} Hrs)`}
          </span>
        </div>
      </div>

      {/* 3. Highlighted Net Pay Target Box */}
      <div className="flex justify-between items-center bg-blue-50/50 border border-blue-200/50 rounded-xl p-4 mb-4">
        <div>
          <h3 className="text-xs uppercase font-mono font-bold tracking-wider text-blue-700">Estimated Net Take-Home Pay</h3>
          <p className="text-[10px] text-slate-500 font-sans mt-0.5">Remaining salary block after all progressive tax brackets and deductions</p>
        </div>
        <div className="text-right">
          <p className="text-2xl sm:text-3xl font-extrabold text-blue-900 leading-none tracking-tight">
            {formatCurrency(result.netPayPeriod)}
          </p>
          <p className="text-[10px] font-mono font-semibold text-blue-700 mt-1">
            {formatCurrency(result.netPayAnnual)} / Annualized Estimate
          </p>
        </div>
      </div>

      {/* 4. Details Grid Table */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4 print-grid">
        
        {/* Left Table Panel: Earnings & Deductions */}
        <div>
          <h4 className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-500 mb-2 pb-1 border-b border-slate-200">
            Income & Deductions
          </h4>
          <table className="print-compact-table text-[10px] sm:text-xs">
            <tbody>
              <tr>
                <td className="font-medium text-slate-700">Gross Earnings</td>
                <td className="text-right font-bold text-slate-900">{formatCurrency(result.grossPayPeriod)}</td>
              </tr>
              <tr>
                <td className="font-medium text-slate-700">Pre-Tax Retirement MATCH</td>
                <td className="text-right text-slate-800">{formatCurrency(retirementVal > 0 ? retirementVal : 0)}</td>
              </tr>
              <tr>
                <td className="font-medium text-slate-700">Pre-Tax Medical Premiums</td>
                <td className="text-right text-slate-800">{formatCurrency(healthInsuranceVal)}</td>
              </tr>
              <tr className="bg-slate-50 font-bold border-t border-slate-300">
                <td className="text-slate-800">Estimated Taxable Income</td>
                <td className="text-right text-slate-950">{formatCurrency(result.grossPayPeriod - result.preTaxDeductionsPeriod)}</td>
              </tr>
              <tr>
                <td className="font-medium text-slate-700">Post-Tax Voluntary Deductions</td>
                <td className="text-right text-slate-800">{formatCurrency(result.postTaxDeductionsPeriod)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Right Table Panel: Tax Allocations */}
        <div>
          <h4 className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-500 mb-2 pb-1 border-b border-slate-200">
            Estimated Withholding Taxes
          </h4>
          <table className="print-compact-table text-[10px] sm:text-xs">
            <tbody>
              <tr>
                <td className="font-medium text-slate-700">Federal Income Tax</td>
                <td className="text-right text-slate-800">{formatCurrency(result.federalTaxPeriod)}</td>
              </tr>
              <tr>
                <td className="font-medium text-slate-700">State Income Tax Estimate</td>
                <td className="text-right text-slate-800">{formatCurrency(result.stateTaxPeriod)}</td>
              </tr>
              <tr>
                <td className="font-medium text-slate-700">FICA Social Security (6.2%)</td>
                <td className="text-right text-slate-800">{formatCurrency(result.socialSecurityPeriod)}</td>
              </tr>
              <tr>
                <td className="font-medium text-slate-700">FICA Medicare (1.45%)</td>
                <td className="text-right text-slate-800">{formatCurrency(result.medicarePeriod)}</td>
              </tr>
              {sdiValue > 0 && (
                <tr>
                  <td className="font-medium text-slate-700">State Disability Insurance (SDI)</td>
                  <td className="text-right text-slate-800">{formatCurrency(sdiValue)}</td>
                </tr>
              )}
              {inputs.additionalWithholding > 0 && (
                <tr>
                  <td className="font-medium text-slate-700">Additional Withholding</td>
                  <td className="text-right text-slate-800">{formatCurrency(inputs.additionalWithholding)}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

      {/* 5. Percentages Summary Row */}
      <div className="grid grid-cols-3 gap-2 border-t border-b border-slate-200 py-3 text-center my-3 text-[10px]">
        <div>
          <span className="block text-slate-400 capitalize font-mono text-[8px] font-semibold tracking-tight">Effective Tax Rate</span>
          <span className="text-slate-800 font-bold">{formatPercent(effectiveTaxRateNum)}</span>
        </div>
        <div>
          <span className="block text-slate-400 capitalize font-mono text-[8px] font-semibold tracking-tight">Net Pay Allocation</span>
          <span className="text-emerald-700 font-bold">{formatPercent(netPayPercent)}</span>
        </div>
        <div>
          <span className="block text-slate-400 capitalize font-mono text-[8px] font-semibold tracking-tight">Taxes & Deductions Rate</span>
          <span className="text-slate-800 font-bold">{formatPercent(taxesPercent + deductionsPercent)}</span>
        </div>
      </div>

      {/* 6. Legal Notice Footer */}
      <div className="print-disclaimer leading-normal">
        <p className="font-sans">
          <strong>LEGAL DISCLAIMER AND NOTICE:</strong> This report provides an informational estimate only. Actual paycheck withholdings and net calculations may vary significantly based on W-4 allocations, municipal county rules, employer medical plans, court garnishments, and progressive calendar updates. LocalPaycheck.com does not deliver certified tax preparation services, financial advisory, corporate payroll accounting, or IRS-approved validations.
        </p>
        <div className="flex justify-between items-center text-[8px] text-slate-400 font-mono mt-3 border-t border-slate-100 pt-1">
          <span>Printed on LocalPaycheck.com PDF Export Engine</span>
          <span>© 2026 LocalPaycheck.com. All rights reserved.</span>
        </div>
      </div>

    </div>
  );
}
