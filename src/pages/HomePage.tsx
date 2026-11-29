import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  MessageSquare,
  MousePointerClick,
  PhoneCall,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Users,
  Zap,
} from 'lucide-react';
import {
  BALANCED_LOGOS,
  HOMEPAGE_FAQS,
  type PageRoute,
  type SignupIntent,
  VERIFIED_OUTCOMES,
  type VerifiedOutcome,
} from '../data/interaktData';
import { TcoCalculator } from '../components/TcoCalculator';

interface HomePageProps {
  onNavigate: (page: PageRoute, opts?: { intent?: SignupIntent; plan?: string }) => void;
  onOpenDemo: (source?: string) => void;
  onSelectOutcome: (o: VerifiedOutcome) => void;
}

const ICP_DOORS = [
  {
    id: 'd2c',
    num: '01',
    shortLabel: 'Shopify & D2C',
    tier: 'Core Growth & Advanced · ₹2,799/mo',
    title: 'Shopify & WooCommerce D2C Brands',
    body: 'Sync your live store catalog to WhatsApp, recover abandoned carts, verify Cash-on-Delivery orders before dispatch, and collect Razorpay UPI payments inside chat—with unlimited support inbox agents at ₹0 per extra seat.',
    cta: 'See D2C Commerce Flows',
    route: 'use-cases' as PageRoute,
    intent: 'shopify' as SignupIntent,
    imgSrc: 'https://www.interakt.shop/wp-content/uploads/2026/03/Launch-WhatsApp-Store-Payments-1.png',
    imgAlt: 'Interakt WhatsApp Store and Razorpay Payments UI',
    theme: 'sage' as const,
  },
  {
    id: 'sales',
    num: '02',
    shortLabel: 'Sales & Services',
    tier: 'Advanced + Sales CRM + MyCallGenie',
    title: 'High-Ticket Lead-Gen & Service Teams',
    body: 'Built for clinics, EdTech counselors, real estate teams, and travel desks. Capture Click-to-WhatsApp leads, catch missed phone calls with MyCallGenie (AI missed-call receptionist), assign reps automatically, and sync directly with Zoho, HubSpot, and LeadSquared.',
    cta: 'Explore Sales & CRM',
    route: 'platform' as PageRoute,
    intent: 'sales' as SignupIntent,
    imgSrc: 'https://www.interakt.shop/wp-content/uploads/2025/03/Sales-CRM_Image-1.png',
    imgAlt: 'Interakt Sales CRM and Multi-Agent Pipeline UI',
    theme: 'white' as const,
  },
  {
    id: 'solo',
    num: '03',
    shortLabel: 'Solopreneurs (SOLO)',
    tier: 'Standalone iOS & Android · ~₹2,000/mo',
    title: 'Solopreneurs & 1-Person Businesses',
    body: 'Skip the desktop dashboard and technical setup. Drop your business link into SOLO on your phone—its two built-in AI assistants run the show: Tara drafts your Instagram reels and Meta ads, while Ved replies to WhatsApp and Instagram enquiries 24/7.',
    cta: 'Try SOLO on Mobile',
    route: 'signup' as PageRoute,
    intent: 'solo' as SignupIntent,
    imgSrc: '',
    imgAlt: 'SOLO Mobile App Tara and Ved AI',
    theme: 'brunswick' as const,
  },
];

