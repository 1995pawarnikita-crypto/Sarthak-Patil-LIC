export type AppRoute =
  | 'interactive-policy-guidance'
  | 'all-new-policies'
  | 'smart-premium-calculator'
  | 'child-future-plans'
  | 'retirement-and-pension'
  | 'claim-assistance'
  | 'about-do-sarthak';

export type GoalCategory = 'all' | 'income' | 'child' | 'term' | 'wealth' | 'wholelife';

export type PortfolioCategory =
  | 'all'
  | 'income'
  | 'endowment'
  | 'child'
  | 'term'
  | 'pension'
  | 'ulip';

export type TenureHorizon = 'all' | 'short' | 'medium' | 'long';

export interface GuidancePolicy {
  id: string;
  planNumber: string;
  title: string;
  badgeLabel: string;
  badgeTone: 'tertiary' | 'primary-fixed' | 'secondary' | 'surface' | 'dark' | 'secondary-fixed';
  description: string;
  categories: Exclude<GoalCategory, 'all'>[];
  tenures: Exclude<TenureHorizon, 'all'>[];
  minAge: number;
  maxAge: number;
  minBudget: number;
  specs: { label: string; value: string; highlight?: 'primary' | 'secondary' | 'tertiary' }[];
  eligibility: string[];
  verdict: string;
  sampleLabel: string;
  sampleValue: string;
  defaultSA: number;
  defaultTerm: number;
  whatsappText: string;
  calcCode: string;
}

export interface PortfolioPolicy {
  id: string;
  planCode: string;
  tag: string;
  tagTone: 'tertiary' | 'secondary-fixed' | 'surface' | 'primary-fixed' | 'secondary';
  uin: string;
  title: string;
  subtitle: string;
  category: Exclude<PortfolioCategory, 'all'>;
  calloutTop: string;
  calloutMain: string;
  calloutSub: string;
  calloutTone: 'secondary' | 'tertiary' | 'surface' | 'primary';
  metrics: { label: string; value: string }[];
  breakdown: { title: string; detail: string }[];
  fiduciaryInsight: string;
  ctaLabel: string;
  calcCode: string;
  defaultSA: number;
}

export interface CalculatorPlanSpec {
  id: string;
  tableNumber: string;
  name: string;
  shortDesc: string;
  tag: string;
  type: 'guaranteed_income' | 'endowment' | 'whole_life' | 'child' | 'term';
  ratePerThousand: number;
  incomeRate?: number;
  bonusRatePerThousand?: number;
  fabRatePerThousand: number;
  defaultPpt: number;
  defaultTerm: number;
  targetMilestone: string;
  minSaCap: string;
  survivalBenefitSummary: string;
}

export interface ModalContext {
  mode: 'quote' | 'brochure' | 'book' | 'legal';
  planTitle?: string;
  planCode?: string;
  legalTopic?: 'privacy' | 'terms' | 'irdai' | 'grievance';
}
