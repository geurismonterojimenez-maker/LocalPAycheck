import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CalculatorPage from './pages/CalculatorPage';
import StatePaycheckPage from './pages/StatePaycheckPage';
import AllStatesPage from './pages/AllStatesPage';
import GuidesPage from './pages/GuidesPage';
import GuideArticlePage from './pages/GuideArticlePage';
import LegalPages from './pages/LegalPages';
import { statesSEOList } from './data/states';
import { guidesList } from './data/guides';

function getRouteFromPath(): string {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname;
  if (!path || path === '/' || path === '/index.html') {
    return 'home';
  }
  const cleanPath = path.replace(/\/$/, '').toLowerCase();
  
  if (cleanPath === '/paycheck-calculator') return 'calculator';
  if (cleanPath === '/states') return 'states';
  if (cleanPath === '/guides') return 'guides';
  if (cleanPath === '/privacy-policy') return 'privacy';
  if (cleanPath === '/terms') return 'terms';
  if (cleanPath === '/disclaimer') return 'disclaimer';
  if (cleanPath === '/contact') return 'contact';
  if (cleanPath === '/about') return 'about';
  
  const guideMatch = cleanPath.match(/^\/guides\/([a-z0-9-]+)$/);
  if (guideMatch) return `guide-${guideMatch[1]}`;
  
  const stateMatch = cleanPath.match(/^\/([a-z0-9-]+)\/paycheck-calculator$/);
  if (stateMatch) return `state-${stateMatch[1]}`;
  
  return 'home';
}

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>(() => getRouteFromPath());
  const [quickCalcState, setQuickCalcState] = useState<string>('california');
  const [quickCalcIncome, setQuickCalcIncome] = useState<number>(85000);
  const [quickCalcType, setQuickCalcType] = useState<'salary' | 'hourly'>('salary');

  const handleNavigate = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    let newPath = '/';
    if (tab === 'home') {
      newPath = '/';
    } else if (tab === 'calculator' || tab === 'calculator-custom') {
      newPath = '/paycheck-calculator';
    } else if (tab === 'states') {
      newPath = '/states';
    } else if (tab === 'guides') {
      newPath = '/guides';
    } else if (tab.startsWith('guide-')) {
      const slug = tab.split('guide-')[1];
      newPath = `/guides/${slug}`;
    } else if (tab.startsWith('state-')) {
      const slug = tab.split('state-')[1];
      newPath = `/${slug}/paycheck-calculator`;
    } else if (tab === 'privacy') {
      newPath = '/privacy-policy';
    } else if (['about', 'contact', 'terms', 'disclaimer'].includes(tab)) {
      newPath = `/${tab}`;
    }
    
    if (window.location.pathname !== newPath) {
      window.history.pushState({ tab }, '', newPath);
    }
  };

  // TECHNICAL SEO ENGINE: Injection of dynamic Meta-descriptions, Titles, Canonical details, and JSON-LD Rich schemas!
  useEffect(() => {
    let title = "LocalPaycheck.com – Free Hourly & Salary Take-Home Pay Estimators";
    let description = "Estimate your net take-home pay instantly. Adjust federal, FICA payroll taxes, standard deductions, and browse our interactive 50-state tax estimators.";
    let canonical = "https://localpaycheck.com/";
    let schemas: any[] = [];

    // Base Org & Website schemas (Default for home, fallback for other tabs)
    const orgSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "LocalPaycheck.com",
      "url": "https://localpaycheck.com/",
      "logo": "https://localpaycheck.com/icon.png"
    };

    const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "LocalPaycheck",
      "url": "https://localpaycheck.com/",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://localpaycheck.com/paycheck-calculator?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    };

    if (currentTab === 'home') {
      title = "LocalPaycheck.com – Free Hourly & Salary Take-Home Pay Estimators";
      description = "Estimate your net take-home pay instantly. Adjust federal, FICA payroll taxes, standard deductions, and browse our interactive 50-state tax estimators.";
      canonical = "https://localpaycheck.com/";
      schemas = [orgSchema, websiteSchema];
    } else if (currentTab === 'calculator' || currentTab === 'calculator-custom') {
      title = "General Paycheck Calculator 2026 – Estimate Take-Home Pay";
      description = "Easy, free payroll paycheck calculator configured with 2026 tax formulas. Determine your federal, FICA, and regional tax withholdings in seconds.";
      canonical = "https://localpaycheck.com/paycheck-calculator";
      schemas = [
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": "LocalPaycheck Calculator",
          "operatingSystem": "All",
          "applicationCategory": "FinanceApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://localpaycheck.com/" },
            { "@type": "ListItem", "position": 2, "name": "Calculator", "item": "https://localpaycheck.com/paycheck-calculator" }
          ]
        }
      ];
    } else if (currentTab === 'states') {
      title = "Browse Paycheck Calculators by State – Interactive Take-Home Estimators";
      description = "Select your state to estimate your net hourly or salary take-home paycheck using regional state tax brackets and progressive tax tables.";
      canonical = "https://localpaycheck.com/states";
      schemas = [
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://localpaycheck.com/" },
            { "@type": "ListItem", "position": 2, "name": "States", "item": "https://localpaycheck.com/states" }
          ]
        }
      ];
    } else if (currentTab === 'guides') {
      title = "Payroll & Tax Education Library – LocalPaycheck.com";
      description = "Search and read easy personal wealth guides detailing gross vs net income, payroll tax rates, W-4 filings, and state paycheck variations.";
      canonical = "https://localpaycheck.com/guides";
      schemas = [
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://localpaycheck.com/" },
            { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://localpaycheck.com/guides" }
          ]
        }
      ];
    } else if (currentTab.startsWith('guide-')) {
      const slug = currentTab.split('guide-')[1];
      const article = guidesList.find(g => g.slug === slug);
      if (article) {
        title = article.seoTitle;
        description = article.seoDescription;
        canonical = `https://localpaycheck.com/guides/${article.slug}`;
        schemas = [
          {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": article.title,
            "description": article.seoDescription,
            "dateModified": "2026-06-06",
            "author": { "@type": "Organization", "name": "LocalPaycheck Wealth Staff" },
            "publisher": { "@type": "Organization", "name": "LocalPaycheck.com" }
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://localpaycheck.com/" },
              { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://localpaycheck.com/guides" },
              { "@type": "ListItem", "position": 3, "name": article.title, "item": `https://localpaycheck.com/guides/${article.slug}` }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": article.faqItems.map(faq => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
            }))
          }
        ];
      }
    } else if (currentTab.startsWith('state-')) {
      const stateSlug = currentTab.split('state-')[1];
      const stateObj = statesSEOList.find(s => s.slug === stateSlug);
      if (stateObj) {
        title = `${stateObj.name} Paycheck Calculator 2026 – Estimate Take-Home Pay`;
        description = `Estimate your ${stateObj.name} take-home pay with our free calculator. Factors in 250 federal progressions, ${stateObj.name} brackets, FICA payroll withholdings, and localized county taxes.`;
        canonical = `https://localpaycheck.com/${stateObj.slug}/paycheck-calculator`;

        // Dynamic, Content-Compliant FAQ array for State Page schema
        const stateFaqItems = [
          {
            question: `How is take-home pay calculated in ${stateObj.name}?`,
            answer: `Take-home pay in ${stateObj.name} is calculated by starting with your gross wages or salary, subtracting qualified pre-tax contributions, and subtracting federal income tax withholdings, standard FICA payroll deductions, and ${stateObj.name}-specific income tax calculations.`
          },
          {
            question: `Does ${stateObj.name} levy an individual income tax?`,
            answer: stateObj.hasStateIncomeTax 
              ? `Yes, ${stateObj.name} structures a standard individual tax rate on paycheck wages. Complete regional bracket estimations are integrated within our 2026 calculator.`
              : `No, ${stateObj.name} does not charge a state-level individual income tax on paycheck wages, allowing employees to secure higher relative take-home pay.`
          },
          {
            question: `What cities are supported by the LocalPaycheck ${stateObj.name} calculator?`,
            answer: `We support estimates matching all municipalities in ${stateObj.name}, with automatic modeling for high-population nodes like ${stateObj.popularCities.slice(0, 3).join(', ')}, and others.`
          }
        ];

        schemas = [
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": `${stateObj.name} Take-Home Pay Calculator`,
            "operatingSystem": "All",
            "applicationCategory": "FinanceApplication",
            "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://localpaycheck.com/" },
              { "@type": "ListItem", "position": 2, "name": "States", "item": "https://localpaycheck.com/states" },
              { "@type": "ListItem", "position": 3, "name": stateObj.name, "item": `https://localpaycheck.com/${stateObj.slug}/paycheck-calculator` }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": stateFaqItems.map(faq => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
            }))
          }
        ];
      }
    } else if (['about', 'contact', 'privacy', 'terms', 'disclaimer'].includes(currentTab)) {
      const namesMap: Record<string, string> = {
        about: "About Our Mission",
        contact: "Contact LocalPaycheck Support",
        privacy: "Privacy Policy Charter",
        terms: "Terms & Conditions of Service",
        disclaimer: "Legal & Liability Disclaimer"
      };
      const cleanName = namesMap[currentTab] || "Legal Info";
      title = `${cleanName} – LocalPaycheck.com`;
      description = `Read our institutional statements, licensing limitations, user privacy protections, guidelines, and contact processes.`;
      canonical = `https://localpaycheck.com/${currentTab === 'privacy' ? 'privacy-policy' : currentTab}`;
      schemas = [
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://localpaycheck.com/" },
            { "@type": "ListItem", "position": 2, "name": cleanName, "item": `https://localpaycheck.com/${currentTab}` }
          ]
        }
      ];
    }

    // 1. Set Title
    document.title = title;

    // 2. Set Meta Description
    let descMeta = document.querySelector('meta[name="description"]');
    if (!descMeta) {
      descMeta = document.createElement('meta');
      descMeta.setAttribute('name', 'description');
      document.head.appendChild(descMeta);
    }
    descMeta.setAttribute('content', description);

    // 3. Set Canonical URL Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonical);

    // 4. Set Open Graph (OG) values
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) { ogTitle = document.createElement('meta'); ogTitle.setAttribute('property', 'og:title'); document.head.appendChild(ogTitle); }
    ogTitle.setAttribute('content', title);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) { ogDesc = document.createElement('meta'); ogDesc.setAttribute('property', 'og:description'); document.head.appendChild(ogDesc); }
    ogDesc.setAttribute('content', description);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) { ogUrl = document.createElement('meta'); ogUrl.setAttribute('property', 'og:url'); document.head.appendChild(ogUrl); }
    ogUrl.setAttribute('content', canonical);

    // 5. Set JSON-LD Schema Tags
    // Remove existing ones
    const oldScripts = document.querySelectorAll('script[data-schema="localpaycheck-seo"]');
    oldScripts.forEach(el => el.remove());

    // Inject active schemas
    schemas.forEach((schemaObj, index) => {
      const script = document.createElement('script');
      script.setAttribute('data-schema', 'localpaycheck-seo');
      script.type = 'application/ld+json';
      script.innerHTML = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });

  }, [currentTab]);

  // Synchronize browser backward and forward clicks with active tabs
  useEffect(() => {
    const handlePopState = () => {
      const parsedRoute = getRouteFromPath();
      setCurrentTab(parsedRoute);
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const handleQuickCalculate = (stateId: string, income: number, type: 'salary' | 'hourly') => {
    setQuickCalcState(stateId);
    setQuickCalcIncome(income);
    setQuickCalcType(type);
    setCurrentTab('calculator-custom');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Smoothly synchronize the general paycheck calculator URL path info
    if (window.location.pathname !== '/paycheck-calculator') {
      window.history.pushState({ tab: 'calculator-custom' }, '', '/paycheck-calculator');
    }
  };

  // Render active view
  const renderView = () => {
    if (currentTab === 'home') {
      return (
        <HomePage 
          onNavigate={handleNavigate} 
          onQuickCalculate={handleQuickCalculate} 
        />
      );
    }
    
    if (currentTab === 'calculator') {
      return <CalculatorPage />;
    }

    if (currentTab === 'calculator-custom') {
      return (
        <CalculatorPage 
          initialStateId={quickCalcState} 
          defaultGross={quickCalcIncome} 
          defaultType={quickCalcType} 
        />
      );
    }

    if (currentTab === 'states') {
      return <AllStatesPage onNavigate={handleNavigate} />;
    }

    if (currentTab === 'guides') {
      return <GuidesPage onNavigate={handleNavigate} />;
    }

    if (currentTab.startsWith('guide-')) {
       const guideSlug = currentTab.split('guide-')[1];
       return <GuideArticlePage slug={guideSlug} onNavigate={handleNavigate} />;
    }

    if (currentTab.startsWith('state-')) {
       const stateId = currentTab.split('state-')[1];
       return <StatePaycheckPage stateId={stateId} onNavigate={handleNavigate} />;
    }

    if (['about', 'contact', 'privacy', 'terms', 'disclaimer'].includes(currentTab)) {
      return <LegalPages tab={currentTab as any} onNavigate={handleNavigate} />;
    }

    return <HomePage onNavigate={handleNavigate} onQuickCalculate={handleQuickCalculate} />;
  };

  return (
    <div id="app-root-container" className="min-h-screen flex flex-col bg-[#F8FAFC] antialiased">
      {/* Header element */}
      <Header currentTab={currentTab} onNavigate={handleNavigate} />
      
      {/* Render selected route page content */}
      <main className="flex-grow py-4">
        {renderView()}
      </main>

      {/* Footer element containing legal liability waivers and compliant disclaimers */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
