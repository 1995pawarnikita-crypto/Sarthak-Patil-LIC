import React, { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCheck2,
  Landmark,
  PhoneCall,
  RefreshCw,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { DO_CONTACT } from '../data/licPolicies';

type ServiceTab = 'maturity' | 'death' | 'revival' | 'neft';

const CHECKLISTS: Record<
  ServiceTab,
  { title: string; turnaround: string; items: string[]; note: string }
> = {
  maturity: {
    title: 'Maturity & Survival Benefit Claim Checklist',
    turnaround: 'Credited on exact due date via NEFT',
    items: [
      'Original Policy Bond (or Indemnity Bond Form 3815 if misplaced)',
      'Discharge Form No. 3825 duly signed across revenue stamp',
      'NEFT Mandate Form + Cancelled Cheque with printed policyholder name',
      'Self-attested PAN Card & Aadhaar Card copy',
    ],
    note: 'Submit documents 30 days before maturity date at Branch 961, Nashik for zero-delay payout.',
  },
  death: {
    title: 'Fast-Track Death Claim Settlement (Priority Desk)',
    turnaround: '7 to 14 Working Days at Branch 961, Nashik',
    items: [
      'Original Policy Bond & Death Certificate issued by Municipal Authority',
      'Claim Form A (Claimant Statement) + NEFT Mandate of Nominee',
      'Nominee KYC (PAN, Aadhaar, Cancelled Cheque / Passbook copy)',
      'Hospital / Attending Physician Form B & B1 (if early claim within 3 years)',
    ],
    note: 'DO Sarthak Patil personally supervises nominee documentation to eliminate branch objections.',
  },
  revival: {
    title: 'Lapsed Policy Revival & Late Fee Concession',
    turnaround: 'Same-Day Revival Quotation & Processing',
    items: [
      'Policy Number & First Unpaid Premium (FUP) verification',
      'Personal Statement Regarding Health (Form No. 680)',
      'Special Revival Campaign discount check (up to 30% late fee waiver)',
      'Video Tele-Medical or Branch Medical exam (only if sum at risk exceeds limit)',
    ],
    note: 'Policies lapsed up to 5 years can be restored with full accrued bonuses.',
  },
  neft: {
    title: 'NEFT Bank Mandate, Address & Nomination Update',
    turnaround: '24 to 48 Hours Portal Synchronization',
    items: [
      'Filled NEFT Registration Form with Bank IFSC & Account Number',
      'Cancelled personalized cheque leaf or attested bank passbook page',
      'Form 3750 (for Change of Nomination under Section 39)',
      'Signed KYC self-attestation (PAN / Aadhaar)',
    ],
    note: 'Ensures all survival benefits, loans, and maturity sums credit directly to your bank.',
  },
};

export function ClaimAssistancePage() {
  const [activeTab, setActiveTab] = useState<ServiceTab>('maturity');
  const [serviceType, setServiceType] = useState('Maturity / Survival Claim');
  const [policyNumber, setPolicyNumber] = useState('');
  const [holderName, setHolderName] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setPolicyNumber('');
      setHolderName('');
      setPhone('');
      setDetails('');
    }, 6000);
  };

  const activeChecklist = CHECKLISTS[activeTab];

  return (
    <div className="flex flex-col w-full">
      {/* Header Banner */}
      <section className="w-full bg-primary text-on-primary px-4 sm:px-6 py-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 bg-primary-container px-3 py-1 rounded-md text-xs font-semibold text-secondary-fixed">
              <ShieldCheck className="w-4 h-4 text-secondary-container" />
              <span>Branch 961, Nashik · Dedicated Policyholder Servicing &amp; Claims Cell</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-on-primary text-balance">
              Fast-Track Claim Assistance &amp; Policy Revival Desk
            </h1>
            <p className="text-sm sm:text-base text-primary-fixed max-w-2xl leading-relaxed">
              Even if your original LIC agent is inactive or unreachable, Senior DO Sarthak Patil&apos;s Branch 961, Nashik desk handles orphan policy servicing, lapsed policy revivals, lost-bond affidavits, and expedited death or maturity settlements.
            </p>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="bg-primary-container p-4 rounded-xl">
              <span className="text-xs text-surface-container-high block">Claim Settlement</span>
              <span className="text-2xl font-bold text-secondary-container tabular-nums">
                99.4%
              </span>
              <span className="text-[11px] text-surface-dim block">Branch 961, Nashik</span>
            </div>
            <div className="bg-primary-container p-4 rounded-xl">
              <span className="text-xs text-surface-container-high block">Avg Processing</span>
              <span className="text-2xl font-bold text-tertiary-fixed tabular-nums">48 Hrs</span>
              <span className="text-[11px] text-surface-dim block">Document Audit</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Document Checklists */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <span className="text-xs font-bold text-secondary block">
                Zero-Rejection Documentation
              </span>
              <h2 className="font-serif text-2xl font-semibold text-primary mt-1">
                Required Document Checklists
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'maturity', label: 'Maturity Claim' },
                  { id: 'death', label: 'Death Claim' },
                  { id: 'revival', label: 'Policy Revival' },
                  { id: 'neft', label: 'NEFT & Nomination' },
                ] as { id: ServiceTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/25 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-outline-variant/20">
                <h3 className="text-base font-bold text-primary">{activeChecklist.title}</h3>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-secondary">
                  <Clock className="w-3.5 h-3.5" />
                  {activeChecklist.turnaround}
                </span>
              </div>

              <ul className="space-y-3">
                {activeChecklist.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-on-surface">
                    <CheckCircle2 className="w-4 h-4 text-on-tertiary-container shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="p-3 bg-surface-container-low rounded-lg text-xs text-primary font-medium">
                <strong>DO Advisory Note:</strong> {activeChecklist.note}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-surface-container-low p-4 rounded-xl">
                <FileCheck2 className="w-5 h-5 text-secondary mb-1.5" />
                <span className="text-xs font-bold text-primary block">Lost Policy Bond</span>
                <span className="text-xs text-on-surface-variant">
                  Full assistance for duplicate bond &amp; indemnity.
                </span>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl">
                <RefreshCw className="w-5 h-5 text-primary mb-1.5" />
                <span className="text-xs font-bold text-primary block">Revival Rebates</span>
                <span className="text-xs text-on-surface-variant">
                  Up to 30% late fee waiver in special campaigns.
                </span>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl">
                <Landmark className="w-5 h-5 text-on-tertiary-container mb-1.5" />
                <span className="text-xs font-bold text-primary block">Orphan Policies</span>
                <span className="text-xs text-on-surface-variant">
                  Serviced regardless of original agent status.
                </span>
              </div>
            </div>
          </div>

          {/* Right: Claim / Service Intimation Form */}
          <div className="lg:col-span-6 bg-surface-container-lowest p-6 rounded-xl shadow-md border border-outline-variant/25">
            <div className="flex items-center gap-2 text-secondary text-xs font-bold mb-1">
              <ClipboardCheck className="w-4 h-4" />
              <span>Priority Branch 961, Nashik Intake</span>
            </div>
            <h2 className="font-serif text-2xl font-semibold text-primary">
              Submit Claim or Policy Service Request
            </h2>
            <p className="text-xs text-on-surface-variant mt-1 mb-5">
              Enter your 9-digit LIC Policy Number (if available) for immediate branch ledger lookup and callback from DO Sarthak Patil&apos;s team.
            </p>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="text-xs font-semibold text-primary block mb-1">
                  Nature of Request *
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full bg-surface-container-low text-primary text-sm py-2.5 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option>Maturity / Survival Claim</option>
                  <option>Death Claim Assistance (Nominee)</option>
                  <option>Lapsed Policy Revival Quote</option>
                  <option>NEFT / Bank Mandate Registration</option>
                  <option>Lost Bond / Loan Against Policy</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-xs font-semibold text-primary block mb-1">
                    9-Digit Policy Number
                  </label>
                  <input
                    type="text"
                    value={policyNumber}
                    onChange={(e) => setPolicyNumber(e.target.value)}
                    placeholder="e.g. 904812345"
                    className="w-full bg-surface-container-low text-primary text-sm py-2 px-3 rounded-lg font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-primary block mb-1">
                    Policyholder / Nominee Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={holderName}
                    onChange={(e) => setHolderName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full bg-surface-container-low text-primary text-sm py-2 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-primary block mb-1">
                  Mobile / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="10-digit Mobile Number"
                  className="w-full bg-surface-container-low text-primary text-sm py-2 px-3 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-primary block mb-1">
                  Brief Query / Branch Name
                </label>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share branch city, last premium paid year, or specific claim assistance needed..."
                  className="w-full bg-surface-container-low text-primary text-sm py-2 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-primary text-on-primary rounded-lg text-sm font-semibold hover:bg-primary-container transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Log Priority Service Request</span>
              </button>

              {submitted && (
                <div className="p-3.5 bg-tertiary-fixed text-on-tertiary-fixed rounded-lg text-xs font-semibold">
                  Request logged for {serviceType}. DO Sarthak Patil&apos;s servicing coordinator will contact you within 4 business hours.
                </div>
              )}
            </form>

            <div className="mt-5 pt-4 border-t border-outline-variant/20 flex flex-wrap items-center justify-between gap-2 text-xs text-on-surface-variant">
              <span className="flex items-center gap-1.5">
                <PhoneCall className="w-3.5 h-3.5 text-secondary" />
                Urgent Claim Helpline: <strong className="text-primary">{DO_CONTACT.phoneDisplay}</strong>
              </span>
              <span>Branch 961, Nashik</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
