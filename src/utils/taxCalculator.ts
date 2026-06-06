import { CalculatorInputs, CalculationResult, StateTaxConfig } from '../types';
import { getStateTaxConfig, statesList } from '../data/statesData';
import { CURRENT_TAX_YEAR, getTaxYearData } from '../data/taxYears';

// Resolve 2026 defaults dynamically to remain backward-compatible and fully integrated
const defaultTaxYearData = getTaxYearData(CURRENT_TAX_YEAR);
export const SOCIAL_SECURITY_RATE = defaultTaxYearData.fica.socialSecurityRate;
export const MEDICARE_RATE = defaultTaxYearData.fica.medicareRate;
export const SOCIAL_SECURITY_WAGE_BASE = defaultTaxYearData.fica.socialSecurityWageBase;

// General function to compute progressive tax
function computeProgressiveTax(taxableIncome: number, brackets: { rate: number; threshold: number }[]): number {
  if (taxableIncome <= 0 || isNaN(taxableIncome)) return 0;

  let tax = 0;
  for (let i = 0; i < brackets.length; i++) {
    const currentBracket = brackets[i];
    const nextBracket = brackets[i + 1];
    const threshold = currentBracket.threshold;
    const rate = currentBracket.rate;

    const taxableAmountInThisBracket = nextBracket
      ? Math.max(0, Math.min(taxableIncome, nextBracket.threshold) - threshold)
      : Math.max(0, taxableIncome - threshold);

    tax += taxableAmountInThisBracket * rate;
  }
  return tax;
}

