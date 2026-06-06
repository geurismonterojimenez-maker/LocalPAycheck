import React, { useState } from 'react';
import { ExternalLink, CreditCard, Landmark, Banknote, ShieldAlert } from 'lucide-react';

interface AdSlotProps {
  id?: string;
  placement?: 'sidebar' | 'banner' | 'inline' | string;
  variant?: 'horizontal' | 'rectangle' | 'sidebar' | 'inContent' | 'mobileBanner' | 'footerBanner';
  className?: string;
  minHeight?: number;
  showLabel?: boolean;
  // Future Google AdSense integrations parameters
  adClient?: string;
  adSlot?: string;
  adFormat?: string;
  fullWidthResponsive?: boolean;
}

export default function AdSlot({
  id,
  placement = 'inline',
  variant,
  className = '',
  minHeight,
  showLabel = true,
  adClient = 'ca-pub-XXXXXXXXXXXXXXXX',
  adSlot,
  adFormat = 'auto',
  fullWidthResponsive = true
}: AdSlotProps) {
  const [clicked, setClicked] = useState(false);

  // Map historical placement to the new variants smoothly for backward compatibility
  const activeVariant = variant || (
    placement === 'sidebar' 
      ? 'sidebar' 
      : placement === 'banner' 
      ? 'horizontal' 
      : 'inContent'
  );

  // Set explicit min-height reservations per variant format to completely block CLS layout shifts
  let heightStyles = 'min-h-[250px]';
  let bannerWrapperStyles = 'w-full max-w-4xl mx-auto';

  switch (activeVariant) {
    case 'horizontal':
      // Desktop: 970x250 or 728x90, Tablet: 728x90, Mobile: 320x100
      heightStyles = 'min-h-[100px] sm:min-h-[250px] md:min-h-[90px]';
      break;
    case 'rectangle':
      // Standard Box (336x280 or 300x250)
      heightStyles = 'min-h-[250px] w-full max-w-[336px] mx-auto';
      break;
    case 'sidebar':
      // Vertical space blocker (300x600 or 300x250)
      heightStyles = 'min-h-[250px] md:min-h-[450px]';
      bannerWrapperStyles = 'w-full';
      break;
    case 'inContent':
      // Native responsive full-width block (min height 250px)
      heightStyles = 'min-h-[250px]';
      break;
    case 'mobileBanner':
      // Fixed small space (320x100 style)
      heightStyles = 'min-h-[100px] w-full max-w-[320px] mx-auto';
      break;
    case 'footerBanner':
      // Moderate height footer block
      heightStyles = 'min-h-[90px] sm:min-h-[120px]';
      break;
  }

  // Override if custom minHeight was explicitly passed down
  if (minHeight) {
    heightStyles = `min-h-[${minHeight}px]`;
  }

  // Selection of mock premium personal finance offers corresponding to different slots
  const mockOffers = [
    {
      title: 'CapOne High-Yield Savings Account',
      desc: 'Grow your paycheck surplus at 4.25% APY. No monthly service fees.',
      cta: 'Compare savings accounts',
      icon: Landmark,
      color: 'bg-emerald-50/70 border-emerald-200/60 dark:bg-slate-900/40 dark:border-slate-800',
      labelColor: 'text-emerald-700 bg-emerald-100/80 dark:text-emerald-400 dark:bg-emerald-950/40'
    },
    {
      title: 'Secure Preferred Reward Card',
      desc: 'Earn 3% to 6% cashback on recurring household paycheck budgets.',
      cta: 'View top credit cards',
      icon: CreditCard,
      color: 'bg-blue-50/70 border-blue-200/60 dark:bg-slate-900/40 dark:border-slate-800',
      labelColor: 'text-blue-700 bg-blue-100/80 dark:text-blue-400 dark:bg-blue-950/40'
    },
    {
      title: 'Compare Home Refinance Programs',
      desc: 'Evaluate lower rates against standard monthly payroll commitments.',
      cta: 'Check current loans',
      icon: Banknote,
      color: 'bg-indigo-50/70 border-indigo-200/60 dark:bg-slate-900/40 dark:border-slate-800',
      labelColor: 'text-indigo-700 bg-indigo-100/80 dark:text-indigo-400 dark:bg-indigo-950/40'
    }
  ];

  // Map variant to a specific mock offer for rich look and feel
  let selectedOffer = mockOffers[0];
  if (activeVariant === 'sidebar' || activeVariant === 'rectangle') {
    selectedOffer = mockOffers[1];
  } else if (activeVariant === 'horizontal' || activeVariant === 'footerBanner') {
    selectedOffer = mockOffers[2];
  }

  const OfferIcon = selectedOffer.icon;

  const handleCtaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setClicked(true);
    // Silent state update instead of window.alert to comply with iframe boundaries
  };

  return (
    <div 
      id={id || `adsense-container-${activeVariant}`}
      className={`relative w-full my-6 flex flex-col justify-center select-none no-print ${bannerWrapperStyles} ${className}`}
      // Hooking up official google adsense target parameters for seamless publisher production activation
      data-ad-client={adClient}
      data-ad-slot={adSlot || '9876543210'}
      data-ad-format={adFormat}
      data-full-width-responsive={fullWidthResponsive ? 'true' : 'false'}
    >
      {/* Tiny text identifier tag to adhere to strict AdSense policies */}
      {showLabel && (
        <div className="w-full flex justify-between items-center px-1 mb-1 text-[9px] uppercase tracking-wider text-slate-400 font-medium font-sans">
          <span>Advertisement</span>
          <span className="text-[8px] tracking-normal capitalize text-slate-300">Mock Placeholder</span>
        </div>
      )}

      {/* Actual reserved container shell with placeholder styles */}
      <div 
        className={`w-full rounded-xl border border-slate-200/60 p-4 transition-all duration-200 flex flex-col justify-between ${heightStyles} ${selectedOffer.color}`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 h-full">
          <div className="flex items-start md:items-center gap-3">
            <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200/40 text-slate-700 shadow-sm">
              <OfferIcon className="h-5 w-5 text-indigo-600" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-[8px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded font-mono ${selectedOffer.labelColor}`}>
                  Monetized Slot
                </span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">
                  {selectedOffer.title}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                {selectedOffer.desc}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-stretch md:items-end justify-center shrink-0">
            {clicked ? (
              <span className="text-[10px] text-emerald-600 font-semibold px-3 py-1 bg-emerald-50 rounded border border-emerald-100 text-center">
                Refreshed offer linked!
              </span>
            ) : (
              <button
                type="button"
                onClick={handleCtaClick}
                className="w-full md:w-auto px-4 py-1.5 text-xs font-bold rounded-lg bg-slate-900 border border-slate-900 text-white hover:bg-slate-800 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                <span>{selectedOffer.cta}</span>
                <ExternalLink className="h-3 w-3" />
              </button>
            )}
            <p className="hidden md:block text-[8px] text-slate-400 mt-1.5 text-right font-sans">
              Deploy with AdSense client scripts
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
