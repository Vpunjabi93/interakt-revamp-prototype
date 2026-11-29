import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  FileText,
  MessageSquare,
  Package,
  PhoneCall,
  Play,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Truck,
  Users,
  Zap,
} from 'lucide-react';
import { type PageRoute, type SignupIntent, VERIFIED_OUTCOMES, type VerifiedOutcome } from '../data/interaktData';

interface UseCasesPageProps {
  onNavigate: (page: PageRoute, opts?: { intent?: SignupIntent; plan?: string }) => void;
  onSelectOutcome: (o: VerifiedOutcome) => void;
}

type VerticalKey = 'd2c' | 'services' | 'tally' | 'solo';

interface BlueprintCard {
  title: string;
  tag: string;
  desc: string;
  previewHeader: string;
  previewBody: string;
  previewActions: string[];
}

const VERTICALS: Record<
  VerticalKey,
  {
    pill: string;
    eyebrow: string;
    headline: string;
    subhead: string;
    primaryCta: string;
    intent: SignupIntent;
    blueprintEyebrow: string;
    blueprintHeading: string;
    metrics: { value: string; label: string; sub: string }[];
    blueprints: BlueprintCard[];
  }
> = {
  d2c: {
    pill: 'Shopify & D2C Stores',
    eyebrow: '4.3/5 on Shopify App Store · 3x Meta WhatsApp Partner of the Year',
    headline: 'WhatsApp CRM for Indian Shopify Stores: Cut COD Returns and Recover Abandoned Carts',
    subhead:
      'Sync your Shopify catalog in minutes. Automate 1-tap COD confirmation, abandoned cart nudges, and Razorpay checkouts with unlimited support agents on Growth (₹2,799/mo).',
    primaryCta: 'Connect Shopify (14-Day Free Trial)',
    intent: 'shopify',
    blueprintEyebrow: '1-Click Shopify & WooCommerce Templates',
    blueprintHeading: 'Pre-Built D2C Automation Blueprints',
    metrics: [
      { value: '50–60%', label: 'Orders Are COD', sub: '25–38% average COD return rate in Indian D2C' },
      {
        value: '₹350–₹900',
        label: 'Lost Per Return',
        sub: 'Forward + reverse freight + wasted ad spend',
      },
      {
        value: '5–8 Saved Returns',
        label: 'Pays For Growth Plan',
        sub: 'Covers your entire ₹2,799/mo subscription',
      },
    ],
    blueprints: [
      {
        title: '1-Tap COD Confirmation & Prepaid Conversion',
        tag: '~₹0.115/msg',
        previewHeader: 'Order #4821 Placed · ₹1,499 COD',
        previewBody: 'Confirm COD dispatch or pay via Razorpay UPI now for ₹50 instant off.',
        previewActions: ['Pay ₹1,449 UPI', 'Confirm COD'],
        desc: 'Automatically converts fence-sitting COD buyers to prepaid Razorpay UPI before courier pickup.',
      },
      {
        title: 'Abandoned Cart & Browse Recovery',
        tag: '+15 min trigger',
        previewHeader: 'Silk Bomber Jacket · ₹2,899',
        previewBody: 'Your items are still reserved in cart—complete checkout in 1 tap.',
        previewActions: ['Complete Checkout'],
        desc: 'Pulls live product photos and pre-filled Shopify checkout links directly into WhatsApp.',
      },
      {
        title: 'Automated Order Tracking & Delivery Alerts',
        tag: 'Live Courier Sync',
        previewHeader: 'Tracking #SR749210 · Out for Delivery',
        previewBody: 'Packed -> In Transit -> Out Today via Shiprocket.',
        previewActions: ['Track Live Parcel'],
        desc: 'Cuts "Where is my order?" support tickets with real-time Shiprocket and Shopify status updates.',
      },
      {
        title: 'In-Chat WhatsApp Catalog & Reorder Flows',
        tag: 'Meta Catalog',
        previewHeader: 'Glow Serum · ₹799  |  Combo · ₹1,299',
        previewBody: 'Browse in-stock variants and pay via UPI without leaving WhatsApp.',
        previewActions: ['Browse Catalog', 'Reorder Now'],
        desc: 'Let repeat buyers browse variants and complete UPI checkout inside chat.',
      },
    ],
  },
  services: {
    pill: 'Clinics, EdTech & Real Estate',
    eyebrow: 'Advanced + Sales CRM + MyCallGenie · Unlimited Support Inbox Agents',
    headline: 'Capture Every Click-to-WhatsApp Lead and Missed Call Before Competitors Reply',
    subhead:
      'Auto-assign counselor and clinic leads round-robin, capture missed phone calls with MyCallGenie (AI missed-call receptionist), and sync every stage straight to Zoho, HubSpot, or LeadSquared.',
    primaryCta: 'Start Sales Team Trial',
    intent: 'sales',
    blueprintEyebrow: 'Built for Counselors, Clinics & Inside Sales',
    blueprintHeading: 'Pre-Built Sales & Service Blueprints',
    metrics: [
      { value: '+35%', label: 'Lead Conversion Lift', sub: 'Verified by Gyanberry counseling desk' },
      { value: '3x Faster', label: 'Query Resolution', sub: 'Shared inbox + auto-assignment rules' },
      { value: '₹0/Seat', label: 'Extra Support Seats', sub: 'Zero per-agent tax on Growth & Advanced' },
    ],
    blueprints: [
      {
        title: 'Instant Click-to-WhatsApp Lead Qualification',
        tag: 'Under 10 sec reply',
        previewHeader: 'New Meta Ad Enquiry · Rohan M.',
        previewBody: 'Asks budget, city, and preferred intake before routing hot leads to senior reps.',
        previewActions: ['Book Demo Slot', 'Speak to Counselor'],
        desc: 'Engages Meta ad leads immediately—even at 11 PM—so prospects never go cold waiting for morning callbacks.',
      },
      {
        title: 'MyCallGenie Missed-Call to WhatsApp Recapture',
        tag: 'AI Voice + WhatsApp',
        previewHeader: 'Missed Clinic Call · +91 98201 XXXXX',
        previewBody: 'AI receptionist answers in Hinglish, books a 6:30 PM slot, and texts directions on WhatsApp.',
        previewActions: ['Confirm 6:30 PM Slot', 'View Clinic Map'],
        desc: 'Stops losing 20–30% of high-intent inbound phone calls when your front desk or counselors are busy.',
      },
      {
        title: 'Round-Robin Assignment & Manager Visibility',
        tag: 'Sales CRM Add-On',
        previewHeader: 'Lead Assigned -> Counselor Priya',
        previewBody: 'Reps see only their assigned leads while managers audit response times and deal stages.',
        previewActions: ['Open Deal Card'],
        desc: 'Ends customer chats walking out the door on personal phones when a sales rep leaves.',
      },
      {
        title: '2-Way Zoho, HubSpot & LeadSquared Sync',
        tag: 'Live CRM Bridge',
        previewHeader: 'Stage Updated: Consultation Paid (₹45,000)',
        previewBody: 'Every WhatsApp note, fee link, and booking syncs automatically to your existing CRM.',
        previewActions: ['View in Zoho CRM'],
        desc: 'Keep your existing CRM as the source of truth with zero manual copy-pasting by counselors.',
      },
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
    blueprintEyebrow: 'Built for Distributors, Wholesalers & Accountants',
    blueprintHeading: 'Pre-Built TallyPrime & B2B Blueprints',
    metrics: [
      { value: '~₹0.115', label: 'Utility Invoice Alert', sub: 'Official India Meta utility rate' },
      { value: '1-Click', label: 'PDF Invoice Dispatch', sub: 'Triggered directly on voucher entry' },
      { value: '6-Mo Sync', label: 'WhatsApp Coexistence', sub: 'Keep mobile WA Business App active' },
    ],
    blueprints: [
      {
        title: '1-Click PDF Invoice Dispatch on Voucher Save',
        tag: '~₹0.115/msg',
        previewHeader: 'Invoice #INV-2026-419.pdf · ₹28,400',
        previewBody: 'Sent automatically the moment your accountant saves a sales voucher in TallyPrime.',
        previewActions: ['Download PDF', 'Pay via UPI'],
        desc: 'Eliminates manual PDF exports and WhatsApp Web forwarding for every B2B order.',
      },
      {
        title: 'Automated Overdue Payment & Ledger Nudges',
        tag: 'Scheduled Utility',
        previewHeader: 'Payment Reminder · 7 Days Overdue',
        previewBody: 'Attaches updated party ledger statement with direct Razorpay/UPI collection link.',
        previewActions: ['Pay ₹28,400 Now', 'Request Statement'],
        desc: 'Collect receivables faster without awkward manual reminder calls from founders or finance staff.',
      },
      {
        title: 'Dealer & Distributor WhatsApp Reorder Forms',
        tag: 'Repeat B2B Orders',
        previewHeader: 'Monthly Stock Replenishment · SKU List',
        previewBody: 'Dealers tap SKUs and quantities right inside WhatsApp; orders route straight to ops.',
        previewActions: ['Repeat Last Order', 'Edit Quantities'],
        desc: 'Turn messy voice notes and scattered texts into structured wholesale orders.',
      },
      {
        title: 'WhatsApp Coexistence for Existing Business Numbers',
        tag: 'Zero Disruption',
        previewHeader: 'Mobile App + Desktop API Active Together',
        previewBody: 'Keep chatting 1:1 on your WhatsApp Business phone app while Tally sends automated invoices.',
        previewActions: ['Check Number Eligibility'],
        desc: 'Upgrade to official automation without losing your existing chats or changing your business number.',
      },
    ],
  },
  solo: {
    pill: 'Solopreneurs (SOLO)',
    eyebrow: 'Standalone Mobile App · iOS & Android · ~₹2,000/mo',
    headline: 'Run Instagram Content, Meta Ads, and 24/7 DM Replies Straight From Your Phone',
    subhead:
      'No laptop, no desktop dashboard, no technical setup headaches. Drop your business link into SOLO: its two built-in AI assistants run the show—Tara creates posts and ads while Ved replies to buyers 24/7.',
    primaryCta: 'Try SOLO Mobile App',
    intent: 'solo',
    blueprintEyebrow: '100% Phone-Operated · Zero Technical Setup',
    blueprintHeading: 'How SOLO Runs Your Business From Your Phone',
    metrics: [
      { value: '0 Laptops', label: '100% Phone Operated', sub: 'Built specifically for 1-person brands' },
      { value: 'Tara AI', label: 'Reels & Meta Ads', sub: 'Drafts posts, hooks & ad creatives' },
      { value: 'Ved AI', label: '24/7 WA & IG Replies', sub: 'Answers pricing & sends UPI links' },
    ],
    blueprints: [
      {
        title: 'Tara AI: Weekly Instagram Reels & Post Drafts',
        tag: 'Content Assistant',
        previewHeader: 'Tara drafted 3 Reels for this week',
        previewBody: 'Hooks, captions, and brand visuals generated straight from your Instagram or website link.',
        previewActions: ['Approve & Schedule', 'Edit Caption'],
        desc: 'Stay consistent on Instagram even during busy client or baking weeks—no designer needed.',
      },
      {
        title: 'Tara AI: 1-Tap Meta Ads Without Ads Manager',
        tag: 'No Ads Manager',
        previewHeader: 'Local Reach Ad Ready · ₹300/day',
        previewBody: 'Tara picks your winning creative, writes ad copy, and targets nearby buyers automatically.',
        previewActions: ['Launch Ad on Phone'],
        desc: 'Run high-converting Instagram & WhatsApp ads in 60 seconds without touching Meta Ads Manager.',
      },
      {
        title: 'Ved AI: Instant Replies to "Price Please?" 24/7',
        tag: 'Sales Assistant',
        previewHeader: 'IG Comment: "PP?" -> Auto DM Sent',
        previewBody: 'Ved sends your price list, answers delivery FAQs, and follows up while you work or sleep.',
        previewActions: ['Preview Ved Reply'],
        desc: 'Never lose a hot Instagram or WhatsApp buyer again because you replied 6 hours late.',
      },
      {
        title: 'In-Chat UPI Payment & Slot Booking Links',
        tag: 'Close Faster',
        previewHeader: 'Order Confirmed · ₹1,850 Paid via UPI',
        previewBody: 'Ved shares your payment link or calendar slot right inside the chat so buyers pay on the spot.',
        previewActions: ['Send Payment Link'],
        desc: 'Go from Instagram comment to paid UPI order in one conversation on your phone.',
      },
    ],
  },
};

export const UseCasesPage: React.FC<UseCasesPageProps> = ({ onNavigate, onSelectOutcome }) => {
  const [activeVertical, setActiveVertical] = useState<VerticalKey>('d2c');
  const current = VERTICALS[activeVertical];

  const renderHeroVisual = () => {
    if (activeVertical === 'services') {
      return (
        <div className="rounded-2xl bg-slate-100 border border-slate-200 p-5 space-y-3 shadow-sm">
          <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex items-center justify-between text-xs">
            <div>
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Inbound Trigger · Meta Ad / Missed Call
              </div>
              <div className="font-bold text-slate-900">Rohan M. · Skin Consultation Lead</div>
              <div className="text-slate-500">Captured at 8:42 PM via MyCallGenie</div>
            </div>
            <span className="rounded-md bg-amber-100 text-amber-800 px-2 py-1 text-[10px] font-bold">
              Hot Lead
            </span>
          </div>

          <div className="text-center text-slate-400 text-xs font-bold">↓ Auto-Assigned to Counselor</div>

          <div className="rounded-xl bg-[#EFEAE2] border-2 border-slate-800 overflow-hidden shadow-md">
            <div className="bg-brand-900 text-white px-3.5 py-2 text-xs font-bold flex items-center justify-between">
              <span className="inline-flex items-center gap-1">
                Aura Skin Clinic <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              </span>
              <span className="text-[10px] text-emerald-300">WhatsApp Verified</span>
            </div>
            <div className="p-3">
              <div className="bg-white rounded-lg p-3 text-xs space-y-2 border border-slate-200">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-brand-800" /> Slot Booked · Tomorrow 6:30 PM
                </div>
                <p className="text-slate-600">
                  Hi Rohan, sorry we missed your call. Tap below to confirm your 6:30 PM clinic slot
                  with Dr. Mehta.
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  <div className="rounded-md bg-brand-800 text-white py-1.5 text-center font-semibold inline-flex items-center justify-center gap-1.5">
                    <Check className="w-3.5 h-3.5" /> Confirm 6:30 PM Appointment
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-brand-900 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-emerald-600" />
              Synced to Zoho CRM · Assigned to Counselor Priya
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
        </div>
      );
    }

    if (activeVertical === 'tally') {
      return (
        <div className="rounded-2xl bg-slate-100 border border-slate-200 p-5 space-y-3 shadow-sm">
          <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex items-center justify-between text-xs">
            <div>
              <div className="text-[10px] font-bold uppercase text-slate-400">
                TallyPrime Sales Voucher Saved
              </div>
              <div className="font-bold text-slate-900">Invoice #INV-2026-419 · ₹28,400</div>
              <div className="text-slate-500">Shree Ganesh Traders · Due in 7 days</div>
            </div>
            <span className="rounded-md bg-emerald-100 text-brand-900 px-2 py-1 text-[10px] font-bold">
              PDF Ready
            </span>
          </div>

          <div className="text-center text-slate-400 text-xs font-bold">↓ Auto-Sent (~₹0.115 utility)</div>

          <div className="rounded-xl bg-[#EFEAE2] border-2 border-slate-800 overflow-hidden shadow-md">
            <div className="bg-brand-900 text-white px-3.5 py-2 text-xs font-bold flex items-center justify-between">
              <span className="inline-flex items-center gap-1">
                Apex Industrial Supply <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              </span>
              <span className="text-[10px] text-emerald-300">Official WA API</span>
            </div>
            <div className="p-3">
              <div className="bg-white rounded-lg p-3 text-xs space-y-2 border border-slate-200">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-brand-800" /> INV-2026-419.pdf (148 KB)
                </div>
                <p className="text-slate-600">
                  Namaste Rajesh ji, your GST invoice for ₹28,400 is attached. Tap below to settle
                  via UPI or view your ledger.
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="rounded-md bg-brand-800 text-white py-1.5 text-center font-semibold">
                    Pay ₹28,400 UPI
                  </div>
                  <div className="rounded-md bg-emerald-50 border border-emerald-200 py-1.5 text-center font-semibold text-brand-900">
                    View Ledger
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-brand-900 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              WhatsApp Coexistence Active · Mobile App + API Synced
            </span>
          </div>
        </div>
      );
    }

    if (activeVertical === 'solo') {
      return (
        <div className="rounded-2xl bg-slate-950 text-white border border-slate-800 p-5 space-y-3.5 shadow-md">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-emerald-400 flex items-center gap-1.5">
              <Smartphone className="w-4 h-4" /> SOLO Mobile App (iOS & Android)
            </span>
            <span className="rounded-full bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 text-[10px] font-bold">
              No Laptop Needed
            </span>
          </div>
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 space-y-2 text-xs">
            <div className="font-bold text-emerald-400">Tara AI · Your Marketing Assistant</div>
            <p className="text-slate-300">
              "I drafted 3 Instagram Reels and a ₹300/day local ad from your boutique link. Ready to
              post?"
            </p>
            <div className="rounded-lg bg-emerald-500 text-slate-950 py-1.5 text-center font-bold">
              Approve & Publish on Phone
            </div>
          </div>
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 space-y-2 text-xs">
            <div className="font-bold text-teal-300">Ved AI · Your 24/7 Reply Assistant</div>
            <p className="text-slate-300">
              Replied to 14 Instagram "Price please?" comments and sent 4 UPI payment links while
              you were busy with clients.
            </p>
            <div className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" /> ₹7,400 collected via WhatsApp today
            </div>
          </div>
        </div>
      );
    }

    // Default: D2C Shopify Visual
    return (
      <div className="rounded-2xl bg-slate-100 border border-slate-200 p-5 space-y-3 shadow-sm">
        <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex items-center justify-between text-xs">
          <div>
            <div className="text-[10px] font-bold uppercase text-slate-400">
              Shopify Order Trigger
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
            <span className="inline-flex items-center gap-1">
              The Artisanal Co. <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
            </span>
            <span className="text-[10px] text-emerald-300">WhatsApp Verified</span>
          </div>
          <div className="p-3">
            <div className="bg-white rounded-lg p-3 text-xs space-y-2 border border-slate-200">
              <div className="font-bold text-slate-900">Artisanal Ceramic Vase · ₹1,499</div>
              <p className="text-slate-600">
                Hi Priya, confirm COD order #4821 or switch to UPI to save ₹50.
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                <div className="rounded-md bg-emerald-50 border border-emerald-200 py-1.5 text-center font-semibold text-brand-900 inline-flex items-center justify-center gap-1.5">
                  <Check className="w-3.5 h-3.5" /> Confirm COD Order
                </div>
                <div className="rounded-md bg-brand-800 text-white py-1.5 text-center font-semibold inline-flex items-center justify-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" /> Pay ₹1,449 via Razorpay UPI (Save ₹50)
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
    );
  };

  const getBlueprintIcon = (idx: number) => {
    if (activeVertical === 'services') {
      return [MessageSquare, PhoneCall, Users, CheckCircle2][idx];
    }
    if (activeVertical === 'tally') {
      return [FileText, Zap, Package, Smartphone][idx];
    }
    if (activeVertical === 'solo') {
      return [Sparkles, Zap, MessageSquare, CheckCircle2][idx];
    }
    return [Zap, ShoppingBag, Truck, Package][idx];
  };

  return (
    <div className="bg-slate-50 pb-20">
      {/* Crisp Single-Row 4-Pill Persona Switcher */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold text-slate-500">Select Business Type:</span>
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

      {/* Hero with Dynamic Vertical Visual Composite */}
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

          <div className="lg:col-span-5">{renderHeroVisual()}</div>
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

      {/* Dynamic 4 Pre-Built Automation Blueprints (Tailored to Selected Vertical!) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 space-y-6">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-brand-800 mb-1">
            {current.blueprintEyebrow}
          </div>
          <h2 className="font-display text-3xl font-extrabold text-slate-950">
            {current.blueprintHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {current.blueprints.map((bp, idx) => {
            const Icon = getBlueprintIcon(idx);
            return (
              <div
                key={bp.title}
                className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display font-bold text-lg text-slate-950">{bp.title}</h3>
                    <span className="shrink-0 rounded bg-emerald-50 text-brand-800 border border-emerald-200 px-2 py-0.5 text-[11px] font-semibold">
                      {bp.tag}
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#EFEAE2] p-3.5 border border-slate-200">
                    <div className="bg-white rounded-lg p-3 text-xs space-y-2 shadow-2xs">
                      <div className="font-bold text-slate-900 flex items-center gap-1.5">
                        <Icon className="w-3.5 h-3.5 text-brand-800 shrink-0" />
                        {bp.previewHeader}
                      </div>
                      <p className="text-slate-600 leading-relaxed">{bp.previewBody}</p>
                      <div
                        className={`grid gap-2 pt-0.5 ${
                          bp.previewActions.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
                        }`}
                      >
                        {bp.previewActions.map((act, aIdx) => (
                          <span
                            key={act}
                            className={`rounded-md py-1.5 text-center font-semibold ${
                              aIdx === 0
                                ? 'bg-brand-800 text-white'
                                : 'bg-emerald-50 border border-emerald-200 text-brand-900'
                            }`}
                          >
                            {act}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-600">{bp.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Verified Proof + Overview Bridge */}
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
            onClick={() => onSelectOutcome(VERIFIED_OUTCOMES[0])}
            className="text-left bg-white rounded-2xl border border-slate-200 hover:border-brand-600 p-6 transition shadow-xs flex items-center justify-between gap-4 cursor-pointer"
          >
            <div>
              <div className="text-xs font-bold uppercase text-brand-800">
                Verified Services Outcome
              </div>
              <div className="font-display text-2xl font-extrabold text-slate-950 mt-1">
                Gyanberry: +35% lead conversion & 3x faster replies
              </div>
              <div className="text-sm text-slate-600 mt-1">
                Automated counselor qualification and shared team inbox
              </div>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-brand-800">
              Read Story →
            </span>
          </button>
        </div>

        {/* Clean Consumer Overview Bridge */}
        <div className="rounded-2xl bg-brand-950 text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
              <Sparkles className="w-3.5 h-3.5" />
              New to Interakt? Start with the 2-minute overview
            </div>
            <h3 className="font-display text-xl font-bold">
              See our full multi-channel suite, live cost comparison, and 3x Meta Partner proof
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Explore Homepage Overview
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
