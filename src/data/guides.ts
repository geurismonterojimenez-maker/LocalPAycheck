/**
 * Programmatic SEO Guides Database for LocalPaycheck.com
 * Contains educational articles, category routing, related tools guides, and dynamic FAQs.
 */

export interface GuideSection {
  title: string;
  content: string;
}

export interface RelatedCalculator {
  label: string;
  href: string;
}

export interface GuideArticle {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: 'Paycheck Basics' | 'Tax Withholding' | 'Deductions' | 'Salary & Hourly' | 'State Taxes';
  updatedAt: string;
  readingTime: string;
  excerpt: string;
  relatedCalculators: RelatedCalculator[];
  sections: GuideSection[];
  faqItems: { question: string; answer: string }[];
}

export const guidesList: GuideArticle[] = [
  {
    slug: "gross-pay-vs-net-pay",
    title: "Gross Pay vs Net Pay: What’s the Difference?",
    seoTitle: "Gross Pay vs Net Pay – What’s the Difference?",
    seoDescription: "Learn the difference between gross pay and net pay, what deductions affect your paycheck, and how to estimate your take-home pay.",
    category: "Paycheck Basics",
    updatedAt: "2026",
    readingTime: "5 min read",
    excerpt: "Understand how gross income becomes take-home pay after taxes and deductions are taken out.",
    relatedCalculators: [
      { label: "General Paycheck Calculator", href: "/paycheck-calculator" },
      { label: "Paycheck Calculators by State", href: "/states" }
    ],
    sections: [
      {
        title: "The Definition of Gross Pay",
        content: "Gross pay is the total amount of money you earn before any deductions or taxes are withheld from your paycheck. If your contract states an annual salary of $60,000, your gross pay per year is $60,000. For hourly workers, gross pay is calculated by multiplying the hourly wage rate by the total hours worked in a given pay period, including any overtime premium wages."
      },
      {
        title: "The Definition of Net Pay",
        content: "Net pay is the actual cash amount you take home after all taxes and elected employer benefits have been taken out of your gross pay. It is the amount that is directly deposited into your bank account or written on your paper paycheck. In simple terms: Gross Pay minus Taxes and Deductions equals Net Pay."
      },
      {
        title: "Common Paycheck Deductions",
        content: "Several blocks of withholding chip away at your gross pay before it reaches your pocket. These include pre-tax deductions (like health insurance premiums or traditional 401k deposits), mandatory federal taxes (including federal income tax, Social Security, and Medicare), state income taxes (depending on where you reside), and post-tax deductions (such as Roth 401k contributions, union dues, or voluntary savings)."
      },
      {
        title: "An Illustrative Example",
        content: "Consider an employee earning a gross sum of $2,500 every bi-weekly pay period. In a typical scenario, their standard deductions might look like this: $150 for pre-tax health insurance, $250 for federal income tax, $155 for Social Security (6.2%), $36.25 for Medicare (1.45%), and perhaps $100 for state tax withholdings. This reduces the final check to roughly $1,808.75 in net take-home pay."
      }
    ],
    faqItems: [
      {
        question: "Is gross pay before or after taxes?",
        answer: "Gross pay is your total earned wage before any taxes, deductions, or retirement contributions are subtracted."
      },
      {
        question: "Why is my net pay lower than my gross pay?",
        answer: "Net pay is lower because it factors in federal, state, and payroll taxes, plus any health insurance, pension, or other company-sponsored benefit deductions."
      },
      {
        question: "How can I estimate my take-home pay?",
        answer: "You can easily estimate your net earnings by inputting your gross pay, filing status, state, and deductions into our free paycheck calculator at LocalPaycheck.com."
      }
    ]
  },
  {
    slug: "how-to-calculate-take-home-pay",
    title: "How to Calculate Take-Home Pay",
    seoTitle: "How to Calculate Take-Home Pay – Step-by-Step payroll guide",
    seoDescription: "A step-by-step workbook guide showing you how payroll calculators calculate your net take-home pay after federal, FICA, and state taxes.",
    category: "Paycheck Basics",
    updatedAt: "2026",
    readingTime: "6 min read",
    excerpt: "Learn the specific sequence of calculations required to translate gross earnings into disposable cash.",
    relatedCalculators: [
      { label: "Paycheck Calculator", href: "/paycheck-calculator" },
      { label: "California Paycheck Calculator", href: "/california/paycheck-calculator" },
      { label: "Texas Paycheck Calculator", href: "/texas/paycheck-calculator" }
    ],
    sections: [
      {
        title: "Step 1: Calculate Gross Pay for the Period",
        content: "If you are playing with an annual salary of $80,000 and receive semi-monthly paychecks (24 pay periods per year), your gross pay per period is $3,333.33. For hourly schedules, multiply hours worked by your hourly rate."
      },
      {
        title: "Step 2: Subtract Pre-Tax Deductions",
        content: "Subtract any qualified pre-tax payments from your gross wages. Items like traditional healthcare premiums, medical flex plans, traditional 401(k) or 403(b) retirement plans, and transit benefit accounts are typical examples of items removed in this step. This reduces your federal taxable income base."
      },
      {
        title: "Step 3: Account for Payroll Taxes (FICA)",
        content: "Determine your Social Security and Medicare taxes. The Social Security tax rate is typically an employee contribution of 6.2% on eligible wages (up to the annual 2026 cap of $184,500). Standard Medicare is 1.45% of total gross wages without an earnings cap. An additional 0.9% tax is applied for salaries exceeding $200,000 for single filers."
      },
      {
        title: "Step 4: Compute Federal and State Income Withholding",
        content: "Federal withholding is calculated based on progressive tax brackets using your filing status adjustments. State income taxes are then calculated utilizing state-specific flat or progressive rules, usually after subtracting standard state deduction credits."
      }
    ],
    faqItems: [
      {
        question: "How is your payroll tax calculated?",
        answer: "In most cases, payroll taxes consist of FICA deductions (6.2% for Social Security and 1.45% for Medicare) calculated straight from your gross paycheck wages."
      },
      {
        question: "What is the fastest way to compute take-home pay?",
        answer: "Instead of running manual bracket calculations, using a robust, automated digital tool like LocalPaycheck.com lets you instantly model dozens of tax cases."
      },
      {
        question: "How do dependents affect tax withholdings?",
        answer: "Declaring dependents lowers your calculated federal income tax withholding, which usually raises your final period-by-period net paycheck amount."
      }
    ]
  },
  {
    slug: "weekly-vs-biweekly-pay",
    title: "Weekly vs Biweekly Pay: What’s the Difference?",
    seoTitle: "Weekly vs Biweekly Pay – Cash Flow and Tax Comparisons",
    seoDescription: "An in-depth breakdown of weekly vs biweekly payroll schedules, cash flow effects, and how pay frequencies shape your paycheck stubs.",
    category: "Salary & Hourly",
    updatedAt: "2026",
    readingTime: "5 min read",
    excerpt: "Compare 52 weekly paychecks versus 26 biweekly paychecks per year and discover how pay cycles affect household budget plans.",
    relatedCalculators: [
      { label: "General Paycheck Calculator", href: "/paycheck-calculator" },
      { label: "Hourly Paycheck Calculator", href: "/states" }
    ],
    sections: [
      {
        title: "The Weekly Option (52 Paychecks Per Year)",
        content: "Under a weekly pay schedule, you receive a paycheck every single week on a specific day, translating to 52 checks per year. This frequency is common in trades, construction, retail, and manufacturing. It provides very high liquidity, helping workers manage daily cash flow with immediate consistency."
      },
      {
        title: "The Biweekly Option (26 Paychecks Per Year)",
        content: "Under a biweekly structure, you are paid every other week, resulting in 26 checks annually. This means you will receive two paychecks per month for ten months of the year, and three paychecks during the remaining two months. Because of its administrative simplicity, it is the most common payroll model in the U.S."
      },
      {
        title: "How Frequency Changes Your Individual Taxes",
        content: "A common concern is whether getting paid more frequently causes you to pay more in federal and state taxes. The answer is no. Your overall tax liability is determined by your total annual taxable income, not by how many pieces that income is divided into. While the individual withholdings are scaled down for weekly paychecks, the cumulative tax paid remains equivalent."
      },
      {
        title: "Comparing Cash Flow Dynamics",
        content: "Weekly schedules simplify budgeting because of their predictable cadence. Bi-weekly pay structure is fantastic for automatic billing cycles and allows for 'three-paycheck months' where you can allocate extra funds directly to savings, debt payment, or vacation expenses."
      }
    ],
    faqItems: [
      {
        question: "Is weekly pay better than biweekly pay?",
        answer: "Weekly pay is usually preferred by workers needing consistent short-term liquidity, whereas biweekly schedules ease long-term monthly rent or mortgage budgeting."
      },
      {
        question: "How many biweekly pay periods are in a year?",
        answer: "There are typically 26 biweekly pay cycles in a standard calendar year, compared to 52 weekly pay cycles."
      },
      {
        question: "Does pay frequency change my annual salary?",
        answer: "No. Your gross annual salary remains the same regardless of pay frequency; the total is just distributed across more or fewer individual checks."
      }
    ]
  },
  {
    slug: "salary-vs-hourly-pay",
    title: "Salary vs Hourly Pay: Which One Is Better?",
    seoTitle: "Salary vs Hourly Pay – Pros, Cons, and Payroll Rules",
    seoDescription: "Examine the practical trade-offs of salary vs hourly pay models, overtime rules, health benefits, and payroll stability options.",
    category: "Salary & Hourly",
    updatedAt: "2026",
    readingTime: "6 min read",
    excerpt: "Evaluate financial security versus hourly flexibility and investigate how overtime guidelines can increase your annual earnings.",
    relatedCalculators: [
      { label: "Paycheck Calculator", href: "/paycheck-calculator" },
      { label: "All State Calculators", href: "/states" }
    ],
    sections: [
      {
        title: "The Mechanics of Hourly Earnings",
        content: "Hourly employees are paid for the precise amount of time they devote to their work. If they log 35 hours, they are paid for 35 hours. The primary legal advantage of hourly pay is the mandatory eligibility for overtime compensation under the Fair Labor Standards Act (FLSA), requiring time-and-a-half (1.5x) payment for work hours exceeding 40 in a single week."
      },
      {
        title: "The Stability of Salary Compensation",
        content: "Salaried employees receive a fixed amount of gross compensation annually, which is divided evenly among scheduled pay periods. This fixed rate ensures highly predictable cash flow, making it much easier to plan housing costs and household bills. Salaried positions also frequently come with premium healthcare, paid time off (PTO), and company retirement matches."
      },
      {
        title: "Key Overhead Differences: Exempt vs Non-Exempt",
        content: "Most salaried positions are classified as 'exempt' from overtime pay rules, meaning you do not receive extra financial compensation if you work 45 or 50 hours in a given week. Hourly positions are almost always 'non-exempt', giving you direct protection and compensation for every additional minute of work."
      },
      {
        title: "Which One Should You Choose?",
        content: "An hourly arrangement is ideal for those who value flexible schedules or work environments where overtime is abundant. A salaried role is highly recommended for individuals looking for income stability, premium corporate perks, and a regular career progression."
      }
    ],
    faqItems: [
      {
        question: "Is a salary always better than hourly pay?",
        answer: "Not necessarily. Salaried roles provide steady, predictable income and better benefits, but hourly workers can earn significantly more by taking advantage of overtime pay."
      },
      {
        question: "How do you turn a salary into an hourly rate?",
        answer: "A standard rule of thumb is to divide your annual salary by 2,000 (assuming 40 hours per week for 50 weeks) to find your equivalent hourly wage rate."
      },
      {
        question: "Can salaried workers get overtime?",
        answer: "Typically, only non-exempt salaried employees earning under specific federal salary thresholds are eligible for overtime compensation."
      }
    ]
  },
  {
    slug: "paycheck-deductions-explained",
    title: "Paycheck Deductions Explained",
    seoTitle: "Standard Paycheck Deductions – Understanding Withholdings",
    seoDescription: "A comprehensive guide explaining pre-tax, post-tax, and voluntary paycheck deductions that affect your net pay.",
    category: "Deductions",
    updatedAt: "2026",
    readingTime: "5 min read",
    excerpt: "Learn what standard deductions look like on a typical pay stub and how they impact your taxable income and net pay.",
    relatedCalculators: [
      { label: "General Paycheck Calculator", href: "/paycheck-calculator" },
      { label: "California Paycheck Calculator", href: "/california/paycheck-calculator" }
    ],
    sections: [
      {
        title: "The Hierarchy of Paycheck Deductions",
        content: "Understanding how deductions are taken out of your paycheck is key to optimizing your take-home pay. Not all subtractions are processed at the same stage of the payroll cycle. Employer systems process pre-tax deductions first, followed by mandatory government taxes, and finally post-tax voluntary selections."
      },
      {
        title: "What are Pre-Tax Deductions?",
        content: "Pre-tax deductions are contributions made to employee benefits before income taxes are calculated. Traditional 401(k) accounts, traditional Health Savings Accounts (HSA), dental or vision insurance premiums, and flexible medical spending accounts (FSA) are typical items. This lowers your taxable income, saving you money on taxes."
      },
      {
        title: "What are Post-Tax Deductions?",
        content: "Post-tax deductions are taken out of your paycheck after federal, state, and payroll taxes have been deducted. The most common example is a Roth 401(k) retirement contribution, which does not provide an immediate tax benefit, but allows for tax-free growth and withdrawals in retirement."
      },
      {
        title: "Statutory Deductions and Garnishments",
        content: "Sometimes, employees face involuntary payroll withholdings, such as court-ordered child support, tax levies, or creditor garnishments. These are legally mandated deductions that employers are required to process by law."
      }
    ],
    faqItems: [
      {
        question: "What is the most common paycheck deduction?",
        answer: "Besides federal taxes, premium health insurance contributions and retirement plans are the most common additions to a standard stub."
      },
      {
        question: "Does health insurance reduce payroll taxes?",
        answer: "In most cases, yes. Qualified health insurance plans are deducted pre-tax and are also exempt from FICA taxes, saving you up to 7.65% in additional payroll taxes."
      },
      {
        question: "What is the difference between a deduction and a tax?",
        answer: "Deductions are often opt-in selections that fund personal benefits, whereas taxes are mandatory payments collected by government agencies."
      }
    ]
  },
  {
    slug: "federal-payroll-taxes-explained",
    title: "Federal Payroll Taxes Explained",
    seoTitle: "Federal Payroll Taxes Explained – Social Security & Medicare 2026",
    seoDescription: "Understand FICA payroll taxes, standard rates, Social Security limits, and the Medicare surcharge for high earners in 2026.",
    category: "Tax Withholding",
    updatedAt: "2026",
    readingTime: "5 min read",
    excerpt: "Demystify FICA withholdings and explore how federal payroll taxes fund social safety net programs.",
    relatedCalculators: [
      { label: "Federal Paycheck Calculator", href: "/paycheck-calculator" },
      { label: "New York Paycheck Calculator", href: "/new-york/paycheck-calculator" }
    ],
    sections: [
      {
        title: "What are Payroll Taxes (FICA)?",
        content: "Federal payroll taxes are established under the Federal Insurance Contributions Act (FICA). They are mandatory withholdings that fund Social Security and Medicare programs in the United States, keeping critical retirement and healthcare benefits moving."
      },
      {
        title: "The Split Rate Structure",
        content: "The total FICA tax rate is 15.3%, which is shared equally between the employer and the employee. As an employee, you are responsible for paying 7.65% from your paycheck, while your employer pays the matching 7.65% on your behalf behind the scenes."
      },
      {
        title: "Social Security Limit in 2026",
        content: "The Social Security portion of the FICA tax is set at 6.2% of your gross wages, but is capped by an annual wage base limit. For the 2026 tax year, the Social Security wage base cap is set to $184,500. Once your annual earnings exceed this cap, the 6.2% withholding is suspended for the rest of the year."
      },
      {
        title: "Medicare and High-Income Surcharges",
        content: "The standard Medicare portion is 1.45% and has no wage cap. However, an additional 0.9% Medicare surcharge applies to wages exceeding $200,000 for single filers, raising the total Medicare rate on those high earnings to 2.35%."
      }
    ],
    faqItems: [
      {
        question: "Are FICA taxes the same as income taxes?",
        answer: "No. Income taxes are progressive and fund general federal expenses, while FICA payroll taxes are flat charges that specifically fund Social Security and Medicare programs."
      },
      {
        question: "What is the Social Security wage limit for 2026?",
        answer: "Under 2026 rules, the Social Security wage base limit is $184,500. Earnings above this amount are not subject to the 6.2% withholding."
      },
      {
        question: "Do self-employed workers pay higher payroll taxes?",
        answer: "Yes. Self-employed individuals must pay both the employer and employee portions, resulting in a 15.3% Self-Employment Tax."
      }
    ]
  },
  {
    slug: "why-paycheck-changes-by-state",
    title: "Why Your Paycheck Changes by State",
    seoTitle: "Why Your Paycheck Changes by State – State Income Tax comparison",
    seoDescription: "Discover how different state income tax brackets, standard deductions, and local municipal taxes can alter your final take-home pay.",
    category: "State Taxes",
    updatedAt: "2026",
    readingTime: "5 min read",
    excerpt: "Learn how moving across state borders can alter your net pay due to distinct state and local tax laws.",
    relatedCalculators: [
      { label: "Texas Paycheck Calculator", href: "/texas/paycheck-calculator" },
      { label: "New York Paycheck Calculator", href: "/new-york/paycheck-calculator" },
      { label: "Florida Paycheck Calculator", href: "/florida/paycheck-calculator" }
    ],
    sections: [
      {
        title: "The Impact of State Income Taxes",
        content: "Your physical location plays a major role in determining your final take-home pay. While federal income tax brackets and FICA payroll rates are uniform across the nation, state income taxes vary widely, with each state setting its own rates, brackets, and rules."
      },
      {
        title: "Progresive vs. Flat Rate State Systems",
        content: "States generally use one of three main tax models. Progressive states (like California and New York) tax higher income tiers at progressively higher rates. Flat rate states (like Illinois and Colorado) apply a single rate to all taxable income, while nine states levy no state income tax at all on standard paycheck wages."
      },
      {
        title: "States with No Income Tax",
        content: "Alaska, Florida, Nevada, South Dakota, Tennessee, Texas, Washington, and Wyoming have no state wage tax withholding. New Hampshire also has no tax on paycheck wages. Living in these states can boost your take-home pay, although they may have higher sales or property taxes to fund local services."
      },
      {
        title: "The Role of Local and County Taxes",
        content: "Beyond state-level taxes, several jurisdictions allow local counties or school districts to levy their own income tax. For instance, workers in New York City, Philadelphia, or various cities throughout Ohio and Indiana will see an additional local withholding taken out of their paychecks."
      }
    ],
    faqItems: [
      {
        question: "Which states have no individual income tax?",
        answer: "There are nine states with no individual wage withholding, including Alaska, Florida, Nevada, South Dakota, Tennessee, Texas, Washington, Wyoming, and New Hampshire."
      },
      {
        question: "Does my employer withhold taxes based on where I live or where I work?",
        answer: "Generally, taxes are withheld based on the state where you physically work, though some states have reciprocal agreements that allow you to tax based on residency."
      },
      {
        question: "Why do some states have higher tax bases?",
        answer: "To fund local schools, roads, and services, states without income tax usually rely on higher sales taxes, property taxes, or tourism revenues."
      }
    ]
  },
  {
    slug: "how-to-read-your-pay-stub",
    title: "How to Read Your Pay Stub",
    seoTitle: "How to Read Your Pay Stub – Reading Payroll Lines",
    seoDescription: "Examine the practical layout of standard paycheck stubs, understand mysterious letter codes, and reconcile your pre-tax and net wages.",
    category: "Paycheck Basics",
    updatedAt: "2026",
    readingTime: "5 min read",
    excerpt: "Learn the meaning of acronyms like YTD, FICA, and pre-tax withholdings on your paycheck stub.",
    relatedCalculators: [
      { label: "General Paycheck Calculator", href: "/paycheck-calculator" },
      { label: "Paycheck Calculators by State", href: "/states" }
    ],
    sections: [
      {
        title: "The Anatomy of a Pay Stub",
        content: "When you receive your paycheck, it usually comes with an descriptive summary sheet known as a pay stub. This sheet contains important information about your pay period, hours worked, tax withholdings, and voluntary benefit deductions."
      },
      {
        title: "What is Year-to-Date (YTD)?",
        content: "The abbreviation YTD stands for 'Year-to-Date'. It represents the cumulative amount of money you have earned, or that has been withheld for taxes, since January 1st of the current calendar year. This is highly useful for checking that your withholdings are on track."
      },
      {
        title: "Mysterious Acronyms and Codes Explained",
        content: "Standard pay stubs can be full of confusing abbreviations. For example: FED WITH or FIT represents Federal Income Tax, FICA OASDI refers to Social Security, FICA Med represents Medicare, SDI shows State Disability contributions, and PRE-TAX covers pre-tax health or retirement contributions."
      },
      {
        title: "How to Spot and Flag Discrepancies",
        content: "It is a good habit to review your pay stub regularly. Make sure that your hourly rate or base salary is correct, your hours worked match your schedule, and your selected deductions (like health insurance or retirement savings) are being applied properly."
      }
    ],
    faqItems: [
      {
        question: "What should I check if my paycheck looks wrong?",
        answer: "First, verify your gross wages, check your hours worked against your timesheet, and confirm that your deductions match your elected benefits."
      },
      {
        question: "What is FIT on a paycheck stubs?",
        answer: "FIT stands for Federal Income Tax, which is the federal tax withholding calculated based on your annual earnings and filing status."
      },
      {
        question: "What is SDI?",
        answer: "SDI stands for State Disability Insurance, a mandatory payroll tax in states like California used to fund short-term disability programs."
      }
    ]
  }
];

/**
 * Custom hook styles or helper to get article by slug
 */
export function getGuideArticleBySlug(slug: string): GuideArticle | undefined {
  return guidesList.find(g => g.slug === slug);
}
