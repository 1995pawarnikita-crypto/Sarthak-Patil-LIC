import React, { useMemo, useState } from 'react';
import {
  Award,
  BadgeCheck,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
  Landmark,
  Lock,
  MessageCircle,
  Quote,
  RotateCcw,
  Scale,
  SearchX,
  Send,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import { DO_CONTACT, GUIDANCE_POLICIES, IMAGES, formatINR } from '../data/licPolicies';
import { GoalCategory, TenureHorizon } from '../types/lic';
import { SafeImage } from '../components/LicEmblem';

interface InteractiveGuidancePageProps {
  onOpenCalculatorWithPlan: (planCode: string, defaultSA?: number) => void;
  onBookConsultation: () => void;
}

const GOAL_FILTERS: { id: GoalCategory; label: string }[] = [
  { id: 'all', label: 'All Portfolios' },
  { id: 'income', label: 'Guaranteed Lifetime Pension' },
  { id: 'child', label: 'Child Higher Education' },
  { id: 'term', label: 'High Life Cover (Term)' },
  { id: 'wealth', label: 'Wealth Creation' },
  { id: 'wholelife', label: 'Whole Life Family Security' },
];

export function InteractiveGuidancePage({
  onOpenCalculatorWithPlan,
}: InteractiveGuidancePageProps) {
  // Wizard state
  const [age, setAge] = useState(35);
  const [budget, setBudget] = useState(15000);
  const [goal, setGoal] = useState<GoalCategory>('all');
  const [tenure, setTenure] = useState<TenureHorizon>('all');

  // Instant Fast-Quote Estimator state
  const [calcPlan, setCalcPlan] = useState<'871' | '874' | '875' | '936' | '852' | '862'>('936');
  const [calcAge, setCalcAge] = useState(32);
  const [calcSA, setCalcSA] = useState(1000000);

  // Callback booking form state
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadCity, setLeadCity] = useState('');
  const [leadTime, setLeadTime] = useState('Immediate / Next 30 Minutes');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const filteredPolicies = useMemo(() => {
    return GUIDANCE_POLICIES.filter((p) => {
      const matchesAge = age >= p.minAge && age <= p.maxAge;
      const matchesBudget = budget >= p.minBudget;
      const matchesGoal = goal === 'all' || p.categories.includes(goal);
      const matchesTenure = tenure === 'all' || p.tenures.includes(tenure);
      return matchesAge && matchesBudget && matchesGoal && matchesTenure;
    });
  }, [age, budget, goal, tenure]);

  const resetFilters = () => {
    setAge(35);
    setBudget(15000);
    setGoal('all');
    setTenure('all');
  };

  const quickCalculation = useMemo(() => {
    let monthlyPrem: number | string = 0;
    let cover = calcSA;
    let estMaturity = '';

    if (calcPlan === '871') {
      monthlyPrem = Math.round((calcSA * 0.082) / 12);
      cover = Math.round(calcSA * 1.25);
      estMaturity = `${formatINR(calcSA * 0.1)} / yr for life`;
    } else if (calcPlan === '874') {
      monthlyPrem = Math.round((calcSA * 0.075) / 12);
      cover = calcSA;
      estMaturity = formatINR(calcSA * 2.2);
    } else if (calcPlan === '875') {
      monthlyPrem = Math.round((calcSA * 0.00095 * (calcAge / 30)) / 12);
      cover = calcSA;
      estMaturity = 'Pure Protection Plan';
    } else if (calcPlan === '936') {
      monthlyPrem = Math.round((calcSA * 0.048 * (calcAge / 30)) / 12);
      cover = Math.round(calcSA * 1.3);
      estMaturity = formatINR(calcSA * 2.64);
    } else if (calcPlan === '852') {
      monthlyPrem = Math.round((calcSA * 0.05) / 12);
      cover = calcSA;
      estMaturity = `${formatINR(calcSA * 2.8)} (@12% NAV)`;
    } else {
      monthlyPrem = 'One-Time Deposit';
      cover = calcSA;
      estMaturity = `${formatINR((calcSA * 0.068) / 12)} / mo`;
    }

    return {
      monthlyLabel: typeof monthlyPrem === 'number' ? formatINR(monthlyPrem) : monthlyPrem,
      coverLabel: formatINR(cover),
      maturityLabel: estMaturity,
    };
  }, [calcPlan, calcAge, calcSA]);

  const handleLoadQuickQuote = (planId: string, defaultSA: number) => {
    const map: Record<string, '871' | '874' | '875' | '936' | '852' | '862'> = {
      '871': '871',
      '874': '874',
      '875': '875',
      '936': '936',
      '852': '852',
      '862': '862',
    };
    setCalcPlan(map[planId] || '936');
    setCalcSA(Math.min(10000000, Math.max(200000, defaultSA)));
    const el = document.getElementById('consultation-desk');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setLeadName('');
      setLeadPhone('');
      setLeadCity('');
    }, 5500);
  };

  const getBadgeStyle = (tone: string) => {
    switch (tone) {
      case 'tertiary':
        return 'bg-tertiary-fixed text-on-tertiary-fixed';
      case 'primary-fixed':
        return 'bg-primary-fixed text-on-primary-fixed';
      case 'secondary':
        return 'bg-secondary-container text-on-secondary-container';
      case 'surface':
        return 'bg-surface-container-highest text-primary';
      case 'dark':
        return 'bg-tertiary text-on-tertiary';
      default:
        return 'bg-secondary-fixed text-on-secondary-fixed';
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Sovereign Trust & Direct Authority Banner */}
      <section className="relative w-full overflow-hidden bg-primary text-on-primary">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg
            className="w-full h-full"
            preserveAspectRatio="none"
            viewBox="0 0 1000 1000"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M0,1000 C300,800 400,600 1000,800 L1000,0 L0,0 Z" fill="currentColor" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Sovereign Headline & Narrative */}
            <div className="lg:col-span-8 flex flex-col space-y-4">
              <div className="inline-flex items-center gap-2 bg-primary-container/80 text-secondary-fixed px-3 py-1.5 rounded-md w-fit text-xs font-semibold tracking-wide">
                <ShieldCheck className="w-4 h-4 text-secondary-container" />
                <span>Executive Direct Desk · Western Zonal Office, Nashik</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[46px] lg:leading-[54px] font-bold text-on-primary tracking-tight text-balance">
                India&apos;s Most Trusted Life Cover,{' '}
                <span className="text-secondary-container">Guided Personally</span> by Sarthak Patil
              </h1>

              <p className="text-base sm:text-lg text-primary-fixed max-w-3xl leading-relaxed">
                Explore latest 2024–2025 LIC policies backed by the 100% Sovereign Guarantee of the Government of India under Section 37 of the LIC Act. Secure lifetime tax-free cash flows under Section 10(10D), fortified family legacy protection, and bespoke financial milestones tailored directly to your household.
              </p>

              {/* Interactive Goal Filters */}
              <div className="pt-2">
                <span className="block text-xs font-semibold text-surface-container-highest tracking-wider mb-2">
                  Quick Goal Architect: Select Focus
                </span>
                <div className="flex flex-wrap gap-2">
                  {GOAL_FILTERS.map((item) => {
                    const active = goal === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setGoal(item.id)}
                        className={`px-3.5 py-1.5 rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-secondary-container text-on-secondary-container'
                            : 'bg-primary-container text-on-primary hover:bg-surface-container-highest hover:text-primary'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Micro Metric Proofpoints */}
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                <div className="bg-primary-container/60 p-3.5 rounded-lg">
                  <span className="text-[11px] font-semibold text-surface-container-highest block">
                    Claim Settlement
                  </span>
                  <span className="text-2xl font-bold text-secondary-container tabular-nums">
                    99.4%
                  </span>
                  <span className="text-xs text-surface-dim block">Speed-Track Settled</span>
                </div>
                <div className="bg-primary-container/60 p-3.5 rounded-lg">
                  <span className="text-[11px] font-semibold text-surface-container-highest block">
                    Govt. Protection
                  </span>
                  <span className="text-2xl font-bold text-on-primary tabular-nums">Sec 37</span>
                  <span className="text-xs text-surface-dim block">100% Guaranteed</span>
                </div>
                <div className="bg-primary-container/60 p-3.5 rounded-lg">
                  <span className="text-[11px] font-semibold text-surface-container-highest block">
                    Exempt Maturity
                  </span>
                  <span className="text-2xl font-bold text-tertiary-fixed tabular-nums">
                    10(10D)
                  </span>
                  <span className="text-xs text-surface-dim block">Tax-Free Inflow</span>
                </div>
                <div className="bg-primary-container/60 p-3.5 rounded-lg">
                  <span className="text-[11px] font-semibold text-surface-container-highest block">
                    Families Protected
                  </span>
                  <span className="text-2xl font-bold text-secondary-fixed tabular-nums">
                    4,800+
                  </span>
                  <span className="text-xs text-surface-dim block">Western Zone Desk</span>
                </div>
              </div>
            </div>

            {/* Right: Official DO Officer Credential Card */}
            <div className="lg:col-span-4">
              <div className="bg-surface-container-lowest text-on-surface rounded-xl shadow-xl overflow-hidden">
                <div className="bg-gradient-to-r from-secondary-container to-secondary p-4 text-on-primary">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-wider text-on-secondary">
                      Government of India Enterprise
                    </span>
                    <Landmark className="w-5 h-5" />
                  </div>
                  <p className="text-base font-bold mt-1 text-on-primary">
                    Life Insurance Corporation of India
                  </p>
                  <p className="text-xs text-on-secondary/90">
                    Western Zonal Office · Branch 961, Nashik
                  </p>
                </div>

                <div className="p-4 flex flex-col space-y-4">
                  <div className="flex items-center gap-3.5">
                    <SafeImage
                      src={IMAGES.doSarthak}
                      alt="Senior Development Officer Sarthak Patil"
                      className="w-20 h-20 rounded-full object-cover object-top shadow-md shrink-0"
                      fallbackLabel="DO Sarthak"
                    />
                    <div>
                      <span className="font-serif text-xl font-semibold text-primary block leading-tight">
                        {DO_CONTACT.name}
                      </span>
                      <span className="text-[13px] text-secondary block font-bold">
                        {DO_CONTACT.title}
                      </span>
                      <span className="text-xs text-on-surface-variant block mt-0.5">
                        DO Code:{' '}
                        <strong className="text-primary font-mono tabular-nums">
                          {DO_CONTACT.doCode}
                        </strong>
                      </span>
                    </div>
                  </div>

                  {/* Badges Grid */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-surface-container-low p-2.5 rounded-lg flex items-center gap-2">
                      <Award className="w-4 h-4 text-secondary shrink-0" />
                      <div>
                        <span className="text-[11px] text-on-surface-variant block">Experience</span>
                        <span className="text-sm text-primary font-bold tabular-nums">
                          5+ Years
                        </span>
                      </div>
                    </div>
                    <div className="bg-surface-container-low p-2.5 rounded-lg flex items-center gap-2">
                      <BadgeCheck className="w-4 h-4 text-on-tertiary-container shrink-0" />
                      <div>
                        <span className="text-[11px] text-on-surface-variant block">Branch</span>
                        <span className="text-sm text-primary font-bold">Branch 961, Nashik</span>
                      </div>
                    </div>
                  </div>

                  {/* Official Note */}
                  <div className="bg-surface-container p-3 rounded-lg flex items-start gap-2">
                    <Quote className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <p className="text-xs text-on-surface-variant italic leading-relaxed">
                      &ldquo;Every rupee entrusted to LIC holds a statutory sovereign guarantee from the Parliament of India. My desk guarantees zero paperwork roadblocks and end-to-end doorstep settlement.&rdquo;
                    </p>
                  </div>

                  {/* Quick Officer Desk Actions */}
                  <div className="flex flex-col gap-2">
                    <a
                      href="#consultation-desk"
                      className="w-full text-center py-2.5 px-4 bg-primary text-on-primary text-[13px] font-semibold rounded-lg shadow hover:bg-primary-container transition-colors flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book Priority 1-on-1 Portfolio Review</span>
                    </a>
                    <a
                      href={`${DO_CONTACT.whatsappBase}?text=${encodeURIComponent(
                        'Hello DO Sarthak Patil, I am exploring new LIC plans and need customized guidance.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full text-center py-2.5 px-4 bg-tertiary-container text-on-tertiary text-[13px] font-semibold rounded-lg shadow-sm hover:opacity-95 transition-opacity flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Direct WhatsApp Line: {DO_CONTACT.phoneDisplay}</span>
                    </a>
                  </div>
                </div>

                {/* Footer Badge */}
                <div className="bg-surface-container-high px-4 py-2 flex items-center justify-between text-on-surface-variant text-xs">
                  <span>IRDAI DO Direct Desk #{DO_CONTACT.doCode}</span>
                  <span className="text-secondary font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Active Registrar
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Policy Recommendation Engine */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 w-full">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold text-secondary tracking-wider block">
              Actuarial Decision Matrix
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-primary tracking-tight mt-1">
              Interactive Policy Recommendation Wizard
            </h2>
            <p className="text-sm sm:text-[15px] text-on-surface-variant max-w-2xl mt-1">
              Calibrate your family stage, disposable monthly capacity, and financial security goals to reveal the exact LIC plans tailored for maximum sovereign yield.
            </p>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 bg-surface-container hover:bg-surface-container-high text-primary text-[13px] font-semibold rounded-lg flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Reset Filters
          </button>
        </div>

        {/* Wizard Filter Strip */}
        <div className="bg-surface-container-low rounded-xl p-5 shadow-sm mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Filter 1: Age */}
            <div className="flex flex-col space-y-2">
              <label
                htmlFor="filter-age"
                className="text-xs font-bold text-primary flex items-center justify-between"
              >
                <span>Your Current Age</span>
                <span className="text-xl font-bold text-secondary tabular-nums">{age} Yrs</span>
              </label>
              <input
                id="filter-age"
                type="range"
                min={18}
                max={65}
                step={1}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full accent-primary h-2 bg-surface-container-highest rounded cursor-pointer"
              />
              <div className="flex justify-between text-on-surface-variant text-[11px] tabular-nums">
                <span>18 Yrs</span>
                <span>40 Yrs</span>
                <span>65 Yrs</span>
              </div>
            </div>

            {/* Filter 2: Monthly Investment Target */}
            <div className="flex flex-col space-y-2">
              <label
                htmlFor="filter-budget"
                className="text-xs font-bold text-primary flex items-center justify-between"
              >
                <span>Monthly Savings Target</span>
                <span className="text-xl font-bold text-primary tabular-nums">
                  {formatINR(budget)}
                  {budget >= 100000 ? '+' : ''}
                </span>
              </label>
              <input
                id="filter-budget"
                type="range"
                min={2000}
                max={100000}
                step={1000}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full accent-secondary-container h-2 bg-surface-container-highest rounded cursor-pointer"
              />
              <div className="flex justify-between text-on-surface-variant text-[11px] tabular-nums">
                <span>₹2,000/mo</span>
                <span>₹50,000/mo</span>
                <span>₹1,00,000+</span>
              </div>
            </div>

            {/* Filter 3: Primary Objective */}
            <div className="flex flex-col space-y-1.5">
              <label htmlFor="filter-goal" className="text-xs font-bold text-primary">
                Primary Objective
              </label>
              <select
                id="filter-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value as GoalCategory)}
                className="w-full bg-surface-container-lowest text-on-surface text-sm py-2.5 px-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Goals (Show All 6 Plans)</option>
                <option value="income">Guaranteed Lifetime Pension / Income</option>
                <option value="child">Child Higher Education Fund</option>
                <option value="term">Maximum Pure Term Insurance (Death Cover)</option>
                <option value="wealth">Tax-Free High Wealth Accumulation</option>
                <option value="wholelife">Whole Life Multi-Generational Security</option>
              </select>
              <span className="text-xs text-on-surface-variant">
                Filters by underwriting priority
              </span>
            </div>

            {/* Filter 4: Tenure Horizon */}
            <div className="flex flex-col space-y-1.5">
              <label htmlFor="filter-tenure" className="text-xs font-bold text-primary">
                Tenure Horizon
              </label>
              <select
                id="filter-tenure"
                value={tenure}
                onChange={(e) => setTenure(e.target.value as TenureHorizon)}
                className="w-full bg-surface-container-lowest text-on-surface text-sm py-2.5 px-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">Flexible / Any Horizon</option>
                <option value="short">5 - 10 Years (Limited Pay)</option>
                <option value="medium">12 - 16 Years (Education &amp; Growth)</option>
                <option value="long">20 - 30+ Years / Whole Life (100 Yrs)</option>
              </select>
              <span className="text-xs text-on-surface-variant">
                Defines premium commitment window
              </span>
            </div>
          </div>
        </div>

        {/* Active Filter Feedback & Count */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5 text-sm">
            <SlidersHorizontal className="w-4 h-4 text-secondary" />
            <span className="font-semibold text-primary">Qualified LIC Formulations</span>
            <span aria-hidden="true" className="text-outline">
              ·
            </span>
            <span className="font-bold text-secondary tabular-nums">
              {filteredPolicies.length} {filteredPolicies.length === 1 ? 'Plan' : 'Plans'} Visible
            </span>
          </div>
          <span className="text-xs text-on-surface-variant hidden sm:inline">
            Updated for Financial Year 2024–2025
          </span>
        </div>

        {/* Dynamic Guidance Policy Cards */}
        {filteredPolicies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPolicies.map((plan) => (
              <article
                key={plan.id}
                className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 p-5 flex flex-col justify-between hover:shadow-lg transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3 text-xs">
                    <span className="font-bold text-primary tracking-wide">
                      {plan.planNumber}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-semibold ${getBadgeStyle(plan.badgeTone)}`}
                    >
                      {plan.badgeLabel}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-primary mb-1.5">
                    {plan.title}
                  </h3>
                  <p className="text-[13px] text-on-surface-variant mb-3.5 leading-relaxed">
                    {plan.description}
                  </p>

                  {/* Core Metric Strip */}
                  <div className="bg-surface-container-low p-3 rounded-lg mb-3.5 space-y-1.5 text-[13px]">
                    {plan.specs.map((spec) => (
                      <div key={spec.label} className="flex justify-between items-center gap-2">
                        <span className="text-on-surface-variant">{spec.label}:</span>
                        <strong
                          className={`font-bold text-right ${
                            spec.highlight === 'secondary'
                              ? 'text-secondary'
                              : spec.highlight === 'tertiary'
                              ? 'text-on-tertiary-container'
                              : 'text-primary'
                          }`}
                        >
                          {spec.value}
                        </strong>
                      </div>
                    ))}
                  </div>

                  {/* Eligibility Specs */}
                  <ul className="space-y-1.5 mb-3.5 text-[13px] text-on-surface-variant">
                    {plan.eligibility.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* DO Sarthak's Expert Verdict */}
                  <div className="bg-secondary-fixed/30 p-3 rounded-lg mb-4">
                    <span className="text-[11px] text-secondary font-bold block mb-0.5">
                      DO Sarthak&apos;s Actuarial Verdict
                    </span>
                    <p className="text-[13px] text-on-surface leading-relaxed">{plan.verdict}</p>
                  </div>
                </div>

                {/* Dynamic Output & CTA */}
                <div className="pt-2 border-t border-outline-variant/25">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-on-surface-variant">{plan.sampleLabel}:</span>
                    <span className="text-lg font-bold text-primary tabular-nums">
                      {plan.sampleValue}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleLoadQuickQuote(plan.id, plan.defaultSA)}
                      className="w-full py-2 px-3 bg-primary text-on-primary text-[13px] font-semibold rounded-lg text-center hover:bg-primary-container transition-colors cursor-pointer"
                    >
                      Calculate Premium
                    </button>
                    <a
                      href={`${DO_CONTACT.whatsappBase}?text=${encodeURIComponent(plan.whatsappText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 px-3 bg-surface-container-high text-primary text-[13px] font-semibold rounded-lg text-center hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-on-tertiary-container" />
                      <span>Ask WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-surface-container-low rounded-xl p-10 text-center flex flex-col items-center">
            <SearchX className="w-10 h-10 text-secondary mb-3" />
            <h3 className="font-serif text-xl font-semibold text-primary mb-1">
              No Policy Matches Current Sliders
            </h3>
            <p className="text-sm text-on-surface-variant max-w-md mb-4">
              Adjust your monthly investment budget or age criteria to view qualifying plans.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 bg-primary text-on-primary text-sm font-semibold rounded-lg hover:bg-primary-container transition-colors cursor-pointer"
            >
              Reset Filter Criteria
            </button>
          </div>
        )}
      </section>

      {/* Side-by-Side Comparative Guidance Matrix */}
      <section className="w-full bg-surface-container-low py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div>
              <span className="text-xs font-bold text-secondary tracking-wider block">
                Actuarial Comparison Desk
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-primary tracking-tight mt-1">
                Comparative Guidance Matrix
              </h2>
              <p className="text-sm sm:text-[15px] text-on-surface-variant max-w-2xl mt-1">
                Direct institutional comparison between Term Protection, Traditional Endowment, Guaranteed Cashflow, and Immediate Annuity.
              </p>
            </div>
            <div className="bg-surface-container-lowest px-4 py-2.5 rounded-lg shadow-sm">
              <span className="text-[11px] text-on-surface-variant block">
                Sovereign Law Reference
              </span>
              <span className="text-[13px] text-primary font-semibold">
                LIC Act 1956 · Statutory Guarantee
              </span>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl shadow-md bg-surface-container-lowest">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="bg-primary text-on-primary text-sm">
                  <th className="py-3.5 px-4 font-semibold">Policy Pillar</th>
                  <th className="py-3.5 px-4 font-semibold">Pure Term Cover</th>
                  <th className="py-3.5 px-4 font-semibold">Endowment (Jeevan Labh)</th>
                  <th className="py-3.5 px-4 font-semibold">Guaranteed Income (Utsav)</th>
                  <th className="py-3.5 px-4 font-semibold">Annuity Pension (Saral)</th>
                </tr>
              </thead>
              <tbody className="text-[13px] text-on-surface divide-y divide-surface-container">
                <tr className="hover:bg-surface-container-low transition-colors">
                  <td className="py-3 px-4 font-semibold text-primary">Primary Purpose</td>
                  <td className="py-3 px-4">Asset replacement on premature demise</td>
                  <td className="py-3 px-4">Disciplined corpus accumulation + bonus</td>
                  <td className="py-3 px-4">Life-long fixed 10% annual cash flow</td>
                  <td className="py-3 px-4">Lifelong monthly pension for self/spouse</td>
                </tr>
                <tr className="hover:bg-surface-container-low transition-colors bg-surface-container/30">
                  <td className="py-3 px-4 font-semibold text-primary">Govt. Sec 37 Backing</td>
                  <td className="py-3 px-4 text-on-tertiary-container font-semibold">
                    100% Full Sum Assured
                  </td>
                  <td className="py-3 px-4 text-on-tertiary-container font-semibold">
                    100% Sum Assured + Bonus
                  </td>
                  <td className="py-3 px-4 text-on-tertiary-container font-semibold">
                    100% Guaranteed 10% Income
                  </td>
                  <td className="py-3 px-4 text-on-tertiary-container font-semibold">
                    100% Purchase Price &amp; Rate
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low transition-colors">
                  <td className="py-3 px-4 font-semibold text-primary">Return Profile</td>
                  <td className="py-3 px-4">Pure risk cover (Zero maturity unless ROP)</td>
                  <td className="py-3 px-4 tabular-nums">~7.0% - 8.2% tax-equivalent internal yield</td>
                  <td className="py-3 px-4 tabular-nums">Fixed 10% p.a. of SA for lifetime</td>
                  <td className="py-3 px-4">Guaranteed locked annuity rate</td>
                </tr>
                <tr className="hover:bg-surface-container-low transition-colors bg-surface-container/30">
                  <td className="py-3 px-4 font-semibold text-primary">Sec 10(10D) Tax-Free</td>
                  <td className="py-3 px-4">Full Claim Tax-Free</td>
                  <td className="py-3 px-4">100% Tax-Free Maturity</td>
                  <td className="py-3 px-4">100% Tax-Free Annual Cash Flow</td>
                  <td className="py-3 px-4">Principal Returned Tax-Free</td>
                </tr>
                <tr className="hover:bg-surface-container-low transition-colors">
                  <td className="py-3 px-4 font-semibold text-primary">Emergency Loan Facility</td>
                  <td className="py-3 px-4">Not Available</td>
                  <td className="py-3 px-4">Available post 2 full payment years</td>
                  <td className="py-3 px-4">Available up to 90% of surrender val</td>
                  <td className="py-3 px-4">Available under specific rider terms</td>
                </tr>
                <tr className="hover:bg-surface-container-low transition-colors bg-surface-container/30">
                  <td className="py-3 px-4 font-semibold text-primary">Volatility / Risk Rating</td>
                  <td className="py-3 px-4 font-semibold text-secondary">Zero Risk (Sovereign)</td>
                  <td className="py-3 px-4 font-semibold text-secondary">Zero Risk (Sovereign)</td>
                  <td className="py-3 px-4 font-semibold text-secondary">Zero Risk (Sovereign)</td>
                  <td className="py-3 px-4 font-semibold text-secondary">Zero Risk (Sovereign)</td>
                </tr>
                <tr className="bg-primary/5 font-semibold">
                  <td className="py-3.5 px-4 text-primary">DO Sarthak&apos;s Strategic Use</td>
                  <td className="py-3.5 px-4 text-primary">
                    Sole earner with young kids or liabilities
                  </td>
                  <td className="py-3.5 px-4 text-primary">
                    Parents creating guaranteed college fund
                  </td>
                  <td className="py-3.5 px-4 text-primary">
                    Professionals wanting secondary safe cashflow
                  </td>
                  <td className="py-3.5 px-4 text-primary">
                    Retirees seeking perpetual peaceful income
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Statutory Sovereign Protection Pillar (Section 37 Breakdown) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 w-full">
        <div className="bg-gradient-to-br from-primary via-primary-container to-primary text-on-primary rounded-xl p-6 lg:p-10 shadow-xl relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col space-y-4">
              <div className="inline-flex items-center gap-2 bg-secondary-container text-on-secondary-container px-3 py-1 rounded text-xs font-bold w-fit">
                <span>Statutory Legal Safeguard · Parliament of India</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-on-primary tracking-tight">
                Section 37 of the LIC Act, 1956: What It Means For Your Family
              </h2>
              <p className="text-sm sm:text-[15px] text-primary-fixed leading-relaxed">
                Unlike commercial private life insurance institutions, the Life Insurance Corporation of India is governed under an exclusive Act of Parliament. Section 37 guarantees that the Central Government of India acts as an unconditional financial guarantor for every rupee of Sum Assured and declared bonus.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="bg-primary/60 p-4 rounded-lg">
                  <div className="flex items-center gap-2 text-secondary-container mb-1.5">
                    <Shield className="w-4 h-4" />
                    <span className="text-sm font-bold">100% Capital Solvency</span>
                  </div>
                  <p className="text-[13px] text-surface-dim leading-relaxed">
                    Even in severe systemic fiscal downturns, your sum assured and accumulated bonuses cannot be restructured, delayed, or impaired.
                  </p>
                </div>
                <div className="bg-primary/60 p-4 rounded-lg">
                  <div className="flex items-center gap-2 text-tertiary-fixed mb-1.5">
                    <Landmark className="w-4 h-4" />
                    <span className="text-sm font-bold">Consolidated Fund of India</span>
                  </div>
                  <p className="text-[13px] text-surface-dim leading-relaxed">
                    Policy payouts are backed directly by the sovereign treasury of the Union Government, providing unmatched stability.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface-container-lowest text-on-surface p-5 rounded-xl shadow-lg">
              <span className="text-xs font-bold text-secondary block mb-2">
                Legal Statutory Text
              </span>
              <p className="text-[13px] text-on-surface-variant font-mono bg-surface-container-low p-3.5 rounded-lg mb-4 leading-relaxed">
                &ldquo;The sum assured by all policies issued by the Corporation including any bonuses declared in respect thereof and... all bonuses declared by the Corporation in respect of such policies shall be guaranteed as to payment in cash by the Central Government.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <Scale className="w-6 h-6 text-secondary-container shrink-0" />
                <div>
                  <span className="text-sm font-bold text-primary block leading-tight">
                    Sec 37 · LIC Act 1956
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    The single strongest financial covenant in India
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials Across Western Zone */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12 w-full">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold text-secondary tracking-wider block">
            Proven Advisory Track Record
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-primary tracking-tight mt-1">
            Trusted by 4,800+ Families Across India
          </h2>
          <p className="text-sm sm:text-[15px] text-on-surface-variant mt-1">
            Read real experiences from families, salaried professionals, and retired executives guided by Senior DO Sarthak Patil.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Testimonial 1 */}
          <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm border border-outline-variant/25 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 text-secondary-container mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-secondary-container" />
                ))}
              </div>
              <p className="text-sm text-on-surface-variant mb-5 italic leading-relaxed">
                &ldquo;When planning my daughter&apos;s overseas medical degree, other agents pushed complex volatile products. Sarthak Patil drafted a clear LIC Amritbaal portfolio where every rupee was guaranteed. When we needed the documentation, his DO desk processed everything in 48 hours.&rdquo;
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2 border-t border-outline-variant/20">
              <SafeImage
                src={IMAGES.clientDirector}
                alt="Rajesh Deshmukh"
                className="w-12 h-12 rounded-full object-cover shadow-sm shrink-0"
                fallbackLabel="RD"
              />
              <div>
                <span className="text-sm font-semibold text-primary block leading-tight">
                  Rajesh Deshmukh
                </span>
                <span className="text-xs text-on-surface-variant">
                  VP Engineering, Pune · Amritbaal Holder
                </span>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm border border-outline-variant/25 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 text-secondary-container mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-secondary-container" />
                ))}
              </div>
              <p className="text-sm text-on-surface-variant mb-5 italic leading-relaxed">
                &ldquo;I retired from PSU banking in 2023. DO Sarthak structured my retirement gratuity and provident fund into Saral Pension and Jeevan Utsav. I now receive ₹72,000 every single month directly into my SBI account with zero hassle.&rdquo;
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2 border-t border-outline-variant/20">
              <SafeImage
                src={IMAGES.seniorCouple}
                alt="Arvind and Anjali Mehta"
                className="w-12 h-12 rounded-full object-cover shadow-sm shrink-0"
                fallbackLabel="AM"
              />
              <div>
                <span className="text-sm font-semibold text-primary block leading-tight">
                  Arvind &amp; Anjali Mehta
                </span>
                <span className="text-xs text-on-surface-variant">
                  Retired Chief Manager, Mumbai · Pension Desk
                </span>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm border border-outline-variant/25 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 text-secondary-container mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-secondary-container" />
                ))}
              </div>
              <p className="text-sm text-on-surface-variant mb-5 italic leading-relaxed">
                &ldquo;My father passed away unexpectedly last winter. We were lost with policy paperwork. Sarthak Patil personally intervened with Branch 961, Nashik, arranged the missing bond affidavit, and got the claim NEFT credited within 11 days. That is why DO leadership matters.&rdquo;
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2 border-t border-outline-variant/20">
              <SafeImage
                src={IMAGES.clientMother}
                alt="Ananya Sen"
                className="w-12 h-12 rounded-full object-cover shadow-sm shrink-0"
                fallbackLabel="AS"
              />
              <div>
                <span className="text-sm font-semibold text-primary block leading-tight">
                  Vikramaditya &amp; Ananya Sen
                </span>
                <span className="text-xs text-on-surface-variant">
                  Management Consultant, Navi Mumbai
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Premium Calculator & Direct Booking Desk */}
      <section className="w-full bg-surface-container-high py-12" id="consultation-desk">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Quick Premium Simulator */}
            <div className="lg:col-span-7 bg-surface-container-lowest p-6 rounded-xl shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-1.5">
                    <Calculator className="w-4 h-4 text-secondary" />
                    <span className="text-xs font-bold text-secondary tracking-wider">
                      Fast-Quote Estimator
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCalculatorWithPlan(calcPlan === '875' ? '876' : calcPlan, calcSA)}
                    className="text-xs font-semibold text-primary hover:text-secondary transition-colors cursor-pointer"
                  >
                    Open Full Actuarial Calculator &rarr;
                  </button>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-primary tracking-tight">
                  Instant LIC Policy Illustration Engine
                </h3>
                <p className="text-[13px] text-on-surface-variant mb-5 mt-1">
                  Simulate your premium and estimated maturity payouts before speaking with the DO desk.
                </p>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="calc-plan-select"
                      className="text-xs font-bold text-primary block mb-1.5"
                    >
                      Target Plan Formulation
                    </label>
                    <select
                      id="calc-plan-select"
                      value={calcPlan}
                      onChange={(e) =>
                        setCalcPlan(
                          e.target.value as '871' | '874' | '875' | '936' | '852' | '862'
                        )
                      }
                      className="w-full bg-surface-container-low text-on-surface text-sm py-2.5 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="871">LIC Jeevan Utsav (Plan 871) - 10% Guaranteed Income</option>
                      <option value="874">LIC Amritbaal (Plan 874) - Child Higher Education</option>
                      <option value="875">LIC Yuva / Tech Term (Plan 875) - Pure Term Cover</option>
                      <option value="936">LIC Jeevan Labh (Plan 936) - Limited Pay Endowment</option>
                      <option value="852">LIC SIIP (Plan 852) - Wealth Growth ULIP</option>
                      <option value="862">LIC Saral Pension (Plan 862) - Immediate Annuity</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="calc-age"
                        className="text-xs font-bold text-primary flex justify-between mb-1.5"
                      >
                        <span>Proposer Age</span>
                        <span className="text-secondary font-bold tabular-nums">{calcAge} Yrs</span>
                      </label>
                      <input
                        id="calc-age"
                        type="range"
                        min={18}
                        max={65}
                        value={calcAge}
                        onChange={(e) => setCalcAge(Number(e.target.value))}
                        className="w-full accent-primary h-2 bg-surface-container-highest rounded cursor-pointer"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="calc-sa"
                        className="text-xs font-bold text-primary flex justify-between mb-1.5"
                      >
                        <span>Desired Sum Assured</span>
                        <span className="text-primary font-bold tabular-nums">
                          {formatINR(calcSA)}
                        </span>
                      </label>
                      <input
                        id="calc-sa"
                        type="range"
                        min={200000}
                        max={10000000}
                        step={100000}
                        value={calcSA}
                        onChange={(e) => setCalcSA(Number(e.target.value))}
                        className="w-full accent-secondary-container h-2 bg-surface-container-highest rounded cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Calculation Output Display */}
              <div className="bg-primary text-on-primary p-4 rounded-xl mt-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                  <div className="p-3 bg-primary-container/70 rounded-lg">
                    <span className="text-[11px] font-semibold text-primary-fixed block">
                      Est. Monthly Premium
                    </span>
                    <span className="text-xl font-bold text-secondary-container tabular-nums block mt-0.5">
                      {quickCalculation.monthlyLabel}
                    </span>
                    <span className="text-xs text-surface-dim block">Taxes included</span>
                  </div>
                  <div className="p-3 bg-primary-container/70 rounded-lg">
                    <span className="text-[11px] font-semibold text-primary-fixed block">
                      Total Death Cover
                    </span>
                    <span className="text-xl font-bold text-on-primary tabular-nums block mt-0.5">
                      {quickCalculation.coverLabel}
                    </span>
                    <span className="text-xs text-surface-dim block">In-built accidental</span>
                  </div>
                  <div className="p-3 bg-primary-container/70 rounded-lg">
                    <span className="text-[11px] font-semibold text-primary-fixed block">
                      Estimated Maturity
                    </span>
                    <span className="text-xl font-bold text-tertiary-fixed tabular-nums block mt-0.5">
                      {quickCalculation.maturityLabel}
                    </span>
                    <span className="text-xs text-surface-dim block">Tax-Free Sec 10(10D)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: 1-on-1 Direct Desk Booking Form */}
            <div className="lg:col-span-5 bg-surface-container-lowest p-6 rounded-xl shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-secondary">DO Priority Desk</span>
                  <span className="text-xs font-semibold text-primary">Free Portfolio Audit</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-primary tracking-tight">
                  Request Sarthak Patil&apos;s Callback
                </h3>
                <p className="text-[13px] text-on-surface-variant mb-4 mt-1">
                  Receive an official personalized IRDAI benefit illustration directly on WhatsApp or schedule an in-person meeting at Branch 961, Nashik.
                </p>

                <form className="space-y-3" onSubmit={handleBookingSubmit}>
                  <div>
                    <label className="text-xs font-bold text-primary block mb-1">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="e.g. Ramesh Chandra"
                      className="w-full bg-surface-container-low text-on-surface text-sm py-2 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="text-xs font-bold text-primary block mb-1">
                        Mobile / WhatsApp
                      </label>
                      <input
                        type="tel"
                        required
                        pattern="[0-9]{10}"
                        value={leadPhone}
                        onChange={(e) =>
                          setLeadPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                        }
                        placeholder="9820000000"
                        className="w-full bg-surface-container-low text-on-surface text-sm py-2 px-3 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-primary block mb-1">
                        City / Location
                      </label>
                      <input
                        type="text"
                        required
                        value={leadCity}
                        onChange={(e) => setLeadCity(e.target.value)}
                        placeholder="Nashik / Pune / Mumbai / Other"
                        className="w-full bg-surface-container-low text-on-surface text-sm py-2 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-primary block mb-1">
                      Preferred Time of Call
                    </label>
                    <select
                      value={leadTime}
                      onChange={(e) => setLeadTime(e.target.value)}
                      className="w-full bg-surface-container-low text-on-surface text-sm py-2 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option>Immediate / Next 30 Minutes</option>
                      <option>Morning (10:00 AM - 1:00 PM)</option>
                      <option>Evening (4:00 PM - 8:00 PM)</option>
                      <option>Weekend In-Person Session (Branch 961, Nashik)</option>
                    </select>
                  </div>

                  {bookingSuccess && (
                    <div className="p-2.5 bg-tertiary-fixed text-on-tertiary-fixed rounded-lg text-xs font-semibold text-center">
                      Consultation booked! DO Sarthak&apos;s desk will connect via WhatsApp shortly.
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 bg-primary text-on-primary text-sm font-semibold rounded-lg shadow-md hover:bg-primary-container transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Confirm 1-on-1 Consultation Request</span>
                  </button>
                </form>
              </div>

              <div className="mt-4 pt-2 flex items-center gap-1.5 text-on-surface-variant text-xs">
                <Lock className="w-3.5 h-3.5 text-secondary shrink-0" />
                <span>
                  Zero Spam Guarantee. Handled exclusively by DO Sarthak Patil (Branch 961, Nashik).
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
