export type PageRoute =
  | 'home'
  | 'platform'
  | 'use-cases'
  | 'pricing'
  | 'resources'
  | 'signup';

export type SignupIntent = 'shopify' | 'sales' | 'solo' | 'tally';
export type SignupOptionMode = 'option1' | 'option2';
export type CurrencyCode = 'INR' | 'USD' | 'AED' | 'GBP';

export interface VerifiedOutcome {
  id: string;
  metric: string;
  company: string;
  vertical: string;
  subline: string;
  hasVideo?: boolean;
  videoDuration?: string;
  summary: string;
  workflowsUsed: string[];
}

export const VERIFIED_OUTCOMES: VerifiedOutcome[] = [
  {
    id: 'gyanberry',
    metric: '+35% Lead Conversion',
    company: 'Gyanberry',
    vertical: 'Education',
    subline: '3x faster query resolution',
    summary:
      'Gyanberry replaced fragmented counselor chats with Interakt automated WhatsApp qualification flows and a shared multi-agent inbox, lifting student conversion rates by 35% while resolving enquiries 3x faster.',
    workflowsUsed: ['Shared Counselor Inbox', 'Click-to-WhatsApp Lead Capture', 'Automated Follow-Up Nudges'],
  },
  {
    id: 'design-cart',
    metric: '20% of Total Revenue',
    company: 'The Design Cart',
    vertical: 'D2C E-Commerce',
    subline: 'Automated WhatsApp commerce',
    hasVideo: true,
    videoDuration: '1:15',
    summary:
      'The Design Cart connected its online store catalog directly to Interakt, recovering abandoned checkouts and running segmented restock campaigns that drive up to 20% of total store revenue.',
    workflowsUsed: ['Catalog Sync', 'Abandoned Cart Recovery', 'Segmented Restock Broadcasts'],
  },
  {
    id: 'weskill',
    metric: '95% Comms Automated',
    company: 'WeSkill',
    vertical: 'EdTech',
    subline: 'Zero manual daily follow-ups',
    summary:
      'WeSkill automated 95% of routine class reminders, parent updates, and onboarding replies over the official WhatsApp Business API, freeing its operations team from hours of daily manual follow-ups.',
    workflowsUsed: ['Event-Triggered Utility Alerts', 'Linear Auto-Reply Flows', 'Unified Support Inbox'],
  },
  {
    id: 'paushtikk',
    metric: '3x Festive Sales',
    company: 'Paushtikk Switch',
    vertical: 'D2C F&B',
    subline: '30% repeat renewals',
    summary:
      'Paushtikk Switch segmented past buyers by order cadence and festive purchase history on Interakt, achieving 30% repeat subscription renewals and 3x festive campaign sales.',
    workflowsUsed: ['Purchase-History Segmentation', 'Replenishment Reminders', 'In-Chat UPI Reorders'],
  },
];

export const BALANCED_LOGOS = [
  { name: 'JioHotstar', tier: 'Enterprise', src: './assets/logos/jiohotstar.png' },
  { name: 'SonyLIV', tier: 'Enterprise', src: './assets/logos/sonyliv.png' },
  { name: 'Havells', tier: 'Enterprise', src: './assets/logos/havells.png' },
  { name: 'Swiggy', tier: 'Enterprise', src: './assets/logos/swiggy.png' },
  { name: 'The Souled Store', tier: 'D2C', src: './assets/logos/souled-store.png' },
  { name: 'MyGlamm', tier: 'D2C', src: './assets/logos/myglamm.png' },
  { name: 'P-TAL', tier: 'D2C', src: './assets/logos/ptal.png' },
  { name: 'Nua', tier: 'D2C', src: './assets/logos/nua.png' },
];

