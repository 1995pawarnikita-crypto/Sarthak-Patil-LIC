import React, { useState } from 'react';
import { Menu, PhoneCall, ShieldCheck, X } from 'lucide-react';
import { AppRoute } from '../types/lic';
import { DO_CONTACT, IMAGES } from '../data/licPolicies';
import { LicEmblem, SafeImage } from './LicEmblem';

interface HeaderProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenBooking: () => void;
}

const NAV_ITEMS: { route: AppRoute; label: string }[] = [
  { route: 'all-new-policies', label: 'All Policies' },
  { route: 'interactive-policy-guidance', label: 'Policy Guidance' },
  { route: 'smart-premium-calculator', label: 'Smart Calculator' },
  { route: 'retirement-and-pension', label: 'Retirement' },
  { route: 'child-future-plans', label: 'Child Plans' },
  { route: 'claim-assistance', label: 'Claims & Revival' },
  { route: 'about-do-sarthak', label: 'About DO' },
];

export function Header({ activeRoute, onNavigate, onOpenBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: AppRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/95 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.05)]">
      {/* Top Sovereign Utility Strip */}
      <div className="w-full bg-primary text-on-primary py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-secondary-container shrink-0" />
            <span className="tracking-wide truncate max-w-[85vw] sm:max-w-none">
              Official LIC Agency &amp; Direct Advisory Desk · DO Code: {DO_CONTACT.doCode} · Branch 961, Nashik · Sovereign Guarantee Sec 37
            </span>
          </div>
          <div className="flex items-center gap-4 text-surface-container-high whitespace-nowrap">
            <a
              href={DO_CONTACT.phoneHref}
              className="inline-flex items-center gap-1 font-semibold text-secondary-fixed hover:text-on-primary transition-colors"
            >
              <PhoneCall className="w-3 h-3 text-secondary-container" />
              <span>{DO_CONTACT.phoneDisplay}</span>
            </a>
            <span className="hidden md:inline">Helpline: {DO_CONTACT.helpline}</span>
            <span className="hidden lg:inline text-secondary-fixed">IRDAI Registered Corporate Advisor</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="h-16 sm:h-18 max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Lockup */}
        <button
          type="button"
          onClick={() => handleLinkClick('interactive-policy-guidance')}
          className="flex items-center gap-2.5 text-left shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg p-1 -ml-1"
        >
          <LicEmblem className="h-9 w-9 shrink-0" />
          <div className="flex flex-col">
            <span className="font-serif text-base sm:text-lg font-bold text-primary tracking-tight whitespace-nowrap">
              LIC India Advisory
            </span>
            <span className="text-[11px] font-medium text-on-surface-variant whitespace-nowrap hidden sm:block">
              DO Sarthak Patil · Branch 961, Nashik
            </span>
          </div>
        </button>

        {/* Zone 2: Desktop Single-Line Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1.5" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 py-1.5 text-[13px] rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-primary-container text-on-primary font-semibold'
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container font-medium'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & Officer Profile */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-primary text-on-primary rounded-lg text-xs sm:text-[13px] font-semibold hover:bg-primary-container transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5 text-secondary-container" />
            <span>Book 1-on-1 Call</span>
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('about-do-sarthak')}
            className="hidden sm:flex items-center gap-2 pl-1 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            title="View Senior DO Sarthak Patil Profile"
          >
            <SafeImage
              src={IMAGES.doSarthak}
              alt="Senior DO Sarthak Patil"
              className="w-8 h-8 rounded-full object-cover object-top ring-2 ring-secondary-container"
              fallbackLabel="SP"
            />
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden p-2 rounded-lg text-primary hover:bg-surface-container transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-t border-outline-variant/40 shadow-lg px-4 py-4">
          <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1.5" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
