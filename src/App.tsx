import React, { useState } from 'react';
import { AppRoute, ModalContext } from './types/lic';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { InteractiveGuidancePage } from './pages/InteractiveGuidancePage';
import { AllPoliciesPage } from './pages/AllPoliciesPage';
import { SmartCalculatorPage } from './pages/SmartCalculatorPage';
import { ChildFuturePage } from './pages/ChildFuturePage';
import { RetirementPensionPage } from './pages/RetirementPensionPage';
import { ClaimAssistancePage } from './pages/ClaimAssistancePage';
import { AboutDoSarthakPage } from './pages/AboutDoSarthakPage';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<AppRoute>('interactive-policy-guidance');
  const [modalContext, setModalContext] = useState<ModalContext | null>(null);
  const [calculatorPreset, setCalculatorPreset] = useState<{
    planId: string;
    sumAssured: number;
    nonce: number;
  }>({
    planId: '871',
    sumAssured: 2500000,
    nonce: 0,
  });

  const handleOpenCalculatorWithPlan = (planCode: string, defaultSA = 2500000) => {
    setCalculatorPreset((prev) => ({
      planId: planCode,
      sumAssured: defaultSA,
      nonce: prev.nonce + 1,
    }));
    setActiveRoute('smart-premium-calculator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = () => {
    setModalContext({ mode: 'book' });
  };

  const handleOpenLegal = (topic: 'privacy' | 'terms' | 'irdai' | 'grievance') => {
    setModalContext({ mode: 'legal', legalTopic: topic });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-sans">
      <Header
        activeRoute={activeRoute}
        onNavigate={setActiveRoute}
        onOpenBooking={handleOpenBooking}
      />

      <main className="w-full pt-[92px] sm:pt-[98px] flex-1">
        {activeRoute === 'interactive-policy-guidance' && (
          <InteractiveGuidancePage
            onOpenCalculatorWithPlan={handleOpenCalculatorWithPlan}
            onBookConsultation={handleOpenBooking}
          />
        )}

        {activeRoute === 'all-new-policies' && (
          <AllPoliciesPage
            onOpenModal={setModalContext}
            onOpenCalculatorWithPlan={handleOpenCalculatorWithPlan}
          />
        )}

        {activeRoute === 'smart-premium-calculator' && (
          <SmartCalculatorPage
            key={calculatorPreset.nonce}
            initialPlanId={calculatorPreset.planId}
            initialSumAssured={calculatorPreset.sumAssured}
          />
        )}

        {activeRoute === 'child-future-plans' && (
          <ChildFuturePage onOpenCalculatorWithPlan={handleOpenCalculatorWithPlan} />
        )}

        {activeRoute === 'retirement-and-pension' && (
          <RetirementPensionPage
            onOpenModal={setModalContext}
            onOpenCalculatorWithPlan={handleOpenCalculatorWithPlan}
          />
        )}

        {activeRoute === 'claim-assistance' && <ClaimAssistancePage />}

        {activeRoute === 'about-do-sarthak' && (
          <AboutDoSarthakPage onOpenModal={setModalContext} />
        )}
      </main>

      <Footer
        onNavigate={setActiveRoute}
        onOpenBooking={handleOpenBooking}
        onOpenLegal={handleOpenLegal}
      />

      <ConsultationModal
        context={modalContext}
        onClose={() => setModalContext(null)}
        onOpenCalculatorWithPlan={handleOpenCalculatorWithPlan}
      />
    </div>
  );
}