export function calculatePaycheck(inputs: CalculatorInputs, taxYear: number = CURRENT_TAX_YEAR): CalculationResult {
  // Load specialized configuration for the selected tax year (defaults to 2026)
  const taxYearData = getTaxYearData(taxYear);
  const { fica, standardDeductions, federal: federalTaxConfig, dependentCreditPerCapita } = taxYearData;

  // Validate and sanitize inputs to prevent NaN or negative calculations
  const stateId = inputs.stateId || 'california';
  const stateConfig = getStateTaxConfig(stateId);
  
  // Check if state has highly detailed configurations (exists in our curated statesList)
  // Or is a well-known 0% / flat preset.
  // Otherwise warn the user that estimates are limited for this state.
  const isCustomState = statesList.some(s => s.id === stateId);
  const isExcludedState = ['wyoming', 'south-dakota', 'alaska', 'new-hampshire', 'indiana', 'utah', 'kentucky'].includes(stateId);
  const stateTaxEstimateLimited = !isCustomState && !isExcludedState;

  // Validate gross pay type & numbers to avoid NaN, Infinity or negative results
  const grossPayType = inputs.grossPayType || 'salary';
  const annualSalary = Math.max(0, Number(inputs.annualSalary) || 0);
  const hourlyRate = Math.max(0, Number(inputs.hourlyRate) || 0);
  const hoursPerWeek = Math.max(0, Math.min(168, Number(inputs.hoursPerWeek) || 0));
  const weeksPerYear = Math.max(0, Math.min(52, Number(inputs.weeksPerYear) || 52));
  
  // 1. Calculate Gross Annual Sales
  let grossPayAnnual = 0;
  if (grossPayType === 'salary') {
    grossPayAnnual = annualSalary;
  } else {
    grossPayAnnual = hourlyRate * hoursPerWeek * weeksPerYear;
  }

  // 2. Identify periods per year (Weekly: 52, Biweekly: 26, Semimonthly: 24, Monthly: 12, Annually: 1)
  let periodsPerYear = 26; // default bi-weekly
  const payFrequency = inputs.payFrequency || 'bi-weekly';
  switch (payFrequency) {
    case 'weekly':
      periodsPerYear = 52;
      break;
    case 'bi-weekly':
      periodsPerYear = 26;
      break;
    case 'semi-monthly':
      periodsPerYear = 24;
      break;
    case 'monthly':
      periodsPerYear = 12;
      break;
    case 'annually':
      periodsPerYear = 1;
      break;
    default:
      periodsPerYear = 26;
  }

  const grossPayPeriod = grossPayAnnual / periodsPerYear;

  // 3. Pre-tax deductions calculations (per period)
  // Validate sub-deduction objects gracefully
  const preTax401kVal = Math.max(0, Number(inputs.preTaxDeductions?.retirement401k) || 0);
  const preTax401kType = inputs.preTaxDeductions?.retirement401kType || 'percent';
  const preTaxHealthVal = Math.max(0, Number(inputs.preTaxDeductions?.healthInsurance) || 0);
  const preTaxOtherVal = Math.max(0, Number(inputs.preTaxDeductions?.otherPreTax) || 0);

  let pre401kPeriod = 0;
  if (preTax401kType === 'percent') {
    pre401kPeriod = grossPayPeriod * (preTax401kVal / 100);
  } else {
    pre401kPeriod = preTax401kVal;
  }
  // Clamp to avoid exceeding gross pay
  pre401kPeriod = Math.min(pre401kPeriod, grossPayPeriod);

  const healthPeriod = Math.min(preTaxHealthVal, Math.max(0, grossPayPeriod - pre401kPeriod));
  const otherPrePeriod = Math.min(preTaxOtherVal, Math.max(0, grossPayPeriod - pre401kPeriod - healthPeriod));

  const preTaxDeductionsPeriod = pre401kPeriod + healthPeriod + otherPrePeriod;
  const preTaxDeductionsAnnual = preTaxDeductionsPeriod * periodsPerYear;

  // 4. Calculate Taxable Income for Federal vs State vs FICA
  // Retirement 401(k) does NOT reduce standard FICA tax, only income taxes.
  // Health insurance premiums are FICA-exempt.
  const ficaTaxableAnnual = Math.max(0, grossPayAnnual - ((healthPeriod + otherPrePeriod) * periodsPerYear));

  // Determine standard deductions
  const filingStatus = inputs.filingStatus || 'single';
  const federalStandardDeduction = standardDeductions[filingStatus] || standardDeductions.single;
  
  // This is a simplified federal withholding estimate, not an official IRS calculation.
  const taxableFederalAnnual = Math.max(0, grossPayAnnual - preTaxDeductionsAnnual - federalStandardDeduction);

  const stateStandardDeduction = stateConfig.standardDeduction || 0;
  const taxableStateAnnual = Math.max(0, grossPayAnnual - preTaxDeductionsAnnual - stateStandardDeduction);

  // 5. Calculate FICA Taxes (Employee Share)
  // Social Security: employee rate up to annual wage base cap
  const socialSecurityAnnual = fica.socialSecurityRate * Math.min(ficaTaxableAnnual, fica.socialSecurityWageBase);
  const socialSecurityPeriod = socialSecurityAnnual / periodsPerYear;

  // Standard Medicare: employee rate (uncapped)
  const standardMedicareAnnual = fica.medicareRate * ficaTaxableAnnual;
  
  // Surtax Medicare (Additional Medicare Tax): +additional rate over thresholds
  const medicareSurchargeThreshold = fica.additionalMedicareThresholds[filingStatus] || fica.additionalMedicareThresholds.single;
  const excessMedicareWages = Math.max(0, ficaTaxableAnnual - medicareSurchargeThreshold);
  const medicareSurchargeAnnual = excessMedicareWages * fica.additionalMedicareRate;

  const medicareAnnual = standardMedicareAnnual + medicareSurchargeAnnual;
  const medicarePeriod = medicareAnnual / periodsPerYear;

  // 6. Calculate Federal Income Tax (with dependent child credits)
  const federalBracketsGroup = federalTaxConfig.brackets[filingStatus] || federalTaxConfig.brackets.single;
  const federalTaxAnnualRaw = computeProgressiveTax(taxableFederalAnnual, federalBracketsGroup);

  // Subtraction: Dependent Credits (typical child credit from config per qualification)
  const dependents = Math.max(0, Number(inputs.dependents) || 0);
  const dependentCreditAnnual = dependents * dependentCreditPerCapita;
  const federalTaxAnnual = Math.max(0, federalTaxAnnualRaw - dependentCreditAnnual);
  const federalTaxPeriod = federalTaxAnnual / periodsPerYear;
  const dependentCreditPeriod = dependentCreditAnnual / periodsPerYear;

  // 7. Calculate State Income Tax
  let stateTaxAnnual = 0;
  if (stateConfig.taxType === 'none') {
    stateTaxAnnual = 0;
  } else if (stateConfig.taxType === 'flat') {
    stateTaxAnnual = taxableStateAnnual * (stateConfig.flatRate || 0);
  } else if (stateConfig.taxType === 'progressive' && stateConfig.brackets) {
    stateTaxAnnual = computeProgressiveTax(taxableStateAnnual, stateConfig.brackets);
  }
  const stateTaxPeriod = stateTaxAnnual / periodsPerYear;

  // California state disability (SDI): 1.1% uncapped
  let sdiPeriod = 0;
  let sdiAnnual = 0;
  if (stateConfig.id === 'california') {
    sdiAnnual = grossPayAnnual * 0.011;
    sdiPeriod = grossPayPeriod * 0.011;
  }

  // 8. Work validation post-tax deductions (Roth 401(k), garnishments, voluntary deductions)
  const currentPostTaxCap = grossPayPeriod - preTaxDeductionsPeriod - federalTaxPeriod - stateTaxPeriod - socialSecurityPeriod - medicarePeriod - sdiPeriod;
  const safePostTaxCap = Math.max(0, currentPostTaxCap);

  const postRothVal = Math.max(0, Number(inputs.postTaxDeductions?.roth401k) || 0);
  const postRothType = inputs.postTaxDeductions?.roth401kType || 'percent';
  const postGarnishVal = Math.max(0, Number(inputs.postTaxDeductions?.garnishments) || 0);
  const postOtherVal = Math.max(0, Number(inputs.postTaxDeductions?.otherPostTax) || 0);

  let rothCheckPeriod = 0;
  if (postRothType === 'percent') {
    rothCheckPeriod = grossPayPeriod * (postRothVal / 100);
  } else {
    rothCheckPeriod = postRothVal;
  }
  rothCheckPeriod = Math.min(rothCheckPeriod, safePostTaxCap);

  const garnishmentsPeriod = Math.min(postGarnishVal, Math.max(0, safePostTaxCap - rothCheckPeriod));
  const otherPostPeriod = Math.min(postOtherVal, Math.max(0, safePostTaxCap - rothCheckPeriod - garnishmentsPeriod));

  const postTaxDeductionsPeriod = rothCheckPeriod + garnishmentsPeriod + otherPostPeriod;
  const postTaxDeductionsAnnual = postTaxDeductionsPeriod * periodsPerYear;

  const additionalWithholdingVal = Math.max(0, Number(inputs.additionalWithholding) || 0);
  const additionalWithholding = Math.min(additionalWithholdingVal, Math.max(0, safePostTaxCap - postTaxDeductionsPeriod));

  // 9. Compute Net Take-home Pay
  const netPayPeriod = Math.max(
    0,
    grossPayPeriod -
      federalTaxPeriod -
      stateTaxPeriod -
      socialSecurityPeriod -
      medicarePeriod -
      sdiPeriod -
      preTaxDeductionsPeriod -
      postTaxDeductionsPeriod -
      additionalWithholding
  );
  const netPayAnnual = netPayPeriod * periodsPerYear;

  // Effective Tax Rate computation (Total taxes / Gross Pay)
  // Additional withholding functions as part of estimated withholding taxes
  const totalTaxAnnual = federalTaxAnnual + stateTaxAnnual + socialSecurityAnnual + medicareAnnual + sdiAnnual + (additionalWithholding * periodsPerYear);
  const effectiveTaxRate = grossPayAnnual > 0 ? totalTaxAnnual / grossPayAnnual : 0;

  // Breakdown percentages for visual indicators and gauges
  const totalTaxesAnnual = federalTaxAnnual + stateTaxAnnual + socialSecurityAnnual + medicareAnnual + sdiAnnual;
  const totalTaxesPerPeriod = totalTaxesAnnual / periodsPerYear;

  const fedPerc = grossPayAnnual > 0 ? (federalTaxAnnual / grossPayAnnual) * 100 : 0;
  const statePerc = grossPayAnnual > 0 ? ((stateTaxAnnual + sdiAnnual) / grossPayAnnual) * 100 : 0;
  const ficaPercVal = grossPayAnnual > 0 ? ((socialSecurityAnnual + medicareAnnual) / grossPayAnnual) * 100 : 0;
  const dedPerc = grossPayAnnual > 0 ? ((preTaxDeductionsAnnual + postTaxDeductionsAnnual + (additionalWithholding * periodsPerYear)) / grossPayAnnual) * 100 : 0;
  const netPerc = grossPayAnnual > 0 ? (netPayAnnual / grossPayAnnual) * 105 : 0; // Clamped visually
  
  const totalPercentSum = fedPerc + statePerc + ficaPercVal + dedPerc + (netPayAnnual > 0 ? (netPayAnnual / grossPayAnnual) * 100 : 0);
  const actualNetPerc = grossPayAnnual > 0 ? (netPayAnnual / grossPayAnnual) * 100 : 0;

  return {
    grossPayPeriod,
    grossPayAnnual,
    federalTaxPeriod,
    federalTaxAnnual,
    stateTaxPeriod,
    stateTaxAnnual,
    socialSecurityPeriod,
    socialSecurityAnnual,
    medicarePeriod,
    medicareAnnual,
    sdiPeriod,
    sdiAnnual,
    preTaxDeductionsPeriod,
    preTaxDeductionsAnnual,
    postTaxDeductionsPeriod,
    postTaxDeductionsAnnual,
    dependentCreditPeriod,
    dependentCreditAnnual,
    netPayPeriod,
    netPayAnnual,
    effectiveTaxRate,
    taxableFederalAnnual,
    taxableStateAnnual,

    // Compliance audits extended bindings
    grossAnnual: grossPayAnnual,
    grossPerPeriod: grossPayPeriod,
    taxableIncomeEstimate: taxableFederalAnnual,
    federalTaxPerPeriod: federalTaxPeriod,
    stateTaxPerPeriod: stateTaxPeriod,
    socialSecurityPerPeriod: socialSecurityPeriod,
    medicarePerPeriod: medicarePeriod,
    preTaxDeductionsPerPeriod: preTaxDeductionsPeriod,
    postTaxDeductionsPerPeriod: postTaxDeductionsPeriod,
    additionalWithholdingAnnual: additionalWithholding * periodsPerYear,
    additionalWithholdingPerPeriod: additionalWithholding,
    totalTaxesAnnual,
    totalTaxesPerPeriod,
    netAnnual: netPayAnnual,
    netPerPeriod: netPayPeriod,
    stateTaxEstimateLimited,
    breakdownPercentages: {
      fedPerc,
      statePerc,
      ficaPerc: ficaPercVal,
      dedPerc,
      netPerc: actualNetPerc
    }
  };
}
