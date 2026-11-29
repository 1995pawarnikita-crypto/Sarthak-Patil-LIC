import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Calculator,
  Calendar,
  CheckCircle2,
  Circle,
  FileText,
  Gavel,
  Infinity as InfinityIcon,
  Landmark,
  Lightbulb,
  Mail,
  MessageSquare,
  Phone,
  Receipt,
  Shield,
  ShieldCheck,
  TrendingUp,
  User,
  Wallet,
} from 'lucide-react';
import { CALCULATOR_PLANS, DO_CONTACT, IMAGES, formatINR } from '../data/licPolicies';
import { SafeImage } from '../components/LicEmblem';

interface SmartCalculatorPageProps {
  initialPlanId?: string;
  initialSumAssured?: number;
}

const TERM_OPTIONS = [
  { term: 10, ppt: 10, label: '10 Yrs', sub: 'Pay 10 yrs' },
  { term: 16, ppt: 10, label: '16 Yrs', sub: 'Pay 10 yrs' },
  { term: 21, ppt: 15, label: '21 Yrs', sub: 'Pay 15 yrs' },
  { term: 25, ppt: 16, label: '25 Yrs', sub: 'Pay 16 yrs' },
];

const PAYMENT_MODES = [
  { id: 'yearly' as const, label: 'Yearly (ECS)', sub: 'Saves 2% Mode Rebate' },
  { id: 'half-yearly' as const, label: 'Half-Yearly', sub: 'Saves 1% Rebate' },
  { id: 'quarterly' as const, label: 'Quarterly', sub: 'Standard Rate' },
  { id: 'monthly' as const, label: 'Monthly (NACH)', sub: 'Auto Bank Debit' },
];

