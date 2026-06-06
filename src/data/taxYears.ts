/**
 * Centralized Tax Year Configurations for LocalPaycheck.com
 * 
 * Sources & Traceability:
 * - IRS Revenue Procedure 2024-40 / 2025 Updates for Tax Inflation Adjustments (Standard Deductions & Federal Brackets)
 * - IRS Publication 15 (Circular E), Employer's Tax Guide
 * - IRS Topic No. 751 - Social Security and Medicare Coverage Limits
 * - Social Security Administration (SSA) Contribution and Benefit Base Annual Adjustments (e.g., $184,500 for tax year 2026)
 * 
 * Maintainers: Verify these data baselines annually to keep paycheck models aligned with estimates.
 */

export interface FicaConfig {
  socialSecurityRate: number;
  medicareRate: number;
  socialSecurityWageBase: number;
  additionalMedicareRate: number;
  additionalMedicareThresholds: {
    single: number;
    'married-joint': number;
    'married-separate': number;
    'head-household': number;
  };
}

export interface StandardDeductionConfig {
  single: number;
  'married-joint': number;
  'married-separate': number;
  'head-household': number;
}

export interface TaxBracket {
  rate: number;
  threshold: number; // progressive tax starts applying at this taxable income level
}

export interface FederalTaxConfig {
  modelType: 'simplified_estimate';
  brackets: {
    single: TaxBracket[];
    'married-joint': TaxBracket[];
    'married-separate': TaxBracket[];
    'head-household': TaxBracket[];
  };
}

export interface TaxYearData {
  fica: FicaConfig;
  standardDeductions: StandardDeductionConfig;
  federal: FederalTaxConfig;
  dependentCreditPerCapita: number;
}

export const CURRENT_TAX_YEAR = 2026;

export const taxYearsConfig: Record<number, TaxYearData> = {
  2026: {
    dependentCreditPerCapita: 2000, // Child Tax Credit / Dependent standard model
    fica: {
      socialSecurityRate: 0.062,      // 6.2% Employee share
      medicareRate: 0.0145,           // 1.45% Standard Employee share
      socialSecurityWageBase: 184500,  // SSA 2026 maximum cap limit
      additionalMedicareRate: 0.009,  // 0.9% additional surtax
      additionalMedicareThresholds: {
        single: 200000,
        'married-joint': 250000,
        'married-separate': 125000,
        'head-household': 200000
      }
    },
    standardDeductions: {
      single: 16100,
      'married-joint': 32200,
      'married-separate': 16100,
      'head-household': 24150
    },
    federal: {
      modelType: 'simplified_estimate',
      brackets: {
        single: [
          { rate: 0.10, threshold: 0 },
          { rate: 0.12, threshold: 11925 },
          { rate: 0.22, threshold: 48475 },
          { rate: 0.24, threshold: 103350 },
          { rate: 0.32, threshold: 197300 },
          { rate: 0.35, threshold: 250525 },
          { rate: 0.37, threshold: 626350 }
        ],
        'married-joint': [
          { rate: 0.10, threshold: 0 },
          { rate: 0.12, threshold: 23850 },
          { rate: 0.22, threshold: 96950 },
          { rate: 0.24, threshold: 206700 },
          { rate: 0.32, threshold: 394600 },
          { rate: 0.35, threshold: 501050 },
          { rate: 0.37, threshold: 1252700 }
        ],
        'married-separate': [
          { rate: 0.10, threshold: 0 },
          { rate: 0.12, threshold: 11925 },
          { rate: 0.22, threshold: 48475 },
          { rate: 0.24, threshold: 103350 },
          { rate: 0.32, threshold: 197300 },
          { rate: 0.35, threshold: 250525 },
          { rate: 0.37, threshold: 313175 }
        ],
        'head-household': [
          { rate: 0.10, threshold: 0 },
          { rate: 0.12, threshold: 17000 },
          { rate: 0.22, threshold: 64900 },
          { rate: 0.24, threshold: 103300 },
          { rate: 0.32, threshold: 197300 },
          { rate: 0.35, threshold: 250500 },
          { rate: 0.37, threshold: 626350 }
        ]
      }
    }
  }
};

export function getTaxYearData(year: number = CURRENT_TAX_YEAR): TaxYearData {
  // Graceful fallback if a requested year configuration is not defined
  return taxYearsConfig[year] || taxYearsConfig[CURRENT_TAX_YEAR];
}
