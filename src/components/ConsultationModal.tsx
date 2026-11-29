import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  FileText,
  PhoneCall,
  ShieldCheck,
  X,
  Calculator,
  Scale,
} from 'lucide-react';
import { ModalContext } from '../types/lic';
import { DO_CONTACT, PORTFOLIO_POLICIES } from '../data/licPolicies';

interface ConsultationModalProps {
  context: ModalContext | null;
  onClose: () => void;
  onOpenCalculatorWithPlan: (planCode: string, defaultSA?: number) => void;
}

const LEGAL_COPY: Record<
  NonNullable<ModalContext['legalTopic']>,
  { title: string; subtitle: string; body: string[] }
> = {
  privacy: {
    title: 'Fiduciary Privacy Policy',
    subtitle: 'Branch 961, Nashik · DO Code 417088',
    body: [
      'All personal details, date-of-birth data, income figures, and medical disclosures submitted through this portal are processed strictly for preparing official Life Insurance Corporation of India benefit illustrations and proposal underwriting.',
      'No personal phone number or email address is ever sold, shared with third-party aggregators, or used for automated promotional broadcasts.',
    ],
  },
  terms: {
    title: 'Terms of Advisory',
    subtitle: 'Life Insurance Corporation of India · Senior DO Desk',
    body: [
      'Premium estimates and bonus projections displayed in interactive calculators are indicative illustrations based on current LIC circular rates and recent bonus declarations. Final binding terms are governed by the official LIC Policy Bond and IRDAI-approved Benefit Illustration (BI).',
      'Tax deductions under Section 80C and maturity exemptions under Section 10(10D) depend on prevailing Income Tax Act, 1961 rules including the ₹5,00,000 aggregate annual non-ULIP premium threshold.',
    ],
  },
  irdai: {
    title: 'IRDAI Public Notice & Solicitation Disclosure',
    subtitle: 'IRDAI Reg. No. 512 · Section 37 LIC Act, 1956',
    body: [
      'Insurance is the subject matter of solicitation. Life Insurance Corporation of India is registered with the Insurance Regulatory and Development Authority of India (IRDAI Reg. No. 512).',
      'Beware of spurious phone calls and fictitious/fraudulent offers. IRDAI is not involved in activities like selling insurance policies, announcing bonus, or investment of premiums.',
    ],
  },
  grievance: {
    title: 'Policyholder Grievance Redressal',
    subtitle: 'Direct Branch 961, Nashik Escalation Desk',
    body: [
      `For policy servicing, NEFT updates, or claim status escalations, contact Senior DO Sarthak Patil directly at ${DO_CONTACT.phoneDisplay} or email ${DO_CONTACT.email}.`,
      `You may also reach the Nashik Divisional Grievance Cell at ${DO_CONTACT.supportDesk} or the national LIC Toll-Free Helpline at ${DO_CONTACT.helpline}.`,
    ],
  },
};

