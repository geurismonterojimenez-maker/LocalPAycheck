import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { statesSEOList } from '../src/data/states';
import { guidesList } from '../src/data/guides';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(projectRoot, 'dist');
const siteUrl = 'https://localpaycheck.com';

type PageData = {
  title: string;
  description: string;
  heading: string;
  body: string;
  schemaType?: 'WebPage' | 'Article';
};

const escapeHtml = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const corePages: Record<string, PageData> = {
  '/': {
    title: 'LocalPaycheck.com | Free Paycheck Calculator by State',
    description: 'Estimate take-home pay after federal, state, Social Security, Medicare, and payroll deductions with free paycheck calculators for all 50 states.',
    heading: 'Free Paycheck Calculator by State',
    body: 'Compare gross pay with estimated take-home pay using federal and state tax assumptions. Choose a state or use the general calculator to model salary, hourly wages, pay frequency, filing status, and common deductions.'
  },
  '/paycheck-calculator': {
    title: 'Free Paycheck Calculator 2026 | Estimate Take-Home Pay',
    description: 'Estimate your 2026 net paycheck after federal income tax, Social Security, Medicare, state taxes, and deductions.',
    heading: '2026 Paycheck Calculator',
    body: 'Enter your salary or hourly wage, pay frequency, filing status, state, and deductions to estimate gross pay, payroll taxes, and take-home pay. Results are educational estimates and may differ from an employer payroll system.'
  },
  '/states': {
    title: 'Paycheck Calculators by State | All 50 States',
    description: 'Browse free paycheck calculators for all 50 states and estimate how state income tax rules affect your take-home pay.',
    heading: 'Paycheck Calculators for All 50 States',
    body: 'State income tax treatment can materially change net pay. Select your state to review its wage-tax status, common payroll deductions, major cities, and a state-specific take-home pay calculator.'
  },
  '/guides': {
    title: 'Paycheck, Payroll Tax, and Take-Home Pay Guides',
    description: 'Practical guides about paycheck deductions, payroll taxes, gross versus net pay, and salary or hourly compensation.',
    heading: 'Paycheck and Payroll Tax Guides',
    body: 'Learn how gross earnings become net pay, how to read a pay stub, why withholding changes by state, and how different pay schedules affect household cash flow.'
  },
  '/about': {
    title: 'About LocalPaycheck.com',
    description: 'Learn how LocalPaycheck.com creates educational paycheck estimates and state-specific payroll resources.',
    heading: 'About LocalPaycheck.com',
    body: 'LocalPaycheck.com provides free educational tools that help workers understand estimated take-home pay, payroll taxes, deductions, and differences among state tax systems.'
  },
  '/contact': {
    title: 'Contact LocalPaycheck.com',
    description: 'Contact LocalPaycheck.com with feedback, corrections, or questions about our paycheck calculators and guides.',
    heading: 'Contact LocalPaycheck.com',
    body: 'Send feedback, report a calculation concern, or suggest a payroll topic. Do not include Social Security numbers, tax records, or other sensitive financial information.'
  },
  '/privacy-policy': {
    title: 'Privacy Policy | LocalPaycheck.com',
    description: 'Read the LocalPaycheck.com privacy policy and learn how site usage and analytics information may be handled.',
    heading: 'Privacy Policy',
    body: 'This policy explains what information may be collected when visitors use LocalPaycheck.com, why it is used, and the choices available to visitors.'
  },
  '/terms': {
    title: 'Terms of Use | LocalPaycheck.com',
    description: 'Review the terms governing use of LocalPaycheck.com paycheck calculators and educational content.',
    heading: 'Terms of Use',
    body: 'The calculators and articles on LocalPaycheck.com are provided for general educational use. They are not payroll, legal, accounting, or tax advice.'
  },
  '/disclaimer': {
    title: 'Calculation Disclaimer | LocalPaycheck.com',
    description: 'Understand the assumptions and limitations of LocalPaycheck.com paycheck and tax estimates.',
    heading: 'Paycheck Calculator Disclaimer',
    body: 'Results are estimates based on simplified assumptions. Actual withholding and net pay depend on current law, employer payroll settings, benefits, local taxes, and individual circumstances.'
  }
};

