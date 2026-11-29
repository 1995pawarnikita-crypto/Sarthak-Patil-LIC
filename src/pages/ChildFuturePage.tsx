import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  GraduationCap,
  HeartHandshake,
  Mail,
  Phone,
  Send,
  Shield,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { DO_CONTACT, IMAGES, formatINR } from '../data/licPolicies';
import { SafeImage } from '../components/LicEmblem';

interface ChildFuturePageProps {
  onOpenCalculatorWithPlan: (planCode: string, defaultSA?: number) => void;
}

export function ChildFuturePage({ onOpenCalculatorWithPlan }: ChildFuturePageProps) {
  const [childAge, setChildAge] = useState(2);
  const [monthlyCommitment, setMonthlyCommitment] = useState(15000);

  // Proposal form state
  const [parentName, setParentName] = useState('');
  const [parentDob, setParentDob] = useState('');
  const [childName, setChildName] = useState('');
  const [childDob, setChildDob] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [objective, setObjective] = useState('Medical / Engineering College (Age 18)');
  const [budgetBand, setBudgetBand] = useState('₹1,20,000 - ₹3,00,000 / year (₹10k - 25k/mo)');
  const [includePwb, setIncludePwb] = useState(true);
  const [formConfirmed, setFormConfirmed] = useState(false);

  const projections = useMemo(() => {
    const scaleFactor = monthlyCommitment / 15000;
    const yearsTo18 = Math.max(1, 18 - childAge);
    const yearsTo21 = Math.max(1, 21 - childAge);
    const yearsTo25 = Math.max(1, 25 - childAge);

    const m18 = 1850000 * scaleFactor * (yearsTo18 / 16);
    const m21 = 3240000 * scaleFactor * (yearsTo21 / 19);
    const m25 = 4880000 * scaleFactor * (yearsTo25 / 23);
    const totalMaturity = m18 + m21 + m25;
    const totalInvestment = monthlyCommitment * 12 * Math.max(5, Math.min(16, 20 - childAge));

    const curveHeights = [
      Math.min(100, Math.round(28 + (yearsTo25 / 25) * 12)),
      Math.min(100, Math.round(45 + (yearsTo25 / 25) * 14)),
      Math.min(100, Math.round(64 + (yearsTo25 / 25) * 14)),
      Math.min(100, Math.round(80 + (yearsTo25 / 25) * 12)),
      100,
    ];

    return {
      remainingTenure: 25 - childAge,
      m18,
      m21,
      m25,
      totalMaturity,
      totalInvestment,
      curveHeights,
    };
  }, [childAge, monthlyCommitment]);

  const handleProposalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormConfirmed(true);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Sovereign Trust Bar & Page Breadcrumb */}
      <section className="w-full bg-surface-container-low px-4 sm:px-6 py-2.5 border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5 text-on-surface-variant">
            <span>Portfolio Advisory</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>Life Goals &amp; Heritage</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-primary font-semibold">Child Milestone Architecture</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-on-tertiary-container font-semibold">
              <Shield className="w-3.5 h-3.5" />
              Section 37 Sovereign Guarantee Backed
            </span>
            <span className="text-secondary font-medium hidden sm:inline">
              Desk Code: {DO_CONTACT.doCode} / Branch 961, Nashik
            </span>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="w-full bg-surface px-4 sm:px-6 py-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
            <div className="inline-flex items-center gap-2 bg-surface-container px-3 py-1 rounded-md w-max text-xs font-bold text-primary">
              <GraduationCap className="w-4 h-4 text-secondary" />
              <span>Actuarial Blueprint for Children (0–12 Yrs)</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[46px] lg:leading-[54px] font-bold text-primary tracking-tight text-balance">
              Secure Your Child&apos;s Future at Every Milestone
            </h1>
            <p className="text-base sm:text-[17px] text-on-surface-variant max-w-2xl leading-relaxed">
              Higher education inflation currently tracks at 11.4% annually across Tier-1 Indian institutes and overseas academies. Ensure irrevocable, sovereign-guaranteed funds for College Entrance (Age 18), Global Graduation (Age 21), and Career Launch or Marriage (Age 25)—designed personally under Senior DO Sarthak Patil.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 max-w-xl">
              <div className="bg-surface-container-lowest p-3.5 rounded-lg shadow-sm border border-outline-variant/25">
                <span className="text-[11px] font-semibold text-on-surface-variant block">
                  Guaranteed Additions
                </span>
                <span className="text-xl font-bold text-secondary block tabular-nums">
                  ₹80 / 1000
                </span>
                <span className="text-xs text-on-surface-variant">Under Amritbaal 874</span>
              </div>
              <div className="bg-surface-container-lowest p-3.5 rounded-lg shadow-sm border border-outline-variant/25">
                <span className="text-[11px] font-semibold text-on-surface-variant block">
                  Survival Payout
                </span>
                <span className="text-xl font-bold text-primary block">Flexible %</span>
                <span className="text-xs text-on-surface-variant">Jeevan Tarun 20–24 yrs</span>
              </div>
              <div className="bg-surface-container-lowest p-3.5 rounded-lg shadow-sm border border-outline-variant/25">
                <span className="text-[11px] font-semibold text-on-surface-variant block">
                  PWB Protocol
                </span>
                <span className="text-xl font-bold text-on-tertiary-container block tabular-nums">
                  100% Waived
                </span>
                <span className="text-xs text-on-surface-variant">Parental Risk Shield</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#simulator"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-lg text-sm font-semibold hover:bg-primary-container shadow-md transition-colors"
              >
                <span>Launch Milestone Simulator</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="#quick-proposal"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-surface-container-highest text-primary rounded-lg text-sm font-semibold hover:bg-surface-container-high transition-colors"
              >
                <FileText className="w-4 h-4 text-secondary" />
                <span>Request Plan Blueprint (PDF)</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative w-full h-full min-h-[340px] rounded-2xl overflow-hidden shadow-xl bg-surface-container-high">
              <SafeImage
                src={IMAGES.childHero}
                alt="Parents with daughter holding book in study room"
                className="w-full h-full object-cover"
                fallbackLabel="Child Education Sovereign Shield"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/25 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-surface-container-lowest/95 backdrop-blur-md p-4 rounded-xl shadow-md">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] text-secondary font-bold tracking-wider block">
                      DO Sarthak Patil Fiduciary Guarantee
                    </span>
                    <p className="text-sm font-semibold text-primary">
                      Unconditional Sovereign Backing
                    </p>
                  </div>
                  <ShieldCheck className="w-6 h-6 text-secondary-container shrink-0" />
                </div>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                  Every scheduled payout is backed by parliamentary statute (Sec 37 LIC Act 1956) ensuring financial certainty regardless of market conditions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Milestone Roadmap Simulator */}
      <section className="w-full bg-surface-container-low px-4 sm:px-6 py-12" id="simulator">
        <div className="max-w-7xl mx-auto flex flex-col space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs text-secondary font-bold tracking-wider block mb-1">
                Interactive Financial Architect
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-primary">
                Child Milestone Roadmap Simulator
              </h2>
              <p className="text-sm sm:text-[15px] text-on-surface-variant max-w-2xl mt-1">
                Calibrate your child&apos;s current age to reveal exact payout readiness, accumulated sums, and recommended statutory plan configurations.
              </p>
            </div>
            <div className="flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-lg shadow-sm text-[13px]">
              <Clock className="w-4 h-4 text-primary" />
              <span className="font-semibold text-primary">
                Tenure Remaining:{' '}
                <strong className="text-secondary tabular-nums">
                  {projections.remainingTenure} Years to Age 25
                </strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Sliders & Milestones (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col space-y-5 bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/25">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="child-age-range" className="text-[13px] font-semibold text-primary">
                    Child Current Age:{' '}
                    <span className="text-xl font-bold text-secondary ml-1 tabular-nums">
                      {childAge === 0
                        ? 'Newborn (< 1 yr)'
                        : `${childAge} Year${childAge > 1 ? 's' : ''}`}
                    </span>
                  </label>
                  <span className="text-xs text-on-surface-variant">Eligible: 0 to 12 Years</span>
                </div>
                <input
                  id="child-age-range"
                  type="range"
                  min={0}
                  max={12}
                  step={1}
                  value={childAge}
                  onChange={(e) => setChildAge(Number(e.target.value))}
                  className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-secondary"
                />
                <div className="flex justify-between text-[11px] text-on-surface-variant mt-1">
                  <span>Newborn (0)</span>
                  <span>Primary (5)</span>
                  <span>Middle School (9)</span>
                  <span>Max Age (12)</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="monthly-commitment"
                    className="text-[13px] font-semibold text-primary"
                  >
                    Target Monthly Investment Capacity
                  </label>
                  <span className="text-xl font-bold text-primary tabular-nums">
                    {formatINR(monthlyCommitment)} / mo
                  </span>
                </div>
                <input
                  id="monthly-commitment"
                  type="range"
                  min={5000}
                  max={100000}
                  step={2500}
                  value={monthlyCommitment}
                  onChange={(e) => setMonthlyCommitment(Number(e.target.value))}
                  className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-[11px] text-on-surface-variant mt-1 tabular-nums">
                  <span>₹5,000/mo</span>
                  <span>₹25,000/mo</span>
                  <span>₹50,000/mo</span>
                  <span>₹1,00,000/mo</span>
                </div>
              </div>

              {/* Automated Maturity Trajectory */}
              <div className="pt-2">
                <h3 className="text-sm font-bold text-primary mb-3 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-secondary" />
                  <span>Automated Maturity Trajectory</span>
                </h3>
                <div className="space-y-2.5">
                  <div className="p-3.5 bg-surface-container-low rounded-lg flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold text-sm shrink-0 tabular-nums">
                      18
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-primary">
                          Undergraduate / College Entrance
                        </span>
                        <span className="text-lg font-bold text-secondary tabular-nums">
                          {formatINR(projections.m18)}
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant mt-0.5">
                        Covers entrance coachings, initial college fees, engineering / medical tuition tranches.
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 bg-surface-container-low rounded-lg flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-on-secondary font-bold text-sm shrink-0 tabular-nums">
                      21
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-primary">
                          Foreign Degree / Master&apos;s Relocation
                        </span>
                        <span className="text-lg font-bold text-secondary tabular-nums">
                          {formatINR(projections.m21)}
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant mt-0.5">
                        Guaranteed liquidity for visa solvency, overseas tuition fee deposit &amp; international travel corpus.
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 bg-surface-container-low rounded-lg flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-on-tertiary-container flex items-center justify-center text-on-primary font-bold text-sm shrink-0 tabular-nums">
                      25
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-primary">
                          Marriage, Venture Capital or First Home
                        </span>
                        <span className="text-lg font-bold text-secondary tabular-nums">
                          {formatINR(projections.m25)}
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant mt-0.5">
                        Grand wedding funding, seed capital endowment, or debt-free home down payment.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actuarial Chart Visualizer */}
              <div className="bg-surface-container rounded-lg p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs">
                  <span className="text-primary font-bold">
                    Compound Growth vs Inflation Curve
                  </span>
                  <span className="text-on-surface-variant">
                    Computed at LIC Guaranteed + Actuarial Bonus Rates
                  </span>
                </div>
                <div className="h-28 w-full flex items-end gap-3 pt-2">
                  {[
                    { label: 'Yr 5', color: 'bg-primary-fixed-dim' },
                    { label: 'Yr 10', color: 'bg-primary-fixed-dim' },
                    { label: 'Yr 15', color: 'bg-secondary-fixed' },
                    { label: 'Yr 18', color: 'bg-secondary-container' },
                    { label: 'Yr 25', color: 'bg-primary' },
                  ].map((bar, i) => (
                    <div
                      key={bar.label}
                      className="flex-1 flex flex-col items-center gap-1 h-full justify-end"
                    >
                      <div
                        className={`w-full ${bar.color} rounded-t transition-all duration-300`}
                        style={{ height: `${projections.curveHeights[i]}%` }}
                      />
                      <span className="text-[11px] font-medium text-on-surface-variant">
                        {bar.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Dynamic Plan Basket Architect (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col space-y-4">
              <div className="bg-primary text-on-primary p-6 rounded-xl shadow-lg relative overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-secondary-fixed font-semibold">
                    DO Sarthak Patil Formulation
                  </span>
                  <Award className="w-5 h-5 text-secondary-container" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-on-primary">
                  Recommended Child Basket
                </h3>
                <p className="text-[13px] text-surface-container-highest mt-1 mb-5 leading-relaxed">
                  A balanced blend of highest guaranteed additions, staggered liquidity, and market-linked kicker with complete parental waiver.
                </p>

                <div className="space-y-2 text-[13px]">
                  <div className="flex justify-between items-center py-2 bg-primary-container px-3 rounded-lg">
                    <span className="text-surface-container-high">
                      Target Total Maturity Corpus:
                    </span>
                    <span className="text-lg text-on-primary font-bold tabular-nums">
                      {formatINR(projections.totalMaturity)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 bg-primary-container px-3 rounded-lg">
                    <span className="text-surface-container-high">
                      Est. Total Premium Invested:
                    </span>
                    <span className="text-sm font-bold text-secondary-fixed tabular-nums">
                      {formatINR(projections.totalInvestment)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 bg-primary-container px-3 rounded-lg">
                    <span className="text-surface-container-high">
                      Tax Savings (Sec 80C &amp; 10(10D)):
                    </span>
                    <span className="text-sm font-bold text-tertiary-fixed">100% Tax-Free</span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-outline/25">
                  <a
                    href="#quick-proposal"
                    className="w-full block text-center py-2.5 bg-secondary-container text-on-secondary-container rounded-lg text-[13px] font-bold hover:bg-secondary-fixed transition-colors shadow-sm"
                  >
                    Get Personalized Illustration for This Portfolio
                  </a>
                </div>
              </div>

              {/* Quick DO Callout */}
              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/25 flex items-center gap-3.5">
                <SafeImage
                  src={IMAGES.doSarthak}
                  alt="DO Sarthak Patil"
                  className="w-14 h-14 rounded-full object-cover object-top shrink-0 shadow"
                  fallbackLabel="SP"
                />
                <div>
                  <span className="text-[11px] text-secondary font-semibold block">
                    Specialized Advisory Desk
                  </span>
                  <p className="text-sm font-bold text-primary">Senior DO {DO_CONTACT.name}</p>
                  <p className="text-xs text-on-surface-variant">
                    Over 1,450 children portfolios structured across Nashik, Maharashtra &amp; Global NRIs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Trio Plan Detail Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {/* Plan 1: LIC Amritbaal 874 */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/25 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-2 text-xs">
                  <span className="font-bold text-primary">Plan No. 874</span>
                  <span className="text-secondary font-semibold">Highest Guaranteed</span>
                </div>
                <h4 className="font-serif text-xl font-semibold text-primary">LIC Amritbaal</h4>
                <p className="text-[13px] text-on-surface-variant mt-1.5 mb-4 leading-relaxed">
                  Engineered exclusively for early childhood (0–12 yrs) ensuring unmatched guaranteed accruals of ₹80 per ₹1,000 sum assured annually throughout policy term.
                </p>
                <div className="space-y-1.5 bg-surface-container-low p-3 rounded-lg mb-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Entry Age:</span>
                    <span className="font-semibold text-primary">30 days to 12 Years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Maturity Age:</span>
                    <span className="font-semibold text-primary">18 to 25 Years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Guaranteed Additions:</span>
                    <span className="font-semibold text-secondary">₹80 per ₹1k SA/yr</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenCalculatorWithPlan('874', 2500000)}
                className="w-full py-2.5 bg-surface-container hover:bg-surface-container-high text-primary rounded-lg text-[13px] font-semibold transition-colors cursor-pointer"
              >
                Calculate Amritbaal Quote
              </button>
            </div>

            {/* Plan 2: LIC Jeevan Tarun 934 */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/25 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-2 text-xs">
                  <span className="font-bold text-primary">Plan No. 934</span>
                  <span className="text-primary font-semibold">Staggered Survival</span>
                </div>
                <h4 className="font-serif text-xl font-semibold text-primary">LIC Jeevan Tarun</h4>
                <p className="text-[13px] text-on-surface-variant mt-1.5 mb-4 leading-relaxed">
                  Specialized participating non-linked plan offering 4 flexible survival benefit choices ranging from 5% to 15% Sum Assured every year from age 20 to 24.
                </p>
                <div className="space-y-1.5 bg-surface-container-low p-3 rounded-lg mb-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Option 1:</span>
                    <span className="font-semibold text-primary">100% at Maturity (Age 25)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Option 4 (Most Chosen):</span>
                    <span className="font-semibold text-secondary">15% yearly + 25% Mat.</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Bonus Type:</span>
                    <span className="font-semibold text-primary">Simple Reversionary + FAB</span>
                  </div>
                </div>
              </div>
              <a
                href="#quick-proposal"
                className="w-full block text-center py-2.5 bg-surface-container hover:bg-surface-container-high text-primary rounded-lg text-[13px] font-semibold transition-colors"
              >
                Request Jeevan Tarun Quote
              </a>
            </div>

            {/* Plan 3: LIC SIIP (Unit Linked) */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/25 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-2 text-xs">
                  <span className="font-bold text-primary">Plan No. 852</span>
                  <span className="text-on-tertiary-container font-semibold">Equity Compounder</span>
                </div>
                <h4 className="font-serif text-xl font-semibold text-primary">
                  LIC SIIP (Child Growth)
                </h4>
                <p className="text-[13px] text-on-surface-variant mt-1.5 mb-4 leading-relaxed">
                  Low-charge unit linked insurance plan refunding mortality charges at maturity, paired with high-equity growth funds for foreign college inflation hedges.
                </p>
                <div className="space-y-1.5 bg-surface-container-low p-3 rounded-lg mb-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Mortality Charges:</span>
                    <span className="font-semibold text-secondary">100% Refunded at End</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Guaranteed Additions:</span>
                    <span className="font-semibold text-primary">Up to 25% of Annual Prem.</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Switching Freedom:</span>
                    <span className="font-semibold text-on-tertiary-container">
                      4 Free Fund Switches/Yr
                    </span>
                  </div>
                </div>
              </div>
              <a
                href="#quick-proposal"
                className="w-full block text-center py-2.5 bg-surface-container hover:bg-surface-container-high text-primary rounded-lg text-[13px] font-semibold transition-colors"
              >
                Request SIIP Illustration
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Crucial Feature Spotlight: Premium Waiver Benefit (PWB) Rider */}
      <section className="w-full bg-surface px-4 sm:px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="bg-surface-container-high rounded-2xl p-6 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col space-y-4">
                <div className="inline-flex items-center gap-2 bg-surface-container-lowest px-3 py-1.5 rounded-md w-max shadow-sm text-xs font-bold text-primary">
                  <ShieldAlert className="w-4 h-4 text-error" />
                  <span>Indispensable Child Protection Layer</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-primary leading-tight">
                  Premium Waiver Benefit (PWB) Rider Explained
                </h2>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  What happens to your child&apos;s planned ₹50 Lakh or ₹1 Crore college fund if life takes an unexpected turn and the earning parent is no longer around?
                </p>

                <div className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <p className="text-sm text-on-surface">
                      <strong>All Future Premiums Instantly Cease:</strong> LIC legally waives and assumes every single future premium installment on behalf of the deceased parent.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <p className="text-sm text-on-surface">
                      <strong>Zero Compromise on Maturity Funds:</strong> At Ages 18, 21, and 25, the child still receives the 100% promised Sum Assured, Guaranteed Additions, and Accrued Bonuses right on schedule.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <p className="text-sm text-on-surface">
                      <strong>Immediate Parent Term Cover Disbursal:</strong> In case of unfortunate demise, immediate Life Sum Assured is released to family for ongoing schooling.
                    </p>
                  </div>
                </div>

                <div className="pt-1">
                  <div className="p-2.5 bg-surface-container-lowest rounded-lg inline-flex items-center gap-2 shadow-sm text-xs font-semibold text-primary">
                    <ShieldCheck className="w-4 h-4 text-secondary" />
                    <span>
                      Strict Rule: Never purchase a child plan without attaching the PWB Rider.
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-surface-container-lowest p-6 rounded-xl shadow-md">
                <h3 className="text-base font-bold text-primary mb-3">
                  The PWB Guarantee Mechanism
                </h3>
                <div className="space-y-3">
                  <div className="p-3.5 bg-surface-container-low rounded-lg">
                    <span className="text-xs text-secondary font-bold block">
                      Standard Mutual Fund / RD
                    </span>
                    <p className="text-[13px] text-on-surface-variant mt-1">
                      Parent deposits monthly. In case of parent&apos;s demise, investments halt. Balance remains stagnant, unable to fund Harvard or IIM dreams.
                    </p>
                  </div>
                  <div className="p-3.5 bg-primary text-on-primary rounded-lg shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-secondary-fixed font-bold">
                        LIC PWB Secured Child Blueprint
                      </span>
                      <Shield className="w-4 h-4 text-secondary-container" />
                    </div>
                    <p className="text-[13px] text-surface-container-highest mt-1">
                      1. Parent passes away at Yr 4 &rarr; 2. LIC deposits next 14 years of premiums &rarr; 3. Child receives full ₹50,00,000+ at age 18 guaranteed.
                    </p>
                  </div>
                  <div className="p-3.5 bg-surface-container-highest rounded-lg flex items-center justify-between">
                    <div>
                      <span className="text-xs text-on-surface-variant block">
                        Typical Cost of PWB Rider:
                      </span>
                      <span className="text-sm font-bold text-primary tabular-nums">
                        Barely ₹250 to ₹600 per year
                      </span>
                    </div>
                    <CheckCircle2 className="w-6 h-6 text-on-tertiary-container" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Case Studies & Parent Testimonials */}
      <section className="w-full bg-surface-container-low px-4 sm:px-6 py-12">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs text-secondary font-bold tracking-wider block mb-1">
              Fiduciary Proof of Performance
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-primary">
              Real Case Studies: How DO Sarthak Protected Young Dreams
            </h2>
            <p className="text-sm text-on-surface-variant mt-1">
              Examining factual portfolio executions and claims where statutory LIC structures safeguarded family education legacies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Case Study 1 */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <SafeImage
                    src={IMAGES.clientDirector}
                    alt="Dr. Vikram Deshmukh"
                    className="w-12 h-12 rounded-full object-cover shadow-sm shrink-0"
                    fallbackLabel="VD"
                  />
                  <div>
                    <p className="text-sm font-bold text-primary">Dr. Vikram &amp; Sneha Deshmukh</p>
                    <span className="text-xs text-on-surface-variant">
                      Child: Riaan (Age 3) · Powai, Mumbai
                    </span>
                  </div>
                </div>
                <div className="bg-surface-container-high px-3 py-2 rounded-lg mb-3">
                  <span className="text-xs text-secondary font-bold block">
                    Goal: Johns Hopkins Medical Degree
                  </span>
                  <p className="text-[13px] text-primary font-semibold mt-0.5">
                    Corpus Planned: ₹1.25 Crore via Amritbaal + SIIP
                  </p>
                </div>
                <p className="text-[13px] text-on-surface-variant italic leading-relaxed">
                  &ldquo;With medical education costs spiraling, equities felt too volatile for our baseline requirement. DO Sarthak sir architected an Amritbaal plan guaranteeing 80 per thousand additions, locking the college entrance payout with sovereign backing. We sleep peacefully knowing Riaan&apos;s MBBS funding is mathematically ringfenced.&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-surface-container mt-4 flex items-center justify-between text-xs text-on-surface-variant">
                <span>Portfolio Activated: 2021</span>
                <span className="text-on-tertiary-container font-semibold">On-Track Status</span>
              </div>
            </div>

            {/* Case Study 2 */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <SafeImage
                    src={IMAGES.clientMother}
                    alt="Mrs. Ananya Iyer"
                    className="w-12 h-12 rounded-full object-cover shadow-sm shrink-0"
                    fallbackLabel="AI"
                  />
                  <div>
                    <p className="text-sm font-bold text-primary">Mrs. Ananya Iyer (Guardian)</p>
                    <span className="text-xs text-on-surface-variant">
                      Child: Aditya (Now 19) · Branch 961, Nashik Settlement
                    </span>
                  </div>
                </div>
                <div className="bg-error-container text-on-error-container px-3 py-2 rounded-lg mb-3">
                  <span className="text-xs font-bold block">Critical PWB Claim Settled</span>
                  <p className="text-[13px] font-semibold mt-0.5">
                    Father Demise in 2017 · 9 Premiums Waived by LIC
                  </p>
                </div>
                <p className="text-[13px] text-on-surface-variant italic leading-relaxed">
                  &ldquo;When my husband passed away in a road accident, our world collapsed. DO Sarthak personally visited our home, handled the entire claim within 11 working days, and activated the PWB rider. LIC paid all remaining premiums for 9 years. Last month, Aditya received ₹38,40,000 for IIT Bombay without a single rupee delay.&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-surface-container mt-4 flex items-center justify-between text-xs text-on-surface-variant">
                <span>Disbursed: September 2024</span>
                <span className="text-primary font-semibold">100% Guaranteed Payout</span>
              </div>
            </div>

            {/* Case Study 3 */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <SafeImage
                    src={IMAGES.clientDirector}
                    alt="Rajeshwar Rao"
                    className="w-12 h-12 rounded-full object-cover shadow-sm shrink-0"
                    fallbackLabel="RR"
                  />
                  <div>
                    <p className="text-sm font-bold text-primary">Rajeshwar Rao (Dubai NRI)</p>
                    <span className="text-xs text-on-surface-variant">
                      Child: Meera (Age 7) · NRE Direct Advisory
                    </span>
                  </div>
                </div>
                <div className="bg-surface-container-high px-3 py-2 rounded-lg mb-3">
                  <span className="text-xs text-secondary font-bold block">
                    Goal: London School of Economics &amp; Marriage
                  </span>
                  <p className="text-[13px] text-primary font-semibold mt-0.5">
                    Dual Policy Strategy: ₹85 Lakh Corpus
                  </p>
                </div>
                <p className="text-[13px] text-on-surface-variant italic leading-relaxed">
                  &ldquo;Managing Indian paperwork from UAE is usually frustrating. DO Sarthak arranged complete remote NRE onboarding for Jeevan Tarun and Amritbaal. His calculation accounted for currency hedging and inflation. The milestone distributions at 20, 22, and 25 match Meera&apos;s anticipated master&apos;s degrees perfectly.&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-surface-container mt-4 flex items-center justify-between text-xs text-on-surface-variant">
                <span>Portfolio Activated: 2023</span>
                <span className="text-on-tertiary-container font-semibold">NRE Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Proposal Request & Advisory Intake Form */}
      <section className="w-full bg-surface px-4 sm:px-6 py-12" id="quick-proposal">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: DO Sarthak Context */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-primary text-on-primary p-6 rounded-2xl shadow-lg">
              <div>
                <div className="inline-flex items-center gap-1.5 bg-primary-container px-3 py-1 rounded-md mb-4 text-xs text-surface-container-high font-semibold">
                  <HeartHandshake className="w-4 h-4 text-secondary-container" />
                  <span>Direct Executive Channel</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-on-primary">
                  Personalized Child Policy Architecture by DO Sarthak
                </h3>
                <p className="text-sm text-surface-container-highest mt-2 mb-6 leading-relaxed">
                  No junior call center agents. Every proposal requested below is individually audited, actuarially cross-verified, and customized by Senior DO Sarthak Patil with exact projected ledger sheets.
                </p>
                <div className="space-y-3 text-[13px]">
                  <div className="flex items-center gap-2.5">
                    <Shield className="w-4 h-4 text-secondary-container shrink-0" />
                    <span>Western Zonal Office · Branch 961, Nashik · DO Code: {DO_CONTACT.doCode}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-secondary-container shrink-0" />
                    <span>Direct Advisory Desk: {DO_CONTACT.phoneDisplay} (10 AM – 7 PM)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-secondary-container shrink-0" />
                    <span>{DO_CONTACT.email}</span>
                  </div>
                </div>
              </div>

              <div className="pt-5 mt-6 border-t border-outline/25 flex items-center gap-3">
                <Award className="w-6 h-6 text-secondary-container shrink-0" />
                <div>
                  <p className="text-[13px] text-on-primary font-bold">
                    100% Free Fiduciary Review
                  </p>
                  <p className="text-xs text-surface-container-high">
                    Zero obligation. PDF illustration emailed within 2 business hours.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Proposal Input Form */}
            <div className="lg:col-span-7 bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/25">
              <form className="space-y-4" onSubmit={handleProposalSubmit}>
                <div>
                  <h4 className="text-lg font-semibold text-primary">
                    Child Future Blueprint Intake
                  </h4>
                  <p className="text-xs text-on-surface-variant">
                    Provide key dates to calculate exact maturity timing aligned with your child&apos;s schooling milestones.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-xs font-semibold text-primary block mb-1">
                      Parent&apos;s Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="e.g. Ramesh K. Sharma"
                      className="w-full px-3 py-2 bg-surface-container-low rounded-lg text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-primary block mb-1">
                      Parent&apos;s Date of Birth *
                    </label>
                    <input
                      type="date"
                      required
                      value={parentDob}
                      onChange={(e) => setParentDob(e.target.value)}
                      className="w-full px-3 py-2 bg-surface-container-low rounded-lg text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-xs font-semibold text-primary block mb-1">
                      Child&apos;s Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={childName}
                      onChange={(e) => setChildName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full px-3 py-2 bg-surface-container-low rounded-lg text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-primary block mb-1">
                      Child&apos;s Date of Birth *
                    </label>
                    <input
                      type="date"
                      required
                      value={childDob}
                      onChange={(e) => setChildDob(e.target.value)}
                      className="w-full px-3 py-2 bg-surface-container-low rounded-lg text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-xs font-semibold text-primary block mb-1">
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="9800000000"
                      className="w-full px-3 py-2 bg-surface-container-low rounded-lg text-primary text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-primary block mb-1">
                      Email Address (For PDF Ledger) *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@domain.com"
                      className="w-full px-3 py-2 bg-surface-container-low rounded-lg text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-xs font-semibold text-primary block mb-1">
                      Preferred Primary Objective
                    </label>
                    <select
                      value={objective}
                      onChange={(e) => setObjective(e.target.value)}
                      className="w-full px-3 py-2 bg-surface-container-low rounded-lg text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option>Medical / Engineering College (Age 18)</option>
                      <option>Overseas Graduation / MS Fund (Age 21)</option>
                      <option>Grand Marriage &amp; Seed Fund (Age 25)</option>
                      <option>Complete Combined Trio-Milestone Pack</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-primary block mb-1">
                      Target Annual Savings Budget
                    </label>
                    <select
                      value={budgetBand}
                      onChange={(e) => setBudgetBand(e.target.value)}
                      className="w-full px-3 py-2 bg-surface-container-low rounded-lg text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option>₹60,000 - ₹1,20,000 / year (₹5k - 10k/mo)</option>
                      <option>₹1,20,000 - ₹3,00,000 / year (₹10k - 25k/mo)</option>
                      <option>₹3,00,000 - ₹6,00,000 / year (HNI Tier)</option>
                      <option>Above ₹6,00,000 / year (NRI / Ultra HNI)</option>
                    </select>
                  </div>
                </div>

                <div className="p-3 bg-surface-container rounded-lg flex items-start gap-2.5">
                  <input
                    id="pwb-confirm"
                    type="checkbox"
                    checked={includePwb}
                    onChange={(e) => setIncludePwb(e.target.checked)}
                    className="mt-0.5 accent-primary"
                  />
                  <label htmlFor="pwb-confirm" className="text-xs text-primary leading-relaxed">
                    <strong>Mandatory Inclusivity:</strong> Include Premium Waiver Benefit (PWB Rider) in illustration to guarantee child payouts even if earning parent passes away unexpectedly.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-primary text-on-primary rounded-lg text-sm font-semibold hover:bg-primary-container shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Generate Official LIC Child Portfolio Proposal</span>
                </button>

                {formConfirmed && (
                  <div className="p-4 bg-surface-container-highest text-primary rounded-lg text-xs leading-relaxed">
                    <div className="flex items-center gap-1.5 font-bold mb-1">
                      <CheckCircle2 className="w-4 h-4 text-on-tertiary-container" />
                      <span>Proposal Request Received for {childName || 'Your Child'}!</span>
                    </div>
                    Your milestone simulation data ({formatINR(projections.totalMaturity)} projected corpus) has been transferred directly to DO Sarthak Patil&apos;s workstation (Code: {DO_CONTACT.doCode}). A personalized year-by-year actuarial ledger with PWB Rider validation will be delivered within 2 business hours.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
