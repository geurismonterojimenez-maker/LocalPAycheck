import { statesSEOList } from '../data/states';
import { guidesList } from '../data/guides';

export interface SitemapRoute {
  path: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
  title: string;
}

/**
 * Compiles and returns all high-value SEO routes for LocalPaycheck.com.
 * This is designed for automatic static sitemap.xml feeders.
 */
export function getSitemapRoutes(): SitemapRoute[] {
  // 1. Core Platform Pages
  const coreRoutes: SitemapRoute[] = [
    {
      path: '/paycheck-calculator',
      changefreq: 'weekly',
      priority: 1.0,
      title: 'General Paycheck Calculator'
    },
    {
      path: '/states',
      changefreq: 'weekly',
      priority: 0.9,
      title: 'Browse Hourly & Salary Paycheck Calculators by State'
    },
    {
      path: '/guides',
      changefreq: 'weekly',
      priority: 0.8,
      title: 'Payroll and Tax Calculation Guides'
    },
    {
      path: '/',
      changefreq: 'weekly',
      priority: 1.0,
      title: 'LocalPaycheck.com – Net Take-Home Pay Estimators'
    }
  ];

  // 2. Programmatic SEO State Pages (50 states)
  const stateRoutes: SitemapRoute[] = statesSEOList.map(state => ({
    path: `/${state.slug}/paycheck-calculator`,
    changefreq: 'weekly',
    priority: 0.85,
    title: `${state.name} Paycheck Calculator 2026 – Estimate Take-Home Pay`
  }));

  // 3. Programmatic SEO Guides Articles (8 initial educational assets)
  const guideRoutes: SitemapRoute[] = guidesList.map(guide => ({
    path: `/guides/${guide.slug}`,
    changefreq: 'monthly',
    priority: 0.8,
    title: guide.seoTitle
  }));

  // 4. Identified SEO-Priority States for early boost (Top 10 priority list)
  const priorityStates = [
    'california',
    'texas',
    'florida',
    'new-york',
    'illinois',
    'georgia',
    'pennsylvania',
    'north-carolina',
    'arizona',
    'new-jersey'
  ];

  // Adjust priority parameter for our Top 10 target market states
  const finalizedStateRoutes = stateRoutes.map(route => {
    const slug = route.path.split('/')[1];
    if (priorityStates.includes(slug)) {
      return {
        ...route,
        priority: 0.95 // Boost priority weight for search bots
      };
    }
    return route;
  });

  return [...coreRoutes, ...finalizedStateRoutes, ...guideRoutes];
}

/**
 * Helper to identify the top priority cities and states for programmatic distribution.
 */
export const seoPriorityStatesList = [
  { rank: 1, slug: 'california', name: 'California', priority: 'Critical' },
  { rank: 2, slug: 'texas', name: 'Texas', priority: 'Critical' },
  { rank: 3, slug: 'florida', name: 'Florida', priority: 'Critical' },
  { rank: 4, slug: 'new-york', name: 'New York', priority: 'High' },
  { rank: 5, slug: 'illinois', name: 'Illinois', priority: 'High' },
  { rank: 6, slug: 'georgia', name: 'Georgia', priority: 'High' },
  { rank: 7, slug: 'pennsylvania', name: 'Pennsylvania', priority: 'High' },
  { rank: 8, slug: 'north-carolina', name: 'North Carolina', priority: 'Medium' },
  { rank: 9, slug: 'arizona', name: 'Arizona', priority: 'Medium' },
  { rank: 10, slug: 'new-jersey', name: 'New Jersey', priority: 'Medium' }
];