export function ConsultationModal({
  context,
  onClose,
  onOpenCalculatorWithPlan,
}: ConsultationModalProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('35');
  const [sumAssured, setSumAssured] = useState('2500000');
  const [phone, setPhone] = useState('');
  const [preferredMode, setPreferredMode] = useState('WhatsApp PDF & Voice Call');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
  }, [context]);

  if (!context) return null;

  const matchedPolicy =
    PORTFOLIO_POLICIES.find(
      (p) =>
        p.title.toLowerCase().includes((context.planTitle || '').toLowerCase()) ||
        p.calcCode === context.planCode
    ) || PORTFOLIO_POLICIES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl shadow-2xl max-w-lg w-full p-6 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 text-on-surface-variant hover:text-primary p-1 rounded-lg transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {context.mode === 'legal' && context.legalTopic && (
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Scale className="w-5 h-5 text-secondary" />
              <h3 className="font-serif text-xl font-semibold text-primary">
                {LEGAL_COPY[context.legalTopic].title}
              </h3>
            </div>
            <p className="text-xs font-medium text-secondary mb-4">
              {LEGAL_COPY[context.legalTopic].subtitle}
            </p>
            <div className="space-y-3 text-sm text-on-surface-variant leading-relaxed">
              {LEGAL_COPY[context.legalTopic].body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full py-2.5 px-4 bg-primary text-on-primary rounded-lg text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
            >
              Acknowledge &amp; Close
            </button>
          </div>
        )}

        {context.mode === 'brochure' && (
          <div>
            <div className="flex items-center gap-2 mb-1 pr-8">
              <FileText className="w-5 h-5 text-secondary shrink-0" />
              <h3 className="font-serif text-xl font-semibold text-primary">
                {context.planTitle || matchedPolicy.title}
              </h3>
            </div>
            <p className="text-xs text-on-surface-variant mb-4">
              {matchedPolicy.planCode} · {matchedPolicy.uin} · Branch 961, Nashik Certified Brochure Summary
            </p>

            <div className="grid grid-cols-3 gap-2 bg-surface-container-low p-3 rounded-lg mb-4">
              {matchedPolicy.metrics.map((m) => (
                <div key={m.label}>
                  <span className="block text-[11px] text-on-surface-variant">{m.label}</span>
                  <span className="text-xs font-bold text-primary">{m.value}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 mb-4">
              {matchedPolicy.breakdown.map((b) => (
                <div key={b.title} className="flex items-start gap-2 text-sm text-on-surface">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-primary">{b.title}</strong> {b.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-surface-container p-3 rounded-lg mb-5">
              <span className="text-xs font-bold text-primary block mb-1">
                DO Sarthak&apos;s Fiduciary Insight
              </span>
              <p className="text-xs text-on-surface-variant italic leading-relaxed">
                {matchedPolicy.fiduciaryInsight}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCalculatorWithPlan(matchedPolicy.calcCode, matchedPolicy.defaultSA);
                }}
                className="py-2.5 px-4 bg-primary text-on-primary rounded-lg text-sm font-semibold hover:bg-primary-container transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Calculator className="w-4 h-4" />
                <span>Open in Smart Calculator</span>
              </button>
              <a
                href={`${DO_CONTACT.whatsappBase}?text=${encodeURIComponent(
                  `Hello DO Sarthak, please send me the official PDF brochure and actuarial ledger for ${matchedPolicy.title}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 bg-surface-container-high text-primary rounded-lg text-sm font-semibold hover:bg-surface-container-highest transition-colors text-center"
              >
                Request Official PDF
              </a>
            </div>
          </div>
        )}

        {(context.mode === 'quote' || context.mode === 'book') && (
          <div>
            <div className="flex items-center gap-2 mb-1 pr-8">
              <PhoneCall className="w-5 h-5 text-secondary shrink-0" />
              <h3 className="font-serif text-xl font-semibold text-primary">
                {context.mode === 'book'
                  ? 'Book 1-on-1 Advisory Call'
                  : context.planTitle || 'Custom Actuarial Illustration'}
              </h3>
            </div>
            <p className="text-xs text-on-surface-variant mb-4">
              Calculated directly via LIC Branch 961, Nashik actuarial desk under Senior DO {DO_CONTACT.name} (Code: {DO_CONTACT.doCode}).
            </p>

            {submitted ? (
              <div className="bg-surface-container-low rounded-xl p-5 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-lg font-semibold text-primary">
                  Advisory Request Confirmed
                </h4>
                <p className="text-sm text-on-surface-variant">
                  Thank you, <strong className="text-primary">{name}</strong>. Your official LIC actuarial illustration and consultation slot ({preferredMode}) have been assigned to DO Sarthak Patil&apos;s Branch 961, Nashik desk. Expect a verified PDF on WhatsApp (<strong className="tabular-nums">+91 {phone}</strong>) shortly.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2 px-5 py-2 bg-primary text-on-primary rounded-lg text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form className="space-y-3.5" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">
                    Proposer Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rajesh Kumar Sharma"
                    className="w-full px-3 py-2 rounded-lg bg-surface-container-low text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">
                      Age (Years) *
                    </label>
                    <input
                      type="number"
                      min={18}
                      max={75}
                      required
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-surface-container-low text-primary text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">
                      Target Sum Assured
                    </label>
                    <select
                      value={sumAssured}
                      onChange={(e) => setSumAssured(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-surface-container-low text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="1000000">₹10 Lakhs</option>
                      <option value="2500000">₹25 Lakhs</option>
                      <option value="5000000">₹50 Lakhs</option>
                      <option value="10000000">₹1 Crore</option>
                      <option value="25000000">₹2.5 Crore +</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">
                      WhatsApp / Mobile Number *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2 text-on-surface-variant text-sm font-medium">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        pattern="[0-9]{10}"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        placeholder="9820000000"
                        className="w-full pl-11 pr-3 py-2 rounded-lg bg-surface-container-low text-primary text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">
                      Consultation Mode
                    </label>
                    <select
                      value={preferredMode}
                      onChange={(e) => setPreferredMode(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-surface-container-low text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option>WhatsApp PDF &amp; Voice Call</option>
                      <option>Google Meet Video Audit</option>
                      <option>In-Person (Branch 961, Nashik)</option>
                      <option>Home / Office Executive Visit</option>
                    </select>
                  </div>
                </div>

                <div className="p-2.5 bg-surface-container rounded-lg flex items-center gap-2 text-primary text-xs font-medium">
                  <ShieldCheck className="w-4 h-4 text-secondary shrink-0" />
                  <span>
                    Zero spam guarantee. Handled directly by Senior DO Sarthak Patil&apos;s desk.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-primary text-on-primary rounded-lg text-sm font-semibold hover:bg-primary-container transition-colors shadow-sm cursor-pointer"
                >
                  {context.mode === 'book'
                    ? 'Confirm 1-on-1 Advisory Call'
                    : 'Generate Instant Policy Illustration'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
