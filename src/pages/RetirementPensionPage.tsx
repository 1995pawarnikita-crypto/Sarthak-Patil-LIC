import React, { useMemo, useState } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  Landmark,
  Lock,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { DO_CONTACT, IMAGES, formatINR } from '../data/licPolicies';
import { SafeImage } from '../components/LicEmblem';
import { ModalContext } from '../types/lic';

interface RetirementPensionPageProps {
  onOpenModal: (ctx: ModalContext) => void;
  onOpenCalculatorWithPlan: (planCode: string, defaultSA?: number) => void;
}

export function RetirementPensionPage({
  onOpenModal,
  onOpenCalculatorWithPlan,
}: RetirementPensionPageProps) {
  const [corpus, setCorpus] = useState(5000000);
  const [retireAge, setRetireAge] = useState(58);
  const [deferment, setDeferment] = useState(5);
  const [annuityType, setAnnuityType] = useState<'single' | 'joint'>('joint');

  const pensionEstimate = useMemo(() => {
    // Realistic LIC New Jeevan Shanti (858) / Akshay VII / Saral Pension rate estimation
    const baseRate = deferment === 0 ? 0.0645 : 0.068 + deferment * 0.0042;
    const ageAdj = Math.max(0, (retireAge - 50) * 0.0008);
    const jointAdj = annuityType === 'joint' ? -0.0035 : 0;
    const effectiveYield = Math.min(0.118, Math.max(0.061, baseRate + ageAdj + jointAdj));

    const annualPension = corpus * effectiveYield;
    const monthlyPension = annualPension / 12;

    return {
      effectiveYieldPct: (effectiveYield * 100).toFixed(2),
      annualPension,
      monthlyPension,
    };
  }, [corpus, retireAge, deferment, annuityType]);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Banner */}
      <section className="w-full bg-primary text-on-primary px-4 sm:px-6 py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 bg-primary-container px-3 py-1 rounded-md text-xs font-semibold text-secondary-fixed">
              <ShieldCheck className="w-4 h-4 text-secondary-container" />
              <span>Section 37 Sovereign Pension Guarantee · Zero Rate-Cut Risk</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] lg:leading-[52px] font-bold text-on-primary text-balance">
              Lock In Lifelong Pension Rates Against Falling Bank FD Yields
            </h1>
            <p className="text-base text-primary-fixed leading-relaxed max-w-2xl">
              Convert your EPF, Gratuity, VRS corpus, or property proceeds into an irrevocable lifelong monthly pension with 100% Return of Purchase Price to your spouse and children under LIC Jeevan Shanti (858), Saral Pension (862), and Jeevan Utsav (871).
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#pension-simulator"
                className="px-5 py-2.5 bg-secondary-container text-on-secondary-container rounded-lg text-sm font-bold hover:bg-secondary-fixed transition-colors"
              >
                Calculate Locked Pension Rate
              </a>
              <button
                type="button"
                onClick={() => onOpenCalculatorWithPlan('945', 2500000)}
                className="px-4 py-2.5 bg-primary-container text-on-primary rounded-lg text-sm font-semibold hover:bg-surface-container-highest hover:text-primary transition-colors cursor-pointer"
              >
                Model Jeevan Umang 8%
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
              <SafeImage
                src={IMAGES.seniorCouple}
                alt="Retired senior Indian couple smiling in sunlit home"
                className="w-full h-full object-cover"
                fallbackLabel="Lifetime Sovereign Pension"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-surface-container-lowest/95 backdrop-blur-md p-4 rounded-xl">
                <div className="flex items-center justify-between text-xs font-bold text-secondary">
                  <span>Jeevan Shanti · Table 858</span>
                  <span className="text-primary tabular-nums">Up to 11% Annuity</span>
                </div>
                <p className="text-xs text-on-surface-variant mt-1">
                  Rate locked on policy issue date remains untouched for your entire lifetime and spouse&apos;s lifetime.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Annuity & Pension Simulator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 w-full" id="pension-simulator">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/25 space-y-6">
            <div>
              <span className="text-xs font-bold text-secondary block">
                Annuity Yield Architect
              </span>
              <h2 className="font-serif text-2xl font-semibold text-primary mt-1">
                Guaranteed Lifetime Pension Simulator
              </h2>
              <p className="text-xs text-on-surface-variant mt-1">
                Model immediate (0-year deferment) or deferred (1–12 years) single-premium annuity returns.
              </p>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="pension-corpus" className="text-xs font-bold text-primary">
                  Single Lump-Sum Purchase Price
                </label>
                <span className="text-xl font-bold text-primary tabular-nums">
                  {formatINR(corpus)}
                </span>
              </div>
              <input
                id="pension-corpus"
                type="range"
                min={500000}
                max={30000000}
                step={250000}
                value={corpus}
                onChange={(e) => setCorpus(Number(e.target.value))}
                className="w-full h-2 bg-surface-container rounded-lg accent-primary cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-outline mt-1 tabular-nums">
                <span>₹5 Lakhs</span>
                <span>₹50 Lakhs</span>
                <span>₹1.5 Crore</span>
                <span>₹3 Crore</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label htmlFor="pension-age" className="text-xs font-bold text-primary">
                    Entry Age
                  </label>
                  <span className="text-base font-bold text-secondary tabular-nums">
                    {retireAge} Yrs
                  </span>
                </div>
                <input
                  id="pension-age"
                  type="range"
                  min={30}
                  max={79}
                  value={retireAge}
                  onChange={(e) => setRetireAge(Number(e.target.value))}
                  className="w-full h-2 bg-surface-container rounded-lg accent-secondary cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label htmlFor="pension-defer" className="text-xs font-bold text-primary">
                    Deferment Period
                  </label>
                  <span className="text-base font-bold text-primary tabular-nums">
                    {deferment === 0 ? 'Immediate (0 Yrs)' : `${deferment} Years`}
                  </span>
                </div>
                <input
                  id="pension-defer"
                  type="range"
                  min={0}
                  max={12}
                  value={deferment}
                  onChange={(e) => setDeferment(Number(e.target.value))}
                  className="w-full h-2 bg-surface-container rounded-lg accent-primary cursor-pointer"
                />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-primary block mb-2">Annuity Structure</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAnnuityType('joint')}
                  className={`p-3.5 rounded-lg text-left transition-colors cursor-pointer ${
                    annuityType === 'joint'
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <span className="text-sm font-bold block">
                    Joint Life + 100% Return of Price
                  </span>
                  <span
                    className={`text-xs ${
                      annuityType === 'joint'
                        ? 'text-surface-container-high'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    Pension to self, then spouse, then 100% capital to nominees
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setAnnuityType('single')}
                  className={`p-3.5 rounded-lg text-left transition-colors cursor-pointer ${
                    annuityType === 'single'
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <span className="text-sm font-bold block">
                    Single Life + 100% Return of Price
                  </span>
                  <span
                    className={`text-xs ${
                      annuityType === 'single'
                        ? 'text-surface-container-high'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    Higher individual monthly pension with full capital legacy
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Output Card */}
          <div className="lg:col-span-5 bg-primary text-on-primary p-6 rounded-xl shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-surface-container/15 pb-3">
              <span className="text-xs font-bold text-secondary-fixed">
                {deferment === 0
                  ? 'Immediate Annuity (Plan 862 / 857)'
                  : `New Jeevan Shanti (Plan 858 · ${deferment} Yr Defer)`}
              </span>
              <Lock className="w-4 h-4 text-secondary-container" />
            </div>

            <div>
              <span className="text-xs text-surface-container-high block">
                Guaranteed Monthly Pension For Life
              </span>
              <div className="font-serif text-4xl font-bold text-secondary-container tabular-nums mt-1">
                {formatINR(pensionEstimate.monthlyPension)}
                <span className="text-sm font-sans font-normal text-surface-container-high">
                  {' '}
                  / month
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-primary-container p-3.5 rounded-lg">
                <span className="text-[11px] text-surface-container-high block">
                  Annual Guaranteed Payout
                </span>
                <span className="text-lg font-bold text-on-primary tabular-nums">
                  {formatINR(pensionEstimate.annualPension)}
                </span>
              </div>
              <div className="bg-primary-container p-3.5 rounded-lg">
                <span className="text-[11px] text-surface-container-high block">
                  Locked Annuity Yield
                </span>
                <span className="text-lg font-bold text-tertiary-fixed tabular-nums">
                  {pensionEstimate.effectiveYieldPct}% p.a.
                </span>
              </div>
            </div>

            <div className="bg-surface-container-lowest text-primary p-4 rounded-xl space-y-2 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Nominee Capital Return:</span>
                <strong className="text-primary tabular-nums">{formatINR(corpus)} (100%)</strong>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Pension Commences:</span>
                <strong className="text-secondary tabular-nums">
                  {deferment === 0 ? 'Next Month' : `At Age ${retireAge + deferment}`}
                </strong>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Sovereign Guarantee:</span>
                <strong className="text-on-tertiary-container">Sec 37 LIC Act</strong>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() =>
                  onOpenModal({
                    mode: 'quote',
                    planTitle: `Pension Quote (${
                      deferment === 0 ? 'Saral Pension 862' : 'Jeevan Shanti 858'
                    })`,
                  })
                }
                className="w-full py-2.5 bg-secondary-container text-on-secondary-container rounded-lg text-sm font-bold hover:bg-secondary-fixed transition-colors cursor-pointer"
              >
                Request Official Pension Quote
              </button>
              <a
                href={`${DO_CONTACT.whatsappBase}?text=${encodeURIComponent(
                  `Hello DO Sarthak, I want to lock in a lifetime LIC pension for a corpus of ${formatINR(
                    corpus
                  )} with ${deferment} years deferment.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-primary-container text-on-primary rounded-lg text-sm font-semibold hover:bg-surface-container-highest hover:text-primary transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Discuss With DO Sarthak</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why LIC Annuity Beats Bank FDs */}
      <section className="w-full bg-surface-container-low py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <span className="text-xs font-bold text-secondary block">
              Retirement Capital Protection
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-primary mt-1">
              LIC Sovereign Annuity vs. Bank Fixed Deposits
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm space-y-2">
              <TrendingUp className="w-6 h-6 text-secondary" />
              <h3 className="text-base font-bold text-primary">Zero Reinvestment Risk</h3>
              <p className="text-[13px] text-on-surface-variant leading-relaxed">
                Bank FDs re-price every 3–5 years when RBI lowers interest rates. LIC freezes your contracted annuity rate for 30–50+ years until the demise of the last surviving spouse.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm space-y-2">
              <Landmark className="w-6 h-6 text-primary" />
              <h3 className="text-base font-bold text-primary">100% Capital Back to Family</h3>
              <p className="text-[13px] text-on-surface-variant leading-relaxed">
                Under Return of Purchase Price options, your entire invested principal is handed back intact to your children or nominees—unlike depleting SWPs.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm space-y-2">
              <BadgeCheck className="w-6 h-6 text-on-tertiary-container" />
              <h3 className="text-base font-bold text-primary">No ₹5 Lakh DICGC Cap</h3>
              <p className="text-[13px] text-on-surface-variant leading-relaxed">
                Bank deposit insurance is capped at ₹5 Lakhs per bank. Section 37 of the LIC Act guarantees 100% of your ₹1 Cr or ₹5 Cr pension corpus unconditionally.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
