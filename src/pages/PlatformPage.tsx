import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Kanban,
  Layers,
  Pause,
  PhoneCall,
  Play,
  Send,
  Smartphone,
  Sparkles,
  Users,
  Volume2,
} from 'lucide-react';
import type { PageRoute, SignupIntent } from '../data/interaktData';

interface PlatformPageProps {
  onNavigate: (page: PageRoute, opts?: { intent?: SignupIntent; plan?: string }) => void;
  onOpenDemo: (source?: string) => void;
}

export const PlatformPage: React.FC<PlatformPageProps> = ({ onNavigate, onOpenDemo }) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const timerRef = useRef<number | null>(null);

  const toggleSampleCall = () => {
    if (isPlayingAudio) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      setIsPlayingAudio(false);
      return;
    }

    // Play a soft Web Audio chime to give real tactile feedback
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch {
      // AudioContext optional
    }

    setIsPlayingAudio(true);
    setAudioProgress(0);
    timerRef.current = window.setInterval(() => {
      setAudioProgress((prev) => {
        if (prev >= 15) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          setIsPlayingAudio(false);
          return 0;
        }
        return prev + 0.5;
      });
    }, 500);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const bars = [25, 65, 45, 85, 55, 95, 40, 70, 90, 50, 80, 60, 45, 75, 35, 65, 85, 50, 60, 40];

  return (
    <div className="bg-slate-50 pb-20">
      {/* Hero + Clean 3-Family Architecture Map */}
      <section className="bg-white border-b border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-brand-800">
              <Layers className="w-3.5 h-3.5" />
              3 Distinct Product Families · Organized by How You Operate
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-950 leading-tight">
              One WhatsApp & AI growth ecosystem, without guessing which module you need
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Start with our Core WhatsApp & Instagram Suite (Marketing Hub + Support Hub bundled at
              zero seat tax), bolt on Sales CRM or AI Agents as you scale, or run SOLO and
              MyCallGenie straight from your phone.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => onNavigate('signup', { intent: 'shopify' })}
                className="inline-flex items-center gap-2 rounded-full bg-[#05A68B] hover:bg-[#004C3D] text-white px-6 py-3 text-sm font-bold transition cursor-pointer"
              >
                Start 14-Day Free Trial
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('pricing')}
                className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-900 px-5 py-3 text-sm font-semibold transition cursor-pointer"
              >
                View Pricing & Meta Rate Card
              </button>
            </div>
          </div>

          {/* 3-Family Taxonomy Cards with 16:9 Mini UI Previews */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Family 1 */}
            <div className="rounded-2xl border-2 border-brand-800/80 bg-white overflow-hidden shadow-xs flex flex-col justify-between">
              <div>
                <div className="bg-emerald-50/70 p-4 border-b border-emerald-100 h-36 flex items-center justify-center">
                  <div className="w-full bg-white rounded-xl border border-emerald-200 p-3 text-xs space-y-1.5 shadow-2xs">
                    <div className="flex justify-between font-bold text-brand-900">
                      <span>Unified Inbox + Catalog</span>
                      <span className="text-emerald-600">₹0/seat</span>
                    </div>
                    <div className="text-[11px] text-slate-600">
                      Marketing Hub + Support Hub + Coexistence
                    </div>
                    <div className="flex gap-1.5 pt-1">
                      <span className="rounded bg-emerald-100 text-brand-900 px-2 py-0.5 text-[10px] font-semibold">
                        WhatsApp API
                      </span>
                      <span className="rounded bg-slate-100 text-slate-700 px-2 py-0.5 text-[10px] font-semibold">
                        Instagram DM
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-800">
                    Family 01 · Core Web Suite (4 Tiers)
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-950">
                    Marketing Hub + Support Hub
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Included together in Starter (₹3,499/qtr), Growth (₹2,799/mo), Advanced
                    (₹3,799/mo), and Enterprise (custom 0% markup + RCS).
                  </p>
                </div>
              </div>
              <div className="px-6 pb-5 text-xs font-semibold text-brand-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                Unlimited support inbox agents on Growth & Advanced
              </div>
            </div>

            {/* Family 2 */}
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col justify-between">
              <div>
                <div className="bg-slate-100 p-4 border-b border-slate-200 h-36 flex items-center justify-center">
                  <div className="w-full bg-white rounded-xl border border-slate-200 p-3 text-xs space-y-1.5 shadow-2xs">
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>Sales Pipeline + AI Agents</span>
                      <span className="text-slate-500">Plug & Play</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1 text-[10px]">
                      <div className="rounded bg-slate-50 border border-slate-200 p-1.5 font-semibold text-slate-800">
                        Sales CRM ~₹2,499/mo
                      </div>
                      <div className="rounded bg-emerald-50 border border-emerald-200 p-1.5 font-semibold text-brand-900">
                        AI Agents ~₹3,000/mo
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Family 02 · Modular Paid Add-Ons
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-950">
                    Sales CRM & AI Smart Agents
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Bolt directly onto any Core plan when you need seat-based deal pipelines or AI
                    chat agents trained on your live store catalog.
                  </p>
                </div>
              </div>
              <div className="px-6 pb-5 text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                Zero migration — activates inside your existing workspace
              </div>
            </div>

            {/* Family 3 */}
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col justify-between">
              <div>
                <div className="bg-teal-50/70 p-4 border-b border-teal-100 h-36 flex items-center justify-center">
                  <div className="w-full bg-slate-900 text-white rounded-xl p-3 text-xs space-y-1.5">
                    <div className="flex justify-between font-bold text-emerald-400">
                      <span>SOLO + MyCallGenie</span>
                      <span>Mobile Native</span>
                    </div>
                    <div className="text-[11px] text-slate-300">
                      Tara & Ved AI Assistants (~₹2,000/mo) · Missed-Call Voice AI (₹300–₹600/mo)
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-teal-800">
                    Family 03 · Standalone Mobile Apps
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-950">
                    SOLO & MyCallGenie
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Purpose-built standalone smartphone apps for solo creators, clinics, and local
                    merchants who do not want a desktop dashboard.
                  </p>
                </div>
              </div>
              <div className="px-6 pb-5 text-xs font-semibold text-teal-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                Direct iOS & Android onboarding · No laptop required
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Core Suite Deep Dive (Broadcast Builder + Shared Inbox Collision UI) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 space-y-8">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-brand-800 mb-1.5">
            Core Suite Deep Dive · Included Together
          </div>
          <h2 className="font-display text-3xl font-extrabold text-slate-950">
            Marketing Hub & Unified Support Hub on one official number
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Marketing Hub */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-xl text-slate-950 flex items-center gap-2">
                <Send className="w-5 h-5 text-brand-800" />
                Marketing Hub
              </h3>
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-xs font-semibold text-brand-800">
                Conversion & Retention
              </span>
            </div>

            {/* Real Interakt.shop Marketing Hub UI Screenshot */}
            <div className="rounded-xl bg-[#F6FAF8] border border-slate-200 p-3 overflow-hidden">
              <img
                src="https://www.interakt.shop/wp-content/uploads/2025/03/Marketing-CRM_Image-1.png"
                alt="Interakt Marketing Hub UI"
                className="w-full h-56 object-contain rounded-lg"
                loading="lazy"
              />
            </div>

            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                Segmented broadcasts by order value, city, and custom tags
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                Click-to-WhatsApp (CTWA) ad launcher with closed-loop conversion tracking
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                Shopify & WooCommerce abandoned cart recovery + Enterprise Google RCS fallback
              </li>
            </ul>
          </div>

          {/* Unified Support Hub */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-xl text-slate-950 flex items-center gap-2">
                <Users className="w-5 h-5 text-brand-800" />
                Unified Support Hub
              </h3>
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-xs font-semibold text-brand-800">
                Unlimited Agents · ₹0/seat
              </span>
            </div>

            {/* Real Interakt.shop Unified Support Hub UI Screenshot */}
            <div className="rounded-xl bg-[#F6FAF8] border border-slate-200 p-3 overflow-hidden">
              <img
                src="https://www.interakt.shop/wp-content/uploads/2025/03/Support_Image.png"
                alt="Interakt Unified Support Hub Shared Inbox UI"
                className="w-full h-56 object-contain rounded-lg"
                loading="lazy"
              />
            </div>

            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                Add your entire support & ops team on Growth and Advanced at ₹0 per extra seat
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                Official Meta WhatsApp Coexistence — keep mobile WA Business App + 6-mo sync
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                Round-robin auto-assignment (Advanced), collision detection & private internal notes
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Modular Paid Add-Ons (Sales CRM + AI Agents) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 space-y-8">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Expansion Add-Ons · Zero Migration
          </div>
          <h2 className="font-display text-3xl font-extrabold text-slate-950">
            Bolt on Sales CRM or AI Smart Agents when you are ready
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sales CRM */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-xl text-slate-950 flex items-center gap-2">
                <Kanban className="w-5 h-5 text-brand-800" />
                Sales CRM Module
              </h3>
              <span className="rounded-lg bg-slate-900 text-white px-3 py-1 text-xs font-bold tabular-nums">
                ~₹2,499/mo
              </span>
            </div>

            {/* 3-Column Visual Kanban Board */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 grid grid-cols-3 gap-2.5 text-xs">
              <div className="bg-white rounded-lg border border-slate-200 p-2.5 space-y-1.5">
                <div className="font-bold text-slate-500 text-[10px] uppercase">New Leads (CTWA)</div>
                <div className="font-bold text-slate-900">Rohan M.</div>
                <div className="tabular-nums font-semibold text-brand-800">₹45,000</div>
                <span className="inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600">
                  CTWA Ad
                </span>
              </div>
              <div className="bg-white rounded-lg border border-slate-200 p-2.5 space-y-1.5">
                <div className="font-bold text-amber-700 text-[10px] uppercase">Pitch Sent</div>
                <div className="font-bold text-slate-900">Vikram S.</div>
                <div className="tabular-nums font-semibold text-brand-800">₹62,000</div>
                <span className="inline-block rounded bg-amber-50 px-1.5 py-0.5 text-[10px] text-amber-800">
                  MyCallGenie
                </span>
              </div>
              <div className="bg-emerald-50 rounded-lg border border-emerald-200 p-2.5 space-y-1.5">
                <div className="font-bold text-brand-800 text-[10px] uppercase">Won / Paid</div>
                <div className="font-bold text-slate-900">Kunal P.</div>
                <div className="tabular-nums font-semibold text-brand-900">₹34,000</div>
                <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] text-brand-900 font-semibold">
                  <CheckCircle2 className="w-2.5 h-2.5" /> UPI Paid
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Seat-based visual deal pipelines built natively on top of your WhatsApp & Instagram
              conversations, with rep-level visibility controls and 2-way Zoho, HubSpot, and
              LeadSquared sync.
            </p>
          </div>

          {/* AI Smart Agents */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-xl text-slate-950 flex items-center gap-2">
                <Bot className="w-5 h-5 text-brand-800" />
                AI Smart Agents
              </h3>
              <span className="rounded-lg bg-slate-900 text-white px-3 py-1 text-xs font-bold tabular-nums">
                ~₹3,000/mo
              </span>
            </div>

            {/* Annotated AI Chat Mockup */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5 text-xs">
              <div className="bg-white border border-slate-200 rounded-lg p-2.5 text-slate-700">
                <strong>Customer:</strong> "Do you have Size 10 in Black in stock?"
              </div>
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-brand-900 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Interakt AI Agent (Live Shopify Sync)
                  </span>
                  <span className="text-[10px] text-emerald-700 font-semibold">Live Catalog Sync</span>
                </div>
                <p className="text-slate-800">
                  "Yes, 3 pairs left in stock. Tap below to reserve your pair:"
                </p>
                <div className="flex items-center justify-between bg-white rounded-md border border-emerald-200 px-2.5 py-1.5">
                  <span className="font-semibold text-slate-900">Apex Runner Black (10) · ₹3,499</span>
                  <span className="rounded bg-brand-800 text-white px-2 py-0.5 text-[10px] font-bold">
                    Buy Now
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              24/7 AI chat agents trained directly on your live Shopify or WooCommerce catalog,
              order statuses, and return policies — with one-click human handoff for complex cases.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Standalone Mobile Apps (SOLO Dual Phone + Interactive Playable MyCallGenie) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 space-y-8">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-teal-800 mb-1.5">
            Standalone Mobile Apps · Zero Desktop Overhead
          </div>
          <h2 className="font-display text-3xl font-extrabold text-slate-950">
            Not looking for a desktop dashboard? Run directly from your phone
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* SOLO */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-xl text-slate-950 flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-teal-700" />
                SOLO Mobile App
              </h3>
              <span className="rounded-lg bg-teal-900 text-white px-3 py-1 text-xs font-bold tabular-nums">
                ~₹2,000/mo
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Drop your business link into SOLO on your phone—its two built-in AI assistants handle
              marketing and customer replies for you:
            </p>

            {/* Dual Smartphone Preview: Tara & Ved */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-slate-900 text-white p-3.5 border-2 border-slate-800 space-y-2">
                <div className="text-[11px] font-bold text-emerald-400">Tara AI · Marketing</div>
                <div className="rounded-lg bg-slate-800 p-2 text-[11px] text-slate-200 leading-snug">
                  "Reel Hook: 3 styling swaps for summer linen shirts..."
                </div>
                <div className="rounded-md bg-emerald-500 text-slate-950 text-center py-1 text-[10px] font-bold">
                  Approve Draft
                </div>
              </div>
              <div className="rounded-2xl bg-slate-900 text-white p-3.5 border-2 border-slate-800 space-y-2">
                <div className="text-[11px] font-bold text-teal-300">Ved AI · 24/7 Replies</div>
                <div className="rounded-lg bg-slate-800 p-2 text-[11px] text-slate-200 leading-snug">
                  "Hey! Here is the linen collection link with 10% off..."
                </div>
                <div className="rounded-md bg-slate-700 text-emerald-300 text-center py-1 text-[10px] font-semibold">
                  Auto-Replied · IG & WA
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-600">iOS & Android · Built for 1-person brands</span>
              <button
                onClick={() => onNavigate('signup', { intent: 'solo' })}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Get SOLO Mobile App <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* MyCallGenie Interactive Audio Waveform Player */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-xl text-slate-950 flex items-center gap-2">
                <PhoneCall className="w-5 h-5 text-brand-800" />
                MyCallGenie AI Receptionist
              </h3>
              <span className="rounded-lg bg-slate-100 border border-slate-300 text-slate-900 px-3 py-1 text-xs font-bold tabular-nums">
                ₹300–₹600/mo
              </span>
            </div>

            {/* Interactive Playable Sample Audio Card */}
            <div className="rounded-xl bg-slate-900 text-white p-4 space-y-3.5">
              <div className="flex items-center justify-between gap-3">
                <button
                  onClick={toggleSampleCall}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-3.5 py-2 text-xs font-bold transition cursor-pointer"
                >
                  {isPlayingAudio ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-current" />
                      Pause Sample
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Play 15-sec Sample Call
                    </>
                  )}
                </button>
                <div className="flex items-center gap-1.5 text-xs text-slate-300 tabular-nums">
                  <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                  0:{Math.floor(audioProgress).toString().padStart(2, '0')} / 0:15
                </div>
              </div>

              {/* Animated Waveform */}
              <div className="flex items-center gap-1 h-10 px-1">
                {bars.map((h, idx) => {
                  const pct = (idx / bars.length) * 15;
                  const active = isPlayingAudio && audioProgress >= pct;
                  return (
                    <div
                      key={idx}
                      className={`flex-1 rounded-full transition-all duration-200 ${
                        active ? 'bg-emerald-400' : 'bg-slate-700'
                      }`}
                      style={{ height: `${h}%` }}
                    />
                  );
                })}
              </div>

              {/* Live Transcript Card */}
              <div className="rounded-lg bg-slate-800 p-3 text-xs space-y-1.5">
                <div className="text-emerald-300">
                  <strong>MyCallGenie AI:</strong> "Namaste! Dr. Sharma's clinic. Aap 5 PM ya 6:30
                  PM slot book karna chahenge?"
                </div>
                <div className="text-slate-300">
                  <strong>Caller:</strong> "6:30 PM please."
                </div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400 pt-1">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  Instant WhatsApp booking link & clinic location dispatched
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-slate-600">
                Turns missed phone calls into booked WhatsApp leads
              </span>
              <button
                onClick={() => onOpenDemo('Platform MyCallGenie Inquiry')}
                className="text-xs font-semibold text-brand-800 hover:underline cursor-pointer"
              >
                Explore MyCallGenie →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
