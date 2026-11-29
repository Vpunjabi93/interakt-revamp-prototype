import React from 'react';
import type { PageRoute, SignupIntent } from '../data/interaktData';
import { InteraktLogo } from './InteraktLogo';

interface FooterProps {
  onNavigate: (page: PageRoute, opts?: { intent?: SignupIntent; plan?: string }) => void;
  onOpenDemo: (source?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDemo }) => {
  return (
    <footer className="bg-[#004C3D] text-white/85 border-t border-[#05A68B]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <InteraktLogo variant="dark" showSubtext />
            <p className="text-sm text-white/75 max-w-sm leading-relaxed">
              Official Meta WhatsApp Business Solution Provider (3-time Partner of the Year).
              Built for Indian D2C brands, growing sales desks, enterprises, and solopreneurs.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <img
                src="./assets/logos/jio-haptik.png"
                alt="A product by Jio Haptik"
                width={182}
                height={56}
                className="h-14 w-auto object-contain"
                loading="lazy"
              />
              <span className="inline-flex items-center rounded-full bg-[#DCFFD3]/15 border border-[#DCFFD3]/30 px-3 py-1 text-xs text-[#DCFFD3] font-semibold">
                Meta WhatsApp Partner of the Year (3x)
              </span>
            </div>
            <img
              src="./assets/logos/g2-badges.png"
              alt="Interakt G2 Winter 2025 Leader Badges"
              width={320}
              height={76}
              className="max-w-xs w-full h-auto object-contain pt-2 opacity-95"
              loading="lazy"
            />
          </div>

          {/* Column 1: Platform */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('platform')}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  Core Suite (Marketing + Support)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('platform')}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  Sales CRM Add-on
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('platform')}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  AI Smart Agents
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('platform')}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  WhatsApp Coexistence & RCS
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('signup', { intent: 'solo' })}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  SOLO Mobile App & MyCallGenie
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Use Cases & Compare */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Use Cases & Compare
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('use-cases')}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  Shopify & WooCommerce D2C
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('use-cases')}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  COD Confirmation & Anti-RTO
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('resources')}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  Interakt vs. Wati (2026 Audit)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('resources')}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  Interakt vs. AiSensy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('pricing')}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  2-Slider TCO Cost Calculator
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources & Trust */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Resources & Trust
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('pricing')}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  2026 India Meta Rate Card
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('resources')}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  Free WhatsApp QR Generator
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('resources')}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  Coexistence Setup Guide
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenDemo('Footer Enterprise Demo')}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  Enterprise & Multi-Brand Sales
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © 2026 Jio Haptik Technologies Limited. All rights reserved. Official Meta WhatsApp
            Business Solution Provider.
          </p>
          <div className="flex items-center gap-5">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>DPDP & GDPR Compliance</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
