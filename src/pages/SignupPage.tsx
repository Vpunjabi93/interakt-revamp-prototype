import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Mail,
  MessageSquare,
  PhoneCall,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  BALANCED_LOGOS,
  type PageRoute,
  type SignupIntent,
  type SignupOptionMode,
} from '../data/interaktData';

interface SignupPageProps {
  mode: SignupOptionMode;
  onModeChange: (m: SignupOptionMode) => void;
  initialIntent: SignupIntent;
  selectedPlan?: string;
  onNavigate: (page: PageRoute) => void;
  onOpenDemo: (source?: string) => void;
}

const INTENT_META: Record<
  SignupIntent,
  {
    label: string;
    shortPill: string;
    desc: string;
    primarySso: string;
    previewTitle: string;
    previewSubtitle: string;
  }
> = {
  shopify: {
    label: 'Online Store (Shopify / WooCommerce)',
    shortPill: 'Online Store',
    desc: 'Sync store catalog, verify COD orders before dispatch, and recover abandoned carts.',
    primarySso: 'Continue with Shopify',
    previewTitle: 'Shopify Order #4821 → WhatsApp COD Confirm',
    previewSubtitle: 'Pre-built COD verification + Razorpay UPI link ready in under 3 mins',
  },
  sales: {
    label: 'Sales or Support Team (WA + IG + CRM)',
    shortPill: 'Sales / Support Team',
    desc: 'Unlimited support inbox agents (₹0/seat), Click-to-WhatsApp ads & Zoho/HubSpot sync.',
    primarySso: 'Continue with Google',
    previewTitle: 'Shared Multi-Agent Inbox + Sales Kanban',
    previewSubtitle: 'Round-robin assignment, collision guard & MyCallGenie missed-call recapture',
  },
  solo: {
    label: 'Solo Business (Just Me)',
    shortPill: 'Solo / 1-Person',
    desc: 'Skip the desktop dashboard. Run Tara (reels & ads) and Ved (24/7 replies) via SOLO App.',
    primarySso: 'Get SOLO App QR Code',
    previewTitle: 'SOLO Mobile App — Tara AI & Ved AI',
    previewSubtitle: '100% smartphone-operated. Zero desktop setup or Meta Business Manager delay.',
  },
  tally: {
    label: 'TallyPrime & B2B Accounting',
    shortPill: 'TallyPrime SMB',
    desc: 'Send automated TallyPrime PDF invoices, ledger reminders, and payment links on WhatsApp.',
    primarySso: 'Continue with Google',
    previewTitle: 'TallyPrime Voucher → WhatsApp PDF Invoice',
    previewSubtitle: 'Automatic invoice dispatch at ~₹0.115 utility rate + WhatsApp Coexistence',
  },
};