const WORKFLOWS = [
  {
    id: 'cod',
    num: '01',
    title: 'Cut COD returns before the parcel leaves your warehouse',
    body: 'Cash-on-Delivery drives 50% to 60% of Indian D2C orders, and every returned shipment costs ₹350 to ₹900 once forward freight, reverse logistics, and wasted ad spend add up. Interakt triggers an automatic WhatsApp confirmation the second a COD order lands in Shopify or WooCommerce—preventing 5 to 8 fake returns a month covers your entire ₹2,799 Growth plan.',
    roiTag: 'Preventing 5–8 returned COD orders/mo pays for Growth',
  },
  {
    id: 'cart',
    num: '02',
    title: 'Recover abandoned checkouts and answer sizing at midnight',
    body: 'Send automated WhatsApp reminders with the exact items left in cart and a 1-click Razorpay payment link. Interakt AI Agents answer product, sizing, and shipping questions around the clock from your live catalog, handing complex queries to your human team with full order history attached.',
    roiTag: '24/7 live catalog AI + 1-click UPI checkout',
  },
  {
    id: 'broadcast',
    num: '03',
    title: 'Run segmented broadcasts customers open instead of muting',
    body: 'Filter contacts by purchase history, cart value, city, or custom tags so festival and restock alerts go only to opted-in buyers who care. On Enterprise, automatic Google RCS fallback delivers rich product cards whenever WhatsApp delivery cannot complete.',
    roiTag: 'Behavioral segmentation + Enterprise RCS fallback',
  },
  {
    id: 'ctwa',
    num: '04',
    title: 'Turn Click-to-WhatsApp ads and IG comments into tracked pipelines',
    body: 'Launch Facebook and Instagram Click-to-WhatsApp ads directly from Interakt, auto-reply to Instagram "Price please" comments in DMs, and push qualified prospects straight into Sales CRM, Zoho, HubSpot, or LeadSquared.',
    roiTag: 'Track which Meta ads drive real WhatsApp orders + 2-way CRM sync',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenDemo,
  onSelectOutcome,
}) => {
  const [heroOrderState, setHeroOrderState] = useState<'pending' | 'cod' | 'prepaid'>('pending');
  const [activeDoor, setActiveDoor] = useState<string>('d2c');
  const [activeWorkflow, setActiveWorkflow] = useState<string>('cod');
  const [openFaq, setOpenFaq] = useState<string>('pricing-meta');

  return (
    <div className="bg-white text-black overflow-x-clip">
      {/* ===================================================================== */}
      {/* BEAT 1: UN-BOXED AWWWARDS EDITORIAL HERO WITH LIVING TYPOGRAPHY       */}
      {/* ===================================================================== */}
      <section className="relative bg-[radial-gradient(65%_75%_at_86%_22%,rgba(220,255,211,0.72)_0%,rgba(220,255,211,0)_72%),linear-gradient(180deg,#ffffff_0%,#f7fcf9_100%)] border-b border-black/10">
        {/* Subtle Pomelli Cover (p.1) Fine Architectural Orbital Rings */}
        <svg
          className="pointer-events-none absolute -right-40 -top-24 w-[760px] h-[760px] text-[#05A68B]/[0.11] hidden lg:block"
          viewBox="0 0 600 600"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="300" cy="300" r="280" stroke="currentColor" strokeWidth="1" />
          <circle cx="300" cy="300" r="215" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="300" cy="300" r="150" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 pt-10 pb-20 lg:pt-16 lg:pb-12">
          {/* Top Credibility Line — Unboxed Hairline + Full-Scale Jio Haptik Logo */}
          <div className="flex flex-wrap items-center gap-4 mb-10 lg:mb-12">
            <div className="inline-flex items-center rounded-xl bg-[#004C3D] px-4 py-1.5 shadow-sm">
              <img
                src="./assets/logos/jio-haptik.png"
                alt="A product by Jio Haptik"
                width={148}
                height={46}
                className="h-10 sm:h-11 w-auto object-contain"
              />
            </div>
            <span className="h-5 w-px bg-black/15 hidden sm:inline-block" />
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#004C3D]">
              <CheckCircle2 className="w-4 h-4 text-[#05A68B] shrink-0" />
              Meta WhatsApp Partner of the Year (3 consecutive years)
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
            {/* Left 7 Columns: Monumental Living Typography */}
            <div className="lg:col-span-7 space-y-8 relative z-10 lg:pb-16">
              <h1 className="font-display text-[clamp(2.55rem,5.2vw,4.65rem)] font-black text-black leading-[1.03] tracking-[-0.04em]">
                Turn WhatsApp and Instagram chats into{' '}
                <button
                  type="button"
                  onClick={() =>
                    setHeroOrderState((prev) =>
                      prev === 'pending' ? 'prepaid' : prev === 'prepaid' ? 'cod' : 'pending'
                    )
                  }
                  title="Click to preview live order states"
                  className={`inline-flex items-center gap-2 align-middle rounded-full px-4 sm:px-5 py-1 sm:py-1.5 text-[0.44em] font-extrabold tracking-tight transition-all duration-300 cursor-pointer hover:scale-[1.03] ${
                    heroOrderState === 'prepaid'
                      ? 'bg-[#004C3D] text-[#DCFFD3]'
                      : heroOrderState === 'cod'
                      ? 'bg-[#05A68B] text-white'
                      : 'bg-[#DCFFD3] text-[#004C3D] ring-1 ring-[#05A68B]/30'
                  }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      heroOrderState === 'pending' ? 'bg-[#05A68B] animate-pulse' : 'bg-[#DCFFD3]'
                    }`}
                  />
                  {heroOrderState === 'pending' && 'orders'}
                  {heroOrderState === 'cod' && '#4821 COD Verified'}
                  {heroOrderState === 'prepaid' && '#4821 Paid · ₹1,449'}
                </button>
                , booked leads, and faster support.
              </h1>

              <p className="text-lg sm:text-xl text-neutral-700 leading-[1.55] max-w-[50ch] font-normal">
                One official WhatsApp CRM and Business API workspace for D2C brands, growing sales
                teams, and enterprises.{' '}
                <strong className="font-bold text-black">
                  Unlimited support agents at ₹0 per extra seat
                </strong>{' '}
                on Growth and Advanced, with lower India marketing rates than Wati and AiSensy.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onNavigate('signup', { intent: 'shopify' })}
                  className="btn-editorial-primary inline-flex items-center gap-2.5 px-8 py-4 text-sm sm:text-base font-bold cursor-pointer"
                >
                  Start 14-Day Free Trial
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onOpenDemo('Homepage Hero Demo')}
                  className="btn-editorial-secondary inline-flex items-center gap-2 px-7 py-4 text-sm sm:text-base font-bold cursor-pointer"
                >
                  Book a Live Demo
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-neutral-600 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#05A68B]" />
                  No credit card required
                </span>
                <span>Connect Shopify, Google, or TallyPrime in under 3 minutes</span>
              </div>
            </div>

            {/* Right 5 Columns: UN-BOXED Floating Smartphone + Seam-Breaking Z-Depth Stage */}
            <div className="lg:col-span-5 relative lg:-mb-24 z-20 flex flex-col items-center lg:items-end">
              {/* Unmistakable Interactive Callout Pill */}
              <div className="self-center lg:self-end mb-3 inline-flex items-center gap-2 rounded-full bg-[#004C3D] text-[#DCFFD3] px-4 py-1.5 text-xs font-extrabold shadow-md ring-2 ring-[#DCFFD3]">
                <MousePointerClick className="w-3.5 h-3.5 shrink-0 animate-bounce" />
                {heroOrderState === 'pending'
                  ? 'Interactive Preview — Tap a WhatsApp button below'
                  : 'Live Sync Active — Try the other button or Reset'}
              </div>

              {/* Floating Shared Inbox Sync Pill (Zero Heavy Outer Box!) */}
              <div className="self-start lg:-ml-10 mb-4 rounded-2xl bg-white/95 backdrop-blur-md border border-black/10 px-4 py-3 shadow-[0_20px_50px_-15px_rgba(0,76,61,0.22)] flex items-center gap-3.5 transition-all">
                <div className="w-10 h-10 rounded-full bg-[#004C3D] text-[#DCFFD3] flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div className="text-xs leading-snug">
                  <div className="font-extrabold text-black flex items-center gap-2">
                    Shared Team Inbox
                    <span className="rounded-full bg-[#DCFFD3] text-[#004C3D] px-2 py-0.5 text-[10px] font-bold">
                      ₹0/seat
                    </span>
                  </div>
                  <div className="text-neutral-600 mt-0.5">
                    {heroOrderState === 'pending' && 'Priya S. · Order #4821 awaiting confirmation'}
                    {heroOrderState === 'cod' && 'Shopify auto-tagged: COD Verified for dispatch'}
                    {heroOrderState === 'prepaid' && 'Razorpay UPI settled: ₹1,449 Prepaid'}
                  </div>
                </div>
              </div>

              {/* Frameless Sleek Floating Smartphone (Bleeds Over Bottom Hero Seam!) */}
              <div className="w-full max-w-[370px] rounded-[36px] bg-[#0B1412] p-2.5 shadow-[0_36px_80px_-20px_rgba(0,76,61,0.38)] ring-1 ring-black/10">
                <div className="rounded-[28px] bg-[#EFEAE2] overflow-hidden">
                  {/* WhatsApp Top Bar */}
                  <div className="bg-[#004C3D] text-white px-4 py-3.5 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#05A68B] flex items-center justify-center text-xs font-extrabold">
                        A
                      </div>
                      <div>
                        <div className="text-xs font-bold flex items-center gap-1">
                          The Artisanal Co.
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#DCFFD3]" />
                        </div>
                        <div className="text-[10px] text-white/75">
                          Official WhatsApp Business Account
                        </div>
                      </div>
                    </div>
                    {heroOrderState !== 'pending' && (
                      <button
                        onClick={() => setHeroOrderState('pending')}
                        className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
                        aria-label="Reset interactive demo"
                        title="Reset demo"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Live Interactive Chat Area */}
                  <div className="p-4 space-y-3">
                    <div className="bg-white rounded-2xl rounded-tl-sm p-3.5 shadow-xs space-y-3">
                      <div className="flex items-center gap-3 pb-2.5 border-b border-neutral-100">
                        <div className="w-11 h-11 rounded-xl bg-[#DCFFD3] text-[#004C3D] flex items-center justify-center shrink-0">
                          <ShoppingBag className="w-5 h-5" />
                        </div>
                        <div className="text-xs">
                          <div className="font-bold text-black">Artisanal Ceramic Vase</div>
                          <div className="text-neutral-500">Order #4821 · ₹1,499 COD</div>
                        </div>
                      </div>
                      <p className="text-xs text-neutral-700 leading-relaxed">
                        Hi Priya, confirm COD order <strong>#4821</strong> for dispatch, or switch
                        to Razorpay UPI now for ₹50 instant discount.
                      </p>
                      <div className="space-y-2 pt-0.5">
                        <button
                          onClick={() => setHeroOrderState('cod')}
                          className={`w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs font-bold transition cursor-pointer ${
                            heroOrderState === 'cod'
                              ? 'bg-[#004C3D] text-white'
                              : 'bg-[#F2FFEF] text-[#004C3D] hover:bg-[#DCFFD3]'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          Confirm COD Order (₹1,499)
                        </button>
                        <button
                          onClick={() => setHeroOrderState('prepaid')}
                          className={`w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs font-bold transition cursor-pointer ${
                            heroOrderState === 'prepaid'
                              ? 'bg-black text-[#DCFFD3]'
                              : 'bg-[#05A68B] text-white hover:bg-[#004C3D]'
                          }`}
                        >
                          <Zap className="w-3.5 h-3.5" />
                          Pay ₹1,449 via Razorpay UPI
                        </button>
                      </div>
                    </div>

                    {heroOrderState !== 'pending' ? (
                      <div className="ml-auto max-w-[82%] bg-[#DCFFD3] text-[#004C3D] rounded-2xl rounded-tr-sm px-3.5 py-2 text-xs font-bold shadow-2xs">
                        {heroOrderState === 'cod'
                          ? 'Confirmed COD Order #4821'
                          : 'Paid ₹1,449 via Razorpay UPI'}
                      </div>
                    ) : (
                      <p className="text-[11px] text-center text-neutral-600 font-semibold pt-0.5">
                        Try it as your customer — tap either button above to watch your team inbox update
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* BEAT 2: FULL-BLEED FULL-COLOR LOGO MARQUEE + GIANT UNBOXED OUTCOMES   */}
      {/* ===================================================================== */}
      <section className="bg-white pt-16 lg:pt-28 pb-20">
        {/* Edge-to-Edge Smooth Full-Color Marquee (Zero Grid Boxes) */}
        <div className="space-y-6">
          <p className="max-w-[1380px] mx-auto px-6 sm:px-10 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
            Trusted by 25,000+ businesses across India and global markets
          </p>

          <div className="marquee-container relative overflow-hidden py-4 border-y border-black/8">
            <div className="marquee-track items-center gap-16 px-8">
              {[...BALANCED_LOGOS, ...BALANCED_LOGOS].map((brand, idx) => (
                <div
                  key={`${brand.name}-${idx}`}
                  className="h-14 flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-105"
                  title={`${brand.name} (${brand.tier})`}
                >
                  <img
                    src={brand.src}
                    alt={brand.name}
                    width={132}
                    height={48}
                    className="max-h-11 sm:max-h-12 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monumental Unboxed 76px Proof Numerals Separated by Razor-Thin Hairlines */}
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 pt-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/10">
            {VERIFIED_OUTCOMES.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => onSelectOutcome(item)}
                className={`group text-left py-8 sm:py-4 ${
                  idx === 0 ? 'sm:pr-8' : idx === 3 ? 'sm:pl-8' : 'sm:px-8'
                } flex flex-col justify-between gap-6 cursor-pointer transition`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-display font-extrabold text-[clamp(3.25rem,4.6vw,4.5rem)] leading-none text-[#004C3D] tabular-nums tracking-[-0.04em] group-hover:text-[#05A68B] transition-colors">
                    {item.metric.split(' ')[0]}
                  </span>
                  {item.hasVideo && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black text-[#DCFFD3] px-3 py-1 text-[11px] font-bold">
                      <Play className="w-3 h-3 fill-current" />
                      {item.videoDuration}
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="font-display text-base font-bold text-black">
                    {item.metric.split(' ').slice(1).join(' ')} — {item.company}
                  </div>
                  <div className="text-sm text-neutral-500">
                    {item.vertical} · {item.subline}
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-black group-hover:text-[#05A68B] transition">
                  {item.hasVideo ? 'Watch story' : 'Read outcome'}
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* BEAT 3: FULL-WIDTH 3-PANEL EXPANDING HORIZONTAL ICP SHOWCASE          */}
      {/* (Zero 3-Card SaaS Template Grid!)                                     */}
      {/* ===================================================================== */}
      <section className="max-w-[1380px] mx-auto px-6 sm:px-10 py-20 lg:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <h2 className="font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-black text-black max-w-2xl leading-[1.04]">
            Start with the setup built for how your business sells
          </h2>
          <p className="text-base text-neutral-600 max-w-[38ch]">
            Select your operating model to expand the workspace built for your team.
          </p>
        </div>

        {/* Interactive 3-Panel Expanding Accordion Strip */}
        <div className="flex flex-col lg:flex-row gap-3 lg:h-[520px]">
          {ICP_DOORS.map((door) => {
            const isActive = activeDoor === door.id;
            const isDark = door.theme === 'brunswick';
            const bgClass = isDark
              ? 'pomelli-orbital-bg text-white'
              : door.theme === 'sage'
              ? 'bg-[#F2FFEF] text-black'
              : 'bg-[#F8FAF9] text-black';

            return (
              <div
                key={door.id}
                onMouseEnter={() => setActiveDoor(door.id)}
                onClick={() => setActiveDoor(door.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveDoor(door.id);
                  }
                }}
                className={`relative rounded-3xl overflow-hidden cursor-pointer border border-black/10 transition-[flex-grow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${bgClass} ${
                  isActive ? 'lg:flex-[3.4] p-7 sm:p-10' : 'lg:flex-[1] p-6 sm:p-7 hover:bg-[#DCFFD3]/45'
                }`}
              >
                {isActive ? (
                  <div className="h-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-6 space-y-5">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-display text-sm font-black ${
                            isDark ? 'text-[#DCFFD3]' : 'text-[#05A68B]'
                          }`}
                        >
                          {door.num}
                        </span>
                        <span
                          className={`text-xs font-bold uppercase tracking-wider ${
                            isDark ? 'text-white/75' : 'text-neutral-600'
                          }`}
                        >
                          {door.tier}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                        {door.title}
                      </h3>

                      <p
                        className={`text-sm sm:text-base leading-relaxed max-w-[44ch] ${
                          isDark ? 'text-white/80' : 'text-neutral-700'
                        }`}
                      >
                        {door.body}
                      </p>

                      <div className="pt-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onNavigate(door.route, { intent: door.intent });
                          }}
                          className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition cursor-pointer ${
                            isDark
                              ? 'bg-[#DCFFD3] text-[#004C3D] hover:bg-white'
                              : 'btn-editorial-primary'
                          }`}
                        >
                          {door.cta}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Right Unboxed Floating Visual */}
                    <div className="md:col-span-6 flex items-center justify-center">
                      {door.imgSrc ? (
                        <img
                          src={door.imgSrc}
                          alt={door.imgAlt}
                          width={480}
                          height={320}
                          className="w-full max-h-[340px] object-contain drop-shadow-[0_24px_40px_rgba(0,76,61,0.16)]"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full max-w-xs space-y-3">
                          <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 space-y-2.5">
                            <div className="flex items-center justify-between text-xs font-bold text-[#DCFFD3]">
                              <span className="inline-flex items-center gap-1.5">
                                <Smartphone className="w-4 h-4" /> Tara AI · Marketing
                              </span>
                              <span>Ready</span>
                            </div>
                            <p className="text-xs text-white/85">
                              Drafts your Instagram Reels, captions, and Meta ad creatives straight
                              from your product link.
                            </p>
                          </div>
                          <div className="rounded-2xl bg-white text-black p-5 space-y-2.5 shadow-xl translate-x-3">
                            <div className="flex items-center justify-between text-xs font-bold text-[#004C3D]">
                              <span>Ved AI · 24/7 Replies</span>
                              <span className="rounded-full bg-[#DCFFD3] px-2 py-0.5 text-[10px]">
                                Auto
                              </span>
                            </div>
                            <p className="text-xs text-neutral-700">
                              Replies to WhatsApp & Instagram DMs and sends instant UPI payment
                              links while you sleep.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Collapsed Spine View */
                  <div className="h-full flex lg:flex-col items-center lg:items-start justify-between gap-4">
                    <span
                      className={`font-display text-3xl lg:text-5xl font-black tabular-nums ${
                        isDark ? 'text-[#DCFFD3]/70' : 'text-black/20'
                      }`}
                    >
                      {door.num}
                    </span>
                    <div className="lg:space-y-1.5 flex-1 lg:flex-none">
                      <div className="font-display font-extrabold text-lg leading-snug">
                        {door.shortLabel}
                      </div>
                      <div
                        className={`text-xs hidden lg:block ${
                          isDark ? 'text-white/65' : 'text-neutral-500'
                        }`}
                      >
                        {door.tier}
                      </div>
                    </div>
                    <span
                      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 ${
                        isDark
                          ? 'border-white/25 text-[#DCFFD3]'
                          : 'border-black/15 text-black'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* BEAT 4: ATMOSPHERIC BRUNSWICK GREEN POMELLI ORBITAL WORKFLOW SCENE    */}
      {/* ===================================================================== */}
      <section className="pomelli-orbital-bg text-white py-24 lg:py-32 relative overflow-hidden">
        {/* Subtle Pomelli Cover (p.1) Concentric Orbital Rings */}
        <svg
          className="pointer-events-none absolute -left-32 top-1/2 -translate-y-1/2 w-[680px] h-[680px] text-[#DCFFD3]/[0.07]"
          viewBox="0 0 600 600"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="300" cy="300" r="290" stroke="currentColor" strokeWidth="1" />
          <circle cx="300" cy="300" r="210" stroke="currentColor" strokeWidth="1" />
          <circle cx="300" cy="300" r="130" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 relative z-10">
          <div className="max-w-3xl mb-16">
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.85rem)] font-black leading-[1.03]">
              Four workflows that pay for Interakt in week one
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left 6 Cols: Open Hairline Narrative Index */}
            <div className="lg:col-span-6 divide-y divide-white/15 border-y border-white/15">
              {WORKFLOWS.map((wf) => {
                const active = activeWorkflow === wf.id;
                return (
                  <button
                    key={wf.id}
                    onClick={() => setActiveWorkflow(wf.id)}
                    className={`w-full text-left py-6 transition cursor-pointer ${
                      active ? 'opacity-100' : 'opacity-60 hover:opacity-90'
                    }`}
                  >
                    <div className="flex items-start gap-5">
                      <span
                        className={`font-display text-2xl font-black tabular-nums ${
                          active ? 'text-[#DCFFD3]' : 'text-white/40'
                        }`}
                      >
                        {wf.num}
                      </span>
                      <div className="space-y-3 flex-1">
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-snug">
                          {wf.title}
                        </h3>
                        {active && (
                          <div className="space-y-4 pt-1">
                            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-[50ch]">
                              {wf.body}
                            </p>
                            <div className="inline-flex items-center gap-2 rounded-full bg-[#DCFFD3]/15 border border-[#DCFFD3]/35 px-4 py-1.5 text-xs font-bold text-[#DCFFD3]">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {wf.roiTag}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right 6 Cols: Frameless Atmospheric Floating Preview Stage */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <div className="rounded-3xl bg-white/[0.06] backdrop-blur-xl border border-white/15 p-6 sm:p-8 space-y-6 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.45)]">
                {activeWorkflow === 'cod' && (
                  <>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold uppercase tracking-widest text-[#DCFFD3]">
                        01 · COD Defense Engine
                      </span>
                      <span className="text-white/70">Meta Utility ~₹0.115/msg</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-2xl bg-white text-black p-5 space-y-2.5 shadow-lg">
                        <div className="text-xs font-bold text-[#05A68B]">WhatsApp Confirmation</div>
                        <p className="text-xs text-neutral-700 leading-relaxed">
                          "Order #4821 received. Confirm delivery in Bengaluru or switch to UPI for
                          ₹50 off."
                        </p>
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFFD3] px-3 py-1 text-[11px] font-bold text-[#004C3D]">
                          <Check className="w-3 h-3" /> Address Verified · HSR Layout
                        </div>
                      </div>
                      <div className="rounded-2xl bg-[#05A68B] text-white p-5 flex flex-col justify-between shadow-lg">
                        <div className="text-xs font-bold text-[#DCFFD3]">Razorpay 1-Click UPI</div>
                        <div className="font-display text-4xl font-black tabular-nums py-2">
                          ₹1,449
                        </div>
                        <div className="text-[11px] text-white/85">
                          GPay · PhonePe · Paytm · Auto-tagged Prepaid in Shopify
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {activeWorkflow === 'cart' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold uppercase tracking-widest text-[#DCFFD3]">
                        02 · Midnight Cart Recovery + AI Sizing
                      </span>
                      <span className="text-white/70">Live Store Catalog</span>
                    </div>
                    <div className="space-y-3 text-xs">
                      <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3 text-white/90">
                        <strong>Buyer (12:14 AM):</strong> "Does the Size M linen kurta shrink?"
                      </div>
                      <div className="rounded-2xl bg-white text-black p-4 space-y-3 shadow-lg">
                        <div className="font-bold text-[#004C3D] flex items-center gap-1.5">
                          <Bot className="w-4 h-4 text-[#05A68B]" /> Interakt AI Agent
                        </div>
                        <p className="text-neutral-700">
                          Pre-washed 100% linen with under 2% shrinkage. Size M has 4 pieces left.
                        </p>
                        <div className="flex items-center justify-between rounded-xl bg-[#F2FFEF] px-3.5 py-2.5 font-bold">
                          <span>Linen Kurta · ₹2,199</span>
                          <span className="text-[#05A68B]">Checkout Now →</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeWorkflow === 'broadcast' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold uppercase tracking-widest text-[#DCFFD3]">
                        03 · Segmented Broadcast + Enterprise RCS
                      </span>
                      <span className="text-white/70">Zero Missed Deliveries</span>
                    </div>
                    <div className="rounded-2xl bg-white p-4">
                      <img
                        src="https://www.interakt.shop/wp-content/uploads/2026/03/Group-1430106371.png"
                        alt="Interakt Google RCS Fallback and Segmented Broadcasts"
                        width={480}
                        height={280}
                        className="w-full h-56 object-contain"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#DCFFD3] font-semibold">
                      <Send className="w-4 h-4" />
                      Automatic Google RCS rich-card failover on Enterprise plans.
                    </div>
                  </div>
                )}

                {activeWorkflow === 'ctwa' && (
                  <div className="space-y-3 text-xs">
                    <div className="flex items-center justify-between pb-1">
                      <span className="font-bold uppercase tracking-widest text-[#DCFFD3]">
                        04 · CTWA Ads + IG Comments to CRM
                      </span>
                      <span className="text-white/70">Zoho · HubSpot · LeadSquared</span>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl bg-white/10 border border-white/15 p-4">
                      <span className="flex items-center gap-2.5 font-semibold">
                        <MessageSquare className="w-4 h-4 text-[#DCFFD3]" />
                        IG Comment: "Price please"
                      </span>
                      <span className="text-[#DCFFD3] font-bold">Auto DM Sent</span>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl bg-white/10 border border-white/15 p-4">
                      <span className="flex items-center gap-2.5 font-semibold">
                        <PhoneCall className="w-4 h-4 text-[#DCFFD3]" />
                        MyCallGenie (AI Receptionist) Captured Missed Call
                      </span>
                      <span className="text-[#DCFFD3] font-bold">Slot Booked</span>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl bg-[#DCFFD3] text-[#004C3D] p-4 font-extrabold">
                      <span className="flex items-center gap-2.5">
                        <Users className="w-4 h-4" />
                        Assigned to Rep #4 + Synced to Zoho
                      </span>
                      <span>₹45,000 Deal</span>
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs">
                  <span className="text-white/70">Included in your 14-day trial sandbox</span>
                  <button
                    onClick={() => onNavigate('signup', { intent: 'shopify' })}
                    className="font-bold text-[#DCFFD3] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                  >
                    Try Live Sandbox <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* BEAT 5: FRAMELESS FULL-BLEED TCO CALCULATOR (SCENE-FLIPS AT 250K+)    */}
      {/* ===================================================================== */}
      <TcoCalculator
        variant="editorial"
        onStartTrial={() => onNavigate('signup', { intent: 'shopify', plan: 'growth' })}
        onRequestEnterprise={() => onOpenDemo('Homepage Calculator Enterprise 250K+')}
      />

      {/* ===================================================================== */}
      {/* BEAT 6: OPEN EDITORIAL INTEGRATIONS + HAIRLINE FAQs + FINAL CTA       */}
      {/* ===================================================================== */}
      <section className="bg-white border-t border-black/10 py-24 lg:py-28">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 space-y-28">
          {/* 6A. Open Unboxed Integrations Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-display text-[clamp(2rem,3.8vw,3.15rem)] font-black text-black leading-[1.06]">
                Connects to Shopify, Razorpay, Zoho, TallyPrime, and 60+ tools
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed max-w-[44ch]">
                Install the Shopify or WooCommerce plugin in minutes to sync catalogs, carts, and
                orders automatically. Push leads and invoices into Zoho, HubSpot, LeadSquared, or
                TallyPrime via native connectors and webhooks.
              </p>
              <button
                onClick={() => onNavigate('platform')}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#004C3D] hover:text-[#05A68B] transition cursor-pointer pt-1"
              >
                Browse All 60+ Integrations
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="lg:col-span-7 flex items-center justify-center">
              <img
                src="./assets/logos/integrations-strip.png"
                alt="Interakt 60+ Native Integrations including TallyPrime, Shopify, Razorpay, Zoho, HubSpot, and LeadSquared"
                width={780}
                height={288}
                className="w-full max-w-2xl h-auto object-contain"
                loading="lazy"
              />
            </div>
          </div>

          {/* 6B. Asymmetric Editorial FAQ Spread (Left Sticky Title, Right Hairline Questions) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl font-black text-black leading-tight">
                Straight answers before you sign up
              </h2>
              <p className="text-sm text-neutral-600 max-w-[34ch]">
                Pricing math, WhatsApp Coexistence, Meta Blue Tick verification, and picking
                between Interakt, SOLO, and MyCallGenie.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-black/15 border-y border-black/15">
              {HOMEPAGE_FAQS.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div key={faq.id} className="py-6">
                    <button
                      onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                      className="w-full flex items-center justify-between gap-6 text-left cursor-pointer group"
                    >
                      <span className="font-display font-bold text-black group-hover:text-[#05A68B] transition text-base sm:text-lg">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-black/50 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#05A68B]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-[62ch]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 6C. Final Atmospheric Brunswick Green CTA */}
          <div className="pomelli-orbital-bg text-white rounded-[32px] p-10 sm:p-16 overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              <div className="lg:col-span-8 space-y-5">
                <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.8rem)] font-black leading-[1.04]">
                  Test Interakt on your own store or sales inbox for 14 days
                </h2>
                <p className="text-white/80 text-base sm:text-lg max-w-[50ch]">
                  Unlimited support agents during your trial. Connect Shopify, Google, or TallyPrime
                  and see your first automated workflow live before spending a rupee.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-3">
                  <button
                    onClick={() => onNavigate('signup', { intent: 'shopify' })}
                    className="inline-flex items-center gap-2 rounded-full bg-[#DCFFD3] hover:bg-white text-[#004C3D] px-8 py-4 text-sm sm:text-base font-extrabold transition cursor-pointer"
                  >
                    Start 14-Day Free Trial
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onOpenDemo('Homepage Bottom CTA Demo')}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white px-7 py-4 text-sm sm:text-base font-bold transition cursor-pointer"
                  >
                    Book a Live Demo
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-3 border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-8 text-sm">
                <div className="text-xs font-bold uppercase tracking-widest text-[#DCFFD3]">
                  Sandbox Included Free
                </div>
                <div className="flex items-center gap-2.5 text-white/90">
                  <Zap className="w-4 h-4 text-[#DCFFD3] shrink-0" />
                  1-Click Shopify & TallyPrime Bridge
                </div>
                <div className="flex items-center gap-2.5 text-white/90">
                  <Users className="w-4 h-4 text-[#DCFFD3] shrink-0" />
                  Unlimited Trial Agents (₹0/seat)
                </div>
                <div className="flex items-center gap-2.5 text-white/90">
                  <ShieldCheck className="w-4 h-4 text-[#DCFFD3] shrink-0" />
                  WhatsApp OTP + SMS/Email Fallback
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
