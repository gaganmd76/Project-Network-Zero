import React, { useState } from 'react';
import { FeedbackPanel } from '../shared/FeedbackPanel';

interface Props {
  onComplete: () => void;
  isCompleted: boolean;
}

type ScopeChoice = 'PAN' | 'LAN' | 'MAN' | 'WAN';

interface ScopeScenario {
  id: string;
  title: string;
  context: string;
  distance: string;
  technology: string;
  correct: ScopeChoice;
  explanation: string;
}

const SCENARIOS: ScopeScenario[] = [
  {
    id: 'sc-pan',
    title: 'Desk Audio & Peripherals',
    context: 'Sarah Chen pairs her wireless headset, ergonomic keyboard, and tablet within arm’s reach at her workstation.',
    distance: '2 meters',
    technology: 'Bluetooth Low Energy (IEEE 802.15)',
    correct: 'PAN',
    explanation: 'Personal devices operating within ~1–10 meters around one user form a Personal Area Network (PAN).',
  },
  {
    id: 'sc-lan',
    title: 'Suite 401 Engineering Floor',
    context: 'Thirty-two workstations, two local laser printers, and a rack switch inside NexaTech’s headquarters suite.',
    distance: '65 meters max cable run',
    technology: 'Gigabit Ethernet (Cat6) & Wi-Fi 6',
    correct: 'LAN',
    explanation: 'Privately owned high-speed networking inside a single office floor or building is a Local Area Network (LAN).',
  },
  {
    id: 'sc-man',
    title: 'City Disaster-Recovery Vault',
    context: 'High-capacity optical ring linking NexaTech HQ downtown to a secondary backup vault across the same metropolitan district.',
    distance: '14 kilometers',
    technology: 'Metro Ethernet Dark Fiber',
    correct: 'MAN',
    explanation: 'Interconnecting facilities across a single city (~5–50 km) is a Metropolitan Area Network (MAN).',
  },
  {
    id: 'sc-wan',
    title: 'New York HQ to London Branch',
    context: 'Encrypted corporate site-to-site tunnel allowing London developers to push builds to New York servers.',
    distance: '5,570 kilometers',
    technology: 'Leased Carrier MPLS / Submarine Fiber',
    correct: 'WAN',
    explanation: 'Spanning countries or continents over telecommunication carrier infrastructure defines a Wide Area Network (WAN).',
  },
  {
    id: 'sc-lan-2',
    title: 'NexaTech Warehouse Inventory Wi-Fi',
    context: 'Barcode scanners connecting to ceiling Access Points inside NexaTech’s single shipping warehouse.',
    distance: '90 meters',
    technology: 'IEEE 802.11ax Enterprise WLAN',
    correct: 'LAN',
    explanation: 'Wireless access confined to one building/site is a Wireless LAN (WLAN), still classified under LAN.',
  },
];

export const Mission02ScopeLab: React.FC<Props> = ({ onComplete, isCompleted }) => {
  const [answers, setAnswers] = useState<Record<string, ScopeChoice>>({});
  const [checked, setChecked] = useState(false);

  const correctCount = SCENARIOS.filter((s) => answers[s.id] === s.correct).length;
  const allAnswered = SCENARIOS.every((s) => Boolean(answers[s.id]));
  const allCorrect = correctCount === SCENARIOS.length;

  const handleSelect = (id: string, choice: ScopeChoice) => {
    setAnswers((prev) => ({ ...prev, [id]: choice }));
    setChecked(false);
  };

  const handleVerify = () => {
    setChecked(true);
    if (allCorrect) {
      onComplete();
    }
  };

  const handleReset = () => {
    setAnswers({});
    setChecked(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            NexaTech Deployment Classification Matrix
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Inspect each site’s physical distance and transmission technology, then assign PAN, LAN, MAN, or WAN.
          </p>
        </div>
        <div className="text-xs font-mono tabular-nums text-slate-500">
          Assigned: {Object.keys(answers).length}/{SCENARIOS.length}
          {isCompleted && ' · Lab Completed'}
        </div>
      </div>

      <div className="space-y-3">
        {SCENARIOS.map((sc) => {
          const picked = answers[sc.id];
          const isRight = picked === sc.correct;

          return (
            <div
              key={sc.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-4 space-y-3"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                      {sc.title}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-sky-600 dark:text-sky-400">{sc.distance}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sc.technology}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {sc.context}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {(['PAN', 'LAN', 'MAN', 'WAN'] as ScopeChoice[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelect(sc.id, opt)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-mono font-semibold border transition-colors whitespace-nowrap ${
                        picked === opt
                          ? 'border-sky-500 bg-sky-500/15 text-sky-600 dark:text-sky-300'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {checked && picked && (
                <div
                  className={`text-xs rounded-lg px-3 py-2 border ${
                    isRight
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  <span className="font-semibold">{isRight ? 'Correct: ' : `Selected ${picked} (Expected ${sc.correct}): `}</span>
                  {sc.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {checked && (
        <FeedbackPanel
          variant={allCorrect ? 'success' : 'warning'}
          title={
            allCorrect
              ? 'All 5 Deployments Classified Accurately'
              : `${correctCount}/${SCENARIOS.length} Deployments Classified Correctly`
          }
          message={
            allCorrect
              ? 'Procurement now has verified geographic scope specifications from personal desks up to the London WAN link.'
              : 'Review the highlighted feedback above and adjust any mismatched scope selections.'
          }
        />
      )}

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleVerify}
          disabled={!allAnswered}
          className="px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs font-semibold transition-colors whitespace-nowrap"
        >
          Verify Scope Blueprint
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium transition-colors whitespace-nowrap"
        >
          Reset Selections
        </button>
      </div>
    </div>
  );
};
