import React, { useState } from 'react';
import { classifyIpv6, compressIpv6, expandIpv6 } from '../../utils/networkMath';
import { FeedbackPanel } from '../shared/FeedbackPanel';

interface Props {
  onComplete: () => void;
  isCompleted: boolean;
}

export const Mission13Ipv6UpgradeLab: React.FC<Props> = ({ onComplete, isCompleted }) => {
  // Interactive live inspector
  const [sandboxAddr, setSandboxAddr] = useState('2001:0db8:0000:0000:0000:ff00:0042:8329');

  // Challenge inputs
  const [expandAns, setExpandAns] = useState('');
  const [compressAns, setCompressAns] = useState('');
  const [typeQ1, setTypeQ1] = useState('');
  const [typeQ2, setTypeQ2] = useState('');
  const [routerGua, setRouterGua] = useState('');
  const [routerLinkLocal, setRouterLinkLocal] = useState('');
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    title: string;
    message: string;
    detail?: string;
  } | null>(null);

  const liveExpanded = expandIpv6(sandboxAddr);
  const liveCompressed = compressIpv6(sandboxAddr);
  const liveClass = classifyIpv6(sandboxAddr);

  const handleVerifyUpgrade = () => {
    const errors: string[] = [];

    // 1. Expand 2001:db8:a::15 -> 2001:0db8:000a:0000:0000:0000:0000:0015
    const expNorm = expandIpv6(expandAns);
    if (expandAns.trim().toLowerCase() !== '2001:0db8:000a:0000:0000:0000:0000:0015' || !expNorm) {
      errors.push(
        'Task 1 (Expand): Write all 8 four-digit hextets for 2001:db8:a::15 (pad leading zeros in each group).'
      );
    }

    // 2. Compress fe80:0000:0000:0000:021a:2bff:fe3c:0040 -> fe80::21a:2bff:fe3c:40
    if (compressAns.trim().toLowerCase() !== 'fe80::21a:2bff:fe3c:40') {
      errors.push(
        'Task 2 (Compress): Strip leading zeros (keep trailing 0 in 0040 → 40) and collapse the 3 all-zero groups with "::".'
      );
    }

    // 3. Classify types
    if (typeQ1 !== 'Multicast') {
      errors.push('Task 3a: ff02::1 begins with ff00::/8, which is IPv6 Multicast.');
    }
    if (typeQ2 !== 'Loopback') {
      errors.push('Task 3b: ::1 is the IPv6 Loopback address.');
    }

    // 4. Configure NexaTech Router dual-stack IPv6 interfaces
    const guaClass = classifyIpv6(routerGua);
    const llClass = classifyIpv6(routerLinkLocal);
    if (guaClass.type !== 'Global Unicast') {
      errors.push('Router WAN/LAN Global Unicast must be a valid Global Unicast IPv6 address (e.g., 2001:db8:10::1).');
    }
    if (llClass.type !== 'Link-Local') {
      errors.push('Router Link-Local interface must be a valid fe80::/10 Link-Local address (e.g., fe80::1).');
    }

    if (errors.length > 0) {
      setFeedback({
        ok: false,
        title: 'IPv6 Upgrade Audit Incomplete',
        message: errors[0],
        detail: errors.length > 1 ? errors.slice(1).join(' | ') : undefined,
      });
      return;
    }

    setFeedback({
      ok: true,
      title: 'NexaTech IPv6 Dual-Stack Upgrade Verified',
      message:
        'You expanded, compressed, classified, and configured valid 128-bit IPv6 Global Unicast and Link-Local addresses.',
    });
    onComplete();
  };

  return (
    <div className="space-y-5">
      {/* Live IPv6 Parser Sandbox */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Live 128-Bit IPv6 Address Inspector
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Test any IPv6 notation below to inspect canonical RFC 5952 compression, full expansion, and address classification.
            </p>
          </div>
          {isCompleted && (
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              Lab Completed
            </span>
          )}
        </div>

        <input
          type="text"
          aria-label="Test IPv6 address"
          value={sandboxAddr}
          onChange={(e) => setSandboxAddr(e.target.value)}
          className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-sm text-zinc-900 dark:text-zinc-100"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-3">
            <div className="text-zinc-500">Full 8-Hextet Expansion</div>
            <div className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 mt-1 break-all">
              {liveExpanded ?? 'Invalid IPv6 syntax'}
            </div>
          </div>
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-3">
            <div className="text-zinc-500">Canonical Compressed (RFC 5952)</div>
            <div className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 mt-1 break-all">
              {liveCompressed ?? 'Invalid IPv6 syntax'}
            </div>
          </div>
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-3">
            <div className="text-zinc-500">Detected Address Type</div>
            <div className="font-semibold text-emerald-600 dark:text-emerald-400 mt-1">
              {liveClass.type}
            </div>
            <div className="text-[11px] text-zinc-500 mt-0.5">{liveClass.explanation}</div>
          </div>
        </div>
      </div>

      {/* Upgrade Challenge */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          NexaTech Dual-Stack IPv6 Migration Tasks
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <label className="space-y-1.5">
            <span className="block font-medium text-zinc-700 dark:text-zinc-300">
              1. Expand <span className="font-mono text-zinc-900 dark:text-zinc-100">2001:db8:a::15</span> to full 32-hex notation:
            </span>
            <input
              type="text"
              placeholder="xxxx:xxxx:xxxx:xxxx:xxxx:xxxx:xxxx:xxxx"
              value={expandAns}
              onChange={(e) => setExpandAns(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-zinc-900 dark:text-zinc-100"
            />
          </label>

          <label className="space-y-1.5">
            <span className="block font-medium text-zinc-700 dark:text-zinc-300">
              2. Compress <span className="font-mono text-zinc-900 dark:text-zinc-100">fe80:0000:0000:0000:021a:2bff:fe3c:0040</span>:
            </span>
            <input
              type="text"
              placeholder="fe80::..."
              value={compressAns}
              onChange={(e) => setCompressAns(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-zinc-900 dark:text-zinc-100"
            />
          </label>

          <label className="space-y-1.5">
            <span className="block font-medium text-zinc-700 dark:text-zinc-300">
              3a. Address type of <span className="font-mono text-zinc-900 dark:text-zinc-100">ff02::1</span>:
            </span>
            <select
              value={typeQ1}
              onChange={(e) => setTypeQ1(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-zinc-900 dark:text-zinc-100"
            >
              <option value="">Select type...</option>
              <option value="Global Unicast">Global Unicast</option>
              <option value="Link-Local">Link-Local</option>
              <option value="Multicast">Multicast</option>
              <option value="Loopback">Loopback</option>
            </select>
          </label>

          <label className="space-y-1.5">
            <span className="block font-medium text-zinc-700 dark:text-zinc-300">
              3b. Address type of <span className="font-mono text-zinc-900 dark:text-zinc-100">::1</span>:
            </span>
            <select
              value={typeQ2}
              onChange={(e) => setTypeQ2(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-zinc-900 dark:text-zinc-100"
            >
              <option value="">Select type...</option>
              <option value="Global Unicast">Global Unicast</option>
              <option value="Link-Local">Link-Local</option>
              <option value="Multicast">Multicast</option>
              <option value="Loopback">Loopback</option>
            </select>
          </label>

          <label className="space-y-1.5">
            <span className="block font-medium text-zinc-700 dark:text-zinc-300">
              4a. Configure Core Router Global Unicast (e.g. <span className="font-mono">2001:db8:10::1</span>):
            </span>
            <input
              type="text"
              placeholder="2001:db8:10::1"
              value={routerGua}
              onChange={(e) => setRouterGua(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-zinc-900 dark:text-zinc-100"
            />
          </label>

          <label className="space-y-1.5">
            <span className="block font-medium text-zinc-700 dark:text-zinc-300">
              4b. Configure Core Router Link-Local (e.g. <span className="font-mono">fe80::1</span>):
            </span>
            <input
              type="text"
              placeholder="fe80::1"
              value={routerLinkLocal}
              onChange={(e) => setRouterLinkLocal(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-zinc-900 dark:text-zinc-100"
            />
          </label>
        </div>

        {feedback && (
          <FeedbackPanel
            variant={feedback.ok ? 'success' : 'warning'}
            title={feedback.title}
            message={feedback.message}
            detail={feedback.detail}
          />
        )}

        <button
          type="button"
          onClick={handleVerifyUpgrade}
          className="px-5 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap"
        >
          Verify IPv6 Upgrade Configuration
        </button>
      </div>
    </div>
  );
};
