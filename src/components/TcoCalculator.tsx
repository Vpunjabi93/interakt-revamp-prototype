import React, { useState } from 'react';
import { ArrowRight, Building2, CheckCircle2, Sparkles } from 'lucide-react';
import { calculateTCO, formatLakhs } from '../data/interaktData';

interface TcoCalculatorProps {
  onStartTrial: () => void;
  onRequestEnterprise: () => void;
  variant?: 'card' | 'editorial';
}

export const TcoCalculator: React.FC<TcoCalculatorProps> = ({
  onStartTrial,
  onRequestEnterprise,
  variant = 'card',
}) => {
  const [agents, setAgents] = useState(10);
  const [messages, setMessages] = useState(50000);

  const tco = calculateTCO(agents, messages);
  const maxTotal = Math.max(tco.interaktTotal, tco.aisensyTotal, tco.watiTotal, 1);

  const interaktPct = Math.max(18, Math.round((tco.interaktTotal / maxTotal) * 100));
  const aisensyPct = Math.max(22, Math.round((tco.aisensyTotal / maxTotal) * 100));
  const watiPct = Math.max(24, Math.round((tco.watiTotal / maxTotal) * 100));

  /* ========================================================================= */
  /* AWWWARDS UN-BOXED EDITORIAL VARIANT: FULL-BLEED + SCENE-FLIPS AT 250K+    */
  /* ========================================================================= */
  if (variant === 'editorial') {
    const isEnt = tco.isEnterpriseRecommended;
    return (
      <section
        className={`py-24 lg:py-32 transition-colors duration-700 ease-out ${
          isEnt ? 'pomelli-orbital-bg text-white' : 'bg-[#F6FAF8] text-black'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 space-y-16">
          {/* Header Row: Monumental Title + Live Rolling Hero Savings Counter */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-12 border-b border-current/15">
            <div className="lg:col-span-6 space-y-4">
              {isEnt && (
                <div className="inline-flex items-center gap-2 rounded-full bg-[#DCFFD3] text-[#004C3D] px-4 py-1.5 text-xs font-extrabold">
                  <Sparkles className="w-3.5 h-3.5" />
                  250K+ Enterprise Tier Unlocked · 0% Meta Template Markup
                </div>
              )}
              <h2 className="font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-black leading-[1.03]">
                {isEnt
                  ? 'Eliminate Meta template markups completely at Enterprise scale'
                  : 'Keep your whole team in one inbox without paying per seat'}
              </h2>
              <p
                className={`text-base max-w-[48ch] leading-relaxed ${
                  isEnt ? 'text-white/80' : 'text-neutral-600'
                }`}
              >
                {isEnt
                  ? `At ${(messages / 1000).toFixed(0)}K monthly messages, Enterprise eliminates ~₹${tco.enterpriseMarkupSavedMo.toLocaleString('en-IN')}/month in template markup alone—plus Google RCS fallback and a dedicated Jio Haptik Account Manager.`
                  : 'Most WhatsApp Business API tools charge ₹750 to ₹1,299 per extra seat and add 19% to 26% markups on Meta messages. Drag the sliders below to model your real spend.'}
              </p>
            </div>

            {/* Unboxed Monumental Savings Readout */}
            <div className="lg:col-span-6 lg:text-right space-y-2">
              <div
                className={`text-xs font-bold uppercase tracking-[0.18em] ${
                  isEnt ? 'text-[#DCFFD3]' : 'text-[#05A68B]'
                }`}
              >
                Annual Savings vs. Wati Pro ({agents} Agents · {(messages / 1000).toFixed(0)}K msgs)
              </div>
              <div
                className={`font-display text-[clamp(3rem,6vw,5.25rem)] font-black leading-none tabular-nums tracking-[-0.04em] ${
                  isEnt ? 'text-[#DCFFD3]' : 'text-[#004C3D]'
                }`}
              >
                {formatLakhs(tco.savingsVsWatiYr)}
              </div>
              <div className={`text-sm font-semibold ${isEnt ? 'text-white/80' : 'text-neutral-600'}`}>
                Also saves <strong className={isEnt ? 'text-white' : 'text-black'}>{formatLakhs(tco.savingsVsAiSensyYr)}</strong> vs. AiSensy Pro
              </div>
            </div>
          </div>

          {/* Frameless 2-Slider Controls + Proportional Edge-to-Edge Bars */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            {/* Left 5 Cols: Sleek Frameless Sliders */}
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="editorial-agents-slider" className="text-sm font-bold">
                    Support & Inbox Agents
                  </label>
                  <span
                    className={`font-display text-3xl font-black tabular-nums ${
                      isEnt ? 'text-[#DCFFD3]' : 'text-[#004C3D]'
                    }`}
                  >
                    {agents}
                  </span>
                </div>
                <input
                  id="editorial-agents-slider"
                  type="range"
                  min={1}
                  max={50}
                  step={1}
                  value={agents}
                  onChange={(e) => setAgents(Number(e.target.value))}
                  className={`w-full interakt-slider ${isEnt ? 'interakt-slider-dark' : ''}`}
                />
                <div
                  className={`flex justify-between text-xs ${
                    isEnt ? 'text-white/60' : 'text-neutral-500'
                  }`}
                >
                  <span>1 Agent</span>
                  <span>25 Agents</span>
                  <span>50 Agents</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="editorial-msgs-slider" className="text-sm font-bold">
                    Monthly India Marketing Messages
                  </label>
                  <span
                    className={`font-display text-3xl font-black tabular-nums ${
                      isEnt ? 'text-[#DCFFD3]' : 'text-[#004C3D]'
                    }`}
                  >
                    {(messages / 1000).toFixed(0)}K
                  </span>
                </div>
                <input
                  id="editorial-msgs-slider"
                  type="range"
                  min={5000}
                  max={500000}
                  step={5000}
                  value={messages}
                  onChange={(e) => setMessages(Number(e.target.value))}
                  className={`w-full interakt-slider ${isEnt ? 'interakt-slider-dark' : ''}`}
                />
                <div
                  className={`flex justify-between text-xs ${
                    isEnt ? 'text-white/60' : 'text-neutral-500'
                  }`}
                >
                  <span>5K</span>
                  <span className={`font-bold ${isEnt ? 'text-[#DCFFD3]' : 'text-[#05A68B]'}`}>
                    250K+ Flips to Enterprise (0% Markup)
                  </span>
                  <span>500K</span>
                </div>
              </div>

              {/* Clean CTA */}
              <div className="pt-2">
                {isEnt ? (
                  <button
                    onClick={onRequestEnterprise}
                    className="inline-flex items-center gap-2 rounded-full bg-[#DCFFD3] hover:bg-white text-[#004C3D] px-8 py-4 text-sm font-extrabold transition cursor-pointer"
                  >
                    Request Custom Enterprise Quote
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={onStartTrial}
                    className="btn-editorial-primary inline-flex items-center gap-2 px-8 py-4 text-sm font-bold cursor-pointer"
                  >
                    Lock In ₹0/Seat on 14-Day Trial
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Right 7 Cols: Open Proportional Cost Bars + Ledger Footnote */}
            <div className="lg:col-span-7 space-y-7">
              {/* Bar 1: Interakt */}
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-2 text-sm sm:text-base">
                  <span className="font-bold flex items-center gap-2">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${isEnt ? 'text-[#DCFFD3]' : 'text-[#05A68B]'}`}
                    />
                    Interakt {isEnt ? 'Enterprise (0% Markup)' : 'Growth (₹0 Extra Seats)'}
                  </span>
                  <span className="font-display font-extrabold text-xl tabular-nums shrink-0">
                    ~₹{tco.interaktTotal.toLocaleString('en-IN')}/mo
                  </span>
                </div>
                <div
                  className={`text-xs tabular-nums ${
                    isEnt ? 'text-[#DCFFD3]/85' : 'text-neutral-600'
                  }`}
                >
                  {isEnt
                    ? `Includes ₹${tco.interaktBase.toLocaleString('en-IN')} platform baseline + ~₹${tco.interaktMsgCost.toLocaleString('en-IN')} direct Meta pass-through (${(messages / 1000).toFixed(0)}K msgs × ₹0.863 · 0% markup)`
                    : `Includes ₹${tco.interaktBase.toLocaleString('en-IN')}/mo Interakt plan + ~₹${tco.interaktMsgCost.toLocaleString('en-IN')} WhatsApp messages (${(messages / 1000).toFixed(0)}K × ~₹0.95) · ₹0 extra seats`}
                </div>
                <div
                  className={`h-3.5 w-full rounded-full overflow-hidden ${
                    isEnt ? 'bg-white/15' : 'bg-black/8'
                  }`}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isEnt ? 'bg-[#DCFFD3]' : 'bg-[#05A68B]'
                    }`}
                    style={{ width: `${interaktPct}%` }}
                  />
                </div>
              </div>

              {/* Bar 2: AiSensy */}
              <div className="space-y-2">
                <div className="flex items-baseline justify-between text-sm">
                  <span className={isEnt ? 'text-white/80' : 'text-neutral-700'}>
                    AiSensy Pro (5 seats + ₹750/extra · ₹1.09/msg)
                  </span>
                  <span className="tabular-nums font-bold">
                    ₹{tco.aisensyTotal.toLocaleString('en-IN')}/mo{' '}
                    <span className={isEnt ? 'text-rose-300 text-xs' : 'text-rose-600 text-xs'}>
                      (+₹{(tco.aisensyTotal - tco.interaktTotal).toLocaleString('en-IN')})
                    </span>
                  </span>
                </div>
                <div
                  className={`h-2.5 w-full rounded-full overflow-hidden ${
                    isEnt ? 'bg-white/10' : 'bg-black/8'
                  }`}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isEnt ? 'bg-white/40' : 'bg-neutral-400'
                    }`}
                    style={{ width: `${aisensyPct}%` }}
                  />
                </div>
              </div>

              {/* Bar 3: Wati */}
              <div className="space-y-2">
                <div className="flex items-baseline justify-between text-sm">
                  <span className={isEnt ? 'text-white/80' : 'text-neutral-700'}>
                    Wati Pro (5 seats + ₹1,299/extra · ₹1.03/msg)
                  </span>
                  <span className="tabular-nums font-bold">
                    ₹{tco.watiTotal.toLocaleString('en-IN')}/mo{' '}
                    <span className={isEnt ? 'text-rose-300 text-xs' : 'text-rose-600 text-xs'}>
                      (+₹{(tco.watiTotal - tco.interaktTotal).toLocaleString('en-IN')})
                    </span>
                  </span>
                </div>
                <div
                  className={`h-2.5 w-full rounded-full overflow-hidden ${
                    isEnt ? 'bg-white/10' : 'bg-black/8'
                  }`}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isEnt ? 'bg-white/55' : 'bg-neutral-600'
                    }`}
                    style={{ width: `${watiPct}%` }}
                  />
                </div>
              </div>

              <p
                className={`text-xs pt-4 border-t leading-relaxed ${
                  isEnt ? 'border-white/15 text-white/65' : 'border-black/10 text-neutral-500'
                }`}
              >
                Totals above already include both monthly software subscription + estimated India
                marketing message charges (Meta's ₹0.863 base fee is already built into each
                provider's per-message rate). Utility alerts (₹0.115) and 18% GST apply separately
                across all official WhatsApp partners.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* Default Card Variant (Used cleanly on /pricing page) */
  return (
    <div className="bg-white rounded-3xl border border-black/12 shadow-sm overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-black/10">
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#F6FAF8]">
          <div className="space-y-7">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFFD3] px-3 py-1 text-xs font-bold text-[#004C3D] mb-3">
                Zero Per-Seat Penalty on Growth & Advanced
              </div>
              <h3 className="font-display font-bold text-black text-xl">
                Model your real monthly spend
              </h3>
              <p className="text-sm text-neutral-600 mt-1">
                Slide team size and India marketing volume to compare published 2026 rates.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label htmlFor="agents-slider" className="text-sm font-bold text-black">
                  Support & Inbox Agents
                </label>
                <span className="tabular-nums font-bold text-[#004C3D]">
                  {agents} {agents === 1 ? 'Agent' : 'Agents'}
                </span>
              </div>
              <input
                id="agents-slider"
                type="range"
                min={1}
                max={50}
                step={1}
                value={agents}
                onChange={(e) => setAgents(Number(e.target.value))}
                className="w-full interakt-slider"
              />
              <div className="flex justify-between text-[11px] text-neutral-500">
                <span>1 Agent</span>
                <span>25 Agents</span>
                <span>50 Agents</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label htmlFor="msgs-slider" className="text-sm font-bold text-black">
                  Monthly India Marketing Messages
                </label>
                <span className="tabular-nums font-bold text-[#004C3D]">
                  {messages.toLocaleString('en-IN')} / mo
                </span>
              </div>
              <input
                id="msgs-slider"
                type="range"
                min={5000}
                max={500000}
                step={5000}
                value={messages}
                onChange={(e) => setMessages(Number(e.target.value))}
                className="w-full interakt-slider"
              />
              <div className="flex justify-between text-[11px] text-neutral-500">
                <span>5K</span>
                <span className="font-bold text-[#05A68B]">250K+ (0% Markup)</span>
                <span>500K</span>
              </div>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-black/10 space-y-2 text-xs text-neutral-600">
            <div className="font-bold text-black">Published Unit Economics (India):</div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#004C3D]">Interakt Growth</span>
              <span className="tabular-nums font-bold text-black">
                ₹2,799 base · ₹0/seat · {tco.isEnterpriseRecommended ? '₹0.863 (0%)' : '~₹0.95/msg'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>AiSensy Pro</span>
              <span className="tabular-nums">₹3,200 base · +₹750/extra · ₹1.09/msg</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Wati Pro</span>
              <span className="tabular-nums">₹6,499 base · +₹1,299/extra · ₹1.03/msg</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#DCFFD3] p-5">
              <div className="text-xs font-bold uppercase tracking-wide text-[#004C3D]">
                Annual Savings vs. AiSensy Pro
              </div>
              <div className="mt-1 font-display text-2xl sm:text-3xl font-black text-[#004C3D] tabular-nums">
                Save {formatLakhs(tco.savingsVsAiSensyYr)}
              </div>
            </div>

            <div className="rounded-2xl bg-[#004C3D] text-white p-5">
              <div className="text-xs font-bold uppercase tracking-wide text-[#DCFFD3]">
                Annual Savings vs. Wati Pro
              </div>
              <div className="mt-1 font-display text-2xl sm:text-3xl font-black tabular-nums">
                Save {formatLakhs(tco.savingsVsWatiYr)}
              </div>
            </div>
          </div>

          <div className="space-y-3.5">
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="font-bold text-[#004C3D]">
                  Interakt {tco.isEnterpriseRecommended ? 'Enterprise (0%)' : 'Growth'}
                </span>
                <span className="tabular-nums font-bold text-[#004C3D]">
                  ~₹{tco.interaktTotal.toLocaleString('en-IN')}/mo
                </span>
              </div>
              <div className="text-[11px] text-neutral-600 tabular-nums">
                ₹{tco.interaktBase.toLocaleString('en-IN')} plan + ~₹
                {tco.interaktMsgCost.toLocaleString('en-IN')} WhatsApp messages (
                {(messages / 1000).toFixed(0)}K ×{' '}
                {tco.isEnterpriseRecommended ? '₹0.863' : '~₹0.95'}) · ₹0 extra seats
              </div>
              <div className="h-3 w-full bg-neutral-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#05A68B] rounded-full transition-all duration-300"
                  style={{ width: `${interaktPct}%` }}
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-700">AiSensy Pro</span>
                <span className="tabular-nums font-semibold">
                  ₹{tco.aisensyTotal.toLocaleString('en-IN')}/mo
                </span>
              </div>
              <div className="h-2.5 w-full bg-neutral-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-neutral-400 rounded-full transition-all duration-300"
                  style={{ width: `${aisensyPct}%` }}
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-700">Wati Pro</span>
                <span className="tabular-nums font-semibold">
                  ₹{tco.watiTotal.toLocaleString('en-IN')}/mo
                </span>
              </div>
              <div className="h-2.5 w-full bg-neutral-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-neutral-600 rounded-full transition-all duration-300"
                  style={{ width: `${watiPct}%` }}
                />
              </div>
            </div>

            <p className="text-[11px] text-neutral-500 pt-1">
              Totals above include both monthly platform plan + estimated India marketing messages
              (Meta base fees already included). 18% GST applies separately across all official
              WhatsApp partners.
            </p>
          </div>

          {tco.isEnterpriseRecommended ? (
            <div className="rounded-2xl bg-[#004C3D] text-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-sm font-medium">
                <strong className="text-[#DCFFD3]">Enterprise 0% Markup Unlocked</strong> — save ~₹
                {tco.enterpriseMarkupSavedMo.toLocaleString('en-IN')}/mo + Google RCS fallback.
              </div>
              <button
                onClick={onRequestEnterprise}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#DCFFD3] text-[#004C3D] px-5 py-2.5 text-sm font-bold cursor-pointer"
              >
                Request Enterprise Quote <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs text-neutral-600">
                <Building2 className="w-4 h-4 text-[#05A68B]" />
                Sending 250K+ msgs/mo? Slide past 250K to unlock 0% markup.
              </div>
              <button
                onClick={onStartTrial}
                className="btn-editorial-primary shrink-0 inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold cursor-pointer"
              >
                Start 14-Day Free Trial <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
