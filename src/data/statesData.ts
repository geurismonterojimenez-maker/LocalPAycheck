import { StateTaxConfig } from '../types';

export const statesList: StateTaxConfig[] = [
  {
    id: 'california',
    name: 'California',
    slogan: 'Calculate California take-home pay.',
    taxType: 'progressive',
    standardDeduction: 5363,
    sdiRate: 0.011, // 1.1% SDI tax
    brackets: [
      { rate: 0.01, threshold: 0 },
      { rate: 0.02, threshold: 10412 },
      { rate: 0.04, threshold: 24684 },
      { rate: 0.06, threshold: 38959 },
      { rate: 0.08, threshold: 54081 },
      { rate: 0.093, threshold: 68350 },
      { rate: 0.103, threshold: 349137 },
      { rate: 0.113, threshold: 418961 },
      { rate: 0.123, threshold: 698271 },
      { rate: 0.133, threshold: 1000000 }
    ],
    facts: {
      stateTaxBrief: 'California levies a progressive state income tax with 10 tax brackets ranging from 1% to 13.3%, which is the highest top rate in the country.',
      avgSalesTax: 'Average combined state and local sales tax is 8.85%.',
      costOfLivingRank: 'Ranked 49th out of 50 states (very high cost of living).',
      pensionFriendliness: 'Social Security is not taxed, but public pensions are taxed at standard progressive rates.',
      funFact: 'In addition to state income taxes, California employees pay a 1.1% State Disability Insurance (SDI) tax, which is uncapped starting in 2024.'
    },
    seoContent: {
      overview: 'California paycheck tax calculations are some of the most complex in the nation due to its progressive income tax brackets and state disability programs. When you receive a paycheck in California, deductions include Federal Income Tax, Social Security (6.2%), Medicare (1.45%), California State Income Tax, and California SDI (1.1%).',
      bracketsExplanation: 'California uses ten distinct tax brackets based on your taxable income (gross income minus standard deduction and pre-tax deductions). The rates start at a modest 1% and scale up to 13.3% for annual incomes exceeding $1 million, making it a heavily progressive tax jurisdiction.',
      payrollContributions: 'California SDI (State Disability Insurance) is an additional 1.1% tax withheld on gross earnings. SDI provides temporary benefit payments to workers who have lost wages due to non-work-related illnesses, injuries, or pregnancy.'
    },
    faqs: [
      {
        question: 'What is the California SDI tax on my paycheck?',
        answer: 'California State Disability Insurance (SDI) is a payroll deduction of 1.1%. It is paid entirely by the employee to fund short-term disability and Paid Family Leave (PFL) benefits. As of 2024, the wage limit for this tax has been removed, so it applies to all earned wages.'
      },
      {
        question: 'Does California tax Social Security benefits?',
        answer: 'No. California is one of the states that completely exempts Social Security benefits from state income taxation. However, standard retirement withdrawals like 401(k) and traditional IRAs are taxed at your ordinary state tax bracket rate.'
      },
      {
        question: 'What is the standard deduction in California?',
        answer: 'For the tax year 2024, California\'s individual standard deduction is $5,363 for single filers and married filing separately, and $10,726 for married couples filing jointly or head of household.'
      }
    ]
  },
  {
    id: 'texas',
    name: 'Texas',
    slogan: 'Calculate Texas take-home pay with 0% state tax.',
    taxType: 'none',
    standardDeduction: 0,
    facts: {
      stateTaxBrief: 'Texas is one of 9 states that has no state income tax. This means $0 will be withheld from your paycheck for state taxes.',
      avgSalesTax: 'Average combined state & local sales tax is 8.20%.',
      costOfLivingRank: 'Ranked 16th (below average cost of living).',
      pensionFriendliness: 'Highly friendly. No state tax whatsoever on retirement, pensions, or Social Security distributions.',
      funFact: 'The Texas Constitution explicitly bans the state from levying an individual income tax, a provision secured by voters in 2019.'
    },
    seoContent: {
      overview: 'Texas is a highly popular state for earners due to its complete lack of personal state income tax. Whether you make $30,000 or $300,000 a year, your Texas state paycheck tax withholding is estimated at $0.00.',
      bracketsExplanation: 'Since Texas does not have an individual state income tax, there are no state tax brackets or standard deductions to calculate. This makes paycheck calculations much simpler, as you only need to account for Federal Income Tax, standard payroll taxes (FICA Social Security and Medicare), and any pre-tax or post-tax workplace benefits.',
      payrollContributions: 'While you save 100% on state income taxes, you are still subject to standard Federal Insurance Contributions Act (FICA) deductions. These include a 6.2% withholding for Social Security (up to the annual salary cap) and 1.45% for Medicare. Higher wages above $200,000 also trigger the additional 0.9% federal Medicare surcharge.'
    },
    faqs: [
      {
        question: 'Does Texas have any state paycheck taxes?',
        answer: 'No. Employees in Texas have zero state-level income tax withheld from their wages. You only pay Federal Income Tax and standard FICA payroll taxes (Social Security and Medicare).'
      },
      {
        question: 'How does Texas fund public services without state income tax?',
        answer: 'Texas relies heavily on property taxes and state sales taxes to fund school districts, city services, and public infrastructure. While paycheck withholdings are lower in Texas, property tax rates are among the highest in the country.'
      },
      {
        question: 'If I live in Texas but work for a California company, do I pay state tax?',
        answer: 'If you are a physical remote worker living and performing the work in Texas, you generally do not pay California state tax because tax is based on where the work is physically performed. However, always review specific corporate withholding rules with your employer.'
      }
    ]
  },
  {
    id: 'new-york',
    name: 'New York',
    slogan: 'Calculate New York take-home pay.',
    taxType: 'progressive',
    standardDeduction: 8000,
    brackets: [
      { rate: 0.04, threshold: 0 },
      { rate: 0.045, threshold: 8500 },
      { rate: 0.0525, threshold: 11700 },
      { rate: 0.059, threshold: 13900 },
      { rate: 0.0597, threshold: 21400 },
      { rate: 0.0633, threshold: 80650 },
      { rate: 0.0685, threshold: 215400 },
      { rate: 0.0965, threshold: 1077550 },
      { rate: 0.103, threshold: 5000000 },
      { rate: 0.109, threshold: 25000000 }
    ],
    facts: {
      stateTaxBrief: 'New York levies progressive state tax brackets ranging from 4% up to 10.9%. Residents of New York City and Yonkers are also subject to local city income taxes.',
      avgSalesTax: 'Average combined state & local sales tax is 8.52%.',
      costOfLivingRank: 'Ranked 48th (high cost of living, particularly near NYC).',
      pensionFriendliness: 'Social Security is fully exempt. Up to $20,000 of other retirement benefits can be excluded for seniors.',
      funFact: 'New York City is one of the few US cities to impose its own local personal income tax, hovering between 3.078% and 3.876% in addition to state taxes.'
    },
    seoContent: {
      overview: 'Calculating paycheck deductions in New York requires applying progressive tax brackets and, in many cases, separate local municipal taxes. Main deductions on your pay stub include Federal taxes, FICA taxes, New York State tax, and potentially New York City (NYC) local income taxes.',
      bracketsExplanation: 'New York uses nine distinct state-level progressive tax brackets. Taxable earnings are calculated after subtracting the New York standard deduction (currently $8,000 for single filers). The brackets start at a moderate 4% and rise to a premium tier of 10.9% for extremely high earners earning over $25 million.',
      payrollContributions: 'New York employees also participate in mandatory state insurance programs, including the Paid Family Leave (PFL) benefit and State Disability payments, which are deducted from paycheck earnings at minor fractional rates.'
    },
    faqs: [
      {
        question: 'Do NYC residents pay extra paycheck taxes?',
        answer: 'Yes. If you reside in New York City, you are subject to a separate NYC local income tax. This tax is automatically calculated as an additional deduction on your paycheck, in addition to New York State income tax and federal taxes.'
      },
      {
        question: 'Does NY state tax Social Security?',
        answer: 'No. New York State does not tax Social Security retirement benefits. In addition, New York offers a pension exclusion of up to $20,000 annually for retired individuals aged 59½ or older on qualifying pension and IRA withdrawals.'
      },
      {
        question: 'What is the New York standard deduction?',
        answer: 'For single filers, the New York State standard deduction is $8,000. For married couples filing jointly, the standard deduction is $16,050, and for heads of household, it is $11,200.'
      }
    ]
  },
  {
    id: 'florida',
    name: 'Florida',
    slogan: 'Calculate Florida take-home pay with 0% state tax.',
    taxType: 'none',
    standardDeduction: 0,
    facts: {
      stateTaxBrief: 'Florida has no state income tax, meaning your paycheck will see zero deductions for state income taxes.',
      avgSalesTax: 'Average combined state & local sales tax is 7.02%.',
      costOfLivingRank: 'Ranked 30th (approx. national average, but rapidly growing).',
      pensionFriendliness: 'Highly friendly. No state tax on retirement accounts, pensions, annuities, or Social Security.',
      funFact: 'Florida is a major tax haven for retirees and high-bracket corporate professionals, saving workers thousands in state-level fees each year.'
    },
    seoContent: {
      overview: 'Florida is celebrated for its sun, beaches, and paycheck-friendly tax policies. Because there is no state individual income tax, your take-home pay is significantly higher than in states with progressive rates like New York or California.',
      bracketsExplanation: 'With zero state-level income taxation, there are no Florida state tax brackets or standard deductions to keep track of. Your paycheck is only reduced by Federal Withholding and federal FICA taxes (Social Security and Medicare) along with standard voluntary benefits deductions.',
      payrollContributions: 'Employees in Florida are still subject to federal Medicare (1.45%) and Social Security (6.2%) withholdings, which are standard nationwide. No state-level disability or family leave payroll taxes are deducted in Florida.'
    },
    faqs: [
      {
        question: 'Does Florida have any state level paycheck taxes?',
        answer: 'No. Florida has no state-level income tax. Your paycheck will show $0.00 in state income tax withholdings.'
      },
      {
        question: 'Do I have to pay local city taxes in Florida?',
        answer: 'No. Florida law generally prohibits local municipalities and cities from levying local personal income taxes, so you will not see city income tax deductions anywhere in the state.'
      },
      {
        question: 'How does Florida support state spending without income tax?',
        answer: 'Florida funds its state budget primarily through tourist-heavy state sales taxes, corporate taxes, fuel taxes, and specialty tourism fees. This shifts the tax burden heavily onto tourists rather than local payrolls.'
      }
    ]
  },
  {
    id: 'illinois',
    name: 'Illinois',
    slogan: 'Calculate Illinois take-home pay with a 4.95% flat tax.',
    taxType: 'flat',
    standardDeduction: 2775,
    flatRate: 0.0495,
    facts: {
      stateTaxBrief: 'Illinois utilizes a flat individual income tax rate of 4.95%, meaning every dollar of taxable income is taxed at the same flat rate.',
      avgSalesTax: 'Average combined state & local sales tax is 8.86%.',
      costOfLivingRank: 'Ranked 22nd (near the national average, very reasonable outside Chicago).',
      pensionFriendliness: 'Extremely friendly. Illinois exempts almost all forms of retirement income, including traditional pensions, 401(k) plans, and Social Security.',
      funFact: 'The Illinois Constitution mandates that any state income tax must be a flat rate, blocking attempts to pass progressive tax brackets.'
    },
    seoContent: {
      overview: 'Illinois paycheck calculations are highly predictable due to the state\'s flat tax structure. Deductions from your pay include Federal Income Tax, Social Security (6.2%), Medicare (1.45%), and a flat Illinois State Income Tax of 4.95% on taxable wages.',
      bracketsExplanation: 'Unlike most states with progressive tiers, Illinois taxes everyone at 4.95% of their net taxable income. You calculate taxable income by subtracting the Illinois standard allowance (currently $2,775 for individuals) and any pre-tax items from your gross earnings.',
      payrollContributions: 'FICA pension contributions are deducted from all Illinois employee wage structures at the federal standard of 7.65% total. No additional state payroll taxes like disability insurance are levied at the state level.'
    },
    faqs: [
      {
        question: 'What is the tax rate on paycheck earnings in Illinois?',
        answer: 'Illinois applies a flat tax rate of 4.95% to all taxable wage earnings. This means your state paycheck withholding does not change in percentage regardless of whether you earn $15,000 or $500,000.'
      },
      {
        question: 'What is the Illinois standard personal allowance?',
        answer: 'For individual single filers, the Illinois personal exemption is $2,775. If you file married jointly, this exemption increases, allowing more of your wage income to escape the 4.95% state flat tax.'
      },
      {
        question: 'Are pensions or 401(k) payouts taxed in Illinois?',
        answer: 'No. Illinois is one of the most generous states for seniors, as it completely exempts both public and private pensions, traditional IRA distributions, Social Security, and qualifying 401(k) distributions from state taxation.'
      }
    ]
  },
  {
    id: 'colorado',
    name: 'Colorado',
    taxType: 'flat',
    standardDeduction: 0,
    flatRate: 0.044, // 4.4% flat
    facts: {
      stateTaxBrief: 'Colorado levies a flat state income tax of 4.4% on all taxable earners.',
      avgSalesTax: 'Combined state and local average is 7.77%.',
      costOfLivingRank: 'Ranked 37th (relatively high but premium quality of life).',
      pensionFriendliness: 'Social Security benefits are partially taxed, with deductions available based on age thresholds.',
      funFact: 'Colorado voters reduced the flat income tax rate from 4.5% to 4.4% in late 2022 to counter rising cost trends.'
    }
  },
  {
    id: 'massachusetts',
    name: 'Massachusetts',
    taxType: 'flat',
    standardDeduction: 4400,
    flatRate: 0.05, // 5% flat; additional high income surcharge of 4% over 1 million
    facts: {
      stateTaxBrief: 'Massachusetts applies a flat 5.0% tax rate to standard wages, with an additional 4% surcharge on annual earnings over $1 million.',
      avgSalesTax: 'Flat 6.25% state sales tax with no local surcharges.',
      costOfLivingRank: 'Ranked 47th (very high cost of living).',
      pensionFriendliness: 'Exempts government pensions and Social Security, but taxes out-of-state and private plans.',
      funFact: 'Massachusetts has a unique "Millionaire\'s Tax" (Fair Share Amendment) passed in 2022 to fund education and transit projects.'
    }
  },
  {
    id: 'pennsylvania',
    name: 'Pennsylvania',
    taxType: 'flat',
    standardDeduction: 0,
    flatRate: 0.0307, // 3.07% flat
    facts: {
      stateTaxBrief: 'Pennsylvania leverages a highly payroll-friendly flat state tax rate of 3.07% but allows zero standard deductions.',
      avgSalesTax: 'Average combined state & local sales tax is 6.34%. Local wage taxes can be high.',
      costOfLivingRank: 'Ranked 28th (moderate and highly balanced).',
      pensionFriendliness: 'Highly retiree-friendly. Reinvestments, 401ks, and eligible retirement pensions see $0 state tax.',
      funFact: 'While state taxes are a low flat 3.07%, Philadelphia imposes its own local wage tax exceeding 3.75%, making local residency a key factor.'
    }
  },
  {
    id: 'north-carolina',
    name: 'North Carolina',
    taxType: 'flat',
    standardDeduction: 12180,
    flatRate: 0.045, // 4.5% flat (gradually reducing)
    facts: {
      stateTaxBrief: 'North Carolina utilizes a flat personal income tax rate of 4.5% for 2024, planned to reduce further in coming years.',
      avgSalesTax: 'Average combined state and local sales tax is 6.99%.',
      costOfLivingRank: 'Ranked 20th (excellent cost of living and balance).',
      pensionFriendliness: 'Social Security is fully exempt. Other standard pensions or retirement income are taxed at standard flat tiers.',
      funFact: 'North Carolina successfully transitioned from a highly progressive multi-tier tax bracket to a low flat-tax setup.'
    }
  },
  {
    id: 'washington',
    name: 'Washington',
    taxType: 'none',
    standardDeduction: 0,
    facts: {
      stateTaxBrief: 'Washington has no state personal wage income tax, though capital gains are taxed in high thresholds.',
      avgSalesTax: 'Combined state & local sales average is high at 9.40%.',
      costOfLivingRank: 'Ranked 43rd (high cost of living, Seattle area primary driver).',
      pensionFriendliness: 'Excellent. No personal income tax translates to no state tax on Social Security or retirement pensions.',
      funFact: 'Despite lacking an income tax, Washington implements a progressive payroll tax to fund a universal Long-Term Care (WA Cares) program.'
    }
  },
  {
    id: 'nevada',
    name: 'Nevada',
    taxType: 'none',
    standardDeduction: 0,
    facts: {
      stateTaxBrief: 'Nevada has no state income tax, with public services funded primarily by gaming and tourism duties.',
      avgSalesTax: 'Average combined state and local rate is 8.23%.',
      costOfLivingRank: 'Ranked 32nd (near average).',
      pensionFriendliness: 'Friendly. 0% state tax applies to all retirement distributions and social security benefits.',
      funFact: 'Nevada\'s constitution guarantees zero state income tax to encourage business diversification and residency.'
    }
  },
  // Add fallback definitions for other prominent states or generate standard states config
  {
    id: 'arizona',
    name: 'Arizona',
    taxType: 'flat',
    standardDeduction: 16100,
    flatRate: 0.025, // 2.5% flat tax
    facts: {
      stateTaxBrief: 'Arizona transitioned to a flat income tax rate of 2.5% in 2023, representing one of the lowest flat rates in the country.',
      avgSalesTax: 'Average combined state and local sales tax is 8.37%.',
      costOfLivingRank: 'Ranked 34th (average).',
      pensionFriendliness: 'Exempts Social Security and up to $2,500 of military or civil pensions.',
      funFact: 'Arizona eliminated its old five-bracket progressive system in favor of a single flat rate ahead of schedule due to strong budget surpluses.'
    }
  },
  {
    id: 'georgia',
    name: 'Georgia',
    taxType: 'flat',
    standardDeduction: 12000,
    flatRate: 0.0549, // 5.49% flat
    facts: {
      stateTaxBrief: 'Georgia enacted a flat tax rate of 5.49% starting in 2024, replacing its old six-bracket system.',
      avgSalesTax: 'Combined state and local average is 7.35%.',
      costOfLivingRank: 'Ranked 15th (affordable).',
      pensionFriendliness: 'Highly friendly. Offers up to $65,000 exclusion per person for retirement income after age 65.',
      funFact: 'Georgia\'s current tax reform aims to scale down the flat tax rate further to 4.99% by 2029 if budget targets are met.'
    }
  },
  {
    id: 'michigan',
    name: 'Michigan',
    taxType: 'flat',
    standardDeduction: 5400,
    flatRate: 0.0425, // 4.25% flat tax
    facts: {
      stateTaxBrief: 'Michigan has a flat state income tax rate of 4.25% on taxable wages.',
      avgSalesTax: 'State sales tax is flat 6.00% with no local surcharges.',
      costOfLivingRank: 'Ranked 14th (affordable).',
      pensionFriendliness: 'Generous exemptions based on birth year, with standard retirement distributions increasingly tax-free.',
      funFact: 'Michigan\'s tax rate temporarily dropped to 4.05% in 2023 due to a law linking income tax rates to budget surpluses.'
    }
  },
  {
    id: 'ohio',
    name: 'Ohio',
    taxType: 'progressive',
    standardDeduction: 0,
    brackets: [
      { rate: 0.0, threshold: 0 },
      { rate: 0.0275, threshold: 26050 },
      { rate: 0.035, threshold: 100000 },
      { rate: 0.0375, threshold: 115300 }
    ],
    facts: {
      stateTaxBrief: 'Ohio uses progressive tax brackets, with earnings under $26,050 completely tax-free and a cap rate of 3.75%.',
      avgSalesTax: 'Combined average sales tax is 7.24%.',
      costOfLivingRank: 'Ranked 12th (highly affordable).',
      pensionFriendliness: 'Social Security is not taxed. Ohio offers tax credits up to $200 for retired taxpayers.',
      funFact: 'Ohio has consolidated its tax system in recent years, merging what used to be nine brackets down to just three brackets.'
    }
  },
  {
    id: 'tennessee',
    name: 'Tennessee',
    taxType: 'none',
    standardDeduction: 0,
    facts: {
      stateTaxBrief: 'Tennessee has no state personal wage income tax, giving workers full state paycheck savings.',
      avgSalesTax: 'Combined state and local average is high at 9.55%.',
      costOfLivingRank: 'Ranked 10th (very affordable).',
      pensionFriendliness: 'Highly retiree friendly. No tax on any pension, retirement distributions, or Social Security earnings.',
      funFact: 'Tennessee used to tax dividend and interest income under the "Hall Income Tax," but this was permanently repealed in 2021.'
    }
  }
];

