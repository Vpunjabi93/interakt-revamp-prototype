import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  Globe,
  Kanban,
  Layers,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  CURRENCY_CONFIG,
  type CurrencyCode,
  formatMoney,
  type PageRoute,
  type SignupIntent,
} from '../data/interaktData';
import { TcoCalculator } from '../components/TcoCalculator';

interface PricingPageProps {
  currency: CurrencyCode;
  onCurrencyChange: (c: CurrencyCode) => void;
  onNavigate: (page: PageRoute, opts?: { intent?: SignupIntent; plan?: string }) => void;
  onOpenDemo: (source?: string) => void;
}

type ProductTab = 'core' | 'crm' | 'ai' | 'mobile';
type Cadence = 'monthly' | 'quarterly' | 'yearly';

const ACCORDION_GROUPS = [
  {
    id: 'channels',
    title: 'Channels & Shared Team Inbox',
    rows: [
      ['WhatsApp Official Cloud API + Coexistence', '1 Channel', 'Included', 'Included', 'Included'],
      ['Instagram DM & Comment Auto-Reply', '1 Channel', 'Included', 'Included', 'Included'],
      ['Collision Detection & Private Notes', '—', 'Included', 'Included', 'Included'],
      ['Google RCS Business Messaging Fallback', '—', '—', '—', 'Included'],
    ],
  },
  {
    id: 'bots',
    title: 'Chatbots, Workflows & AI Agents',
    rows: [
      ['Keyword Auto-Replies & Greeting Flows', 'Included', 'Included', 'Included', 'Included'],
      ['Linear Multi-Step WhatsApp Workflows', '—', 'Included', 'Included', 'Included'],
      ['Branching Logic + External API Calls', '—', '—', 'Included', 'Included'],
      ['Autonomous AI Smart Agents Add-on', 'Optional', 'Optional (~₹3K/mo)', 'Optional (~₹3K/mo)', 'Custom'],
    ],
  },
  {
    id: 'commerce',
    title: 'Commerce, Shopify, Razorpay & TallyPrime',
    rows: [
      ['Shopify & WooCommerce Catalog Sync', '—', '1-Click', '1-Click', 'Custom ERP'],
      ['Automated COD Verification & Prepaid Links', '—', 'Included', 'Included', 'Included'],
      ['TallyPrime Invoice & Ledger Automation', '—', 'Included', 'Included', 'Custom'],
    ],
  },
  {
    id: 'apis',
    title: 'APIs, Webhooks & Security',
    rows: [
      ['Public API Throughput', '—', '300 req/min', '600 req/min', 'Custom High-Volume'],
      ['Incoming Webhooks (Zoho, HubSpot, LeadSquared)', '—', 'Standard', 'Advanced', 'Custom'],
      ['DPDP & GDPR Opt-In Governance', 'Included', 'Included', 'Included', 'Custom Review'],
    ],
  },
];