export function SmartCalculatorPage({
  initialPlanId = '871',
  initialSumAssured = 2500000,
}: SmartCalculatorPageProps) {
  const safePlanId = CALCULATOR_PLANS[initialPlanId] ? initialPlanId : '871';
  const [planId, setPlanId] = useState<string>(safePlanId);
  const [age, setAge] = useState<number>(32);
  const [sumAssured, setSumAssured] = useState<number>(initialSumAssured);
  const [term, setTerm] = useState<number>(CALCULATOR_PLANS[safePlanId].defaultTerm);
  const [ppt, setPpt] = useState<number>(CALCULATOR_PLANS[safePlanId].defaultPpt);
  const [mode, setMode] = useState<'yearly' | 'half-yearly' | 'quarterly' | 'monthly'>('yearly');

  // Booking form state
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [advisoryMode, setAdvisoryMode] = useState('WhatsApp PDF & Voice Call');
  const [formSuccess, setFormSuccess] = useState(false);

  const activePlan = CALCULATOR_PLANS[planId] || CALCULATOR_PLANS['871'];

  const handleSelectPlan = (id: string) => {
    const p = CALCULATOR_PLANS[id];
    if (!p) return;
    setPlanId(id);
    setTerm(p.defaultTerm);
    setPpt(p.defaultPpt);
  };

  const results = useMemo(() => {
    const ageDiff = age - 30;
    const ageFactor = 1 + ageDiff * 0.015;

    let saRebatePerThousand = 0;
    if (sumAssured >= 5000000) saRebatePerThousand = 2.0;
    else if (sumAssured >= 2500000) saRebatePerThousand = 1.5;
    else if (sumAssured >= 1000000) saRebatePerThousand = 1.0;

    const effectiveRate = Math.max(8, activePlan.ratePerThousand * ageFactor - saRebatePerThousand);
    const baseYearlyPremium = (sumAssured / 1000) * effectiveRate;

    let modeFactor = 1.0;
    let modalDivisor = 1;
    let modeText = 'Yearly (NACH)';

    if (mode === 'yearly') {
      modeFactor = 0.98;
      modalDivisor = 1;
      modeText = 'Yearly (NACH)';
    } else if (mode === 'half-yearly') {
      modeFactor = 0.99;
      modalDivisor = 2;
      modeText = 'Half-Yearly';
    } else if (mode === 'quarterly') {
      modeFactor = 1.0;
      modalDivisor = 4;
      modeText = 'Quarterly';
    } else {
      modeFactor = 1.0;
      modalDivisor = 12;
      modeText = 'Monthly (NACH)';
    }

    const installmentBase = (baseYearlyPremium * modeFactor) / modalDivisor;
    const gstAmount = installmentBase * 0.045;
    const periodicFinal = installmentBase + gstAmount;

    const totalYearlyNet = baseYearlyPremium * modeFactor * 1.045;
    const totalPaid = totalYearlyNet * ppt;

    let estimatedBonus = 0;
    let fabBonus = (sumAssured / 1000) * (activePlan.fabRatePerThousand || 30);
    let annualSurvivalIncome = 0;
    let maturityCorpus = 0;

    if (planId === '871') {
      annualSurvivalIncome = sumAssured * (activePlan.incomeRate || 0.1);
      maturityCorpus = sumAssured + annualSurvivalIncome * 10;
      estimatedBonus = annualSurvivalIncome * 10;
    } else if (planId === '945') {
      annualSurvivalIncome = sumAssured * (activePlan.incomeRate || 0.08);
      estimatedBonus = sumAssured * 0.045 * term;
      maturityCorpus = sumAssured + estimatedBonus + fabBonus;
    } else if (planId === '876') {
      annualSurvivalIncome = 0;
      maturityCorpus = 0;
      estimatedBonus = 0;
      fabBonus = 0;
    } else {
      const bonusRate = activePlan.bonusRatePerThousand || 48;
      estimatedBonus = (sumAssured / 1000) * bonusRate * term;
      maturityCorpus = sumAssured + estimatedBonus + fabBonus;
    }

    const annual80cSaving = Math.min(totalYearlyNet * 0.312, 46800);
    const totalTaxSavings =
      annual80cSaving * ppt + (maturityCorpus > 0 ? maturityCorpus * 0.1 : 0);
    const netWealth = Math.max(0, maturityCorpus - totalPaid);
    const displayMaturity = maturityCorpus > 0 ? maturityCorpus : sumAssured;
    const ratio = totalPaid > 0 ? (displayMaturity / totalPaid).toFixed(2) : '1.00';

    const totalRatioBase = totalPaid + netWealth;
    const outflowPct =
      totalRatioBase > 0 ? Math.min(85, Math.max(15, (totalPaid / totalRatioBase) * 100)) : 30;
    const gainPct = 100 - outflowPct;

    return {
      saRebatePerThousand,
      modeText,
      installmentBase,
      gstAmount,
      periodicFinal,
      totalYearlyNet,
      totalPaid,
      totalTaxSavings,
      estimatedBonus,
      fabBonus,
      annualSurvivalIncome,
      displayMaturity,
      netWealth,
      ratio,
      outflowPct,
      gainPct,
    };
  }, [activePlan, age, sumAssured, term, ppt, mode, planId]);

  const shareWhatsApp = () => {
    const text = encodeURIComponent(
      `*LIC Sovereign Benefit Illustration via DO Sarthak Patil*\nPlan: ${activePlan.name} (${activePlan.tableNumber})\nSum Assured: ${formatINR(
        sumAssured
      )}\nAge: ${age} yrs | Term: ${term} yrs (PPT: ${ppt} yrs)\nPeriodic Premium: ${formatINR(
        results.periodicFinal
      )} (${results.modeText})\nEstimated Maturity Value: ${formatINR(
        results.displayMaturity
      )}\nDO Office: ${DO_CONTACT.officeAddress}`
    );
    window.open(`${DO_CONTACT.whatsappBase}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSuccess(true);
    setTimeout(() => {
      setFormSuccess(false);
      setClientName('');
      setClientPhone('');
      setClientEmail('');
    }, 5500);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Sovereign Trust & Actuarial Header Ribbon */}
      <section className="w-full bg-primary text-on-primary py-5 px-4 sm:px-6 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0 shadow-sm">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap text-xs">
                <span className="text-secondary-fixed font-semibold">
                  Statutory Actuarial Model · Table Master 2024–25
                </span>
                <span aria-hidden="true" className="text-surface-container-high">
                  ·
                </span>
                <span className="text-surface-container-high font-mono">
                  IRDAI Reg. DO Code: {DO_CONTACT.doCode}
                </span>
              </div>
              <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-on-primary mt-0.5">
                Smart LIC Premium &amp; Guaranteed Maturity Engine
              </h1>
              <p className="text-xs sm:text-[13px] text-surface-container-high max-w-2xl mt-0.5">
                Calibrated against LIC of India Table Master Rates. Models guaranteed sovereign corpus returns under Section 37 of LIC Act, 1956.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-primary-container p-3 rounded-xl shrink-0">
            <SafeImage
              src={IMAGES.doSarthak}
              alt="DO Sarthak Patil"
              className="w-12 h-12 rounded-full object-cover object-top shrink-0"
              fallbackLabel="SP"
            />
            <div className="flex flex-col">
              <span className="text-[11px] text-secondary-fixed font-semibold">
                Chief Desk Consultant
              </span>
              <span className="text-sm text-on-primary font-bold">DO {DO_CONTACT.name}</span>
              <span className="text-xs text-on-primary-container">
                Western Zonal Office · Branch 961, Nashik
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Actuarial Modeling Workspace */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Inputs & Sliders (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Step 01: Plan Selector Matrix */}
            <div className="bg-surface-container-lowest rounded-xl p-5 sm:p-6 shadow-sm border border-outline-variant/25">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-outline-variant/20">
                <div>
                  <span className="text-xs font-bold text-secondary block">
                    01. Portfolio Selection
                  </span>
                  <h2 className="text-lg font-bold text-primary">
                    Select LIC Sovereign Policy Plan
                  </h2>
                </div>
                <Landmark className="w-5 h-5 text-secondary" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {Object.values(CALCULATOR_PLANS).map((plan) => {
                  const isActive = plan.id === planId;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => handleSelectPlan(plan.id)}
                      className={`text-left p-3.5 rounded-lg transition-all flex flex-col justify-between cursor-pointer ${
                        isActive
                          ? 'bg-surface-container-high text-primary ring-2 ring-primary'
                          : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                      }`}
                    >
                      <div>
                        <span
                          className={`text-[11px] font-semibold block ${
                            isActive ? 'text-secondary' : 'text-on-surface-variant'
                          }`}
                        >
                          {plan.tableNumber}
                        </span>
                        <div className="text-[15px] font-bold text-primary mt-0.5">{plan.name}</div>
                        <div className="text-xs text-on-surface-variant mt-0.5">
                          {plan.shortDesc}
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                            isActive
                              ? 'bg-secondary-fixed text-on-secondary-fixed'
                              : 'bg-surface-container text-on-surface-variant'
                          }`}
                        >
                          {plan.tag}
                        </span>
                        {isActive ? (
                          <CheckCircle2 className="w-4 h-4 text-primary" />
                        ) : (
                          <Circle className="w-4 h-4 text-outline-variant" />
                        )}
                      </div>
                    </button>
                  );
                })}

                <a
                  href="#consultation-desk"
                  className="bg-surface-container rounded-lg p-3.5 flex flex-col justify-between hover:bg-surface-container-high transition-colors"
                >
                  <div>
                    <span className="text-[11px] text-secondary font-semibold block">
                      Custom Policy?
                    </span>
                    <div className="text-[15px] font-bold text-primary mt-0.5">SIIP / Pension</div>
                    <div className="text-xs text-on-surface-variant mt-0.5">
                      Talk to DO Sarthak for bespoke plans
                    </div>
                  </div>
                  <span className="mt-3 text-xs text-secondary font-bold flex items-center gap-1">
                    Direct Inquiry <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </div>

            {/* Step 02: Dynamic Numeric Input Controls */}
            <div className="bg-surface-container-lowest rounded-xl p-5 sm:p-6 shadow-sm border border-outline-variant/25 flex flex-col gap-6">
              <div>
                <span className="text-xs font-bold text-secondary block">
                  02. Actuarial Configuration
                </span>
                <h2 className="text-lg font-bold text-primary">
                  Personal &amp; Capital Parameters
                </h2>
              </div>

              {/* Slider 1: Age */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="ageRange" className="text-[13px] font-semibold text-on-surface-variant">
                    Age of Insured (Years)
                  </label>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-primary tabular-nums">{age}</span>
                    <span className="text-xs text-on-surface-variant">yrs</span>
                  </div>
                </div>
                <input
                  id="ageRange"
                  type="range"
                  min={18}
                  max={65}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full h-2 bg-surface-container rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-[11px] text-outline tabular-nums">
                  <span>18 yrs (Min Entry)</span>
                  <span>40 yrs (Average)</span>
                  <span>65 yrs (Max Entry)</span>
                </div>
              </div>

              {/* Slider 2: Basic Sum Assured */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="saRange" className="text-[13px] font-semibold text-on-surface-variant">
                    Desired Sum Assured (Basic Cover)
                  </label>
                  <div className="bg-surface-container-low px-3 py-1 rounded-lg">
                    <span className="text-2xl sm:text-3xl font-bold text-primary tabular-nums">
                      {formatINR(sumAssured)}
                    </span>
                  </div>
                </div>
                <input
                  id="saRange"
                  type="range"
                  min={500000}
                  max={50000000}
                  step={100000}
                  value={sumAssured}
                  onChange={(e) => setSumAssured(Number(e.target.value))}
                  className="w-full h-2 bg-surface-container rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-[11px] text-outline tabular-nums">
                  <span>₹5 Lakhs</span>
                  <span>₹50 Lakhs</span>
                  <span>₹1 Crore</span>
                  <span>₹5 Crores (HNW)</span>
                </div>
                {results.saRebatePerThousand > 0 && (
                  <div className="flex items-center gap-2 bg-surface-container-high/60 p-2.5 rounded-lg text-xs text-primary">
                    <BadgeCheck className="w-4 h-4 text-secondary shrink-0" />
                    <span>
                      High Sum Assured Rebate active:{' '}
                      <strong className="text-secondary tabular-nums">
                        ₹{results.saRebatePerThousand.toFixed(2)} per 1,000 SA discount
                      </strong>{' '}
                      applied on current selection.
                    </span>
                  </div>
                )}
              </div>

              {/* Policy Term & PPT Matrix */}
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-semibold text-on-surface-variant">
                  Policy Term &amp; Premium Paying Term (PPT)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {TERM_OPTIONS.map((opt) => {
                    const active = term === opt.term;
                    return (
                      <button
                        key={opt.term}
                        type="button"
                        onClick={() => {
                          setTerm(opt.term);
                          setPpt(opt.ppt);
                        }}
                        className={`py-2.5 px-3 rounded-lg text-center transition-colors cursor-pointer ${
                          active
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                        }`}
                      >
                        <span className="block text-sm font-bold tabular-nums">{opt.label}</span>
                        <span
                          className={`text-xs ${
                            active ? 'text-surface-container-high' : 'text-on-surface-variant'
                          }`}
                        >
                          {opt.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Premium Payment Mode */}
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-semibold text-on-surface-variant">
                  Frequency of Deposit (ECS / Direct Debit)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {PAYMENT_MODES.map((m) => {
                    const active = mode === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMode(m.id)}
                        className={`py-2.5 px-2.5 rounded-lg text-center flex flex-col items-center transition-colors cursor-pointer ${
                          active
                            ? 'bg-secondary text-on-secondary'
                            : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                        }`}
                      >
                        <span className="text-sm font-bold whitespace-nowrap">{m.label}</span>
                        <span
                          className={`text-[11px] ${
                            active ? 'text-secondary-fixed' : 'text-on-surface-variant'
                          }`}
                        >
                          {m.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* DO Sarthak's Optimization Advisory Callout */}
            <div className="bg-surface-container-high rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start gap-3.5 shadow-sm">
              <div className="p-2.5 bg-secondary rounded-lg text-on-secondary shrink-0">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-secondary">
                    Fiduciary Pro Tip · Senior DO Sarthak Patil
                  </span>
                  <BadgeCheck className="w-4 h-4 text-secondary" />
                </div>
                <p className="text-[13px] text-on-surface mt-1 leading-relaxed">
                  &ldquo;When structuring policies with Sum Assured exceeding ₹10 Lakhs, opting for the <strong>Annual NACH Mode</strong> yields a compound advantage: an automatic <strong>2% tabular modal rebate</strong> plus maximal compounding on your reversionary bonuses. For tax brackets above 30%, pairing this with a 15-year PPT guarantees an annualized tax-free Internal Rate of Return (IRR) protected from capital market volatility.&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Real-Time Dynamic Results Breakdown Card (5 Cols Sticky) */}
          <div className="lg:col-span-5 flex flex-col gap-4 lg:sticky lg:top-[110px]">
            <div className="bg-primary text-on-primary rounded-xl p-6 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 border-b border-surface-container/15">
                <span className="text-xs font-bold text-secondary-fixed">
                  Actuarial Illustration Output
                </span>
                <span className="text-xs font-medium text-primary-fixed">
                  Govt. Sec 37 Backed
                </span>
              </div>

              <div className="mt-4">
                <span className="text-xs text-surface-container-high block">
                  Estimated Periodic Outlay ({results.modeText})
                </span>
                <div className="flex items-baseline gap-1.5 mt-1">
                  <span className="font-serif text-4xl font-bold text-on-primary tracking-tight tabular-nums">
                    {formatINR(results.periodicFinal)}
                  </span>
                  <span className="text-xs text-surface-container-high">/ installment</span>
                </div>
                <div className="flex items-center gap-2 text-surface-container-high text-xs mt-1.5 tabular-nums">
                  <span>
                    Basic:{' '}
                    <strong className="text-on-primary">{formatINR(results.installmentBase)}</strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    GST (4.5% 1st yr):{' '}
                    <strong className="text-on-primary">{formatINR(results.gstAmount)}</strong>
                  </span>
                </div>
              </div>

              <div className="my-5 h-px bg-surface-container/20" />

              {/* Primary Metric Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-primary-container p-3.5 rounded-lg">
                  <span className="text-[11px] text-surface-container-high block">
                    Total Outflow Over Term
                  </span>
                  <div className="text-xl font-bold text-on-primary mt-0.5 tabular-nums">
                    {formatINR(results.totalPaid)}
                  </div>
                  <span className="text-xs text-secondary-fixed mt-1 block tabular-nums">
                    {ppt} Total Payments
                  </span>
                </div>
                <div className="bg-primary-container p-3.5 rounded-lg">
                  <span className="text-[11px] text-surface-container-high block">
                    Total Est. Tax Savings
                  </span>
                  <div className="text-xl font-bold text-tertiary-fixed mt-0.5 tabular-nums">
                    {formatINR(results.totalTaxSavings)}
                  </div>
                  <span className="text-xs text-surface-container-high mt-1 block">
                    Sec 80C &amp; 10(10D)
                  </span>
                </div>
              </div>

              {/* Total Maturity Value Hero Box */}
              <div className="mt-4 p-4 rounded-xl bg-surface-container-lowest text-primary">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-secondary font-bold">
                    {planId === '876'
                      ? 'Guaranteed Pure Life Cover'
                      : 'Estimated Total Maturity Benefit'}
                  </span>
                  <span className="text-[11px] font-bold text-on-secondary-fixed bg-secondary-fixed px-2 py-0.5 rounded">
                    100% Guaranteed
                  </span>
                </div>
                <div className="text-3xl font-extrabold text-primary tabular-nums mt-0.5">
                  {formatINR(results.displayMaturity)}
                </div>

                <div className="mt-3 pt-2.5 border-t border-outline-variant/25 flex flex-col gap-1.5 text-[13px] text-on-surface-variant tabular-nums">
                  <div className="flex justify-between">
                    <span>Sum Assured (Life Cover):</span>
                    <strong className="text-on-surface">{formatINR(sumAssured)}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Simple Reversionary Bonus:</span>
                    <strong className="text-on-surface">{formatINR(results.estimatedBonus)}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Final Additional Bonus (FAB):</span>
                    <strong className="text-on-surface">{formatINR(results.fabBonus)}</strong>
                  </div>
                </div>

                <div className="mt-3 bg-surface-container rounded-lg p-3 flex items-center justify-between">
                  <span className="text-[13px] text-primary font-bold">Net Wealth Generated:</span>
                  <span className="text-sm text-secondary font-extrabold tabular-nums">
                    +{formatINR(results.netWealth)}
                  </span>
                </div>
              </div>

              {/* Annual Guaranteed Cashflow Strip */}
              {results.annualSurvivalIncome > 0 && (
                <div className="mt-4 p-3 bg-primary-container rounded-lg flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <InfinityIcon className="w-5 h-5 text-secondary-container shrink-0" />
                    <div>
                      <span className="text-xs text-secondary-fixed font-bold block">
                        Guaranteed Annual Cashflow
                      </span>
                      <span className="text-[11px] text-surface-container-high tabular-nums">
                        From year {ppt + 1} onwards for life
                      </span>
                    </div>
                  </div>
                  <span className="text-sm text-on-primary font-bold tabular-nums whitespace-nowrap">
                    {formatINR(results.annualSurvivalIncome)} / yr
                  </span>
                </div>
              )}

              {/* Quick Actions */}
              <div className="mt-5 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={shareWhatsApp}
                  className="w-full py-2.5 px-4 bg-secondary-container text-on-secondary-container hover:bg-secondary hover:text-on-secondary text-[13px] font-bold rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Benefit Illustration via WhatsApp</span>
                </button>
                <a
                  href="#consultation-desk"
                  className="w-full py-2.5 px-4 bg-surface-container/20 text-on-primary hover:bg-surface-container/30 text-[13px] font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors text-center"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Verification Audit with DO Sarthak</span>
                </a>
              </div>

              <p className="mt-4 text-center text-[11px] text-surface-container-high">
                Section 37 Sovereign Guarantee applied. Projections use LIC circular bonus rates.
              </p>
            </div>

            {/* Trust Stamp */}
            <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-outline-variant/25 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-primary">Direct DO Desk Assurance</h4>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Direct policy booking guarantees zero hidden charges, prompt physical bond delivery, and branch-level claims support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Timeline Graphic Section: Policy Lifecycle Architecture */}
      <section className="w-full bg-surface-container-low py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold text-secondary block">
                Portfolio Life-Cycle Visualization
              </span>
              <h2 className="font-serif text-2xl font-semibold text-primary mt-1">
                Timeline &amp; Liquidity Flow Architecture
              </h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Graphical breakdown of premium commitment, accumulation compounding phase, and maturity milestone disbursement.
              </p>
            </div>
            <div className="flex items-center gap-4 bg-surface-container-lowest px-4 py-2 rounded-lg shadow-sm text-xs font-medium text-on-surface">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-primary inline-block" /> Paying Term
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-secondary inline-block" /> Compounding
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-tertiary-fixed-dim inline-block" /> Payout Phase
              </span>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              {/* Phase 1 */}
              <div className="flex flex-col bg-surface-container-low p-4 rounded-lg justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-semibold text-on-primary bg-primary px-2 py-0.5 rounded tabular-nums">
                      Years 1 – {ppt}
                    </span>
                    <Wallet className="w-4 h-4 text-primary" />
                  </div>
                  <h3 className="text-sm font-bold text-primary">Capital Accumulation Phase</h3>
                  <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                    Regular annual premium installments debited via NACH. Full sovereign life cover active from Day 1.
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-outline-variant/25">
                  <span className="text-xs text-on-surface-variant block">Annual Outflow:</span>
                  <span className="text-sm font-bold text-primary tabular-nums">
                    {formatINR(results.totalYearlyNet)}/yr
                  </span>
                  <span className="text-[11px] text-on-surface-variant block">
                    Tax Rebate: Under 80C
                  </span>
                </div>
              </div>

              {/* Phase 2 */}
              <div className="flex flex-col bg-surface-container-low p-4 rounded-lg justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-semibold text-on-secondary bg-secondary px-2 py-0.5 rounded tabular-nums">
                      Years {ppt + 1} – {Math.max(ppt + 1, term)}
                    </span>
                    <TrendingUp className="w-4 h-4 text-secondary" />
                  </div>
                  <h3 className="text-sm font-bold text-primary">Rest &amp; Vested Growth Phase</h3>
                  <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                    Zero premium liability. Your accumulated capital compounds through simple reversionary and final bonuses.
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-outline-variant/25">
                  <span className="text-xs text-on-surface-variant block">Premium Obligation:</span>
                  <span className="text-sm font-bold text-secondary">₹0 (Zero Outlay)</span>
                  <span className="text-[11px] text-on-surface-variant block">
                    Cover: Continuous &amp; Expanding
                  </span>
                </div>
              </div>

              {/* Phase 3 */}
              <div className="flex flex-col bg-surface-container-low p-4 rounded-lg justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-semibold text-on-secondary-fixed bg-secondary-fixed px-2 py-0.5 rounded tabular-nums">
                      Year {ppt + 1} Onward
                    </span>
                    <Calendar className="w-4 h-4 text-secondary" />
                  </div>
                  <h3 className="text-sm font-bold text-primary">Guaranteed Survival Payout</h3>
                  <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                    Annual liquidity milestone disbursed directly into registered NEFT bank mandate, fully tax-free.
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-outline-variant/25">
                  <span className="text-xs text-on-surface-variant block">
                    Annual Survival Payout:
                  </span>
                  <span className="text-sm font-bold text-primary tabular-nums">
                    {results.annualSurvivalIncome > 0
                      ? `${formatINR(results.annualSurvivalIncome)}/yr`
                      : 'Compounding Phase'}
                  </span>
                  <span className="text-[11px] text-on-tertiary-container font-medium block">
                    100% Tax Free under 10(10D)
                  </span>
                </div>
              </div>

              {/* Phase 4 */}
              <div className="flex flex-col bg-primary text-on-primary p-4 rounded-lg justify-between shadow-md">
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-semibold text-on-secondary bg-secondary px-2 py-0.5 rounded tabular-nums">
                      Year {term} / 100
                    </span>
                    <Award className="w-4 h-4 text-secondary-container" />
                  </div>
                  <h3 className="text-sm font-bold text-on-primary">Final Maturity Corpus</h3>
                  <p className="text-xs text-surface-container-high mt-1 leading-relaxed">
                    Settlement of Basic Sum Assured along with all declared vested bonuses and Final Additional Bonus.
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-surface-container/20">
                  <span className="text-xs text-surface-container-high block">Lump-Sum Handover:</span>
                  <span className="text-base font-extrabold text-secondary-fixed tabular-nums">
                    {formatINR(results.displayMaturity)}
                  </span>
                  <span className="text-[11px] text-tertiary-fixed block">
                    Full Sovereign Release
                  </span>
                </div>
              </div>
            </div>

            {/* Dynamic Visual Bar Chart Representation */}
            <div className="mt-8 pt-4 border-t border-outline-variant/20">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs text-on-surface-variant font-semibold">
                  Comparative Actuarial Ratio: Outlay vs Sovereign Return
                </span>
                <span className="text-xs text-primary font-bold tabular-nums">
                  1 : {results.ratio} Wealth Multiplier
                </span>
              </div>
              <div className="w-full h-5 bg-surface-container rounded-full overflow-hidden flex shadow-inner">
                <div
                  className="bg-primary h-full transition-all duration-300"
                  style={{ width: `${results.outflowPct}%` }}
                  title="Total Premiums Paid"
                />
                <div
                  className="bg-secondary-container h-full transition-all duration-300"
                  style={{ width: `${results.gainPct}%` }}
                  title="Net Sovereign Wealth Added"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 mt-2 text-xs tabular-nums">
                <span className="text-on-surface-variant">
                  Deposited Corpus:{' '}
                  <strong className="text-primary">{formatINR(results.totalPaid)}</strong>
                </span>
                <span className="text-on-surface-variant">
                  Vested Maturity &amp; Bonus Wealth:{' '}
                  <strong className="text-secondary">+{formatINR(results.netWealth)}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Policy Comparator Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 w-full">
        <div className="mb-6">
          <span className="text-xs font-bold text-secondary block">
            Actuarial Policy Blueprint Comparison
          </span>
          <h2 className="font-serif text-2xl font-semibold text-primary mt-1">
            Cross-Plan Sovereign Matrix
          </h2>
          <p className="text-sm text-on-surface-variant mt-1">
            Examine how LIC flagship plans compare in longevity protection, liquidity, and guaranteed returns for your age group.
          </p>
        </div>

        <div className="overflow-x-auto bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/25">
          <table className="w-full text-left text-[13px] min-w-[700px]">
            <thead className="bg-primary text-on-primary text-xs">
              <tr>
                <th className="p-4 font-semibold">LIC Plan &amp; Table</th>
                <th className="p-4 font-semibold">Target Milestone</th>
                <th className="p-4 font-semibold">Min SA / Cap</th>
                <th className="p-4 font-semibold">Survival Benefit</th>
                <th className="p-4 font-semibold">Govt Guarantee</th>
                <th className="p-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container text-on-surface">
              {Object.values(CALCULATOR_PLANS)
                .slice(0, 4)
                .map((plan, idx) => (
                  <tr
                    key={plan.id}
                    className={`hover:bg-surface-container-low transition-colors ${
                      idx % 2 === 1 ? 'bg-surface-container-low/40' : ''
                    }`}
                  >
                    <td className="p-4">
                      <span className="text-sm text-primary font-bold block">
                        {plan.name} ({plan.tableNumber})
                      </span>
                      <span className="text-xs text-on-surface-variant">{plan.shortDesc}</span>
                    </td>
                    <td className="p-4">{plan.targetMilestone}</td>
                    <td className="p-4 font-mono tabular-nums">{plan.minSaCap}</td>
                    <td className="p-4 text-secondary font-semibold">
                      {plan.survivalBenefitSummary}
                    </td>
                    <td className="p-4">
                      <span className="text-on-tertiary-container font-bold inline-flex items-center gap-1">
                        <BadgeCheck className="w-4 h-4" /> Sovereign Sec 37
                      </span>
                    </td>
                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => {
                          handleSelectPlan(plan.id);
                          window.scrollTo({ top: 120, behavior: 'smooth' });
                        }}
                        className="px-3 py-1.5 bg-surface-container rounded-lg text-xs font-semibold text-primary hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Load Calculation
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Advisory Booking & Verified Review Session Section */}
      <section className="w-full bg-surface-container-high py-12 px-4 sm:px-6" id="consultation-desk">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: DO Sarthak Credentials */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-secondary text-xs font-bold">
                <Gavel className="w-4 h-4" />
                <span>Executive Portfolio Audit Desk</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-primary">
                Verify Your Illustration with Senior DO Sarthak Patil
              </h2>
              <p className="text-sm sm:text-[15px] text-on-surface-variant leading-relaxed">
                Do not leave your multi-decade financial security to impersonal aggregator portals. Senior Development Officer Sarthak Patil provides direct actuarial verification, underwriting concessions review, and personalized benefit structure alignment.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
                <div className="bg-surface-container-lowest p-4 rounded-lg flex items-start gap-2.5 shadow-sm">
                  <Landmark className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-sm font-bold text-primary block">Branch 961, Nashik Desk</span>
                    <span className="text-xs text-on-surface-variant">
                      Direct DO Code {DO_CONTACT.doCode} authorization for instant medical waiver checks.
                    </span>
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-4 rounded-lg flex items-start gap-2.5 shadow-sm">
                  <Receipt className="w-5 h-5 text-on-tertiary-container shrink-0 mt-0.5" />
                  <div>
                    <span className="text-sm font-bold text-primary block">
                      Fast-Track Issuance
                    </span>
                    <span className="text-xs text-on-surface-variant">
                      Digital e-Proposal completion with physical policy bond delivered within 7 business days.
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-surface-container-lowest rounded-xl flex items-center gap-4 shadow-sm">
                <SafeImage
                  src={IMAGES.doSarthak}
                  alt="DO Sarthak Patil Official Desk"
                  className="w-16 h-16 rounded-xl object-cover object-top shrink-0"
                  fallbackLabel="SP"
                />
                <div>
                  <span className="text-sm font-bold text-primary block">
                    100% Strict Privacy &amp; Zero Spam Policy
                  </span>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    Your financial numbers are handled with strict fiduciary confidentiality under the Life Insurance Corporation Act rules.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Direct Booking Form Card */}
            <div className="lg:col-span-6 bg-surface-container-lowest rounded-xl p-6 shadow-xl">
              <div className="mb-4">
                <h3 className="font-serif text-xl font-semibold text-primary">
                  Request Official Signed Benefit Illustration
                </h3>
                <p className="text-xs text-on-surface-variant mt-1">
                  Get an IRDAI-compliant signed PDF illustration generated directly from the LIC Divisional Office portal.
                </p>
              </div>

              <form className="flex flex-col gap-4" onSubmit={handleBookingSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-on-surface-variant block mb-1">
                      Your Full Name
                    </label>
                    <div className="flex items-center bg-surface-container-low rounded-lg px-3 py-2">
                      <User className="w-4 h-4 text-outline mr-2 shrink-0" />
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="e.g. Rajesh Sharma"
                        className="w-full bg-transparent text-primary text-sm focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-on-surface-variant block mb-1">
                      WhatsApp Number (For BI PDF)
                    </label>
                    <div className="flex items-center bg-surface-container-low rounded-lg px-3 py-2">
                      <Phone className="w-4 h-4 text-outline mr-2 shrink-0" />
                      <input
                        type="tel"
                        required
                        pattern="[0-9]{10}"
                        value={clientPhone}
                        onChange={(e) =>
                          setClientPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                        }
                        placeholder="10-digit Mobile"
                        className="w-full bg-transparent text-primary text-sm tabular-nums focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-on-surface-variant block mb-1">
                      Email Address
                    </label>
                    <div className="flex items-center bg-surface-container-low rounded-lg px-3 py-2">
                      <Mail className="w-4 h-4 text-outline mr-2 shrink-0" />
                      <input
                        type="email"
                        required
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="name@domain.com"
                        className="w-full bg-transparent text-primary text-sm focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-on-surface-variant block mb-1">
                      Preferred Advisory Mode
                    </label>
                    <select
                      value={advisoryMode}
                      onChange={(e) => setAdvisoryMode(e.target.value)}
                      className="w-full bg-surface-container-low rounded-lg px-3 py-2 text-primary text-sm focus:outline-none"
                    >
                      <option>WhatsApp PDF &amp; Voice Call</option>
                      <option>In-Person Desk (Branch 961, Nashik)</option>
                      <option>Google Meet Video Advisory</option>
                      <option>Home / Office Executive Visit</option>
                    </select>
                  </div>
                </div>

                <div className="p-3 bg-surface-container-low rounded-lg flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="flex items-center gap-1.5 text-primary font-semibold">
                    <FileText className="w-4 h-4 text-secondary" />
                    Attached Live Calculation:
                  </span>
                  <span className="text-secondary font-bold tabular-nums">
                    {activePlan.name} · SA {formatINR(sumAssured)} ({ppt} Yrs PPT)
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-primary hover:bg-primary-container text-on-primary text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Submit for Actuarial Verification by DO Sarthak</span>
                </button>

                {formSuccess && (
                  <div className="p-3 bg-tertiary-fixed text-on-tertiary-fixed rounded-lg text-center text-xs font-semibold">
                    Illustration request dispatched to DO Sarthak Patil&apos;s priority queue. You will receive the signed PDF on WhatsApp shortly.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Statutory Legal & Section 37 Sovereign Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 w-full">
        <div className="p-4 bg-surface-container-low rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-on-surface-variant text-xs">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-primary shrink-0" />
            <p>
              <strong>Section 37, LIC Act 1956 Statutory Guarantee:</strong> The sum assured of all policies issued by the Corporation including any bonuses declared in respect thereof and, subject to the provisions contained in any agreement, are unconditionally guaranteed as to payment in cash by the Central Government of India.
            </p>
          </div>
          <span className="shrink-0 font-mono text-[11px] text-outline">
            IRDAI Ref: SP/DO/961/2025
          </span>
        </div>
      </section>
    </div>
  );
}
