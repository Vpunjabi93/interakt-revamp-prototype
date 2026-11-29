import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Package,
  Play,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Truck,
  Zap,
} from 'lucide-react';
import { type PageRoute, type SignupIntent, VERIFIED_OUTCOMES, type VerifiedOutcome } from '../data/interaktData';

interface UseCasesPageProps {
  onNavigate: (page: PageRoute, opts?: { intent?: SignupIntent; plan?: string }) => void;
  onSelectOutcome: (o: VerifiedOutcome) => void;
}

type VerticalKey = 'd2c' | 'services' | 'tally' | 'solo';

const VERTICALS: Record<
  VerticalKey,
  {
    pill: string;
    eyebrow: string;
    headline: string;
    subhead: string;
    primaryCta: string;
    intent: SignupIntent;
    metrics: { value: string; label: string; sub: string }[];
  }
> = {
  d2c: {
    pill: 'Shopify & D2C Stores',
    eyebrow: '4.3★ on Shopify App Store · 3x Meta WhatsApp Partner of the Year',
    headline: 'WhatsApp CRM for Indian Shopify Stores: Cut COD RTO and Recover Abandoned Carts',
    subhead:
      'Sync your Shopify catalog in minutes. Automate 1-tap COD confirmation, abandoned cart nudges, and Razorpay checkouts with unlimited support agents on Growth (₹2,799/mo).',
    primaryCta: 'Connect Shopify (14-Day Free Trial)',
    intent: 'shopify',
    metrics: [
      { value: '50–60%', label: 'Orders Are COD', sub: '25–38% average COD RTO in Indian D2C' },
      {
        value: '₹350–₹900',
        label: 'Lost Per Return',
        sub: 'Forward + reverse freight + wasted ad spend',
      },
      {
        value: '5–8 Saved RTOs',
        label: 'Pays For Growth Plan',
        sub: 'Covers entire ₹2,799/mo subscription',
      },
    ],
  },
  services: {
    pill: 'Clinics, EdTech & Real Estate',
    eyebrow: 'Advanced + Sales CRM + MyCallGenie · Unlimited Support Inbox Agents',
    headline: 'Capture Every Click-to-WhatsApp Lead and Missed Call Before Competitors Reply',
    subhead:
      'Auto-assign counselor and clinic leads round-robin, capture missed phone calls with MyCallGenie, and sync every stage straight to Zoho, HubSpot, or LeadSquared.',
    primaryCta: 'Start Sales Team Trial',
    intent: 'sales',
    metrics: [
      { value: '+35%', label: 'Lead Conversion Lift', sub: 'Verified by Gyanberry counseling desk' },
      { value: '3x Faster', label: 'Query Resolution', sub: 'Shared inbox + auto-assignment rules' },
      { value: '₹0/Seat', label: 'Extra Support Seats', sub: 'Zero per-agent tax on Growth & Advanced' },
    ],
  },
  tally: {
    pill: 'TallyPrime & B2B SMBs',
    eyebrow: 'Native TallyPrime Integration · Official WhatsApp Business API',
    headline: 'Automate TallyPrime Invoices, Payment Reminders, and Dealer Reorders on WhatsApp',
    subhead:
      'Send PDF invoices, ledger statements, and automated payment follow-ups straight from TallyPrime over your official WhatsApp Business number.',
    primaryCta: 'Connect TallyPrime Free',
    intent: 'tally',
    metrics: [
      { value: '~₹0.115', label: 'Utility Invoice Alert', sub: 'Official India Meta utility rate' },
      { value: '1-Click', label: 'PDF Invoice Dispatch', sub: 'Triggered directly on voucher entry' },
      { value: '6-Mo Sync', label: 'WhatsApp Coexistence', sub: 'Keep mobile WA Business App active' },
    ],
  },
  solo: {
    pill: 'Solopreneurs (SOLO)',
    eyebrow: 'Standalone Mobile App · iOS & Android · ~₹2,000/mo',
    headline: 'Run Instagram Content, Meta Ads, and 24/7 DM Replies Straight From Your Phone',
    subhead:
      'No laptop, no desktop dashboard, no Meta API setup headaches. Drop your business link into SOLO: Tara creates posts & ads while Ved replies to buyers 24/7.',
    primaryCta: 'Try SOLO Mobile App',
    intent: 'solo',
    metrics: [
      { value: '0 Laptops', label: '100% Phone Operated', sub: 'Built specifically for 1-person brands' },
      { value: 'Tara AI', label: 'Reels & Meta Ads', sub: 'Drafts posts, hooks & ad creatives' },
      { value: 'Ved AI', label: '24/7 WA & IG Replies', sub: 'Answers pricing & sends UPI links' },
    ],
  },
};

