import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  FileText,
  Landmark,
  Lightbulb,
  ShieldCheck,
} from 'lucide-react';
import { DO_CONTACT, PORTFOLIO_POLICIES } from '../data/licPolicies';
import { ModalContext, PortfolioCategory } from '../types/lic';

interface AllPoliciesPageProps {
  onOpenModal: (ctx: ModalContext) => void;
  onOpenCalculatorWithPlan: (planCode: string, defaultSA?: number) => void;
}

const PORTFOLIO_TABS: { id: PortfolioCategory; label: string }[] = [
  { id: 'all', label: 'All Policies (8 Flagships)' },
  { id: 'income', label: 'Guaranteed Income' },
  { id: 'endowment', label: 'Endowment & Savings' },
  { id: 'child', label: 'Child Future & Education' },
  { id: 'term', label: 'Pure Term Assurance' },
  { id: 'pension', label: 'Pension & Annuity' },
  { id: 'ulip', label: 'Index Unit Linked' },
];

const FAQS = [
  {
    q: 'What is the exact Sovereign Guarantee under Section 37 of the LIC Act, 1956?',
    a: 'Under Section 37 of the Life Insurance Corporation Act 1956, passed by the Parliament of India, the Sum Assured of all policies issued by the Corporation, including all declared bonuses, are unconditionally guaranteed as to payment in cash by the Central Government of India. This sovereign covenant is exclusive to LIC and does not exist for any private life insurance company operating in India.',
  },
  {
    q: "How can I revive a lapsed LIC policy under Senior DO Sarthak's desk?",
    a: "If your policy has lapsed due to unpaid premiums, you can revive it within 5 consecutive years from the date of the first unpaid premium (FUP). DO Sarthak Patil's branch team assists with Special Revival Schemes (where late fee concessions up to 30% are applied) and fast-tracks the approval of Good Health Declarations (Form 680/700) or video medical tele-examinations.",
  },
  {
    q: 'What is the tax status of returns under Section 10(10D) for high-premium policies?',
    a: 'Under the Finance Act 2023, maturity proceeds of non-ULIP life insurance policies issued on or after April 1, 2023, are completely tax-free under Section 10(10D) provided the aggregate annual premium across all such policies does not exceed ₹5,00,000 in any year. Death benefit payouts remain 100% tax-free in all circumstances without any monetary ceiling. Our advisory desk structures your family policies to strictly maintain this ₹5 Lakh boundary per individual.',
  },
  {
    q: 'Can I avail a loan against my LIC policy, and what is the interest rate?',
    a: 'Yes. Once a policy acquires surrender value (typically after completing 2 full policy years of premium payment), you can withdraw a low-interest institutional loan up to 90% of the surrender value (up to 85% for paid-up plans). The interest rate is currently around 9.5% p.a. payable semi-annually, with no fixed repayment schedule for the principal—making it the safest and fastest secured credit tool in India.',
  },
];

