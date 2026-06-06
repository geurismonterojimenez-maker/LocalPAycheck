import React, { useState } from 'react';
import AdSlot from '../components/AdSlot';
import { 
  ShieldCheck, 
  FileText, 
  AlertTriangle, 
  Mail, 
  Info, 
  MapPin, 
  Globe, 
  CheckCircle,
  Clock,
  Landmark
} from 'lucide-react';

interface LegalPageProps {
  tab: 'about' | 'contact' | 'privacy' | 'terms' | 'disclaimer';
  onNavigate: (tab: string) => void;
}

export default function LegalPages({ tab, onNavigate }: LegalPageProps) {
  // Contact Form State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMsg) return;
    setSubmitted(true);
    setContactName('');
    setContactEmail('');
    setContactMsg('');
  };

  const currentYear = new Date().getFullYear();

  // 1. About Us View
  const renderAbout = () => (
    <div className="space-y-6">
      <div className="inline-flex p-3 bg-blue-50 text-blue-600 rounded-2xl">
        <Info className="h-8 w-8" />
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">About LocalPaycheck.com</h1>
      <p className="text-slate-500 font-sans leading-relaxed text-sm sm:text-base">
        Welcome to LocalPaycheck.com, your premiere independent citizen-oriented payroll tax estimation toolkit. We aim to take the complexity out of personal finance, offering workers, independent contractors, HR managers, and small business owners structured estimates of take-home pay.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
        <div className="p-5 border border-slate-200 rounded-2xl bg-white space-y-2 shadow-xs">
          <h3 className="font-bold text-slate-900 flex items-center gap-1.5 text-sm sm:text-base">
            <Globe className="h-4 w-4 text-blue-600" />
            Programmatic SEO Vision
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed font-sans">
            Our platform contains data-guided net paycheck engines configured dynamically for all 50 states. We leverage clean visualizers and progressive formulas to make complex tax brackets understandable at a glance.
          </p>
        </div>
        <div className="p-5 border border-slate-200 rounded-2xl bg-white space-y-2 shadow-xs">
          <h3 className="font-bold text-slate-900 flex items-center gap-1.5 text-sm sm:text-base">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Integrity First
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed font-sans">
            We operate independently, funded solely by non-intrusive contextual advertising. We never store personal wage profiles on our servers, and our tax estimation math is reviewed on a standard schedule.
          </p>
        </div>
      </div>

      <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
        <h3 className="font-bold text-slate-900 text-sm sm:text-base">Target Tax Year 2026 Core Calculations</h3>
        <p className="text-xs text-slate-500 leading-relaxed font-sans">
          Our core system is engineered around standard IRS publication procedures, federal withholding progressive scales, employee FICA withholdings (Social Security at 6.2% up to the 2026 limit of $184,500, Medicare at 1.45%), state-specific progressive tax brackets, and local withholding surcharges where applicable.
        </p>
      </div>
    </div>
  );

  // 2. Contact Us View
  const renderContact = () => (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
      <div className="md:col-span-7 space-y-6">
        <div className="inline-flex p-3 bg-blue-50 text-blue-600 rounded-2xl">
          <Mail className="h-8 w-8" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Contact Our Team</h1>
        <p className="text-slate-550 font-sans leading-relaxed text-sm text-slate-500">
          Have an inquiry, feedback regarding calculations in a specific state, or advertising request? Drop our editorial desk a message using the form below. We typically reply within 2-3 business days.
        </p>

        {submitted ? (
          <div className="p-6 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-2xl space-y-2 flex items-start gap-3">
            <CheckCircle className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-slate-900 text-sm sm:text-base">Message Transmitted Successfully!</h4>
              <p className="text-xs text-slate-600 font-sans leading-relaxed">
                Thank you for contacting us. Our staff will review your notes and coordinate with our calculations team promptly.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 border border-slate-200 rounded-2xl shadow-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Jane Doe" 
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-xs sm:text-sm outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="jane@example.com" 
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-xs sm:text-sm outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5">Message / Inquiry Details</label>
              <textarea 
                rows={5}
                required
                value={contactMsg}
                onChange={(e) => setContactMsg(e.target.value)}
                placeholder="Please describe how we can assist you..." 
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-xs sm:text-sm outline-none"
              ></textarea>
            </div>
            <button 
              type="submit"
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm cursor-pointer"
            >
              Send Message
            </button>
          </form>
        )}
      </div>

      <div className="md:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
        <h3 className="font-bold text-slate-900 text-sm sm:text-base">Media & General Inquiries</h3>
        <p className="text-xs text-slate-505 font-sans leading-relaxed">
          For technical discrepancies, structural feedback, partnerships, or AdSense/Display network issues, please reach out directly:
        </p>
        <div className="space-y-3.5 text-xs">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-blue-600" />
            <span className="font-mono text-slate-700">support@localpaycheck.com</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-emerald-600" />
            <span className="text-slate-600">Miami, FL — Educational Publishing Division</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-indigo-600" />
            <span className="text-slate-600">Mon-Fri / 9:00 AM - 5:00 PM EST</span>
          </div>
        </div>
        <div className="border-t border-slate-200 pt-4 text-[10px] text-slate-400 font-sans leading-normal">
          <strong>Important Security Notice:</strong> LocalPaycheck.com never requests social security numbers, banking login details, or specific employer credentials. Please do not transmit sensitive personal data via email.
        </div>
      </div>
    </div>
  );

  // 3. Privacy Policy View
  const renderPrivacy = () => (
    <div className="space-y-6">
      <div className="inline-flex p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
        <ShieldCheck className="h-8 w-8" />
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Privacy Policy</h1>
      <p className="text-xs text-slate-400 font-mono">Last Updated: June 2026</p>

      <div className="space-y-4 text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
        <p>
          At LocalPaycheck.com, we prioritize your personal privacy. This privacy charter details the types of details we collect, how they are utilized, and how we safeguard user data across our 50-state programmatic take-home estimating platform.
        </p>
        
        <h3 className="text-base sm:text-lg font-bold text-slate-900 pt-2">1. No Personal Financial Profile Retention</h3>
        <p>
          Unlike complex financial institutions, we do not require you to register for an account, log in, or input sensitive personally identifiable information (such as your social security number, home address, or employer ID). Your wage, salary, hourly rate, and benefit deductions are calculated strictly client-side on your local machine and are not saved on our servers.
        </p>

        <h3 className="text-base sm:text-lg font-bold text-slate-900 pt-2">2. Use of Cookies and Third-Party Advertising</h3>
        <p>
          We employ standard server logging, browser cache structures, and cookies. We utilize cookies to note your preferred calculation state between visits. Additionally, we participate in third-party advertising cooperatives, such as <strong>Google AdSense</strong>. These systems may use behavioral cookies (specifically the DoubleClick cookie) to display relevant contextual advertisements based on your visits to LocalPaycheck.com and other resources.
        </p>
        <p>
          You can choose to disable or selectively turn off our cookies or third-party cookies in your browser settings, or manage your preferences directly through Google’s Ad Settings page.
        </p>

        <h3 className="text-base sm:text-lg font-bold text-slate-900 pt-2">3. Analytic Systems</h3>
        <p>
          We use website traffic calculators (like Google Analytics) to measure visitor counts, popular states, page view durations, and click actions. This aggregate telemetry helps our editors improve our knowledge guides and maintain optimal page speed properties.
        </p>

        <h3 className="text-base sm:text-lg font-bold text-slate-900 pt-2">4. Disclaimers and Outbound Links</h3>
        <p>
          Our site includes reference links to official government pages (such as State Departments of Revenue or the IRS). We are not liable for the privacy standards, accessibility levels, or content policies of external resources.
        </p>
      </div>
    </div>
  );

  // 4. Terms of Service View
  const renderTerms = () => (
    <div className="space-y-6">
      <div className="inline-flex p-3 bg-slate-100 text-slate-700 rounded-2xl">
        <FileText className="h-8 w-8" />
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Terms of Service</h1>
      <p className="text-xs text-slate-400 font-mono">Effective Date: June 2026</p>

      <div className="space-y-4 text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
        <p>
          By accessing or utilizing the calculating tools, educational lists, and content on LocalPaycheck.com, you agree to comply with and be bound by the following Terms and Conditions of service.
        </p>

        <h3 className="text-base sm:text-lg font-bold text-slate-900 pt-2">1. Mathematical Scope & Purpose</h3>
        <p>
          All paycheck and tax estimation tools on LocalPaycheck.com are provided as a free public utility. They deliver mathematical estimates representing basic paycheck allocations under 2024–2026 statutory assumptions. This math is simplified and should not be used for corporate payroll accounting, certified fiscal returns, or official legal validation.
        </p>

        <h3 className="text-base sm:text-lg font-bold text-slate-900 pt-2">2. Accuracy Limitations & Warranty Disclaimer</h3>
        <p>
          While we strive to keep tax tables accurate and up-to-date, we do not warrant or guarantee that the calculations are free from variations, fully aligned with real-time tax code alterations, or certified by official revenue authorities. We provide our services "as is" and "as available". We disclaim any liability for financial actions, budgeting decisions, W-4 filings, or tax disputes originating from your engagement with the app.
        </p>

        <h3 className="text-base sm:text-lg font-bold text-slate-900 pt-2">3. Acceptable Use Policy</h3>
        <p>
          Users may not scrape data tables, programmatically flood calculation queries, or present duplicate versions of our pages. All site layouts, written guides, and graphics are protected copy holdings of LocalPaycheck.com.
        </p>
      </div>
    </div>
  );

  // 5. Full Disclaimer View
  const renderDisclaimer = () => (
    <div className="space-y-6">
      <div className="inline-flex p-3 bg-amber-50 text-amber-600 rounded-2xl">
        <AlertTriangle className="h-8 w-8" />
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Legal & Financial Disclaimer</h1>
      <p className="text-xs text-slate-400 font-mono">Required Disclosure Statement</p>

      <div className="space-y-5 text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
        <div className="p-5 border-l-4 border-amber-500 bg-amber-50/50 text-amber-900 font-bold rounded-r-xl text-xs sm:text-sm">
          IMPORTANT: LocalPaycheck.com provides estimates for informational purposes only and does not provide tax, legal, payroll, or licensed financial advice.
        </div>

        <p>
          The computational tools, historical summaries, regional tax charts, and educational articles hosted on this platform are designed for general personal comparison. They omit custom corporate variables such as localized regional tax exceptions, multi-state commute rules, pre-tax transit account limits, union dues, premium variable health plan options, and individual child-support garnishments.
        </p>

        <p>
          Actual net take-home paycheck sums may vary depending on individual W-4 selections, filing patterns, and specific retroactive deductions. Do not submit tax declarations, plan company hiring budgets, or file state income taxes based solely on the math output by our calculators.
        </p>

        <p>
          Always seek professional guidance from a certified public accountant (CPA), qualified tax specialist, or professional payroll consultant before making complex financial decisions or filing corporate taxes.
        </p>
      </div>
    </div>
  );

  return (
    <div id="legal-layout-root" className="max-w-4xl mx-auto px-4 py-8 sm:px-6 space-y-8">
      
      {/* Small top utility bar */}
      <div className="flex flex-wrap gap-1 bg-slate-100 p-1.5 rounded-xl border border-slate-200 justify-center select-none">
        {(['about', 'contact', 'privacy', 'terms', 'disclaimer'] as const).map((t) => (
          <button
            key={t}
            onClick={() => onNavigate(t)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer ${
              tab === t 
                ? 'bg-slate-900 text-white shadow-xs' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            {t === 'disclaimer' ? 'Legal Disclaimer' : t.replace('-', ' ')}
          </button>
        ))}
      </div>

      {/* Ad 1: Discrete top layout banner */}
      <AdSlot variant="horizontal" id="ad-legal-sub-nav" />

      {/* Main card box containing the active legal page */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
        <div>
          {tab === 'about' && renderAbout()}
          {tab === 'contact' && renderContact()}
          {tab === 'privacy' && renderPrivacy()}
          {tab === 'terms' && renderTerms()}
          {tab === 'disclaimer' && renderDisclaimer()}
        </div>

        {/* Ad 2: Inner-card discrete content ad */}
        <div className="pt-6 border-t border-slate-100">
          <AdSlot variant="inContent" id="ad-legal-discreet-mid" />
        </div>
      </div>

      {/* Quick navigation actions */}
      <div className="text-center pt-4">
        <button
          onClick={() => onNavigate('calculator')}
          className="inline-flex items-center space-x-1 text-xs text-blue-600 hover:text-blue-700 font-bold hover:underline cursor-pointer"
        >
          <span>Return to Take-Home Pay Calculator</span>
          <span>→</span>
        </button>
      </div>

      {/* Ad 3: Page bottom layout banner */}
      <AdSlot variant="footerBanner" id="ad-legal-discreet-footer" />

    </div>
  );
}