function getPageData(route: string): PageData {
  const stateMatch = route.match(/^\/([^/]+)\/paycheck-calculator$/);
  if (stateMatch) {
    const state = statesSEOList.find((item) => item.slug === stateMatch[1]);
    if (state) {
      const taxSummary = state.hasStateIncomeTax
        ? `${state.name} applies state income tax rules to wages using a ${state.taxType} structure.`
        : `${state.name} does not impose an individual state income tax on wage earnings.`;
      return {
        title: state.seoTitle.replaceAll('â€“', '–'),
        description: state.seoDescription,
        heading: `${state.name} Paycheck Calculator 2026`,
        body: `${state.shortDescription} ${taxSummary} Estimate federal income tax, Social Security, Medicare, state withholding, and deductions for workers in ${state.popularCities.join(', ')}. ${state.stateTaxNote}`
      };
    }
  }

  const guideMatch = route.match(/^\/guides\/([^/]+)$/);
  if (guideMatch) {
    const guide = guidesList.find((item) => item.slug === guideMatch[1]);
    if (guide) {
      return {
        title: guide.seoTitle.replaceAll('â€“', '–').replaceAll('â€™', '’'),
        description: guide.seoDescription,
        heading: guide.title.replaceAll('â€“', '–').replaceAll('â€™', '’'),
        body: [guide.excerpt, ...guide.sections.map((section) => `${section.title}. ${section.content}`)].join(' '),
        schemaType: 'Article'
      };
    }
  }

  return corePages[route] ?? {
    title: 'LocalPaycheck.com | Paycheck Calculator',
    description: 'Estimate take-home pay and learn how payroll taxes and deductions affect your paycheck.',
    heading: 'LocalPaycheck.com',
    body: 'Free educational paycheck calculators and payroll guides for workers across the United States.'
  };
}

function renderFallback(route: string, page: PageData, allRoutes: string[]) {
  const related = route === '/states'
    ? statesSEOList.map((state) => `/${state.slug}/paycheck-calculator`)
    : route === '/guides'
      ? guidesList.map((guide) => `/guides/${guide.slug}`)
      : ['/', '/paycheck-calculator', '/states', '/guides'];
  const links = related
    .filter((item) => item !== route && allRoutes.includes(item))
    .map((item) => `<li><a href="${item}">${escapeHtml(getPageData(item).heading)}</a></li>`)
    .join('');

  return `<main id="seo-fallback">
      <nav aria-label="Main navigation"><a href="/">Home</a> · <a href="/paycheck-calculator">Calculator</a> · <a href="/states">States</a> · <a href="/guides">Guides</a></nav>
      <article>
        <h1>${escapeHtml(page.heading)}</h1>
        <p>${escapeHtml(page.body)}</p>
        <p>Last reviewed for 2026. This content is educational and does not replace advice from a qualified tax or payroll professional.</p>
      </article>
      <section aria-labelledby="related-pages"><h2 id="related-pages">Related paycheck resources</h2><ul>${links}</ul></section>
    </main>`;
}

const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
const sitemapPath = path.join(distDir, 'sitemap.xml');
let sitemap = await readFile(sitemapPath, 'utf8');
const today = new Date().toISOString().slice(0, 10);
sitemap = sitemap.replace(/<lastmod>[^<]+<\/lastmod>/g, `<lastmod>${today}</lastmod>`);
await writeFile(sitemapPath, sitemap);

const allRoutes = [...sitemap.matchAll(/<loc>https:\/\/localpaycheck\.com(\/[^<]*)<\/loc>/g)]
  .map((match) => match[1] || '/');

for (const route of allRoutes) {
  const page = getPageData(route);
  const canonical = `${siteUrl}${route}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': page.schemaType ?? 'WebPage',
    name: page.heading,
    headline: page.heading,
    description: page.description,
    url: canonical,
    isPartOf: { '@type': 'WebSite', name: 'LocalPaycheck.com', url: `${siteUrl}/` }
  };
  const seoHead = `
    <link rel="canonical" href="${canonical}" />
    <meta name="robots" content="index,follow,max-image-preview:large" />
    <meta property="og:type" content="${page.schemaType === 'Article' ? 'article' : 'website'}" />
    <meta property="og:site_name" content="LocalPaycheck.com" />
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta name="twitter:card" content="summary" />
    <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`;
  const html = template
    .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(page.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${escapeHtml(page.description)}" />`)
    .replace('</head>', `${seoHead}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${renderFallback(route, page, allRoutes)}</div>`);

  const output = route === '/' ? path.join(distDir, 'index.html') : path.join(distDir, route.slice(1), 'index.html');
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, html);
}

console.log(`Generated ${allRoutes.length} crawler-visible route files with unique metadata and content.`);
