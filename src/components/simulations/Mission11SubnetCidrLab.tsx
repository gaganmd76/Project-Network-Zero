import React, { useMemo, useState } from 'react';
import { calculateSubnet, cidrToMask, isValidIpv4 } from '../../utils/networkMath';
import { FeedbackPanel } from '../shared/FeedbackPanel';

interface Props {
  onComplete: () => void;
  isCompleted: boolean;
}

export const Mission11SubnetCidrLab: React.FC<Props> = ({ onComplete, isCompleted }) => {
  const [ipInput, setIpInput] = useState('172.16.45.130');
  const [cidr, setCidr] = useState(26);

  // Conversion drill state
  const [drillNetwork, setDrillNetwork] = useState('');
  const [drillBroadcast, setDrillBroadcast] = useState('');
  const [drillCidrFromMask, setDrillCidrFromMask] = useState('');
  const [drillFeedback, setDrillFeedback] = useState<{
    ok: boolean;
    title: string;
    message: string;
  } | null>(null);

  const validIp = isValidIpv4(ipInput);
  const details = useMemo(() => (validIp ? calculateSubnet(ipInput, cidr) : null), [ipInput, cidr, validIp]);

  // Helper to render 32-bit colored network vs host bits
  const renderBitBlocks = (binDotted: string) => {
    const rawBits = binDotted.replace(/\./g, '').split('');
    return (
      <div className="flex flex-wrap gap-1 font-mono text-xs">
        {[0, 8, 16, 24].map((start) => (
          <div key={start} className="flex items-center bg-zinc-950 rounded px-1.5 py-1 border border-zinc-800">
            {rawBits.slice(start, start + 8).map((bit, offset) => {
              const bitIndex = start + offset;
              const isNet = bitIndex < cidr;
              return (
                <span
                  key={bitIndex}
                  className={isNet ? 'text-sky-400 font-semibold' : 'text-emerald-400'}
                >
                  {bit}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    );
  };

  const handleCheckDrill = () => {
    // Target: 192.168.80.195 /27 -> Net .192, Bcast .223; Mask 255.255.255.240 -> /28
    const netOk = drillNetwork.trim() === '192.168.80.192';
    const bcastOk = drillBroadcast.trim() === '192.168.80.223';
    const cidrClean = drillCidrFromMask.trim().replace('/', '');
    const cidrOk = cidrClean === '28';

    if (!netOk || !bcastOk || !cidrOk) {
      const hints: string[] = [];
      if (!netOk) hints.push('Network Address for 192.168.80.195/27 uses block size 32 (256 − 224).');
      if (!bcastOk) hints.push('Broadcast Address is the last address before the next /27 block (.224).');
      if (!cidrOk) hints.push('Count the 1-bits in 255.255.255.240 (24 + 4).');
      setDrillFeedback({
        ok: false,
        title: 'Recheck CIDR Calculation',
        message: hints.join(' '),
      });
      return;
    }

    setDrillFeedback({
      ok: true,
      title: 'CIDR & Bitwise Verification Passed',
      message: '192.168.80.195/27 resolves cleanly to .192–.223, and 255.255.255.240 equals /28.',
    });
    onComplete();
  };

  return (
    <div className="space-y-5">
      {/* Interactive Visualiser */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Interactive Binary Subnet Mask & CIDR Visualiser
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Adjust any IPv4 address and CIDR prefix to see <span className="text-zinc-900 dark:text-zinc-100 font-medium">Network bits</span> vs. <span className="text-emerald-500 font-medium">Host bits</span> in real time.
            </p>
          </div>
          {isCompleted && (
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              Lab Completed
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-5 space-y-1.5">
            <label htmlFor="m11-ip" className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
              IPv4 Address
            </label>
            <input
              id="m11-ip"
              type="text"
              value={ipInput}
              onChange={(e) => setIpInput(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-sm text-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="md:col-span-7 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="m11-cidr" className="font-medium text-zinc-600 dark:text-zinc-400">
                CIDR Prefix Length: <span className="font-mono text-zinc-900 dark:text-zinc-100 font-bold">/{cidr}</span>
              </label>
              <span className="font-mono text-zinc-500">{cidrToMask(cidr)}</span>
            </div>
            <input
              id="m11-cidr"
              type="range"
              min={8}
              max={30}
              value={cidr}
              onChange={(e) => setCidr(Number(e.target.value))}
              className="w-full accent-sky-500"
            />
          </div>
        </div>

        {!details ? (
          <FeedbackPanel
            variant="error"
            title="Invalid IPv4 Address"
            message="Enter four decimal octets between 0 and 255 (for example, 172.16.45.130)."
          />
        ) : (
          <div className="space-y-4 pt-2">
            <div className="space-y-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-medium text-zinc-500 w-32">IPv4 Binary:</span>
                {renderBitBlocks(details.ipBinary)}
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-medium text-zinc-500 w-32">Subnet Mask:</span>
                {renderBitBlocks(details.maskBinary)}
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-medium text-zinc-500 w-32">Network (AND):</span>
                {renderBitBlocks(details.networkBinary)}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
              {[
                ['Network Address', details.networkAddress],
                ['Broadcast Address', details.broadcastAddress],
                ['First Usable', details.firstUsable],
                ['Last Usable', details.lastUsable],
                ['Usable Hosts', details.usableHosts.toLocaleString()],
                ['Wildcard Mask', details.wildcardMask],
              ].map(([lbl, val]) => (
                <div
                  key={lbl}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-3 bg-zinc-50/70 dark:bg-zinc-900/40"
                >
                  <div className="text-[11px] text-zinc-500">{lbl}</div>
                  <div className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 mt-1 tabular-nums">
                    {val}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* CIDR Conversion Challenge */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            CIDR Calculation Verification Drill
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Solve without peeking—or test your reasoning in the visualiser above, then enter the values below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <label className="space-y-1.5">
            <span className="block font-medium text-zinc-700 dark:text-zinc-300">
              Network Address of <span className="font-mono">192.168.80.195/27</span>
            </span>
            <input
              type="text"
              placeholder="e.g. 192.168.80.x"
              value={drillNetwork}
              onChange={(e) => setDrillNetwork(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-zinc-900 dark:text-zinc-100"
            />
          </label>
          <label className="space-y-1.5">
            <span className="block font-medium text-zinc-700 dark:text-zinc-300">
              Broadcast Address of <span className="font-mono">192.168.80.195/27</span>
            </span>
            <input
              type="text"
              placeholder="e.g. 192.168.80.x"
              value={drillBroadcast}
              onChange={(e) => setDrillBroadcast(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-zinc-900 dark:text-zinc-100"
            />
          </label>
          <label className="space-y-1.5">
            <span className="block font-medium text-zinc-700 dark:text-zinc-300">
              CIDR prefix for <span className="font-mono">255.255.255.240</span>
            </span>
            <input
              type="text"
              placeholder="e.g. /28"
              value={drillCidrFromMask}
              onChange={(e) => setDrillCidrFromMask(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-zinc-900 dark:text-zinc-100"
            />
          </label>
        </div>

        {drillFeedback && (
          <FeedbackPanel
            variant={drillFeedback.ok ? 'success' : 'warning'}
            title={drillFeedback.title}
            message={drillFeedback.message}
          />
        )}

        <button
          type="button"
          onClick={handleCheckDrill}
          className="px-5 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap"
        >
          Verify CIDR Drill
        </button>
      </div>
    </div>
  );
};
