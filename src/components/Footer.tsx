import React from 'react';
import { AppRoute } from '../types/lic';
import { DO_CONTACT } from '../data/licPolicies';
import { LicEmblem } from './LicEmblem';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onOpenBooking: () => void;
  onOpenLegal: (topic: 'privacy' | 'terms' | 'irdai' | 'grievance') => void;
}

export function Footer({ onNavigate, onOpenBooking, onOpenLegal }: FooterProps) {
  const go = (route: AppRoute) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-surface-container-low text-on-surface-variant mt-12 border-t border-outline-variant/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Column 1: Brand & Officer Box */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <LicEmblem className="h-9 w-9 shrink-0" />
              <span className="font-serif text-xl font-semibold text-primary">LIC of India</span>
            </div>
            <p className="text-[13px] leading-relaxed text-on-surface-variant mb-4">
              Direct Senior Development Officer Executive Portal under Western Zonal Office, Branch 961, Nashik. Providing personalized policy portfolio architecture, guaranteed maturity consulting, and fast-track claim settlement support.
            </p>
            <div className="p-3 bg-surface-container rounded-lg">
              <p className="text-xs text-primary font-semibold">Senior DO {DO_CONTACT.name}</p>
              <p className="text-[13px] text-on-surface-variant">
                Code: {DO_CONTACT.doCode} · Branch 961, Nashik
              </p>
              <a
                href={DO_CONTACT.phoneHref}
                className="text-[13px] text-secondary font-medium hover:underline inline-block mt-0.5"
              >
                Direct Advisory Line: {DO_CONTACT.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Column 2: Policy Solutions */}
          <div>
            <h4 className="text-sm font-semibold text-primary mb-4 tracking-wide">Policy Solutions</h4>
            <ul className="space-y-2 text-[13px]">
              <li>
                <button
                  type="button"
                  onClick={() => go('all-new-policies')}
                  className="text-left hover:text-primary transition-colors cursor-pointer"
                >
                  Jeevan Utsav &amp; Lifetime Guaranteed Income
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('retirement-and-pension')}
                  className="text-left hover:text-primary transition-colors cursor-pointer"
                >
                  Jeevan Shanti &amp; Akshay Single Premium Pension
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('interactive-policy-guidance')}
                  className="text-left hover:text-primary transition-colors cursor-pointer"
                >
                  Jeevan Umang Whole Life Plan (100 Years)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('child-future-plans')}
                  className="text-left hover:text-primary transition-colors cursor-pointer"
                >
                  Amritbaal &amp; Child Higher Education Funds
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('smart-premium-calculator')}
                  className="text-left hover:text-primary transition-colors cursor-pointer"
                >
                  SIIP &amp; Nivesh Plus Wealth Accumulation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('all-new-policies')}
                  className="text-left hover:text-primary transition-colors cursor-pointer"
                >
                  Tech Term &amp; Yuva Term Pure Risk Protection
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Policyholder Desk */}
          <div>
            <h4 className="text-sm font-semibold text-primary mb-4 tracking-wide">Policyholder Desk</h4>
            <ul className="space-y-2 text-[13px]">
              <li>
                <button
                  type="button"
                  onClick={() => go('claim-assistance')}
                  className="text-left hover:text-primary transition-colors cursor-pointer"
                >
                  Fast-Track Death &amp; Maturity Claim Intimation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('claim-assistance')}
                  className="text-left hover:text-primary transition-colors cursor-pointer"
                >
                  NEFT Mandate &amp; Bank Account Registration
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('claim-assistance')}
                  className="text-left hover:text-primary transition-colors cursor-pointer"
                >
                  Policy Revival &amp; Lapsed Plan Concessions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('smart-premium-calculator')}
                  className="text-left hover:text-primary transition-colors cursor-pointer"
                >
                  Loan Against Policy &amp; Surrender Quotations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('about-do-sarthak')}
                  className="text-left hover:text-primary transition-colors cursor-pointer"
                >
                  Become an LIC Agent under DO Sarthak
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="text-left hover:text-primary transition-colors cursor-pointer"
                >
                  Book In-Person Portfolio Audit
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Branch & Compliance */}
          <div>
            <h4 className="text-sm font-semibold text-primary mb-4 tracking-wide">Branch &amp; Compliance</h4>
            <p className="text-[13px] mb-2">
              <strong className="text-primary">Direct Office:</strong> {DO_CONTACT.officeAddress}
            </p>
            <p className="text-[13px] mb-2">
              <strong className="text-primary">Email:</strong> {DO_CONTACT.email}
            </p>
            <p className="text-[13px] mb-4">
              <strong className="text-primary">Support Desk:</strong> {DO_CONTACT.supportDesk}
            </p>
            <div className="p-3 bg-surface-variant rounded-lg">
              <span className="text-xs text-primary block font-semibold mb-1">
                Statutory Sovereign Protection
              </span>
              <span className="text-xs text-on-surface-variant block leading-relaxed">
                Under Section 37 of LIC Act 1956, all Sum Assured and declared bonuses are unconditionally guaranteed by the Central Government of India.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Regulatory & Legal Strip */}
        <div className="bg-surface-container-high rounded-xl p-4 sm:p-5">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-2 text-xs text-on-surface-variant pb-3 border-b border-outline-variant/40">
            <span>Individual Development Officer Code: {DO_CONTACT.doCode} · Sarthak Patil (LIC Branch 961, Nashik)</span>
            <span>Tax benefits under Section 80C &amp; 10(10D) are subject to conditions as per Income Tax Act, 1961.</span>
          </div>
          <div className="mt-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-on-surface-variant text-[13px]">
            <span>
              © 2025 Senior Development Officer Sarthak Patil · Life Insurance Corporation of India. All rights reserved.
            </span>
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Terms of Advisory
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('irdai')}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                IRDAI Public Notice
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('grievance')}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Grievance Redressal
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
