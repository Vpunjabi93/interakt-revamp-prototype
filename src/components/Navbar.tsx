import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Compass,
  Globe,
  Layers,
  Menu,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CURRENCY_CONFIG,
  type CurrencyCode,
  type PageRoute,
  type SignupIntent,
  type SignupOptionMode,
} from '../data/interaktData';
import { InteraktLogo } from './InteraktLogo';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, opts?: { intent?: SignupIntent; plan?: string }) => void;
  onOpenDemo: (source?: string) => void;
  currency: CurrencyCode;
  onCurrencyChange: (c: CurrencyCode) => void;
  signupMode: SignupOptionMode;
  onSignupModeChange: (m: SignupOptionMode) => void;
  journeyBanner: string | null;
  onStartJourney1: () => void;
  onStartJourney2: () => void;
  showReviewerBar: boolean;
  onToggleReviewerBar: (v: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenDemo,
  currency,
  onCurrencyChange,
  signupMode,
  onSignupModeChange,
  journeyBanner,
  onStartJourney1,
  onStartJourney2,
  showReviewerBar,
  onToggleReviewerBar,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'platform', label: 'Platform' },
    { id: 'use-cases', label: 'Use Cases' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'resources', label: 'Resources' },
  ];

  return (
    <div className="sticky top-0 z-40">
      {/* Subtle Reviewer Showcase Bar — dismissible for pure end-user view */}
      {showReviewerBar && (
        <div className="bg-slate-950 text-slate-200 border-b border-slate-800 text-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 font-semibold text-emerald-300">
                <Sparkles className="w-3 h-3" />
                Interviewer Prototype Mode
              </span>
              <button
                onClick={onStartJourney1}
                className="inline-flex items-center gap-1 rounded-md bg-slate-800 hover:bg-slate-700 px-2.5 py-1 text-slate-100 font-medium transition cursor-pointer"
                title="Deep Link (/use-cases) -> Homepage Trust Anchor -> Signup"
              >
                <Compass className="w-3.5 h-3.5 text-emerald-400" />
                Journey 1: Deep Link → Home → Signup
              </button>
              <button
                onClick={onStartJourney2}
                className="inline-flex items-center gap-1 rounded-md bg-slate-800 hover:bg-slate-700 px-2.5 py-1 text-slate-100 font-medium transition cursor-pointer"
                title="Direct Homepage -> Unified Signup"
              >
                <Layers className="w-3.5 h-3.5 text-teal-400" />
                Journey 2: Direct Home → Signup
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-slate-400 hidden md:inline">Signup Variant:</span>
              <div className="inline-flex rounded-md bg-slate-900 p-0.5 border border-slate-700">
                <button
                  onClick={() => {
                    onSignupModeChange('option1');
                    onNavigate('signup', { intent: 'shopify' });
                  }}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition cursor-pointer ${
                    signupMode === 'option1' && currentPage === 'signup'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Option 1: Intent Router
                </button>
                <button
                  onClick={() => {
                    onSignupModeChange('option2');
                    onNavigate('signup', { intent: 'shopify' });
                  }}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition cursor-pointer ${
                    signupMode === 'option2' && currentPage === 'signup'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Option 2: Preview-First
                </button>
              </div>
              <button
                onClick={() => onToggleReviewerBar(false)}
                className="p-1 text-slate-400 hover:text-white rounded transition cursor-pointer"
                aria-label="Hide reviewer bar"
                title="Hide Reviewer Bar"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          {journeyBanner && (
            <div className="bg-emerald-950/80 border-t border-emerald-800/60 px-4 py-1 text-center text-[11px] text-emerald-200">
              {journeyBanner}
            </div>
          )}
        </div>
      )}

      {/* Primary Site Navigation */}
      {currentPage !== 'signup' ? (
        <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            {/* Official Brand Logo with Clear Space -> Always routes to Homepage (Journey 1 Trust Anchor) */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate('home')}
                className="py-1 pr-1 hover:opacity-90 transition cursor-pointer"
                aria-label="Interakt Homepage"
              >
                <InteraktLogo variant="light" />
              </button>
              <div className="hidden lg:inline-flex items-center rounded-xl bg-[#004C3D] px-3.5 py-1">
                <img
                  src="./assets/logos/jio-haptik.png"
                  alt="A product by Jio Haptik"
                  width={120}
                  height={37}
                  className="h-9 w-auto object-contain"
                />
              </div>
            </div>

            {/* Clean 4-Item Top Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                      active
                        ? 'bg-emerald-50 text-brand-800 font-semibold'
                        : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/80'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Right CTAs */}
            <div className="hidden lg:flex items-center gap-2.5 shrink-0">
              {currentPage === 'pricing' && (
                <div className="relative hidden xl:flex items-center">
                  <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
                  <select
                    aria-label="Currency selector"
                    value={currency}
                    onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
                    className="appearance-none bg-slate-100 hover:bg-slate-200/70 border border-slate-200 rounded-lg pl-8 pr-7 py-1.5 text-xs font-semibold text-slate-800 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-600"
                  >
                    {(Object.keys(CURRENCY_CONFIG) as CurrencyCode[]).map((code) => (
                      <option key={code} value={code}>
                        {CURRENCY_CONFIG[code].label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2 pointer-events-none" />
                </div>
              )}

              <button
                onClick={() => onOpenDemo('Navbar Book Demo')}
                className="px-3 py-2 text-sm font-medium whitespace-nowrap text-slate-700 hover:text-slate-950 transition cursor-pointer"
              >
                Book a Demo
              </button>
              <button
                onClick={() => onNavigate('signup', { intent: 'shopify' })}
                className="btn-tactile-primary inline-flex items-center gap-1.5 whitespace-nowrap px-5 py-2 text-sm font-extrabold cursor-pointer"
              >
                Start 14-Day Free Trial
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {mobileOpen && (
            <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-lg">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                    currentPage === item.id
                      ? 'bg-emerald-50 text-brand-800 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
                <button
                  onClick={() => {
                    onOpenDemo('Mobile Nav Demo');
                    setMobileOpen(false);
                  }}
                  className="w-full py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800"
                >
                  Book a Live Demo
                </button>
                <button
                  onClick={() => {
                    onNavigate('signup', { intent: 'shopify' });
                    setMobileOpen(false);
                  }}
                  className="w-full py-2.5 rounded-lg bg-brand-800 text-white text-sm font-semibold"
                >
                  Start 14-Day Free Trial
                </button>
              </div>
            </div>
          )}
        </header>
      ) : (
        /* Minimal Distraction-Free Signup Header */
        <header className="bg-white/95 backdrop-blur border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 hover:opacity-90 transition cursor-pointer"
            >
              <InteraktLogo variant="light" />
              <span className="text-xs font-medium text-slate-500 hidden sm:inline">← Back to Homepage</span>
            </button>

            <div className="flex items-center gap-3">
              <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200">
                <button
                  onClick={() => onSignupModeChange('option1')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                    signupMode === 'option1'
                      ? 'bg-white text-brand-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Option 1: Intent Router
                </button>
                <button
                  onClick={() => onSignupModeChange('option2')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                    signupMode === 'option2'
                      ? 'bg-white text-brand-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Option 2: Preview-First
                </button>
              </div>
              <button
                onClick={() => onOpenDemo('Signup Header Demo')}
                className="hidden sm:inline-block text-xs font-semibold text-brand-800 hover:underline cursor-pointer"
              >
                Need help? Talk to Sales
              </button>
            </div>
          </div>
        </header>
      )}
    </div>
  );
};