export function AllPoliciesPage({
  onOpenModal,
  onOpenCalculatorWithPlan,
}: AllPoliciesPageProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const visiblePolicies = useMemo(() => {
    if (activeCategory === 'all') return PORTFOLIO_POLICIES;
    return PORTFOLIO_POLICIES.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const getCalloutBoxClass = (tone: string) => {
    switch (tone) {
      case 'tertiary':
        return 'bg-tertiary-fixed/40 text-on-tertiary-fixed';
      case 'primary':
        return 'bg-primary-container text-on-primary';
      case 'surface':
        return 'bg-surface-container-high text-primary';
      default:
        return 'bg-secondary-fixed/50 text-on-secondary-fixed';
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Sovereign Advisory Editorial Header */}
      <section className="relative w-full bg-primary text-on-primary py-10 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 text-xs">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-surface-container-highest/15 text-secondary-fixed font-semibold">
              <ShieldCheck className="w-4 h-4 text-secondary-container" />
              <span>Official 2024–25 Actuarial Directory · Table Registry Active</span>
            </div>
            <div className="flex items-center gap-2 text-surface-variant">
              <span>Govt of India Sovereign Guarantee [LIC Act 1956 Sec 37]</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">DO Code: {DO_CONTACT.doCode}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-2.5">
              <p className="text-xs font-semibold text-secondary-container tracking-wider">
                Senior DO Sarthak Patil Executive Advisory Division
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] lg:leading-[52px] font-bold text-on-primary tracking-tight text-balance">
                Flagship &amp; New Launch LIC Policies: Deep-Dive Guidance
              </h1>
              <p className="text-base sm:text-lg text-surface-container-highest max-w-3xl leading-relaxed">
                Unfiltered actuarial comparisons, guaranteed addition schedules, surrender timelines, and High-Net-Worth tax strategies curated specifically by the Branch 961, Nashik Senior Development Officer desk.
              </p>
            </div>

            <div className="lg:col-span-4 bg-primary-container p-5 rounded-xl shadow-lg">
              <div className="flex items-center gap-3 pb-3 border-b border-surface-container-highest/15">
                <Landmark className="w-7 h-7 text-secondary-container shrink-0" />
                <div>
                  <p className="text-xs text-surface-variant">
                    Direct Settlement Rate (Branch 961, Nashik)
                  </p>
                  <p className="text-2xl font-bold text-on-primary tabular-nums">
                    98.7% Fast-Track
                  </p>
                </div>
              </div>
              <div className="pt-3 flex justify-between items-center text-surface-container-high text-xs">
                <span>
                  Average Claim Approval: <strong className="text-on-primary">48 Hours</strong>
                </span>
                <span className="text-secondary-fixed font-semibold">Zero Brokerage Load</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Category Filter Bar */}
      <section className="sticky top-[92px] sm:top-[98px] z-30 bg-surface-container-lowest border-b border-outline-variant/30 shadow-sm py-3 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            {PORTFOLIO_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="hidden xl:flex items-center gap-2 text-primary text-xs font-medium whitespace-nowrap shrink-0">
            <ShieldCheck className="w-4 h-4 text-secondary" />
            <span>
              Showing:{' '}
              <strong className="font-bold tabular-nums">
                {visiblePolicies.length} Master Verified{' '}
                {visiblePolicies.length === 1 ? 'Plan' : 'Plans'}
              </strong>
            </span>
          </div>
        </div>
      </section>

      {/* Live Actuarial Comparison Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visiblePolicies.map((card) => (
            <article
              key={card.id}
              className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 p-6 flex flex-col justify-between hover:shadow-lg transition-shadow"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant mb-1.5">
                      <span className="font-bold text-primary">{card.planCode}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-secondary">{card.tag}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[11px]">{card.uin}</span>
                    </div>
                    <h2 className="font-serif text-2xl font-semibold text-primary">{card.title}</h2>
                    <p className="text-[13px] text-secondary font-medium mt-0.5">
                      {card.subtitle}
                    </p>
                  </div>

                  <div
                    className={`px-3 py-2 rounded-lg text-center min-w-[92px] shrink-0 ${getCalloutBoxClass(
                      card.calloutTone
                    )}`}
                  >
                    <span className="block text-[10px] font-bold tracking-wider">
                      {card.calloutTop}
                    </span>
                    <span className="text-xl font-bold tabular-nums block leading-tight my-0.5">
                      {card.calloutMain}
                    </span>
                    <span className="block text-[11px]">{card.calloutSub}</span>
                  </div>
                </div>

                {/* Metric Strip */}
                <div className="grid grid-cols-3 gap-2.5 bg-surface-container-low p-3 rounded-lg mb-4">
                  {card.metrics.map((m) => (
                    <div key={m.label}>
                      <span className="block text-[11px] text-on-surface-variant">{m.label}</span>
                      <span className="text-xs sm:text-sm font-bold text-primary tabular-nums">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Actuarial Breakdown */}
                <div className="space-y-2 mb-4">
                  {card.breakdown.map((b) => (
                    <div key={b.title} className="flex items-start gap-2 text-[13px]">
                      <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                      <p className="text-on-surface">
                        <strong className="text-primary">{b.title}</strong> {b.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* DO Sarthak Insider Strategy Note */}
                <div className="bg-surface-container p-3.5 rounded-lg mb-5">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Lightbulb className="w-4 h-4 text-secondary" />
                    <span className="text-xs font-bold text-primary">
                      DO Sarthak&apos;s Fiduciary Insight
                    </span>
                  </div>
                  <p className="text-[13px] text-on-surface italic leading-relaxed">
                    {card.fiduciaryInsight}
                  </p>
                </div>
              </div>

              {/* Action Row */}
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-outline-variant/25">
                <button
                  type="button"
                  onClick={() =>
                    onOpenModal({
                      mode: 'brochure',
                      planTitle: `${card.title} (${card.planCode})`,
                      planCode: card.calcCode,
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary hover:text-secondary transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Brochure</span>
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenCalculatorWithPlan(card.calcCode, card.defaultSA)}
                    className="px-3.5 py-2 bg-surface-container-high text-primary rounded-lg text-[13px] font-semibold hover:bg-surface-container-highest transition-colors cursor-pointer"
                  >
                    Model Returns
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal({
                        mode: 'quote',
                        planTitle: `Quote Request: ${card.title}`,
                        planCode: card.calcCode,
                      })
                    }
                    className="px-4 py-2 bg-primary text-on-primary rounded-lg text-[13px] font-semibold hover:bg-primary-container transition-colors shadow-sm cursor-pointer"
                  >
                    {card.ctaLabel}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* High-Net-Worth Advisory Callout Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 w-full mb-12">
        <div className="bg-primary text-on-primary rounded-2xl p-6 md:p-10 relative overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center px-3 py-1 rounded bg-secondary-container text-on-secondary-container text-xs font-bold">
                Branch 961, Nashik Senior Development Officer Desk
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-on-primary text-balance">
                Need an Actuarial Combination Strategy for Maximum Tax Savings?
              </h2>
              <p className="text-sm sm:text-[15px] text-surface-container-highest leading-relaxed">
                Senior DO Sarthak Patil drafts tailored policy mix portfolios (combining Jeevan Utsav + Jeevan Labh + Digi Term) that optimize Section 80C, keep aggregate premiums compliant with the ₹5,00,000 threshold under Section 10(10D), and deliver guaranteed 100% tax-free generational wealth.
              </p>
              <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-medium text-secondary-fixed">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> Zero Consultation Fee
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> Fast-Track Medical Schedule
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> Direct Doorstep Portfolio Audit
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3 bg-surface-container-lowest/10 backdrop-blur-md p-5 rounded-xl">
              <p className="text-base font-semibold text-on-primary">
                Connect Directly with DO Sarthak
              </p>
              <p className="text-xs text-surface-variant">
                DO Code: {DO_CONTACT.doCode} · Western Zonal Office · Branch 961, Nashik
              </p>
              <a
                href={DO_CONTACT.phoneHref}
                className="w-full text-center py-2.5 px-4 bg-secondary text-on-secondary rounded-lg text-[13px] font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors"
              >
                Direct Line: {DO_CONTACT.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() =>
                  onOpenModal({
                    mode: 'quote',
                    planTitle: 'Custom Portfolio Architecture',
                  })
                }
                className="w-full text-center py-2.5 px-4 bg-surface-container-lowest text-primary rounded-lg text-[13px] font-semibold hover:bg-surface-container transition-colors cursor-pointer"
              >
                Schedule 1-on-1 Video Audit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 w-full pb-12">
        <div className="mb-6">
          <span className="text-xs font-bold text-secondary">
            Institutional Clarity &amp; Compliance
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-primary mt-1">
            Frequently Asked Policyholder Questions
          </h2>
          <p className="text-sm sm:text-[15px] text-on-surface-variant mt-1">
            Clear, authoritative guidance on sovereign security, lapsed plan revival, and fast-track claims.
          </p>
        </div>

        <div className="space-y-3 max-w-4xl">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={faq.q}
                className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/25 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-surface-container-low transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-primary">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-secondary shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-sm text-on-surface-variant leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
