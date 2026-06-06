import React from 'react';
import { Landmark, ShieldAlert, BadgeInfo, Scale, Landmark as BankIcon } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (tab: string) => {
    onNavigate(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="site-footer" className="bg-slate-900 border-t border-slate-800 text-slate-300 pointer-events-auto">
      {/* Upper footer links & brand brief */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Slogan Column */}
          <div className="space-y-4 col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-600 text-white">
                <Landmark className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold font-sans text-white tracking-tight">
                Local<span className="text-blue-500">Paycheck</span><span className="text-slate-400 text-xs">.com</span>
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Calculate your take-home pay by state. Our modern financial calculators apply the latest federal, state, and payroll statutory deductions.
            </p>
            <p className="text-xs text-slate-500 font-mono">
              © {currentYear} LocalPaycheck.com. All rights reserved.
            </p>
          </div>

          {/* Quick Navigation Column */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase font-mono">Resources</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleLinkClick('home')} className="hover:text-blue-400 transition-colors cursor-pointer text-left">
                  Home Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('calculator')} className="hover:text-blue-400 transition-colors cursor-pointer text-left">
                  General Paycheck Calculator
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('states')} className="hover:text-blue-400 transition-colors cursor-pointer text-left">
                  All 50 States Grid
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('guides')} className="hover:text-blue-400 transition-colors cursor-pointer text-left font-sans">
                  Tax Education Guides
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Local States Column */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase font-mono">Popular Calculators</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleLinkClick('state-california')} className="hover:text-blue-400 transition-colors cursor-pointer text-left">
                  California Paycheck Calculator
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('state-texas')} className="hover:text-blue-400 transition-colors cursor-pointer text-left">
                  Texas paycheck Calculator
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('state-new-york')} className="hover:text-blue-400 transition-colors cursor-pointer text-left font-sans">
                  New York paycheck Calculator
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('state-florida')} className="hover:text-blue-400 transition-colors cursor-pointer text-left select-none">
                  Florida Paycheck Calculator
                </button>
              </li>
            </ul>
          </div>

          {/* AdSense Integrity / Compliance column */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase font-mono">Our Quality Standards</h4>
            <p className="text-xs text-slate-400">
              We participate in premium ad publishing networks to keep our tax resources 100% free for everyone. All advertising is clearly categorized and non-intrusive.
            </p>
            <div className="flex space-x-2 text-slate-500">
              <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-1 rounded">SECURE SSL</span>
              <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-1 rounded">ACCESSIBLE</span>
            </div>
          </div>
        </div>

        {/* Dynamic Legal & Institutional Indexing Row */}
        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap gap-x-6 gap-y-3 justify-center text-xs text-slate-400 select-none">
          <button onClick={() => handleLinkClick('about')} className="hover:text-blue-400 transition-colors cursor-pointer font-medium">
            About Us
          </button>
          <button onClick={() => handleLinkClick('contact')} className="hover:text-blue-400 transition-colors cursor-pointer font-medium">
            Contact Us
          </button>
          <button onClick={() => handleLinkClick('privacy')} className="hover:text-blue-400 transition-colors cursor-pointer font-medium">
            Privacy Policy
          </button>
          <button onClick={() => handleLinkClick('terms')} className="hover:text-blue-400 transition-colors cursor-pointer font-medium">
            Terms of Service
          </button>
          <button onClick={() => handleLinkClick('disclaimer')} className="hover:text-blue-400 transition-colors cursor-pointer font-medium">
            Tax &amp; Legal Disclaimer
          </button>
        </div>

        {/* Legal and compliance footnotes */}
        <div id="footer-footnotes" className="mt-6 pt-6 border-t border-slate-800 text-slate-500 space-y-4">
          <div className="flex items-start space-x-2">
            <ShieldAlert className="h-5 w-5 text-amber-500/80 flex-shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed">
              <span className="font-semibold text-slate-400">Calculator Disclaimer:</span> This calculator provides an estimate of take-home pay based solely on general 2024–2025 federal and state tax formulae. Actual paycheck sums depend on complex local municipal exceptions, employer allowances, specific medical policies, and your individual IRS W-4 specifications.
            </p>
          </div>
          <div className="flex items-start space-x-2">
            <Scale className="h-5 w-5 text-blue-500/80 flex-shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed">
              <span className="font-semibold text-slate-400">Financial Advice Disclaimer:</span> LocalPaycheck.com is an educational publishing utility. The results, statistics, and breakdowns provided are for educational and informational purposes only. It is not professional tax, legal, or licensed financial advice. Please seek guidance from a certified public accountant (CPA), real estate counselor, or estate planner prior to making high-impact household decisions.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
