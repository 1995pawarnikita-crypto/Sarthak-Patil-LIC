import React, { useState } from 'react';
import {
  Award,
  BadgeCheck,
  Briefcase,
  Building2,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { DO_CONTACT, IMAGES } from '../data/licPolicies';
import { SafeImage } from '../components/LicEmblem';
import { ModalContext } from '../types/lic';

interface AboutDoSarthakPageProps {
  onOpenModal: (ctx: ModalContext) => void;
}

export function AboutDoSarthakPage({ onOpenModal }: AboutDoSarthakPageProps) {
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantCity, setApplicantCity] = useState('');
  const [applicantProfile, setApplicantProfile] = useState('Working Professional (Part-Time)');
  const [submitted, setSubmitted] = useState(false);

  const handleRecruitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setApplicantName('');
      setApplicantPhone('');
      setApplicantCity('');
    }, 5500);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Executive Profile Hero */}
      <section className="w-full bg-primary text-on-primary px-4 sm:px-6 py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 flex justify-center">
            <div className="bg-surface-container-lowest p-3 rounded-2xl shadow-xl max-w-xs w-full">
              <SafeImage
                src={IMAGES.doSarthak}
                alt="Senior Development Officer Sarthak Patil"
                className="w-full aspect-square object-cover object-top rounded-xl"
                fallbackLabel="DO Sarthak Patil"
              />
              <div className="pt-3 px-1 text-center">
                <span className="font-serif text-xl font-bold text-primary block">
                  {DO_CONTACT.name}
                </span>
                <span className="text-xs font-bold text-secondary block">
                  {DO_CONTACT.title} · LIC of India
                </span>
                <span className="text-xs font-mono text-on-surface-variant block mt-0.5">
                  DO Code: {DO_CONTACT.doCode} · {DO_CONTACT.branch}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 bg-primary-container px-3 py-1 rounded-md text-xs font-semibold text-secondary-fixed">
              <BadgeCheck className="w-4 h-4 text-secondary-container" />
              <span>{DO_CONTACT.division}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-on-primary text-balance">
              5+ Years of Sovereign Financial Architecture &amp; Direct Branch Leadership
            </h1>
            <p className="text-base text-primary-fixed leading-relaxed max-w-3xl">
              As a Senior Development Officer at Life Insurance Corporation of India (Western Zonal Office · Branch 961, Nashik), Sarthak Patil leads a specialized team of advisors serving resident Indian and NRI households across Nashik, Pune, Mumbai, Dubai, Singapore, and the UK.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="bg-primary-container p-3.5 rounded-lg">
                <span className="text-2xl font-bold text-secondary-container tabular-nums">
                  4,800+
                </span>
                <span className="text-xs text-surface-container-high block">
                  Families Protected
                </span>
              </div>
              <div className="bg-primary-container p-3.5 rounded-lg">
                <span className="text-2xl font-bold text-on-primary tabular-nums">99.4%</span>
                <span className="text-xs text-surface-container-high block">
                  Claims Settled
                </span>
              </div>
              <div className="bg-primary-container p-3.5 rounded-lg">
                <span className="text-2xl font-bold text-tertiary-fixed tabular-nums">65+</span>
                <span className="text-xs text-surface-container-high block">
                  Trained Advisors
                </span>
              </div>
              <div className="bg-primary-container p-3.5 rounded-lg">
                <span className="text-2xl font-bold text-secondary-fixed tabular-nums">
                  5+ Yrs
                </span>
                <span className="text-xs text-surface-container-high block">
                  LIC Leadership
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenModal({ mode: 'book' })}
                className="px-5 py-2.5 bg-secondary-container text-on-secondary-container rounded-lg text-sm font-bold hover:bg-secondary-fixed transition-colors cursor-pointer"
              >
                Schedule 1-on-1 Advisory Call
              </button>
              <a
                href={`${DO_CONTACT.whatsappBase}?text=${encodeURIComponent(
                  'Hello DO Sarthak Patil, I would like to schedule a personal portfolio review.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-primary-container text-on-primary rounded-lg text-sm font-semibold hover:bg-surface-container-highest hover:text-primary transition-colors flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Direct</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Advisory Pillars & Branch Office */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/25 space-y-2.5">
            <ShieldCheck className="w-6 h-6 text-secondary" />
            <h2 className="font-serif text-xl font-semibold text-primary">
              Direct Branch Underwriting
            </h2>
            <p className="text-[13px] text-on-surface-variant leading-relaxed">
              Direct DO coordination at Western Zonal Office, Branch 961, Nashik ensures rapid medical scheduling, HNI financial underwriting clearances, and zero middleman delays.
            </p>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/25 space-y-2.5">
            <Globe className="w-6 h-6 text-primary" />
            <h2 className="font-serif text-xl font-semibold text-primary">
              NRI &amp; NRE Portfolio Desk
            </h2>
            <p className="text-[13px] text-on-surface-variant leading-relaxed">
              Dedicated remote onboarding via Mail-Order Business (MOB) and video verification for NRIs in UAE, US, UK, and Singapore with NRE/NRO tax optimization.
            </p>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/25 space-y-2.5">
            <Award className="w-6 h-6 text-on-tertiary-container" />
            <h2 className="font-serif text-xl font-semibold text-primary">
              Lifetime Family Servicing
            </h2>
            <p className="text-[13px] text-on-surface-variant leading-relaxed">
              A 25-year policy requires 25 years of dependable servicing—maturity tracking, NEFT updates, loan processing, and compassionate nominee claim settlement.
            </p>
          </div>
        </div>

        {/* Recruitment & Branch Details Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Become an LIC Advisor under DO Sarthak */}
          <div className="lg:col-span-7 bg-surface-container-low p-6 sm:p-8 rounded-2xl space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-secondary text-xs font-bold mb-1">
                <Users className="w-4 h-4" />
                <span>Agency Development &amp; Career Mentorship</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-primary">
                Become an Authorized LIC Financial Advisor Under DO Sarthak Patil
              </h2>
              <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
                Build a high-income, hereditary advisory career backed by India&apos;s strongest financial institution. Senior DO Sarthak Patil personally mentors new advisors toward Club Membership and MDRT (Million Dollar Round Table) qualification.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="bg-surface-container-lowest p-3.5 rounded-lg flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span className="text-[13px] text-on-surface">
                  Complete IRDAI IC-38 exam coaching &amp; licensing support
                </span>
              </div>
              <div className="bg-surface-container-lowest p-3.5 rounded-lg flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span className="text-[13px] text-on-surface">
                  Weekly actuarial workshops on Jeevan Utsav, Labh &amp; HNI sales
                </span>
              </div>
              <div className="bg-surface-container-lowest p-3.5 rounded-lg flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span className="text-[13px] text-on-surface">
                  Lifetime renewal commission &amp; hereditary pension benefits
                </span>
              </div>
              <div className="bg-surface-container-lowest p-3.5 rounded-lg flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span className="text-[13px] text-on-surface">
                  Interest-free vehicle/office advances for Club Members
                </span>
              </div>
            </div>

            <form
              onSubmit={handleRecruitSubmit}
              className="bg-surface-container-lowest p-5 rounded-xl shadow-sm space-y-3"
            >
              <h3 className="text-base font-bold text-primary flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-secondary" />
                <span>Apply for Agency Mentorship Interview</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="Candidate Full Name *"
                  className="w-full px-3 py-2 bg-surface-container-low rounded-lg text-sm text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  value={applicantPhone}
                  onChange={(e) =>
                    setApplicantPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                  }
                  placeholder="10-Digit Mobile *"
                  className="w-full px-3 py-2 bg-surface-container-low rounded-lg text-sm text-primary tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={applicantCity}
                  onChange={(e) => setApplicantCity(e.target.value)}
                  placeholder="City / Suburb (e.g. Thane, Pune) *"
                  className="w-full px-3 py-2 bg-surface-container-low rounded-lg text-sm text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <select
                  value={applicantProfile}
                  onChange={(e) => setApplicantProfile(e.target.value)}
                  className="w-full px-3 py-2 bg-surface-container-low rounded-lg text-sm text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option>Working Professional (Part-Time)</option>
                  <option>Full-Time Financial Advisor</option>
                  <option>CA / Tax Consultant / Mutual Fund MFD</option>
                  <option>Homemaker / Retired Executive</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-primary text-on-primary rounded-lg text-sm font-semibold hover:bg-primary-container transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Advisor Application</span>
              </button>
              {submitted && (
                <div className="p-3 bg-tertiary-fixed text-on-tertiary-fixed rounded-lg text-xs font-semibold">
                  Application received! DO Sarthak Patil&apos;s recruitment coordinator will schedule your IC-38 orientation call shortly.
                </div>
              )}
            </form>
          </div>

          {/* Right: Direct Office Coordinates */}
          <div className="lg:col-span-5 bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/25 space-y-5">
            <div className="flex items-center gap-2 text-primary">
              <Building2 className="w-5 h-5 text-secondary" />
              <h3 className="font-serif text-xl font-semibold">Branch 961, Nashik Office Desk</h3>
            </div>

            <div className="space-y-3.5 text-sm text-on-surface-variant">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <div>
                  <strong className="text-primary block">Office Address</strong>
                  <span>{DO_CONTACT.officeAddress}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <div>
                  <strong className="text-primary block">Direct Advisory Line</strong>
                  <span>{DO_CONTACT.phoneDisplay} (Mon–Sat, 10 AM – 7 PM)</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <div>
                  <strong className="text-primary block">Official Email</strong>
                  <span>{DO_CONTACT.email}</span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low p-4 rounded-xl space-y-1.5 text-xs">
              <span className="font-bold text-primary block">In-Person Consultation Hours</span>
              <div className="flex justify-between">
                <span>Monday – Friday:</span>
                <strong className="text-primary">10:30 AM – 6:30 PM</strong>
              </div>
              <div className="flex justify-between">
                <span>Saturday (By Appointment):</span>
                <strong className="text-primary">11:00 AM – 3:00 PM</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