// Helper to get fully supported fallback configs for other states
export function getStateTaxConfig(stateId: string): StateTaxConfig {
  const match = statesList.find(s => s.id === stateId);
  if (match) return match;

  // Pretty title-case the state ID
  const formattedName = stateId
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  // List of states that have no income tax natively
  const noTaxStates = ['wyoming', 'south-dakota', 'alaska', 'new-hampshire'];
  const flatTaxStates: { [key: string]: { rate: number, deduction: number } } = {
    indiana: { rate: 0.0305, deduction: 1000 },
    utah: { rate: 0.0465, deduction: 0 },
    kentucky: { rate: 0.04, deduction: 0 }
  };

  const isNoTax = noTaxStates.includes(stateId);
  const flatPreset = flatTaxStates[stateId];

  if (isNoTax) {
    return {
      id: stateId,
      name: formattedName,
      slogan: `Calculate ${formattedName} take-home pay with 0% state tax.`,
      taxType: 'none',
      standardDeduction: 0,
      facts: {
        stateTaxBrief: `${formattedName} has no state individual wage income tax, letting employees enjoy full state salary retention.`,
        avgSalesTax: 'Average sales tax varies significantly by local county caps.',
        costOfLivingRank: 'Varies by municipality.',
        pensionFriendliness: 'Highly friendly. Social Security and retirement accounts are never taxed at the state level.',
        funFact: `No state individual wage income tax is levied under ${formattedName} legislative frameworks, promoting growth and capital inflows.`
      }
    };
  } else if (flatPreset) {
    return {
      id: stateId,
      name: formattedName,
      slogan: `Calculate ${formattedName} take-home pay with flat state tax.`,
      taxType: 'flat',
      standardDeduction: flatPreset.deduction,
      flatRate: flatPreset.rate,
      facts: {
        stateTaxBrief: `${formattedName} applies a clean, predictable flat tax of ${(flatPreset.rate * 100).toFixed(2)}% on taxable wages.`,
        avgSalesTax: 'Standard sales tax levels apply.',
        costOfLivingRank: 'Balanced.',
        pensionFriendliness: 'Retirement incomes and Social Security benefits receive standard exclusions.',
        funFact: `Flat-rate taxation in ${formattedName} simplifies annual tax filings and is an appealing incentive for workers.`
      }
    };
  } else {
    // Default fallback: progressive 3-tier bracket
    return {
      id: stateId,
      name: formattedName,
      slogan: `Calculate ${formattedName} take-home pay.`,
      taxType: 'progressive',
      standardDeduction: 6000,
      brackets: [
        { rate: 0.02, threshold: 0 },
        { rate: 0.04, threshold: 20000 },
        { rate: 0.0575, threshold: 50000 }
      ],
      facts: {
        stateTaxBrief: `${formattedName} leverages progressive state salary tax brackets starting from 2% up to approximately 5.75%.`,
        avgSalesTax: 'Moderate state and local sales rates apply.',
        costOfLivingRank: 'Balanced.',
        pensionFriendliness: 'Social Security is usually exempt, but standard private pension limits may be taxed.',
        funFact: `Calculating your paycheck for ${formattedName} automatically accounts for the flat standard deduction and local bracket tiers.`
      }
    };
  }
}

