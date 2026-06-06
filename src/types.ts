export interface StateTaxConfig {
  id: string;
  name: string;
  slogan?: string;
  taxType: 'progressive' | 'flat' | 'none';
  standardDeduction: number;
  flatRate?: number; // for flat tax states (decimal, e.g. 0.0495 for IL)
  brackets?: { rate: number; threshold: number }[]; // progressive brackets
  sdiRate?: number; // e.g. 0.011 for CA
  facts: {
    stateTaxBrief: string;
    avgSalesTax: string;
    costOfLivingRank: string;
    pensionFriendliness: string;
    funFact: string;
  };
  seoContent?: {
    overview: string;
    bracketsExplanation: string;
    payrollContributions: string;
  };
  faqs?: { question: string; answer: string }[];
}

export type PayFrequency = 'weekly' | 'bi-weekly' | 'semi-monthly' | 'monthly' | 'annually';

export type GrossPayType = 'salary' | 'hourly';

export type FilingStatus = 'single' | 'married-joint' | 'married-separate' | 'head-household';

export interface CalculatorInputs {
  grossPayType: GrossPayType;
  annualSalary: number;
  hourlyRate: number;
  hoursPerWeek: number;
  weeksPerYear: number;
  payFrequency: PayFrequency;
  filingStatus: FilingStatus;
  stateId: string;
  dependents: number;
  preTaxDeductions: {
    retirement401k: number; // percentage or fixed amount
    retirement401kType: 'percent' | 'fixed';
    healthInsurance: number;
    otherPreTax: number;
  };
  postTaxDeductions: {
    roth401k: number;
    roth401kType: 'percent' | 'fixed';
    garnishments: number;
    otherPostTax: number;
  };
  additionalWithholding: number;
}

export interface CalculationResult {
  grossPayPeriod: number; // gross pay for the specific period
  grossPayAnnual: number;
  federalTaxPeriod: number;
  federalTaxAnnual: number;
  stateTaxPeriod: number;
  stateTaxAnnual: number;
  socialSecurityPeriod: number;
  socialSecurityAnnual: number;
  medicarePeriod: number;
  medicareAnnual: number;
  sdiPeriod: number;
  sdiAnnual: number;
  preTaxDeductionsPeriod: number;
  preTaxDeductionsAnnual: number;
  postTaxDeductionsPeriod: number;
  postTaxDeductionsAnnual: number;
  dependentCreditPeriod: number;
  dependentCreditAnnual: number;
  netPayPeriod: number;
  netPayAnnual: number;
  effectiveTaxRate: number; // percentage (decimal, e.g., 0.22)
  taxableFederalAnnual: number;
  taxableStateAnnual: number;

  // Audit extended fields for 100% compliance with new schema requirements
  grossAnnual: number;
  grossPerPeriod: number;
  taxableIncomeEstimate: number;
  federalTaxPerPeriod: number;
  stateTaxPerPeriod: number;
  socialSecurityPerPeriod: number;
  medicarePerPeriod: number;
  preTaxDeductionsPerPeriod: number;
  postTaxDeductionsPerPeriod: number;
  additionalWithholdingAnnual: number;
  additionalWithholdingPerPeriod: number;
  totalTaxesAnnual: number;
  totalTaxesPerPeriod: number;
  netAnnual: number;
  netPerPeriod: number;
  stateTaxEstimateLimited?: boolean;
  breakdownPercentages: {
    fedPerc: number;
    statePerc: number;
    ficaPerc: number;
    dedPerc: number;
    netPerc: number;
  };
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: 'Tax Basics' | 'Deductions' | 'Retirement' | 'State Tax Guide';
  readTime: string;
  date: string;
  content: string; // HTML or Markdown
}