export const HOMEPAGE_FAQS = [
  {
    id: 'pricing-meta',
    question: "How does Interakt's pricing work with Meta's WhatsApp Business API fees in India?",
    answer:
      'Interakt uses a transparent two-part bill: your software subscription (starting at ₹2,799/month on Growth with unlimited support inbox agents at ₹0 per extra seat) plus Meta official per-delivered-message charges. For India recipients, Meta base rates are ₹0.863 per marketing message and ₹0.115 per utility message, while customer-initiated service replies remain free inside the 24-hour service window. Interakt blends India marketing templates at ~₹0.95/message on self-serve plans, and unlocks 0% template markup on Enterprise. 18% GST applies separately.',
  },
  {
    id: 'tco-savings',
    question: 'How much can a 10-agent team save compared to Wati or AiSensy?',
    answer:
      'On published 2026 India monthly plans for a 10-agent team sending 50,000 India marketing messages per month (ex-GST): Interakt Growth totals ~₹50,299/month (₹2,799 base + ₹0 extra seats + ~₹0.95/msg). AiSensy Pro totals ~₹61,450/month (₹3,200 base + 5 extra seats at ₹750 each + ₹1.09/msg — ₹1.34L/year more). Wati Pro totals ~₹64,494/month (₹6,499 base + 5 extra seats at ₹1,299 each + ₹1.03/msg — ₹1.70L/year more).',
  },
  {
    id: 'coexistence',
    question: 'Can I keep using the WhatsApp Business mobile app on the same number (WhatsApp Coexistence)?',
    answer:
      'Yes. Interakt supports official Meta WhatsApp Coexistence, letting eligible businesses connect their existing WhatsApp Business mobile app number to the Interakt Cloud API simultaneously. Your team can run broadcasts, bots, and multi-agent support on desktop while keeping the mobile app active with up to 6 months of 1:1 chat history synced.',
  },
  {
    id: 'cod-rto',
    question: 'How does Interakt reduce Shopify Cash-on-Delivery (COD) returns and recover carts?',
    answer:
      'The moment a COD order lands in Shopify or WooCommerce, Interakt sends an automated WhatsApp confirmation message (billed at the low ~₹0.115 utility rate). Buyers tap Confirm Order or switch to a prepaid Razorpay UPI link inside chat. Confirmed orders tag automatically in Shopify, while abandoned checkouts trigger timed product-card reminders. Saving 5 to 8 fake returns per month (₹350–₹900 each) pays for the entire ₹2,799 Growth plan.',
  },
  {
    id: 'blue-tick',
    question: 'Can Interakt help me get the Meta Verified Blue Tick on WhatsApp?',
    answer:
      'Yes. As a 3-time Meta WhatsApp Partner of the Year, Interakt guides you through Meta Business Verification and Official Business Account (Blue Tick) submission directly inside your dashboard at ₹0 extra agency fee. Final approval rests with Meta based on business verification and notability criteria.',
  },
  {
    id: 'product-choice',
    question: 'Should I choose Interakt, SOLO, or MyCallGenie?',
    answer:
      'Pick Core Interakt (Growth ₹2,799/mo or Advanced ₹3,799/mo) if you run a Shopify/WooCommerce store or a multi-agent support/sales team that needs official WhatsApp API automation, CRM sync, or high-volume broadcasts. Pick SOLO (~₹2,000/mo mobile app) if you are a 1-person creator, boutique, or solo founder who wants Tara (reels & ads) and Ved (24/7 IG/WA replies) straight from your phone without a desktop workspace. Add MyCallGenie (₹300–₹600/mo) when missed phone calls leak high-ticket leads for clinics, real estate, or local services.',
  },
];

export const CURRENCY_CONFIG: Record<
  CurrencyCode,
  { symbol: string; rateFromInr: number; label: string; marketingSample: string }
> = {
  INR: { symbol: '₹', rateFromInr: 1, label: 'INR (₹)', marketingSample: '~₹0.95/msg' },
  USD: { symbol: '$', rateFromInr: 1 / 84, label: 'USD ($)', marketingSample: '~$0.011/msg' },
  AED: { symbol: 'AED ', rateFromInr: 3.67 / 84, label: 'AED', marketingSample: '~AED 0.04/msg' },
  GBP: { symbol: '£', rateFromInr: 0.79 / 84, label: 'GBP (£)', marketingSample: '~£0.009/msg' },
};

export function formatMoney(inrAmount: number, currency: CurrencyCode): string {
  const cfg = CURRENCY_CONFIG[currency];
  const converted = Math.round(inrAmount * cfg.rateFromInr);
  if (currency === 'INR') {
    return `₹${converted.toLocaleString('en-IN')}`;
  }
  return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
}

export function formatLakhs(inrAnnual: number): string {
  if (inrAnnual >= 100000) {
    return `₹${(inrAnnual / 100000).toFixed(2)}L/year`;
  }
  return `₹${Math.round(inrAnnual).toLocaleString('en-IN')}/year`;
}

export function calculateTCO(agents: number, monthlyMarketingMsgs: number) {
  // Published 2026 India monthly plans (ex-GST)
  const interaktBase = 2799;
  const interaktSeatExtra = 0;
  const interaktMsgRate = monthlyMarketingMsgs >= 250000 ? 0.863 : 0.95;
  const interaktMsgCost = Math.round(monthlyMarketingMsgs * interaktMsgRate);
  const interaktTotal = Math.round(interaktBase + interaktSeatExtra + interaktMsgCost);

  const aisensyBase = 3200;
  const aisensyExtraSeats = Math.max(0, agents - 5) * 750;
  const aisensyMsgRate = 1.09;
  const aisensyMsgCost = Math.round(monthlyMarketingMsgs * aisensyMsgRate);
  const aisensyTotal = Math.round(aisensyBase + aisensyExtraSeats + aisensyMsgCost);

  const watiBase = 6499;
  const watiExtraSeats = Math.max(0, agents - 5) * 1299;
  const watiMsgRate = 1.03;
  const watiMsgCost = Math.round(monthlyMarketingMsgs * watiMsgRate);
  const watiTotal = Math.round(watiBase + watiExtraSeats + watiMsgCost);

  const savingsVsAiSensyYr = Math.max(0, (aisensyTotal - interaktTotal) * 12);
  const savingsVsWatiYr = Math.max(0, (watiTotal - interaktTotal) * 12);
  const enterpriseMarkupSavedMo = Math.round(monthlyMarketingMsgs * (0.95 - 0.863));

  return {
    interaktBase,
    interaktMsgRate,
    interaktMsgCost,
    interaktTotal,
    aisensyMsgCost,
    aisensyTotal,
    watiMsgCost,
    watiTotal,
    aisensyExtraSeats,
    watiExtraSeats,
    savingsVsAiSensyYr,
    savingsVsWatiYr,
    isEnterpriseRecommended: monthlyMarketingMsgs >= 250000,
    enterpriseMarkupSavedMo,
  };
}