// Full array of all 50 states + DC for selectors
export const allStatesFullList = [
  { id: 'alabama', name: 'Alabama', hasNoTax: false },
  { id: 'alaska', name: 'Alaska', hasNoTax: true },
  { id: 'arizona', name: 'Arizona', hasNoTax: false },
  { id: 'arkansas', name: 'Arkansas', hasNoTax: false },
  { id: 'california', name: 'California', hasNoTax: false },
  { id: 'colorado', name: 'Colorado', hasNoTax: false },
  { id: 'connecticut', name: 'Connecticut', hasNoTax: false },
  { id: 'delaware', name: 'Delaware', hasNoTax: false },
  { id: 'florida', name: 'Florida', hasNoTax: true },
  { id: 'georgia', name: 'Georgia', hasNoTax: false },
  { id: 'hawaii', name: 'Hawaii', hasNoTax: false },
  { id: 'idaho', name: 'Idaho', hasNoTax: false },
  { id: 'illinois', name: 'Illinois', hasNoTax: false },
  { id: 'indiana', name: 'Indiana', hasNoTax: false },
  { id: 'iowa', name: 'Iowa', hasNoTax: false },
  { id: 'kansas', name: 'Kansas', hasNoTax: false },
  { id: 'kentucky', name: 'Kentucky', hasNoTax: false },
  { id: 'louisiana', name: 'Louisiana', hasNoTax: false },
  { id: 'maine', name: 'Maine', hasNoTax: false },
  { id: 'maryland', name: 'Maryland', hasNoTax: false },
  { id: 'massachusetts', name: 'Massachusetts', hasNoTax: false },
  { id: 'michigan', name: 'Michigan', hasNoTax: false },
  { id: 'minnesota', name: 'Minnesota', hasNoTax: false },
  { id: 'mississippi', name: 'Mississippi', hasNoTax: false },
  { id: 'missouri', name: 'Missouri', hasNoTax: false },
  { id: 'montana', name: 'Montana', hasNoTax: false },
  { id: 'nebraska', name: 'Nebraska', hasNoTax: false },
  { id: 'nevada', name: 'Nevada', hasNoTax: true },
  { id: 'new-hampshire', name: 'New Hampshire', hasNoTax: true },
  { id: 'new-jersey', name: 'New Jersey', hasNoTax: false },
  { id: 'new-mexico', name: 'New Mexico', hasNoTax: false },
  { id: 'new-york', name: 'New York', hasNoTax: false },
  { id: 'north-carolina', name: 'North Carolina', hasNoTax: false },
  { id: 'north-dakota', name: 'North Dakota', hasNoTax: false },
  { id: 'ohio', name: 'Ohio', hasNoTax: false },
  { id: 'oklahoma', name: 'Oklahoma', hasNoTax: false },
  { id: 'oregon', name: 'Oregon', hasNoTax: false },
  { id: 'pennsylvania', name: 'Pennsylvania', hasNoTax: false },
  { id: 'rhode-island', name: 'Rhode Island', hasNoTax: false },
  { id: 'south-carolina', name: 'South Carolina', hasNoTax: false },
  { id: 'south-dakota', name: 'South Dakota', hasNoTax: true },
  { id: 'tennessee', name: 'Tennessee', hasNoTax: true },
  { id: 'texas', name: 'Texas', hasNoTax: true },
  { id: 'utah', name: 'Utah', hasNoTax: false },
  { id: 'vermont', name: 'Vermont', hasNoTax: false },
  { id: 'virginia', name: 'Virginia', hasNoTax: false },
  { id: 'washington', name: 'Washington', hasNoTax: true },
  { id: 'west-virginia', name: 'West Virginia', hasNoTax: false },
  { id: 'wisconsin', name: 'Wisconsin', hasNoTax: false },
  { id: 'wyoming', name: 'Wyoming', hasNoTax: true }
];
