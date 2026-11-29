import React, { useState } from 'react';
import { Calendar, CheckCircle2, Play, ShieldCheck, X } from 'lucide-react';
import type { VerifiedOutcome } from '../data/interaktData';

interface DemoModalProps {
  open: boolean;
  source: string;
  onClose: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ open, source, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [volume, setVolume] = useState('50K–250K msgs/mo');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-brand-800">
              Live Walkthrough · {source}
            </div>
            <h3 className="font-display font-bold text-slate-900 text-lg">
              Book a 15-Minute Interakt Demo
            </h3>
          </div>
          <button
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="font-display font-bold text-xl text-slate-900">
                Demo Request Confirmed
              </h4>
              <p className="text-sm text-slate-600 max-w-sm mx-auto">
                We have reserved a walkthrough slot for <strong>{name || 'your team'}</strong> (
                {volume}). A Jio Haptik specialist will email calendar options to{' '}
                <strong>{email}</strong> within 15 minutes.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="rounded-lg bg-brand-800 text-white px-5 py-2.5 text-sm font-semibold hover:bg-brand-900 cursor-pointer"
              >
                Back to Prototype
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-slate-600">
                Built for 10+ seat teams, Enterprise 0% Meta markup quotes, RCS fallback, and
                custom ERP/CRM integrations.
              </p>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Priya Sharma"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-700"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Work Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="priya@yourbrand.in"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-700"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Monthly WhatsApp Volume
                </label>
                <select
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-700"
                >
                  <option>Under 50K msgs/mo (Growth / Advanced)</option>
                  <option>50K–250K msgs/mo (Multi-Agent Team)</option>
                  <option>250K+ msgs/mo (Enterprise · 0% Markup + RCS)</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-800 hover:bg-brand-900 text-white py-2.5 text-sm font-semibold transition cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                Confirm Live Demo Request
              </button>
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Official Meta Partner · Zero spam, DPDP compliant
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

interface OutcomeModalProps {
  outcome: VerifiedOutcome | null;
  onClose: () => void;
  onStartTrial: () => void;
}

export const OutcomeModal: React.FC<OutcomeModalProps> = ({ outcome, onClose, onStartTrial }) => {
  if (!outcome) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-brand-800">
              Verified Customer Outcome · {outcome.vertical}
            </div>
            <h3 className="font-display font-bold text-slate-900 text-lg">
              {outcome.company} — {outcome.metric}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {outcome.hasVideo && (
            <div className="rounded-xl bg-slate-900 text-white p-6 flex flex-col items-center justify-center gap-3 border border-slate-800">
              <div className="w-14 h-14 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow-lg">
                <Play className="w-6 h-6 ml-0.5 fill-current" />
              </div>
              <div className="text-sm font-semibold">
                {outcome.company} Customer Story ({outcome.videoDuration})
              </div>
              <div className="text-xs text-slate-400">
                Interactive video player placeholder — ready for approved Interakt case study reel
              </div>
            </div>
          )}

          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-center justify-between">
            <div>
              <div className="font-display text-2xl font-extrabold text-brand-900">
                {outcome.metric}
              </div>
              <div className="text-xs text-brand-800 font-medium">{outcome.subline}</div>
            </div>
            <span className="rounded-full bg-white border border-emerald-200 px-3 py-1 text-xs font-semibold text-brand-800">
              Verified Interakt Case Study
            </span>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">{outcome.summary}</p>

          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Workflows Deployed
            </div>
            <div className="flex flex-wrap gap-2">
              {outcome.workflowsUsed.map((wf) => (
                <span
                  key={wf}
                  className="rounded-lg bg-slate-100 border border-slate-200 px-3 py-1 text-xs font-medium text-slate-800"
                >
                  {wf}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onStartTrial();
              }}
              className="rounded-lg bg-brand-800 hover:bg-brand-900 text-white px-4 py-2 text-sm font-semibold cursor-pointer"
            >
              Replicate This Workflow Free →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