export const PricingPage: React.FC<PricingPageProps> = ({
  currency,
  onCurrencyChange,
  onNavigate,
  onOpenDemo,
}) => {
  const [tab, setTab] = useState<ProductTab>('core');
  const [cadence, setCadence] = useState<Cadence>('monthly');
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({});

  const discountMult = cadence === 'yearly' ? 0.8 : cadence === 'quarterly' ? 0.92 : 1;
  const growthPrice = Math.round(2799 * discountMult);
  const advancedPrice = Math.round(3799 * discountMult);
  const cadenceSubtext =
    cadence === 'yearly'
      ? 'Billed annually · ₹2,799/mo billed monthly'
      : cadence === 'quarterly'
      ? 'Billed quarterly · ₹2,799/mo billed monthly'
      : 'Billed monthly · save 20% on yearly';
  const advCadenceSubtext =
    cadence === 'yearly'
      ? 'Billed annually · ₹3,799/mo billed monthly'
      : cadence === 'quarterly'
      ? 'Billed quarterly · ₹3,799/mo billed monthly'
      : 'Billed monthly · save 20% on yearly';

  const toggleAcc = (id: string) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-slate-50 pb-20">
      {/* Pricing Hero + 4 Product Architecture Tabs */}
      <section className="bg-white border-b border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-semibold text-brand-800">
              Zero Per-Seat Penalties on Support Inbox · Instant Currency Switcher
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-950">
              Transparent WhatsApp CRM & API Pricing
            </h1>
            <p className="text-base sm:text-lg text-slate-600">
              Unlimited support inbox agents on Growth and Advanced. Pay Meta official per-delivered
              message rates separately with zero hidden seat markups.
            </p>
          </div>

          {/* 4 Unified Product Family Tabs (Fixes Products vs Pricing Disconnect) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                id: 'core' as ProductTab,
                icon: Layers,
                title: 'Core Platform',
                price: 'From ₹2,799/mo',
                sub: 'Marketing + Support + WA API',
              },
              {
                id: 'crm' as ProductTab,
                icon: Kanban,
                title: 'Sales CRM (Add-on)',
                price: '~₹2,499/mo',
                sub: 'Deal pipelines, Kanban & rep sync',
              },
              {
                id: 'ai' as ProductTab,
                icon: Bot,
                title: 'AI Smart Agents (Add-on)',
                price: '~₹3,000/mo',
                sub: 'AI trained on your live store catalog',
              },
              {
                id: 'mobile' as ProductTab,
                icon: Smartphone,
                title: 'SOLO & MyCallGenie',
                price: '₹300–₹2,000/mo',
                sub: 'Standalone 1-person mobile apps',
              },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`text-left rounded-xl border p-4 transition cursor-pointer ${
                    active
                      ? 'bg-brand-900 text-white border-brand-900 shadow-sm'
                      : 'bg-slate-50 hover:bg-white text-slate-900 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <Icon className={`w-4 h-4 ${active ? 'text-emerald-400' : 'text-brand-800'}`} />
                    <span
                      className={`text-xs font-bold tabular-nums ${
                        active ? 'text-emerald-300' : 'text-brand-800'
                      }`}
                    >
                      {item.price}
                    </span>
                  </div>
                  <div className="font-display font-bold text-sm">{item.title}</div>
                  <div className={`text-xs mt-0.5 ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                    {item.sub}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Instant Client-Side Currency + Billing Cadence Bar (Zero Cloudflare Reload!) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-1">
            <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
              {(
                [
                  ['monthly', 'Monthly'],
                  ['quarterly', 'Quarterly (-8%)'],
                  ['yearly', 'Yearly (-20%)'],
                ] as [Cadence, string][]
              ).map(([c, label]) => (
                <button
                  key={c}
                  onClick={() => setCadence(c)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    cadence === c
                      ? 'bg-white text-brand-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-1.5 border border-slate-200 text-xs">
              <Globe className="w-3.5 h-3.5 text-brand-800" />
              <span className="text-slate-600 font-medium">Instant Currency:</span>
              {(Object.keys(CURRENCY_CONFIG) as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  onClick={() => onCurrencyChange(code)}
                  className={`px-2 py-0.5 rounded font-bold transition cursor-pointer ${
                    currency === code
                      ? 'bg-brand-800 text-white'
                      : 'text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Product Family Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 space-y-14">
        {tab === 'core' ? (
          /* 4-Tier Core Platform Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {/* Starter */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-2xs">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>TIER 01</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5">1 Channel Only</span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl text-slate-950">Starter</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    For small shops testing single-channel broadcasts or IG DM automations.
                  </p>
                </div>
                <div>
                  <div className="font-display text-3xl font-extrabold text-slate-950 tabular-nums">
                    {formatMoney(3499, currency)}
                    <span className="text-sm font-medium text-slate-500"> / quarter</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Billed quarterly only (~{formatMoney(1166, currency)}/mo effective)
                  </div>
                  <div className="mt-2 rounded-lg bg-amber-50 border border-amber-200 p-2 text-[11px] text-amber-900">
                    Note: Monthly ₹999 tier is restricted to Instagram DM only.
                  </div>
                </div>
                <ul className="space-y-2 text-xs text-slate-700 pt-2">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      <strong>Admin/owner logins only</strong> (1 channel: WhatsApp OR Instagram —
                      upgrade to Growth for unlimited support agents)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Linear keyword auto-replies</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Standard WhatsApp broadcasts</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => onNavigate('signup', { intent: 'shopify', plan: 'starter' })}
                className="mt-6 w-full rounded-xl border border-slate-300 hover:bg-slate-50 py-2.5 text-sm font-semibold text-slate-900 transition cursor-pointer"
              >
                Start Starter Trial
              </button>
            </div>

            {/* Growth (Recommended Hero Tier) */}
            <div className="bg-white rounded-2xl border-2 border-brand-800 p-6 flex flex-col justify-between shadow-md relative">
              <div className="space-y-4">
                <div className="inline-flex items-center rounded-full bg-brand-800 text-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                  Recommended for D2C · Zero Seat Tax
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl text-slate-950">Growth</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    For scaling D2C brands, Shopify merchants, and multi-agent support desks.
                  </p>
                </div>
                <div>
                  <div className="font-display text-3xl font-extrabold text-brand-900 tabular-nums">
                    {formatMoney(growthPrice, currency)}
                    <span className="text-sm font-medium text-slate-500"> / mo</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">{cadenceSubtext}</div>
                  <div className="mt-2 rounded-lg bg-emerald-50 border border-emerald-200 p-2 text-[11px] font-semibold text-brand-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    Unlimited Support Inbox Agents included at ₹0 extra
                  </div>
                </div>
                <ul className="space-y-2 text-xs text-slate-700 pt-2">
                  {[
                    'Unlimited Support Inbox Agents (₹0/seat)',
                    'Both WhatsApp + Instagram unified inbox',
                    'Shopify, WooCommerce & TallyPrime sync',
                    'Automated COD confirmation & Razorpay links',
                    'Public APIs (300 req/min)',
                    'Low India marketing rate (~₹0.95/msg)',
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => onNavigate('signup', { intent: 'shopify', plan: 'growth' })}
                className="mt-6 w-full rounded-full bg-[#05A68B] hover:bg-[#004C3D] text-white py-3 text-sm font-bold transition cursor-pointer"
              >
                Start 14-Day Free Trial →
              </button>
            </div>

            {/* Advanced */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-2xs">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>TIER 03</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5">Scale & Routing</span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl text-slate-950">Advanced</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    For high-velocity sales & service desks needing auto-routing and webhooks.
                  </p>
                </div>
                <div>
                  <div className="font-display text-3xl font-extrabold text-slate-950 tabular-nums">
                    {formatMoney(advancedPrice, currency)}
                    <span className="text-sm font-medium text-slate-500"> / mo</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">{advCadenceSubtext}</div>
                  <div className="mt-2 text-[11px] font-medium text-slate-600">
                    Unlimited support agents + 600 req/min webhooks
                  </div>
                </div>
                <ul className="space-y-2 text-xs text-slate-700 pt-2">
                  {[
                    'Everything in Growth +',
                    'Round-robin & skill-based auto-assignment',
                    'Branching bots with dynamic HTTP API calls',
                    'Incoming webhooks (600 req/min)',
                    'CTWA Ads closed-loop analytics',
                    'Granular team roles & permissions',
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => onNavigate('signup', { intent: 'sales', plan: 'advanced' })}
                className="mt-6 w-full rounded-xl border border-slate-300 hover:bg-slate-50 py-2.5 text-sm font-semibold text-slate-900 transition cursor-pointer"
              >
                Start 14-Day Free Trial →
              </button>
            </div>

            {/* Enterprise */}
            <div className="bg-slate-950 text-white rounded-2xl border border-slate-800 p-6 flex flex-col justify-between shadow-md">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-semibold text-emerald-400">
                  <span>TIER 04</span>
                  <span className="rounded bg-emerald-500/20 px-2 py-0.5">250K+ Volume</span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl">Enterprise</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    For high-volume brands eliminating Meta markups and adding RCS fallback.
                  </p>
                </div>
                <div>
                  <div className="font-display text-3xl font-extrabold">Custom</div>
                  <div className="mt-2 rounded-lg bg-emerald-500/15 border border-emerald-400/30 p-2 text-[11px] font-semibold text-emerald-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    0% Meta Template Markup (Direct Billing)
                  </div>
                </div>
                <ul className="space-y-2 text-xs text-slate-300 pt-2">
                  {[
                    '0% Meta Template Markup (₹0.863 base)',
                    'Google RCS Business Messaging fallback',
                    'Dedicated Jio Haptik Account Manager',
                    'Custom API throughput & ERP/TMS bridges',
                    'Enterprise SLA & DPDP compliance review',
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => onOpenDemo('Pricing Enterprise Card')}
                className="mt-6 w-full rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 py-2.5 text-sm font-bold transition cursor-pointer"
              >
                Talk to Enterprise Sales
              </button>
            </div>
          </div>
        ) : (
          /* Clean Add-on / Standalone Detail Card when user clicks CRM / AI / Mobile tabs */
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-wider text-brand-800">
                {tab === 'crm'
                  ? 'Modular Add-On · Sales CRM'
                  : tab === 'ai'
                  ? 'Modular Add-On · AI Smart Agents'
                  : 'Standalone Mobile Apps · SOLO & MyCallGenie'}
              </div>
              <h2 className="font-display text-3xl font-extrabold text-slate-950">
                {tab === 'crm'
                  ? `Sales CRM Module — ${formatMoney(2499, currency)}/mo`
                  : tab === 'ai'
                  ? `Autonomous AI Smart Agents — ${formatMoney(3000, currency)}/mo`
                  : `SOLO (~${formatMoney(2000, currency)}/mo) & MyCallGenie (${formatMoney(300, currency)}–${formatMoney(600, currency)}/mo)`}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {tab === 'crm'
                  ? 'Add seat-based visual Kanban deal pipelines, automated follow-up alerts, and bidirectional Zoho, HubSpot, and LeadSquared sync on top of any Core Interakt plan.'
                  : tab === 'ai'
                  ? 'Deploy AI chat agents trained on your live store catalog to answer sizing, stock, and order-tracking questions 24/7 with instant human handoff.'
                  : 'Skip desktop dashboards completely. SOLO puts its two built-in AI assistants—Tara (reels & Meta ads) and Ved (24/7 DM replies)—on your phone, while MyCallGenie answers missed phone calls with AI voice + instant WhatsApp booking links.'}
              </p>
            </div>
            <button
              onClick={() =>
                tab === 'mobile'
                  ? onNavigate('signup', { intent: 'solo' })
                  : onNavigate('signup', { intent: 'sales' })
              }
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-brand-800 hover:bg-brand-900 text-white px-6 py-3 text-sm font-semibold transition cursor-pointer"
            >
              {tab === 'mobile' ? 'Try SOLO on Mobile' : 'Try in 14-Day Free Trial'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Section 3: Two-Part Billing Transparency (Meta Rate Card + Live 2-Slider Calculator) */}
        <div className="space-y-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-brand-800 mb-1">
              Official Meta 2026 India Rate Card
            </div>
            <h2 className="font-display text-3xl font-extrabold text-slate-950">
              Understanding your 2-part bill: Software + Official Meta per-message fees
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[540px]">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th className="pb-3 font-semibold">Category (Per Delivered Template Message — India INR)</th>
                  <th className="pb-3 font-semibold">Meta Official Base</th>
                  <th className="pb-3 font-semibold">Interakt Self-Serve</th>
                  <th className="pb-3 font-semibold text-brand-800">Interakt Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                <tr>
                  <td className="py-3.5 font-semibold text-slate-900">
                    Marketing <span className="font-normal text-slate-500">(Promos, cart nudges)</span>
                  </td>
                  <td className="py-3.5 text-slate-700">₹0.863</td>
                  <td className="py-3.5 font-semibold text-slate-900">~₹0.95</td>
                  <td className="py-3.5 font-bold text-brand-800">₹0.863 (0% markup)</td>
                </tr>
                <tr>
                  <td className="py-3.5 font-semibold text-slate-900">
                    Utility & Authentication <span className="font-normal text-slate-500">(COD confirm, OTPs)</span>
                  </td>
                  <td className="py-3.5 text-slate-700">₹0.115</td>
                  <td className="py-3.5 font-semibold text-slate-900">₹0.115</td>
                  <td className="py-3.5 font-bold text-brand-800">₹0.115 (0% markup)</td>
                </tr>
                <tr>
                  <td className="py-3.5 font-semibold text-slate-900">
                    Service (Inbound) <span className="font-normal text-slate-500">(Customer-initiated)</span>
                  </td>
                  <td className="py-3.5 font-semibold text-emerald-700" colSpan={3}>
                    FREE within 24-hour customer service window (Official Meta policy)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <TcoCalculator
            onStartTrial={() => onNavigate('signup', { intent: 'shopify', plan: 'growth' })}
            onRequestEnterprise={() => onOpenDemo('Pricing Page Calculator Enterprise')}
          />
        </div>

        {/* Section 4: Clean Core Feature Matrix + 4 Collapsible Thematic Accordions */}
        <div className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-slate-950">
              Detailed Feature Comparison Across Tiers
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              6 high-decision rows visible by default; expand any category below to inspect deep
              specs.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-2xs">
            <table className="w-full text-left text-sm min-w-[640px]">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="p-4 font-semibold">Core Feature</th>
                  <th className="p-4 font-semibold">Starter</th>
                  <th className="p-4 font-bold text-brand-900">Growth (D2C)</th>
                  <th className="p-4 font-semibold">Advanced</th>
                  <th className="p-4 font-semibold">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="p-4 font-medium text-slate-900">Included Support Agents</td>
                  <td className="p-4 text-slate-600">Admin logins only (1 Channel)</td>
                  <td className="p-4 font-bold text-brand-800">Unlimited (₹0)</td>
                  <td className="p-4 font-bold text-brand-800">Unlimited (₹0)</td>
                  <td className="p-4 font-semibold text-slate-900">Unlimited Custom</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-slate-900">Messaging Channels</td>
                  <td className="p-4 text-slate-600">1 (WA or IG)</td>
                  <td className="p-4 font-semibold text-slate-900">WhatsApp + IG</td>
                  <td className="p-4 font-semibold text-slate-900">WhatsApp + IG</td>
                  <td className="p-4 font-semibold text-slate-900">WA + IG + RCS Fallback</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-slate-900">Shopify, Woo & TallyPrime</td>
                  <td className="p-4 text-slate-400">—</td>
                  <td className="p-4 font-semibold text-emerald-700">Full 1-Click</td>
                  <td className="p-4 font-semibold text-emerald-700">Full 1-Click</td>
                  <td className="p-4 font-semibold text-slate-900">Custom ERP Bridge</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-slate-900">COD Confirmation & Return Prevention</td>
                  <td className="p-4 text-slate-400">—</td>
                  <td className="p-4 font-semibold text-emerald-700">Included</td>
                  <td className="p-4 font-semibold text-emerald-700">Included</td>
                  <td className="p-4 font-semibold text-slate-900">Custom Risk Rules</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-slate-900">Agent Auto-Assignment</td>
                  <td className="p-4 text-slate-500">Manual</td>
                  <td className="p-4 text-slate-700">Manual + Rules</td>
                  <td className="p-4 font-semibold text-brand-800">Round-Robin / Skill</td>
                  <td className="p-4 font-semibold text-slate-900">Custom Logic</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-slate-900">India Marketing Rate</td>
                  <td className="p-4 text-slate-700">~₹0.95/msg</td>
                  <td className="p-4 font-semibold text-slate-900">~₹0.95/msg</td>
                  <td className="p-4 font-semibold text-slate-900">~₹0.95/msg</td>
                  <td className="p-4 font-bold text-brand-800">0% Markup (₹0.863)</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 4 Collapsible Accordions */}
          <div className="space-y-2.5">
            {ACCORDION_GROUPS.map((grp) => {
              const isOpen = !!openAccordions[grp.id];
              return (
                <div
                  key={grp.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden"
                >
                  <button
                    onClick={() => toggleAcc(grp.id)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition cursor-pointer"
                  >
                    <span className="font-display font-bold text-slate-900 text-sm">
                      {grp.title}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180 text-brand-800' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 overflow-x-auto">
                      <table className="w-full text-left text-xs min-w-[600px]">
                        <tbody className="divide-y divide-slate-100">
                          {grp.rows.map((r) => (
                            <tr key={r[0]}>
                              <td className="px-5 py-3 font-medium text-slate-800 w-2/5">{r[0]}</td>
                              <td className="px-4 py-3 text-slate-600">{r[1]}</td>
                              <td className="px-4 py-3 font-semibold text-brand-800">{r[2]}</td>
                              <td className="px-4 py-3 text-slate-800">{r[3]}</td>
                              <td className="px-4 py-3 text-slate-800">{r[4]}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Journey Routing Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-lg text-slate-950">
                Still evaluating Interakt's full ecosystem?
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Review our 3x Meta Partner proof, 4 revenue workflows, and plans by business type on
                the Homepage.
              </p>
            </div>
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Explore Homepage Overview
            </button>
          </div>

          <div className="bg-brand-950 text-white rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-lg">
                Ready to test on your own store or inbox?
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                14-day free trial with unlimited support inbox agents. Zero credit card required.
              </p>
            </div>
            <button
              onClick={() => onNavigate('signup', { intent: 'shopify', plan: 'growth' })}
              className="w-fit inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2.5 text-sm font-bold transition cursor-pointer"
            >
              Start 14-Day Free Trial <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