export const UseCasesPage: React.FC<UseCasesPageProps> = ({ onNavigate, onSelectOutcome }) => {
  const [activeVertical, setActiveVertical] = useState<VerticalKey>('d2c');
  const current = VERTICALS[activeVertical];

  return (
    <div className="bg-slate-50 pb-20">
      {/* Crisp Single-Row 4-Pill Persona Switcher */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold text-slate-500">Select Commerce Vertical:</span>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(VERTICALS) as VerticalKey[]).map((key) => {
              const active = activeVertical === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveVertical(key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-brand-800 text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {VERTICALS[key].pill}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Hero with Annotated Visual Composite */}
      <section className="bg-white border-b border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-brand-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              {current.eyebrow}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-950 leading-tight">
              {current.headline}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {current.subhead}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => onNavigate('signup', { intent: current.intent })}
                className="inline-flex items-center gap-2 rounded-full bg-[#05A68B] hover:bg-[#004C3D] text-white px-7 py-3.5 text-sm font-bold shadow-sm transition cursor-pointer"
              >
                {current.primaryCta}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('pricing')}
                className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-900 px-5 py-3.5 text-sm font-semibold transition cursor-pointer"
              >
                See Live Cost vs. Wati & AiSensy
              </button>
            </div>
          </div>

          {/* Right Annotated Visual Composite */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-slate-100 border border-slate-200 p-5 space-y-3 shadow-sm">
              <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex items-center justify-between text-xs">
                <div>
                  <div className="text-[10px] font-bold uppercase text-slate-400">
                    Shopify Admin Webhook
                  </div>
                  <div className="font-bold text-slate-900">Order #4821 · ₹1,499 COD</div>
                  <div className="text-slate-500">Priya S. · New Delhi, 110001</div>
                </div>
                <span className="rounded-md bg-amber-100 text-amber-800 px-2 py-1 text-[10px] font-bold">
                  Unfulfilled
                </span>
              </div>

              <div className="text-center text-slate-400 text-xs font-bold">↓ Auto-Triggered</div>

              <div className="rounded-xl bg-[#EFEAE2] border-2 border-slate-800 overflow-hidden shadow-md">
                <div className="bg-brand-900 text-white px-3.5 py-2 text-xs font-bold flex items-center justify-between">
                  <span>The Artisanal Co. ✓</span>
                  <span className="text-[10px] text-emerald-300">WhatsApp Verified</span>
                </div>
                <div className="p-3">
                  <div className="bg-white rounded-lg p-3 text-xs space-y-2 border border-slate-200">
                    <div className="font-bold text-slate-900">Artisanal Ceramic Vase · ₹1,499</div>
                    <p className="text-slate-600">
                      Hi Priya, confirm COD order #4821 or switch to UPI to save ₹50!
                    </p>
                    <div className="grid grid-cols-1 gap-1.5">
                      <div className="rounded-md bg-emerald-50 border border-emerald-200 py-1.5 text-center font-semibold text-brand-900">
                        ✓ Confirm COD Order
                      </div>
                      <div className="rounded-md bg-brand-800 text-white py-1.5 text-center font-semibold">
                        ⚡ Pay ₹1,449 via Razorpay UPI (Save ₹50)
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-brand-900 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-emerald-600" />
                  Shopify Tag Updated: Prepaid · Ready to Dispatch
                </span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Math Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {current.metrics.map((m) => (
            <div
              key={m.label}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs"
            >
              <div className="font-display text-3xl font-extrabold text-brand-900 tabular-nums">
                {m.value}
              </div>
              <div className="font-display font-bold text-slate-900 mt-1">{m.label}</div>
              <div className="text-sm text-slate-600 mt-1">{m.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Pre-Built Automation Blueprints with Embedded WhatsApp Message Card Previews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 space-y-6">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-brand-800 mb-1">
            1-Click Template Import
          </div>
          <h2 className="font-display text-3xl font-extrabold text-slate-950">
            Pre-Built D2C Automation Blueprints
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-slate-950">
                1-Tap COD Confirmation & Prepaid Conversion
              </h3>
              <span className="rounded bg-emerald-50 text-brand-800 border border-emerald-200 px-2 py-0.5 text-[11px] font-semibold">
                ~₹0.115/msg
              </span>
            </div>
            <div className="rounded-xl bg-[#EFEAE2] p-3.5 border border-slate-200">
              <div className="bg-white rounded-lg p-3 text-xs space-y-2 shadow-2xs">
                <div className="font-bold text-slate-900">Order #4821 Placed · ₹1,499 COD</div>
                <div className="grid grid-cols-2 gap-2">
                  <span className="rounded-md bg-brand-800 text-white py-1.5 text-center font-semibold">
                    Pay ₹1,449 UPI
                  </span>
                  <span className="rounded-md bg-emerald-50 border border-emerald-200 text-brand-900 py-1.5 text-center font-semibold">
                    Confirm COD
                  </span>
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-600">
              Automatically converts fence-sitting COD buyers to prepaid Razorpay UPI before
              courier pickup.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-slate-950">
                Abandoned Cart & Browse Recovery
              </h3>
              <span className="rounded bg-slate-100 text-slate-700 px-2 py-0.5 text-[11px] font-semibold">
                +15 min trigger
              </span>
            </div>
            <div className="rounded-xl bg-[#EFEAE2] p-3.5 border border-slate-200">
              <div className="bg-white rounded-lg p-3 text-xs space-y-2 shadow-2xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-brand-800">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Silk Bomber Jacket · ₹2,899</div>
                    <div className="text-slate-500">Reserved in your cart for 15 mins</div>
                  </div>
                </div>
                <div className="rounded-md bg-brand-800 text-white py-1.5 text-center font-semibold">
                  Complete Checkout →
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-600">
              Pulls dynamic product images and pre-filled Shopify checkout links directly into
              WhatsApp.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-slate-950">
                Automated WISMO & Shiprocket Alerts
              </h3>
              <span className="rounded bg-slate-100 text-slate-700 px-2 py-0.5 text-[11px] font-semibold">
                AWB Live Sync
              </span>
            </div>
            <div className="rounded-xl bg-[#EFEAE2] p-3.5 border border-slate-200">
              <div className="bg-white rounded-lg p-3 text-xs space-y-2 shadow-2xs">
                <div className="flex items-center justify-between font-bold text-slate-900">
                  <span className="flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-brand-800" /> AWB #SR749210
                  </span>
                  <span className="text-emerald-700">Out for Delivery</span>
                </div>
                <div className="grid grid-cols-3 gap-1 text-[10px] text-center">
                  <span className="rounded bg-emerald-100 text-brand-900 py-1 font-semibold">
                    Packed ✓
                  </span>
                  <span className="rounded bg-emerald-100 text-brand-900 py-1 font-semibold">
                    In Transit ✓
                  </span>
                  <span className="rounded bg-brand-800 text-white py-1 font-semibold">
                    Out Today
                  </span>
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-600">
              Cuts "Where is my order?" support tickets with real-time Shiprocket & Shopify status
              pushes.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-slate-950">
                In-Chat WhatsApp Catalog & Reorder Flows
              </h3>
              <span className="rounded bg-slate-100 text-slate-700 px-2 py-0.5 text-[11px] font-semibold">
                Meta Catalog
              </span>
            </div>
            <div className="rounded-xl bg-[#EFEAE2] p-3.5 border border-slate-200">
              <div className="bg-white rounded-lg p-3 text-xs space-y-2 shadow-2xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-md bg-slate-50 border border-slate-200 p-2 flex items-center gap-1.5">
                    <Package className="w-4 h-4 text-brand-800" />
                    <div>
                      <div className="font-bold">Serum · ₹799</div>
                      <div className="text-[10px] text-slate-500">In Stock</div>
                    </div>
                  </div>
                  <div className="rounded-md bg-slate-50 border border-slate-200 p-2 flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-brand-800" />
                    <div>
                      <div className="font-bold">Combo · ₹1,299</div>
                      <div className="text-[10px] text-emerald-700 font-semibold">Native UPI</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-600">
              Let repeat buyers browse variants and complete UPI checkout without leaving WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* Verified D2C Proof + Journey 1 Homepage Trust Bridge */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={() => onSelectOutcome(VERIFIED_OUTCOMES[1])}
            className="text-left bg-white rounded-2xl border border-slate-200 hover:border-brand-600 p-6 transition shadow-xs flex items-center justify-between gap-4 cursor-pointer"
          >
            <div>
              <div className="text-xs font-bold uppercase text-brand-800">Verified D2C Outcome</div>
              <div className="font-display text-2xl font-extrabold text-slate-950 mt-1">
                The Design Cart: 20% of total revenue
              </div>
              <div className="text-sm text-slate-600 mt-1">
                Driven via automated online & WhatsApp commerce flows
              </div>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 text-white px-3.5 py-2.5 text-xs font-bold">
              <Play className="w-3.5 h-3.5 fill-current" /> Watch 1:15
            </span>
          </button>

          <button
            onClick={() => onSelectOutcome(VERIFIED_OUTCOMES[3])}
            className="text-left bg-white rounded-2xl border border-slate-200 hover:border-brand-600 p-6 transition shadow-xs flex items-center justify-between gap-4 cursor-pointer"
          >
            <div>
              <div className="text-xs font-bold uppercase text-brand-800">Verified D2C F&B</div>
              <div className="font-display text-2xl font-extrabold text-slate-950 mt-1">
                Paushtikk Switch: 30% renewals & 3x festive sales
              </div>
              <div className="text-sm text-slate-600 mt-1">
                Segmented WhatsApp lifecycle & replenishment nudges
              </div>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-brand-800">
              Read Story →
            </span>
          </button>
        </div>

        {/* Journey 1 Orientation Bridge -> Homepage Trust Anchor OR Direct Signup */}
        <div className="rounded-2xl bg-brand-950 text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
              <Sparkles className="w-3.5 h-3.5" />
              New to Interakt? (Journey 1 Trust Anchor Bridge)
            </div>
            <h3 className="font-display text-xl font-bold">
              Want the 2-minute overview of our full multi-channel suite and 3x Meta Partner proof
              first?
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Visit Interakt Homepage
            </button>
            <button
              onClick={() => onNavigate('signup', { intent: current.intent })}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition cursor-pointer"
            >
              Start 14-Day Free Trial
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
