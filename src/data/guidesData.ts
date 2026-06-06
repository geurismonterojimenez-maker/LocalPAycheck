import { Article } from '../types';

export const guidesList: Article[] = [
  {
    id: 'understanding-your-paycheck',
    title: 'Understanding Your Paycheck: What is Net Pay vs. Gross Pay?',
    excerpt: 'Demystify your pay stub. Learn the critical differences between your gross salary and your actual take-home paycheck.',
    category: 'Tax Basics',
    readTime: '4 min read',
    date: 'June 5, 2026',
    content: `
      <h2>The Core Conflict: Gross Income vs. Net Take-Home Pay</h2>
      <p>When you sign an employment contract, the dollar figure you see is your <strong>Gross Pay</strong>. This is your total compensation before any taxes, union dues, or voluntary deductions are withheld.</p>
      <p>Your <strong>Net Pay</strong> (commonly known as your "take-home pay") is the actual money deposited into your bank account or written on your paycheck. This is your capital after all mandatory taxes and elected deductions have been subtracted.</p>

      <h3>How Gross Pay is Translated to Net Pay</h3>
      <p>The journey from your gross salary to your physical pay is a structured deduction cycle comprising three main phases:</p>
      <ol>
        <li><strong>Pre-tax Deductions:</strong> Items like 401(k) contributions, Health Savings Accounts (HSA), or employer-sponsored dental insurance plans are deducted first. These are advantageous because they subtract directly from your tax basis, lowering your overall income tax burden.</li>
        <li><strong>Mandatory Tax Withholding:</strong> This is where Uncle Sam and your local state government claim their portions. This includes Federal Income Tax, state-level income tax (where applicable), and FICA payroll taxes (Social Security and Medicare).</li>
        <li><strong>Post-tax Deductions:</strong> These are voluntary or legally mandatory subtractions applied after your taxes are calculated. Examples include Roth 401(k) allocations, court-ordered wage garnishments, or standard club fees.</li>
      </ol>

      <blockquote>
        <strong>Pro-tip:</strong> Want to maximize your take-home pay? Carefully analyzing your pre-tax withholdings can save you thousands in taxes each year, making your money work harder for you.
      </blockquote>

      <h3>Summary Checklist for Your Pay Stub</h3>
      <ul>
        <li><strong>Gross Wages:</strong> Check that hours and rates align with your schedule.</li>
        <li><strong>FICA Social Security:</strong> Set to 6.2% of your gross earnings up to the annual limit.</li>
        <li><strong>FICA Medicare:</strong> Set to 1.45% of your gross earnings (0.9% additional over $200k).</li>
        <li><strong>Federal Withholding:</strong> Based on the filing answers on your W-4 Form.</li>
        <li><strong>Net Pay:</strong> The final line. This should closely align with your bank direct deposit amount.</li>
      </ul>
    `
  },
  {
    id: 'pre-tax-deductions-explained',
    title: 'How Pre-Tax Deductions Lower Your Taxable Income',
    excerpt: 'Learn why pre-tax benefits are a secret weapon to reducing your IRS liability while securing healthcare and retirement.',
    category: 'Deductions',
    readTime: '6 min read',
    date: 'May 28, 2026',
    content: `
      <h2>The Mathematics of Pre-Tax Deductions</h2>
      <p>Pre-tax deductions are elected benefits that are subtracted from your gross wages before taxes are calculated. This means your taxable income is smaller, resulting in less federal and state withholding.</p>

      <h3>The Pre-Tax Advantage in Action</h3>
      <p>Let\'s look at an illustrative example to understand how this reduces your tax liability:</p>
      <ul>
        <li><strong>Scenario A (No Pre-Tax Deductions):</strong> You earn $2,000 gross per pay period. The federal government taxes the entire $2,000, leaving you with roughly $1,500 after taxes. If you want to save for retirement or pay for health insurance, you must pay for it out of that remaining $1,500.</li>
        <li><strong>Scenario B (With Pre-Tax Deductions):</strong> You earn $2,000 gross but allocate $200 pre-tax into your 401(k) and $100 for health premiums. Your taxable income drops to $1,700 ($2,000 - $300). The IRS only taxes the $1,700 base. This reduces your taxes by dozens of dollars while funding your personal benefits!</li>
      </ul>

      <h3>Common Pre-Tax Work Benefits</h3>
      <table>
        <thead>
          <tr>
            <th>Deduction Type</th>
            <th>Primary Benefit</th>
            <th>Annual Cap (2024)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Traditional 401(k) / 403(b)</td>
            <td>Builds retirement wealth completely tax-free until retirement age.</td>
            <td>$23,000 ($30,500 if over age 50)</td>
          </tr>
          <tr>
            <td>Health Savings Account (HSA)</td>
            <td>Triple-tax-advantaged account for health costs (tax-deductible deposits, growth, and withdrawals).</td>
            <td>$4,150 (Individual) / $8,300 (Family)</td>
          </tr>
          <tr>
            <td>Flexible Spending Account (FSA)</td>
            <td>Pre-tax account for outpatient medical or child care expenses. Use-it-or-lose-it annually.</td>
            <td>$3,200</td>
          </tr>
        </tbody>
      </table>

      <h3>Beware: Not All Taxes Are Exempt</h3>
      <p>While 401(k) contributions reduce your Federal and State Income Tax base, they do <strong>not</strong> reduce your FICA Social Security and Medicare tax base. FICA contributions are still calculated using your total gross wages prior to 401(k) subtractions. Health insurance premiums and HSA allocations, however, are typically exempt from FICA as well as income taxes, making them doubly efficient!</p>
    `
  },
  {
    id: 'fica-taxes-demystified',
    title: 'FICA Taxes Explained: Social Security and Medicare',
    excerpt: 'Why do Social Security and Medicare grab a slice of your earnings? Explore FICA rates, maximum wage bases, and limits.',
    category: 'Tax Basics',
    readTime: '5 min read',
    date: 'April 14, 2026',
    content: `
      <h2>What is FICA?</h2>
      <p>FICA stands for the <strong>Federal Insurance Contributions Act</strong>. It is a mandatory federal payroll tax that funds two critical social safety net programs in the United States: Social Security (Old-Age, Survivors, and Disability Insurance) and Medicare (National Health Insurance).</p>

      <h3>Split Between Employer and Employee</h3>
      <p>FICA is unique because it is shared 50/50 between the employer and the employee. The total tax is 15.3% of wages, so your paycheck is docked <strong>7.65%</strong>, and your employer pays the matching 7.65% behind the scenes.</p>

      <h3>Anatomy of the 7.65% FICA Deductions</h3>
      <ol>
        <li>
          <strong>Social Security (6.2%):</strong> This portion funds retirement benefits. It is subject to a <strong>Maximum Wage Base Limit</strong> ($168,600 for tax year 2024). Once you earn more than the wage cap in a single calendar year, your employer stops withholding the 6.2% tax, giving you a boost in take-home pay for the rest of the year.
        </li>
        <li>
          <strong>Medicare (1.45%):</strong> This portion funds outpatient healthcare for seniors. Unlike Social Security, there is no maximum earnings cap for standard Medicare taxation. You pay 1.45% on every dollar you earn.
        </li>
      </ol>

      <h3>The Additional Medicare Surcharge</h3>
      <p>If you are a high earner, a provision from the Affordable Care Act applies. An <strong>Additional Medicare Tax of 0.9%</strong> is levied on earnings that exceed the following statutory thresholds:</p>
      <ul>
        <li><strong>Single Filers:</strong> $200,000</li>
        <li><strong>Married Filing Jointly:</strong> $250,000</li>
        <li><strong>Married Filing Separately:</strong> $125,000</li>
      </ul>
      <p>This raises your Medicare rate to 2.35% for earnings above those limits. Note that employers are not required to match this additional 0.9% tax; it is paid solely by the employee.</p>
    `
  },
  {
    id: 'states-with-no-income-tax',
    title: 'States with No Income Tax: What is the Catch?',
    excerpt: 'Living in Texas, Florida, or Nevada sounds like a financial dream, but explore how these tax-friendly states make up the difference.',
    category: 'State Tax Guide',
    readTime: '5 min read',
    date: 'March 11, 2026',
    content: `
      <h2>The Appeal of Zero-Tax States</h2>
      <p>There are currently nine states in the US that do not levy a personal state income tax on wage earnings: <strong>Alaska, Florida, Nevada, New Hampshire (which taxes dividends/interest but not wages), South Dakota, Tennessee, Texas, Washington, and Wyoming</strong>.</p>
      <p>Moving to these states can immediately increase your paycheck value, but it is important to look at the broader geographic fiscal picture. Governments require revenue to fund educational systems, roads, emergency responders, and state agencies. If they don\'t tax your paycheck, they must secure funds through other channels.</p>

      <h3>How Zero-Tax States Raise Revenue</h3>
      <ul>
        <li>
          <strong>High Property Taxes:</strong> Texas, for example, has no state income tax, but its residential property taxes are among the highest in the nation, frequently exceeding 1.6% to 2% of a home\'s full valuation each year.
        </li>
        <li>
          <strong>High Sales and Local Taxes:</strong> Tennessee and Washington have no state paycheck withholdings but levy high combined sales taxes that can exceed 9.5% on retail items. This is a consumption-based system.
        </li>
        <li>
          <strong>Tourism and Excise Taxes:</strong> Florida and Nevada fund extensive infrastructure using tourist revenues, tourist lodging taxes, and gaming fees, shifting primary financial burdens away from standard local residents.
        </li>
        <li>
          <strong>Natural Resource Taxes:</strong> Alaska and Wyoming fund their state operations by taxing state minerals, petroleum extraction, coal, and natural gas production.
        </li>
      </ul>

      <h3>Should You Move to a No-Income-Tax State?</h3>
      <p>If you are a high earner who renting a basic apartment or living minimally, a no-tax state provides massive advantages because you capture large paycheck savings without paying high property taxes. However, if you are planning to purchase a large family home or consume heavy amounts of goods locally, your total cost of living might end up higher than in a low flat-tax progressive state like Indiana or North Carolina. Run your detailed budgets before taking the leap!</p>
    `
  }
];