export const SignupPage: React.FC<SignupPageProps> = ({
  mode,
  onModeChange,
  initialIntent,
  selectedPlan,
  onNavigate,
  onOpenDemo,
}) => {
  const [intent, setIntent] = useState<SignupIntent>(initialIntent);
  const [workEmail, setWorkEmail] = useState('');
  const [fullName, setFullName] = useState('');
  // CRITICAL DPDP COMPLIANCE FIX: Unchecked by default!
  const [whatsappOptIn, setWhatsappOptIn] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [otpFallbackMode, setOtpFallbackMode] = useState<'wa' | 'sms' | 'email'>('wa');

  const activeMeta = INTENT_META[intent];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  /* Post-Submit Live Interactive Sandbox Onboarding Screen (Demonstrates P0 OTP Fallback Fix!) */
  if (submitted) {
    return (
      <div className="min-h-[82vh] bg-slate-50 py-12 px-4 sm:px-6 flex items-center justify-center">
        <div className="max-w-2xl w-full bg-white rounded-2xl border border-slate-200 shadow-lg p-8 space-y-6">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-brand-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Workspace Created · Live Sandbox Active
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Variant: {mode === 'option1' ? 'Option 1 (Intent Router)' : 'Option 2 (Preview-First)'}
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950">
              Welcome, {fullName || 'Founder'} — your Interakt sandbox is ready
            </h1>
            <p className="text-sm text-slate-600">
              Intent configured: <strong>{activeMeta.label}</strong>
              {selectedPlan ? ` · Selected plan: ${selectedPlan.toUpperCase()}` : ''}. WhatsApp
              promotional opt-in:{' '}
              <strong>{whatsappOptIn ? 'Opted in explicitly' : 'Not opted in (DPDP respected)'}</strong>.
            </p>
          </div>

          {/* Demonstrates P0 Bug Fix: Deferred Phone Verification with Automatic SMS + Email Fallback */}
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold uppercase tracking-wider text-brand-800">
                P0 OTP Drop-Off Fix · Resilient In-App Verification
              </div>
              <span className="rounded bg-emerald-100 text-brand-900 px-2 py-0.5 text-[10px] font-bold">
                No Dead-End Gate
              </span>
            </div>
            <p className="text-xs text-slate-600">
              Because we moved phone verification inside the sandbox, you can already explore live
              workflows. When ready to connect WhatsApp, choose your verification channel (automatic
              fallback if WhatsApp OTP delays &gt;15s):
            </p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['wa', 'WhatsApp OTP'],
                  ['sms', 'SMS Fallback'],
                  ['email', 'Email Magic Link'],
                ] as const
              ).map(([ch, lbl]) => (
                <button
                  key={ch}
                  onClick={() => setOtpFallbackMode(ch)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    otpFallbackMode === ch
                      ? 'bg-brand-800 text-white border-brand-800'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <div className="text-xs text-emerald-800 font-medium">
              {otpFallbackMode === 'wa' &&
                '✓ Ready to dispatch WhatsApp OTP — auto-switches to SMS if undelivered in 15s.'}
              {otpFallbackMode === 'sms' &&
                '✓ SMS OTP fallback activated — works even on numbers without active WhatsApp.'}
              {otpFallbackMode === 'email' &&
                `✓ Instant verification magic link queued to ${workEmail || 'your work email'}.`}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              onClick={() => setSubmitted(false)}
              className="text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              ← Test Other Signup Variant
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="rounded-xl bg-brand-800 hover:bg-brand-900 text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
            >
              Return to Homepage
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* Dynamic Left Visual Preview Component shared cleanly across Option 1 & Option 2 */
  const renderDynamicPreview = () => {
    if (intent === 'solo') {
      return (
        <div className="rounded-2xl bg-slate-900 text-white p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-emerald-400 flex items-center gap-1.5">
              <Smartphone className="w-4 h-4" /> SOLO Mobile App (iOS & Android)
            </span>
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] text-emerald-300">
              No Desktop Needed
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-slate-800 p-3 space-y-1">
              <div className="font-bold text-emerald-400">Tara AI</div>
              <div className="text-slate-300 text-[11px]">Drafts IG Reels, posts & Meta ads</div>
            </div>
            <div className="rounded-xl bg-slate-800 p-3 space-y-1">
              <div className="font-bold text-teal-300">Ved AI</div>
              <div className="text-slate-300 text-[11px]">Replies to WA & IG DMs 24/7</div>
            </div>
          </div>
        </div>
      );
    }

    if (intent === 'sales') {
      return (
        <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-brand-900 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-brand-800" /> Multi-Agent Inbox + Sales CRM
            </span>
            <span className="rounded bg-emerald-50 text-brand-800 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold">
              Unlimited Agents · ₹0/seat
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-[10px] text-slate-500 font-semibold">CTWA Lead</div>
              <div className="font-bold text-slate-900 mt-0.5">Rohan M.</div>
              <div className="text-brand-800 font-semibold">₹45,000</div>
            </div>
            <div className="rounded-lg bg-amber-50 border border-amber-200 p-2.5">
              <div className="text-[10px] text-amber-800 font-semibold flex items-center gap-1">
                <PhoneCall className="w-3 h-3" /> MyCallGenie
              </div>
              <div className="font-bold text-slate-900 mt-0.5">Slot Booked</div>
              <div className="text-amber-900">6:30 PM</div>
            </div>
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2.5">
              <div className="text-[10px] text-brand-800 font-semibold">Zoho Synced</div>
              <div className="font-bold text-slate-900 mt-0.5">Deal Won</div>
              <div className="text-emerald-700 font-bold">Paid ✓</div>
            </div>
          </div>
        </div>
      );
    }

    if (intent === 'tally') {
      return (
        <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-brand-900">TallyPrime → WhatsApp Automation</span>
            <span className="rounded bg-emerald-50 text-brand-800 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold">
              Utility ~₹0.115/msg
            </span>
          </div>
          <div className="rounded-xl bg-[#EFEAE2] p-3 text-xs">
            <div className="bg-white rounded-lg p-3 border border-slate-200 space-y-1.5">
              <div className="font-bold text-slate-900">Invoice #INV-2026-419.pdf</div>
              <p className="text-slate-600 text-[11px]">
                Sent automatically from TallyPrime · Amount Due: ₹28,400 · Tap to pay via UPI.
              </p>
            </div>
          </div>
        </div>
      );
    }

    // Default: Shopify / D2C Desktop + Phone Preview Composite
    return (
      <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-brand-900 flex items-center gap-1.5">
            <ShoppingBag className="w-4 h-4 text-brand-800" /> {activeMeta.previewTitle}
          </span>
          <span className="rounded bg-emerald-50 text-brand-800 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold">
            Live Sandbox Ready
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          <div className="sm:col-span-5 rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs space-y-1.5">
            <div className="text-[10px] font-bold text-slate-400 uppercase">Shopify Trigger</div>
            <div className="font-bold text-slate-900">Order #4821</div>
            <div className="text-slate-600">₹1,499 · COD</div>
            <span className="inline-block rounded bg-emerald-100 text-brand-900 px-2 py-0.5 text-[10px] font-bold">
              ✓ Auto-Verified
            </span>
          </div>
          <div className="sm:col-span-7 rounded-xl bg-[#EFEAE2] border border-slate-300 p-2.5 text-xs">
            <div className="bg-white rounded-lg p-2.5 space-y-2 shadow-2xs">
              <p className="text-[11px] text-slate-700">
                "Hi Priya, confirm COD Order #4821 or switch to Razorpay UPI to save ₹50."
              </p>
              <div className="grid grid-cols-2 gap-1.5 text-[10px] font-bold text-center">
                <span className="rounded bg-emerald-50 border border-emerald-200 text-brand-900 py-1">
                  ✓ Confirm COD
                </span>
                <span className="rounded bg-brand-800 text-white py-1">⚡ Pay ₹1,449 UPI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-[85vh] bg-slate-50 py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Contextual Variant Banner for Interviewers */}
        <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-700">
            <Sparkles className="w-4 h-4 text-brand-800" />
            <span>
              Viewing{' '}
              <strong className="text-slate-950">
                {mode === 'option1'
                  ? 'Signup Option 1: Split-Screen Intent-First Router'
                  : 'Signup Option 2: Preview-First Progressive Flow'}
              </strong>{' '}
              — zero App Store exit leaks, single same-tab URL, unchecked DPDP opt-in, P0 OTP
              deferred with SMS/Email fallback.
            </span>
          </div>
          <button
            onClick={() => onModeChange(mode === 'option1' ? 'option2' : 'option1')}
            className="font-bold text-brand-800 hover:underline cursor-pointer"
          >
            Switch to {mode === 'option1' ? 'Option 2 (Preview-First)' : 'Option 1 (Intent Router)'}{' '}
            →
          </button>
        </div>

        {/* Main Split-Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Proof + Dynamic Product Visual + Expectations */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#DCFFD3] border-2 border-black px-3.5 py-1 text-xs font-extrabold text-black">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#05A68B]" />
                Meta WhatsApp Partner of the Year (3x)
              </div>
              <div className="inline-flex items-center rounded-xl bg-[#004C3D] px-3.5 py-1.5">
                <img
                  src="./assets/logos/jio-haptik.png"
                  alt="A product by Jio Haptik"
                  width={132}
                  height={41}
                  className="h-10 w-auto object-contain"
                />
              </div>
            </div>

            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 leading-tight">
                {mode === 'option1'
                  ? 'Start your 14-day free trial of Interakt'
                  : 'Preview your WhatsApp CRM workspace in under 3 minutes'}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                Unlimited support inbox agents included during your trial at ₹0 per extra seat. No
                credit card required.
              </p>
            </div>

            {/* Dynamic Live Product Preview Stage */}
            {renderDynamicPreview()}

            {/* Compact 3-Step Expectation Stepper */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                What Happens Next (Under 3 Minutes)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {[
                  ['01', 'Create account & enter live sandbox'],
                  ['02', 'Connect Shopify, CRM, or Tally (optional)'],
                  ['03', 'Guided Meta API & Coexistence activation'],
                ].map(([num, text]) => (
                  <div key={num} className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                    <span className="inline-block rounded bg-brand-800 text-white px-1.5 py-0.5 text-[10px] font-bold mb-1.5">
                      STEP {num}
                    </span>
                    <div className="font-semibold text-slate-800 leading-snug">{text}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Proof Strip (ZERO Invented Founder Quotes!) */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 font-bold text-brand-900">
                  +35% Conversion · Gyanberry
                </span>
                <span className="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 font-bold text-brand-900">
                  20% Total Rev · The Design Cart
                </span>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-semibold text-slate-700">
                  95% Automated · WeSkill
                </span>
              </div>
              <div className="grid grid-cols-4 gap-3 items-center pt-2">
                {BALANCED_LOGOS.slice(0, 4).map((b) => (
                  <img
                    key={b.name}
                    src={b.src}
                    alt={b.name}
                    width={108}
                    height={38}
                    className="max-h-9 w-auto object-contain"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Adaptive Form (Option 1 Tiles vs Option 2 Compact Pills) */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
              {/* Step Indicator */}
              <div className="flex items-center justify-between text-xs border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2 font-bold text-brand-900">
                  <span className="w-5 h-5 rounded-full bg-brand-800 text-white inline-flex items-center justify-center text-[11px]">
                    1
                  </span>
                  {mode === 'option1' ? 'Choose Setup Intent' : 'Select Focus & Preview'}
                </div>
                <div className="text-slate-400">────────</div>
                <div className="flex items-center gap-2 font-medium text-slate-500">
                  <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-600 inline-flex items-center justify-center text-[11px]">
                    2
                  </span>
                  Enter Live Sandbox
                </div>
              </div>

              {/* Intent Selector: Option 1 uses Full Descriptive Tiles; Option 2 uses Compact Segmented Pills */}
              {mode === 'option1' ? (
                <div className="space-y-2.5">
                  <div className="text-sm font-display font-bold text-slate-900">
                    What are you setting up today?
                  </div>
                  {(['shopify', 'sales', 'solo'] as SignupIntent[]).map((key) => {
                    const item = INTENT_META[key];
                    const active = intent === key;
                    return (
                      <button
                        type="button"
                        key={key}
                        onClick={() => setIntent(key)}
                        className={`w-full text-left rounded-xl border p-3.5 transition cursor-pointer ${
                          active
                            ? 'bg-emerald-50/70 border-brand-800 ring-1 ring-brand-800'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display font-bold text-sm text-slate-950 flex items-center gap-2">
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                active ? 'border-brand-800 bg-brand-800 text-white' : 'border-slate-300'
                              }`}
                            >
                              {active && <Check className="w-2.5 h-2.5" />}
                            </span>
                            {item.label}
                          </span>
                          {active && (
                            <span className="rounded bg-brand-800 text-white px-2 py-0.5 text-[10px] font-bold">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 mt-1 pl-6">{item.desc}</p>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Switch Live Workspace Preview
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(['shopify', 'sales', 'solo', 'tally'] as SignupIntent[]).map((key) => {
                      const active = intent === key;
                      return (
                        <button
                          type="button"
                          key={key}
                          onClick={() => setIntent(key)}
                          className={`py-2 px-2.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                            active
                              ? 'bg-brand-800 text-white border-brand-800'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {INTENT_META[key].shortPill}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Branch: If SOLO Selected, Show Instant Mobile QR Flow Instead of Heavy Web Form */}
              {intent === 'solo' ? (
                <div className="rounded-2xl bg-slate-950 text-white p-6 space-y-4 text-center">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                    <Smartphone className="w-3.5 h-3.5" />
                    SOLO Mobile Branch · Zero Desktop Setup
                  </div>
                  <h3 className="font-display font-bold text-xl">
                    Scan to launch SOLO on your phone
                  </h3>
                  <p className="text-xs text-slate-300 max-w-sm mx-auto">
                    SOLO is built for 1-person brands so you never have to touch a desktop dashboard
                    or Meta API developer portal.
                  </p>
                  <div className="w-36 h-36 bg-white rounded-2xl p-3 mx-auto flex items-center justify-center">
                    <QrCode className="w-28 h-28 text-slate-950" />
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 pt-1">
                    <button
                      onClick={() => setSubmitted(true)}
                      className="rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2.5 text-xs font-bold cursor-pointer"
                    >
                      Simulate SOLO Mobile Launch →
                    </button>
                    <button
                      onClick={() => setIntent('shopify')}
                      className="rounded-xl bg-white/10 hover:bg-white/15 text-white px-4 py-2.5 text-xs font-semibold cursor-pointer"
                    >
                      Need Multi-Agent Web App Instead?
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Adaptive Primary SSO Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSubmitted(true)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white py-3 px-4 text-xs sm:text-sm font-bold transition cursor-pointer"
                    >
                      {intent === 'shopify' ? (
                        <ShoppingBag className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Mail className="w-4 h-4 text-emerald-400" />
                      )}
                      {activeMeta.primarySso}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(true)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-900 py-3 px-4 text-xs sm:text-sm font-semibold transition cursor-pointer"
                    >
                      {intent === 'shopify' ? 'Continue with Google' : 'Continue with Shopify'}
                    </button>
                  </div>

                  <div className="relative flex items-center justify-center">
                    <div className="border-t border-slate-200 w-full" />
                    <span className="bg-white px-3 text-[11px] font-semibold uppercase text-slate-400 shrink-0">
                      Or sign up with work email
                    </span>
                    <div className="border-t border-slate-200 w-full" />
                  </div>

                  {/* Minimal 2-Field Form (Phone OTP Deferred Inside with Fallback!) */}
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="signup-email"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Work Email
                        </label>
                        <input
                          id="signup-email"
                          required
                          type="email"
                          value={workEmail}
                          onChange={(e) => setWorkEmail(e.target.value)}
                          placeholder="you@yourbrand.in"
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-700"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="signup-name"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Full Name
                        </label>
                        <input
                          id="signup-name"
                          required
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Priya Sharma"
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-700"
                        />
                      </div>
                    </div>

                    <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-[11px] text-slate-600 flex items-start gap-2">
                      <MessageSquare className="w-4 h-4 text-brand-800 shrink-0 mt-0.5" />
                      <span>
                        No phone OTP wall before previewing your workspace. WhatsApp verification
                        happens guided inside onboarding with automatic SMS & Email fallback.
                      </span>
                    </div>

                    {/* EXPLICITLY UNCHECKED DPDP OPT-IN CHECKBOX WITH PROPER LABEL FOR */}
                    <label
                      htmlFor="dpdp-whatsapp-optin"
                      className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer select-none"
                    >
                      <input
                        id="dpdp-whatsapp-optin"
                        type="checkbox"
                        checked={whatsappOptIn}
                        onChange={(e) => setWhatsappOptIn(e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded border-2 border-black text-[#05A68B] focus:ring-[#05A68B]"
                      />
                      <span>
                        Send optional setup guides and product tips via WhatsApp (unchecked by
                        default for DPDP compliance)
                      </span>
                    </label>

                    <button
                      type="submit"
                      className="btn-tactile-primary w-full inline-flex items-center justify-center gap-2 py-3.5 text-sm font-extrabold cursor-pointer"
                    >
                      Create Free Trial Account
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      DPDP Compliant · No credit card required · Cancel anytime
                    </div>
                  </form>

                  {/* Secondary Bottom Links: TallyPrime + 10+ Seat Enterprise Fast-Track */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setIntent('tally')}
                      className="font-semibold text-slate-700 hover:text-brand-800 underline cursor-pointer"
                    >
                      Using TallyPrime? Sign up with Tally
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenDemo('Signup 10+ Seat Team Demo')}
                      className="font-semibold text-brand-800 hover:underline cursor-pointer"
                    >
                      Team of 10+? Book a 15-min Demo →
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
