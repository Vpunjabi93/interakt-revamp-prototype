import { useEffect, useState } from 'react';
import type {
  CurrencyCode,
  PageRoute,
  SignupIntent,
  SignupOptionMode,
  VerifiedOutcome,
} from './data/interaktData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DemoModal, OutcomeModal } from './components/Modals';
import { HomePage } from './pages/HomePage';
import { PlatformPage } from './pages/PlatformPage';
import { UseCasesPage } from './pages/UseCasesPage';
import { PricingPage } from './pages/PricingPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { SignupPage } from './pages/SignupPage';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [signupMode, setSignupMode] = useState<SignupOptionMode>('option1');
  const [signupIntent, setSignupIntent] = useState<SignupIntent>('shopify');
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(undefined);
  const [currency, setCurrency] = useState<CurrencyCode>('INR');

  // Interactive Modals & Interviewer Journey Guidance
  const [demoModal, setDemoModal] = useState<{ open: boolean; source: string }>({
    open: false,
    source: '',
  });
  const [selectedOutcome, setSelectedOutcome] = useState<VerifiedOutcome | null>(null);
  const [showReviewerBar, setShowReviewerBar] = useState(true);
  const [journeyBanner, setJourneyBanner] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navigate = (
    page: PageRoute,
    opts?: { intent?: SignupIntent; plan?: string }
  ) => {
    if (opts?.intent) setSignupIntent(opts.intent);
    if (opts?.plan) setSelectedPlan(opts.plan);
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleStartJourney1 = () => {
    setJourneyBanner(
      'Journey 1 Active: Landed on organic Use Cases deep page (/use-cases/shopify-d2c) → Click the Interakt logo or bottom bridge to sanity-check Homepage Trust Anchor → Click Start Free Trial.'
    );
    navigate('use-cases');
  };

  const handleStartJourney2 = () => {
    setJourneyBanner(
      'Journey 2 Active: Direct Homepage (6-Beat Narrative Arc) → Test Hero WhatsApp Phone & 2-Slider Calculator → Click Start 14-Day Free Trial to compare Signup Option 1 vs Option 2.'
    );
    navigate('home');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        onOpenDemo={(source = 'Site Demo') => setDemoModal({ open: true, source })}
        currency={currency}
        onCurrencyChange={setCurrency}
        signupMode={signupMode}
        onSignupModeChange={setSignupMode}
        journeyBanner={journeyBanner}
        onStartJourney1={handleStartJourney1}
        onStartJourney2={handleStartJourney2}
        showReviewerBar={showReviewerBar}
        onToggleReviewerBar={setShowReviewerBar}
      />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenDemo={(source = 'Homepage Demo') => setDemoModal({ open: true, source })}
            onSelectOutcome={setSelectedOutcome}
          />
        )}

        {currentPage === 'platform' && (
          <PlatformPage
            onNavigate={navigate}
            onOpenDemo={(source = 'Platform Demo') => setDemoModal({ open: true, source })}
          />
        )}

        {currentPage === 'use-cases' && (
          <UseCasesPage onNavigate={navigate} onSelectOutcome={setSelectedOutcome} />
        )}

        {currentPage === 'pricing' && (
          <PricingPage
            currency={currency}
            onCurrencyChange={setCurrency}
            onNavigate={navigate}
            onOpenDemo={(source = 'Pricing Demo') => setDemoModal({ open: true, source })}
          />
        )}

        {currentPage === 'resources' && (
          <ResourcesPage onNavigate={navigate} onSelectOutcome={setSelectedOutcome} />
        )}

        {currentPage === 'signup' && (
          <SignupPage
            mode={signupMode}
            onModeChange={setSignupMode}
            initialIntent={signupIntent}
            selectedPlan={selectedPlan}
            onNavigate={navigate}
            onOpenDemo={(source = 'Signup Demo') => setDemoModal({ open: true, source })}
          />
        )}
      </main>

      {currentPage !== 'signup' && (
        <Footer
          onNavigate={navigate}
          onOpenDemo={(source = 'Footer Demo') => setDemoModal({ open: true, source })}
        />
      )}

      {/* Floating toggle to restore Reviewer Bar if dismissed */}
      {!showReviewerBar && (
        <button
          onClick={() => setShowReviewerBar(true)}
          className="fixed bottom-4 right-4 z-40 rounded-full bg-slate-950 text-emerald-400 border border-slate-700 px-3.5 py-2 text-xs font-semibold shadow-lg hover:bg-slate-900 cursor-pointer"
        >
          Show Interviewer Bar
        </button>
      )}

      <DemoModal
        open={demoModal.open}
        source={demoModal.source}
        onClose={() => setDemoModal({ open: false, source: '' })}
      />

      <OutcomeModal
        outcome={selectedOutcome}
        onClose={() => setSelectedOutcome(null)}
        onStartTrial={() => navigate('signup', { intent: 'shopify' })}
      />
    </div>
  );
}

export default App;
