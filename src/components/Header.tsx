import React, { useState } from 'react';
import { Menu, X, Landmark, Calculator, Info, FileText } from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
}

export default function Header({ currentTab, onNavigate }: HeaderProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleNavClick = (tab: string) => {
    onNavigate(tab);
    setIsMobileOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Landmark },
    { id: 'calculator', label: 'Paycheck Calculator', icon: Calculator },
    { id: 'states', label: 'All 50 States', icon: Info },
    { id: 'guides', label: 'Tax Guides', icon: FileText }
  ];

  return (
    <header id="site-header" className="sticky top-0 z-40 w-full bg-slate-900 text-white shadow-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div 
            id="brand-logo" 
            className="flex items-center space-x-2 cursor-pointer select-none"
            onClick={() => handleNavClick('home')}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 shadow-lg text-white">
              <Landmark className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xl font-bold font-sans tracking-tight">
                Local<span className="text-blue-500">Paycheck</span>
                <span className="text-xs text-slate-400 font-mono">.com</span>
              </span>
              <p className="text-[10px] text-slate-400 leading-none">Calculate Take-Home Salaries</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id || 
                (item.id === 'states' && currentTab.startsWith('state-')) ||
                (item.id === 'guides' && currentTab.startsWith('guide-'));
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white shadow'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <div id="mobile-menu-toggle-wrapper" className="flex md:hidden">
            <button
              id="mobile-menu-btn"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-400 hover:bg-slate-800 hover:text-white focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMobileOpen && (
        <div id="mobile-nav-panel" className="md:hidden bg-slate-850 border-t border-slate-850 duration-200">
          <div className="space-y-1 px-4 py-3 pb-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id || 
                (item.id === 'states' && currentTab.startsWith('state-')) ||
                (item.id === 'guides' && currentTab.startsWith('guide-'));
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center space-x-3 w-full px-4 py-3 text-base font-medium rounded-lg transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
