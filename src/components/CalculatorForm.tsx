import React, { useState } from 'react';
import { CalculatorInputs, PayFrequency, FilingStatus } from '../types';
import { allStatesFullList } from '../data/statesData';
import { Search, DollarSign, Users, Award, Percent, ClipboardCheck, ArrowRight, MapPin, Briefcase, Settings } from 'lucide-react';

interface CalculatorFormProps {
  inputs: CalculatorInputs;
  onInputChange: (newInputs: CalculatorInputs) => void;
  onCalculate: () => void;
}

export default function CalculatorForm({ inputs, onInputChange, onCalculate }: CalculatorFormProps) {
  const [filterStateVal, setFilterStateVal] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  // Specific sub-toggle expanded state inside advanced options
  const [activeDeductionTab, setActiveDeductionTab] = useState<'pretax' | 'posttax' | 'withholding'>('pretax');

  // Filter states list for search tool
  const filteredStates = allStatesFullList.filter(s =>
    s.name.toLowerCase().includes(filterStateVal.toLowerCase())
  );

  const selectedStateObj = allStatesFullList.find(s => s.id === inputs.stateId);

  const handleStateSelect = (stateId: string) => {
    onInputChange({ ...inputs, stateId });
    setFilterStateVal('');
    setShowDropdown(false);
  };

  const handleFieldChange = (field: string, value: any) => {
    if (field.startsWith('pretax.')) {
      const subField = field.split('.')[1];
      onInputChange({
        ...inputs,
        preTaxDeductions: {
          ...inputs.preTaxDeductions,
          [subField]: value
        }
      });
    } else if (field.startsWith('posttax.')) {
      const subField = field.split('.')[1];
      onInputChange({
        ...inputs,
        postTaxDeductions: {
          ...inputs.postTaxDeductions,
          [subField]: value
        }
      });
    } else {
      onInputChange({
        ...inputs,
        [field]: value
      });
    }
  };

  return (
    <div id="calculator-form-container" className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-7 space-y-6">
      
      {/* SECTION A: Income Details */}
      <div id="block-income-details" className="space-y-4">
        <div className="flex items-center space-x-2 border-b border-slate-100 pb-2">
          <Briefcase className="h-4.5 w-4.5 text-blue-600" />
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-mono">
            A. Income Details
          </h3>
        </div>

        {/* Salary vs Hourly Toggler */}
        <div className="space-y-1.5">
          <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
            Pay Structure
          </span>
          <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl border border-slate-150">
            <button
              type="button"
              onClick={() => handleFieldChange('grossPayType', 'salary')}
              className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                inputs.grossPayType === 'salary'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Annual Salary
            </button>
            <button
              type="button"
              onClick={() => handleFieldChange('grossPayType', 'hourly')}
              className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                inputs.grossPayType === 'hourly'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-955'
              }`}
            >
              Hourly Wage
            </button>
          </div>
        </div>

        {/* Conditionally Render Inputs based on pay structure choice */}
        {inputs.grossPayType === 'salary' ? (
          <div id="salary-fields" className="space-y-3">
            <div className="flex justify-between items-end">
              <label htmlFor="annual-salary-input" className="block text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
                Gross Annual Salary ($)
              </label>
              <span className="text-blue-600 font-bold font-mono text-base">
                ${inputs.annualSalary.toLocaleString()}
              </span>
            </div>
            
            <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 shadow-inner">
              <DollarSign className="h-4 w-4 text-slate-400 flex-shrink-0" />
              <input
                id="annual-salary-input"
                type="number"
                min="0"
                max="5000000"
                step="500"
                value={inputs.annualSalary || ''}
                onChange={(e) => handleFieldChange('annualSalary', Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full pl-1.5 bg-transparent border-none text-slate-800 font-bold focus:outline-none font-mono text-sm"
              />
            </div>
            <input
              type="range"
              min="10000"
              max="250000"
              step="2500"
              value={inputs.annualSalary}
              onChange={(e) => handleFieldChange('annualSalary', parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              aria-label="Annual Salary Slider"
            />
          </div>
        ) : (
          <div id="hourly-fields" className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Hourly Rate */}
              <div className="space-y-1.5">
                <label htmlFor="hourly-rate-input" className="block text-xs font-bold text-slate-505 text-slate-500 uppercase tracking-wider font-mono">
                  Hourly Rate ($/hr)
                </label>
                <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                  <DollarSign className="h-4 w-4 text-slate-400 flex-shrink-0" />
                  <input
                    id="hourly-rate-input"
                    type="number"
                    min="0"
                    step="0.25"
                    value={inputs.hourlyRate || ''}
                    onChange={(e) => handleFieldChange('hourlyRate', Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full pl-1 bg-transparent border-none text-slate-800 font-bold text-sm focus:outline-none font-mono"
                  />
                </div>
              </div>

              {/* Hours Per Week */}
              <div className="space-y-1.5">
                <label htmlFor="hours-per-week-input" className="block text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
                  Hours Per Week
                </label>
                <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                  <input
                    id="hours-per-week-input"
                    type="number"
                    min="1"
                    max="168"
                    value={inputs.hoursPerWeek || ''}
                    onChange={(e) => handleFieldChange('hoursPerWeek', Math.max(1, parseInt(e.target.value) || 0))}
                    className="w-full bg-transparent border-none text-slate-800 font-bold text-sm focus:outline-none font-mono text-center"
                  />
                </div>
              </div>

            </div>

            {/* Weeks Per Year (advanced but visible inside hourly) */}
            <div className="space-y-1.5">
              <label htmlFor="weeks-per-year-input" className="block text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
                Working Weeks Per Year
              </label>
              <input
                id="weeks-per-year-input"
                type="number"
                min="1"
                max="52"
                value={inputs.weeksPerYear || ''}
                onChange={(e) => handleFieldChange('weeksPerYear', Math.max(1, parseInt(e.target.value) || 0))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-805 text-xs font-mono"
              />
            </div>

            <p className="text-[10px] text-slate-500 font-mono text-center bg-slate-50 border border-dashed border-slate-200 p-2 rounded-lg">
              Calculated Gross Salary: <strong className="text-slate-800">${(inputs.hourlyRate * inputs.hoursPerWeek * inputs.weeksPerYear).toLocaleString()}/year</strong>
            </p>
          </div>
        )}

        {/* Pay Frequency */}
        <div className="space-y-1.5">
          <label htmlFor="pay-frequency-select" className="block text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
            Pay Frequency
          </label>
          <select
            id="pay-frequency-select"
            value={inputs.payFrequency}
            onChange={(e) => handleFieldChange('payFrequency', e.target.value as PayFrequency)}
            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm font-medium focus:outline-none cursor-pointer"
          >
            <option value="weekly">Weekly (52 times / year)</option>
            <option value="bi-weekly">Bi-weekly (26 times / year)</option>
            <option value="semi-monthly">Semi-monthly (24 times / year)</option>
            <option value="monthly">Monthly (12 times / year)</option>
            <option value="annually">Annually (1 time / year)</option>
          </select>
        </div>
      </div>

      {/* SECTION B: Location */}
      <div id="block-location" className="space-y-3 pt-2">
        <div className="flex items-center space-x-2 border-b border-slate-100 pb-2">
          <MapPin className="h-4.5 w-4.5 text-blue-600" />
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-mono">
            B. Location
          </h3>
        </div>

        {/* State Selector */}
        <div className="relative space-y-1.5">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
            State (Where you live & work)
          </label>
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowDropdown(!showDropdown)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-750 text-sm font-medium transition-colors cursor-pointer text-left"
            >
              <span className="flex items-center space-x-2">
                <span className="text-blue-500 font-bold font-mono">US</span>
                <span className="text-slate-800">{selectedStateObj ? selectedStateObj.name : 'Select State'}</span>
                {selectedStateObj?.hasNoTax && (
                  <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-850 font-sans">
                    0% State Tax
                  </span>
                )}
              </span>
              <span className="text-slate-400 font-sans text-xs">Pick State ▼</span>
            </button>

            {showDropdown && (
              <div className="absolute z-30 mt-2 w-full bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden animate-fade-in">
                <div className="p-2 border-b border-slate-100 flex items-center space-x-2 bg-slate-50">
                  <Search className="h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search state..."
                    value={filterStateVal}
                    onChange={(e) => setFilterStateVal(e.target.value)}
                    className="w-full text-xs text-slate-800 focus:outline-none placeholder-slate-400 py-1 bg-transparent"
                    autoFocus
                  />
                </div>
                <ul className="max-h-52 overflow-y-auto py-1 text-xs">
                  {filteredStates.length > 0 ? (
                    filteredStates.map((st) => (
                      <li key={st.id}>
                        <button
                          type="button"
                          onClick={() => handleStateSelect(st.id)}
                          className={`w-full text-left px-4 py-2 hover:bg-slate-50 transition-colors flex items-center justify-between ${
                            inputs.stateId === st.id ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-700'
                          }`}
                        >
                          <span>{st.name}</span>
                          {st.hasNoTax && (
                            <span className="text-[8px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-emerald-55 text-emerald-700 bg-emerald-50">
                              0% state tax
                            </span>
                          )}
                        </button>
                      </li>
                    ))
                  ) : (
                    <li className="px-4 py-2.5 text-slate-405 text-center">No matching states.</li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SECTION C: Tax Profile */}
      <div id="block-tax-profile" className="space-y-4 pt-2">
        <div className="flex items-center space-x-2 border-b border-slate-100 pb-2">
          <Users className="h-4.5 w-4.5 text-blue-600" />
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-mono">
            C. Tax Profile
          </h3>
        </div>

        {/* Federal Filing Status */}
        <div className="space-y-1.5">
          <label htmlFor="filing-status-select" className="block text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
            IRS Filing Status
          </label>
          <select
            id="filing-status-select"
            value={inputs.filingStatus}
            onChange={(e) => handleFieldChange('filingStatus', e.target.value as FilingStatus)}
            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm font-medium focus:outline-none cursor-pointer"
          >
            <option value="single">Single Filer</option>
            <option value="married-joint">Married Filing Jointly</option>
            <option value="married-separate">Married Filing Separately</option>
            <option value="head-household">Head of Household</option>
          </select>
        </div>

        {/* Dependents Counter */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="block text-xs font-bold text-slate-505 text-slate-500 uppercase tracking-wider font-mono">
              Filing Dependents
            </span>
            <span className="text-slate-400 text-[10px] font-sans">Reduces federal liabilities</span>
          </div>
          <div className="flex h-11 bg-slate-50 border border-slate-200 rounded-xl overflow-hidden p-1">
            <button
              type="button"
              onClick={() => handleFieldChange('dependents', Math.max(0, inputs.dependents - 1))}
              className="w-11 h-full flex items-center justify-center font-bold text-slate-500 hover:bg-slate-200 rounded-lg text-sm cursor-pointer select-none"
            >
              -
            </button>
            <div className="flex-1 flex items-center justify-center font-bold text-slate-800 font-mono text-sm">
              {inputs.dependents}
            </div>
            <button
              type="button"
              onClick={() => handleFieldChange('dependents', inputs.dependents + 1)}
              className="w-11 h-full flex items-center justify-center font-bold text-slate-500 hover:bg-slate-200 rounded-lg text-sm cursor-pointer select-none"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* SECTION D: Advanced Options (Collapsible) */}
      <div id="block-advanced-drawers" className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full flex items-center justify-between px-4 py-3.5 bg-slate-50 hover:bg-slate-100 text-slate-800 text-sm font-semibold cursor-pointer text-left transition-colors border-b border-transparent focus:outline-none"
        >
          <div className="flex items-center space-x-2">
            <Settings className="h-4.5 w-4.5 text-slate-600" />
            <span className="font-bold text-slate-800">Advanced Deductions & Options</span>
          </div>
          <span className="text-slate-500 text-xs font-mono">
            {showAdvanced ? 'Hide Options ▲' : 'Expand Options ▼'}
          </span>
        </button>

        {showAdvanced && (
          <div className="p-4 bg-white space-y-4 animate-fade-in border-t border-slate-150">
            
            {/* Deduction Tabs Selector */}
            <div className="flex bg-slate-100 p-1 rounded-lg text-[10px] sm:text-xs">
              <button
                type="button"
                onClick={() => setActiveDeductionTab('pretax')}
                className={`flex-1 py-1 px-1 rounded-md font-bold transition-all ${
                  activeDeductionTab === 'pretax' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                Pre-Tax (401k/HSA)
              </button>
              <button
                type="button"
                onClick={() => setActiveDeductionTab('posttax')}
                className={`flex-1 py-1 px-1 rounded-md font-bold transition-all ${
                  activeDeductionTab === 'posttax' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                Post-Tax (Roth/Garnish)
              </button>
              <button
                type="button"
                onClick={() => setActiveDeductionTab('withholding')}
                className={`flex-1 py-1 px-1 rounded-md font-bold transition-all ${
                  activeDeductionTab === 'withholding' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                Withholding
              </button>
            </div>

            {/* TAB 1: Pre-Tax Deductions */}
            {activeDeductionTab === 'pretax' && (
              <div className="space-y-3 animate-fade-in text-xs">
                
                {/* 401k contribution */}
                <div className="space-y-1.5 border border-slate-100 p-3 rounded-xl bg-slate-50/50">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-605 flex items-center space-x-1">
                      <Award className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Traditional 401(k) / Retirement</span>
                    </span>
                    <span className="font-extrabold text-slate-800 font-mono">
                      {inputs.preTaxDeductions.retirement401kType === 'percent'
                        ? `${inputs.preTaxDeductions.retirement401k}%`
                        : `$${inputs.preTaxDeductions.retirement401k}`}
                    </span>
                  </div>
                  
                  <div className="flex gap-2 items-center mt-1">
                    <select
                      value={inputs.preTaxDeductions.retirement401kType}
                      onChange={(e) => handleFieldChange('pretax.retirement401kType', e.target.value as 'percent' | 'fixed')}
                      className="px-2 py-1.5 bg-white border border-slate-205 border-slate-200 rounded-lg text-slate-600 font-bold"
                    >
                      <option value="percent">% Wage</option>
                      <option value="fixed">$ Flat</option>
                    </select>
                    <div className="relative flex-1 flex items-center bg-white border border-slate-200 rounded-lg px-2 py-1.5">
                      <input
                        type="number"
                        min="0"
                        step={inputs.preTaxDeductions.retirement401kType === 'percent' ? '1' : '10'}
                        value={inputs.preTaxDeductions.retirement401k || ''}
                        onChange={(e) => handleFieldChange('pretax.retirement401k', Math.max(0, parseFloat(e.target.value) || 0))}
                        className="w-full bg-transparent border-none text-slate-850 text-slate-800 font-bold focus:outline-none font-mono text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Health Insurance premium */}
                <div className="space-y-1">
                  <label htmlFor="health-premium-input" className="block font-bold text-slate-505 text-slate-650">
                    Health Insurance Premium (per paycheck)
                  </label>
                  <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-mono">
                    <span className="text-slate-400 font-bold">$</span>
                    <input
                      id="health-premium-input"
                      type="number"
                      min="0"
                      value={inputs.preTaxDeductions.healthInsurance || ''}
                      onChange={(e) => handleFieldChange('pretax.healthInsurance', Math.max(0, parseFloat(e.target.value) || 0))}
                      className="w-full bg-transparent border-none text-slate-800 font-bold focus:outline-none text-xs ml-1"
                    />
                  </div>
                </div>

                {/* Other Pre-tax deductions */}
                <div className="space-y-1">
                  <label htmlFor="other-pretax-input" className="block font-bold text-slate-505 text-slate-650">
                    Other HSA / FSA Contributions (per paycheck)
                  </label>
                  <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-mono">
                    <span className="text-slate-400 font-bold">$</span>
                    <input
                      id="other-pretax-input"
                      type="number"
                      min="0"
                      value={inputs.preTaxDeductions.otherPreTax || ''}
                      onChange={(e) => handleFieldChange('pretax.otherPreTax', Math.max(0, parseFloat(e.target.value) || 0))}
                      className="w-full bg-transparent border-none text-slate-800 font-bold focus:outline-none text-xs ml-1"
                    />
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: Post-Tax Deductions */}
            {activeDeductionTab === 'posttax' && (
              <div className="space-y-3 animate-fade-in text-xs">
                
                {/* Roth 401k saving */}
                <div className="space-y-1.5 border border-slate-100 p-3 rounded-xl bg-slate-50/50">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-605 flex items-center space-x-1">
                      <Percent className="h-4 w-4 text-rose-500" />
                      <span>Roth 401(k) / After-Tax Savings</span>
                    </span>
                    <span className="font-extrabold text-slate-800 font-mono">
                      {inputs.postTaxDeductions.roth401kType === 'percent'
                        ? `${inputs.postTaxDeductions.roth401k}%`
                        : `$${inputs.postTaxDeductions.roth401k}`}
                    </span>
                  </div>

                  <div className="flex gap-2 items-center mt-1">
                    <select
                      value={inputs.postTaxDeductions.roth401kType}
                      onChange={(e) => handleFieldChange('posttax.roth401kType', e.target.value as 'percent' | 'fixed')}
                      className="px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-605 font-bold"
                    >
                      <option value="percent">% Wage</option>
                      <option value="fixed">$ Flat</option>
                    </select>
                    <div className="relative flex-1 flex items-center bg-white border border-slate-200 rounded-lg px-2 py-1.5">
                      <input
                        type="number"
                        min="0"
                        step={inputs.postTaxDeductions.roth401kType === 'percent' ? '1' : '10'}
                        value={inputs.postTaxDeductions.roth401k || ''}
                        onChange={(e) => handleFieldChange('posttax.roth401k', Math.max(0, parseFloat(e.target.value) || 0))}
                        className="w-full bg-transparent border-none text-slate-850 text-slate-800 font-bold focus:outline-none font-mono text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Wage Garnishments */}
                <div className="space-y-1">
                  <label htmlFor="garnishments-input" className="block font-bold text-slate-505 text-slate-650">
                    Wage Garnishments / Child Support (per paycheck)
                  </label>
                  <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-mono">
                    <span className="text-slate-400 font-bold">$</span>
                    <input
                      id="garnishments-input"
                      type="number"
                      min="0"
                      value={inputs.postTaxDeductions.garnishments || ''}
                      onChange={(e) => handleFieldChange('posttax.garnishments', Math.max(0, parseFloat(e.target.value) || 0))}
                      className="w-full bg-transparent border-none text-slate-800 font-bold focus:outline-none text-xs ml-1"
                    />
                  </div>
                </div>

                {/* Other standard deductions */}
                <div className="space-y-1">
                  <label htmlFor="other-posttax-input" className="block font-bold text-slate-505 text-slate-650">
                    Other Voluntary Deductions (per paycheck)
                  </label>
                  <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-mono font-sans font-medium text-xs">
                    <span className="text-slate-400 font-bold">$</span>
                    <input
                      id="other-posttax-input"
                      type="number"
                      min="0"
                      value={inputs.postTaxDeductions.otherPostTax || ''}
                      onChange={(e) => handleFieldChange('posttax.otherPostTax', Math.max(0, parseFloat(e.target.value) || 0))}
                      className="w-full bg-transparent border-none text-slate-800 font-bold focus:outline-none text-xs ml-1"
                    />
                  </div>
                </div>

              </div>
            )}

            {/* TAB 3: Additional withholding */}
            {activeDeductionTab === 'withholding' && (
              <div className="space-y-3 animate-fade-in text-xs">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-1">
                    <span className="font-bold text-slate-650 flex items-center space-x-1.5">
                      <ClipboardCheck className="h-4 w-4 text-blue-500" />
                      <span>Additional Tax Withholding</span>
                    </span>
                    <span className="font-bold text-slate-400 text-[10px] font-sans">Per period</span>
                  </div>
                  <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-mono">
                    <span className="text-slate-400 font-bold">$</span>
                    <input
                      type="number"
                      min="0"
                      value={inputs.additionalWithholding || ''}
                      onChange={(e) => handleFieldChange('additionalWithholding', Math.max(0, parseFloat(e.target.value) || 0))}
                      className="w-full bg-transparent border-none text-slate-800 font-bold focus:outline-none text-xs ml-1"
                    />
                  </div>
                  <p className="text-[10px] text-slate-450 leading-relaxed font-sans mt-1">
                    Apply an extra fixed withholding amount as advised by a qualified tax professional to lower tax balances or pre-empt pre-payment penalties at calendar-end.
                  </p>
                </div>
              </div>
            )}

          </div>
        )}
      </div>

      {/* Real-time Validation Notices and Warnings */}
      {(() => {
        let tempGrossAnnual = 0;
        if (inputs.grossPayType === 'salary') {
          tempGrossAnnual = inputs.annualSalary;
        } else {
          tempGrossAnnual = inputs.hourlyRate * inputs.hoursPerWeek * inputs.weeksPerYear;
        }

        let tempPeriods = 26;
        switch (inputs.payFrequency) {
          case 'weekly': tempPeriods = 52; break;
          case 'bi-weekly': tempPeriods = 26; break;
          case 'semi-monthly': tempPeriods = 24; break;
          case 'monthly': tempPeriods = 12; break;
          case 'annually': tempPeriods = 1; break;
        }

        const tempGrossPeriod = tempGrossAnnual / tempPeriods;

        let temp401kPeriod = inputs.preTaxDeductions.retirement401kType === 'percent'
          ? tempGrossPeriod * (inputs.preTaxDeductions.retirement401k / 100)
          : inputs.preTaxDeductions.retirement401k;
        const totalPrePeriod = temp401kPeriod + inputs.preTaxDeductions.healthInsurance + inputs.preTaxDeductions.otherPreTax;

        let tempPostRothPeriod = inputs.postTaxDeductions.roth401kType === 'percent'
          ? tempGrossPeriod * (inputs.postTaxDeductions.roth401k / 100)
          : inputs.postTaxDeductions.roth401k;
        const totalPostPeriod = tempPostRothPeriod + inputs.postTaxDeductions.garnishments + inputs.postTaxDeductions.otherPostTax;

        const totalDeductionsPerPeriod = totalPrePeriod + totalPostPeriod + inputs.additionalWithholding;
        const hasWithholdingOverGross = tempGrossPeriod > 0 && totalDeductionsPerPeriod > tempGrossPeriod;

        const isIncomeInvalid = tempGrossAnnual <= 0;
        const isStateInvalid = !inputs.stateId;

        return (
          <div className="space-y-2">
            {isIncomeInvalid && (
              <div className="bg-red-50 text-red-800 border border-red-200 rounded-xl p-3 text-xs font-medium font-sans">
                ⚠️ Enter a valid income amount.
              </div>
            )}
            {isStateInvalid && (
              <div className="bg-red-50 text-red-800 border border-red-200 rounded-xl p-3 text-xs font-medium font-sans">
                ⚠️ Choose a state to calculate your estimate.
              </div>
            )}
            {!isIncomeInvalid && !isStateInvalid && hasWithholdingOverGross && (
              <div className="bg-amber-50 text-amber-900 border border-amber-200 rounded-xl p-3 text-xs font-medium font-sans">
                ⚠️ Your deductions are higher than your gross pay. Please review your inputs.
              </div>
            )}
          </div>
        );
      })()}

      {/* Calculate Paycheck Button */}
      <button
        onClick={onCalculate}
        className="w-full flex items-center justify-center space-x-2 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition-all cursor-pointer text-xs sm:text-sm"
      >
        <span>Calculate Paycheck Details</span>
        <ArrowRight className="h-4 w-4" />
      </button>

    </div>
  );
}
