import React, { useState } from 'react';
import { isSameSubnet, isValidIpv4, maskToCidr } from '../../utils/networkMath';
import { FeedbackPanel } from '../shared/FeedbackPanel';

interface Props {
  onComplete: () => void;
  isCompleted: boolean;
}

interface HostEntry {
  id: string;
  name: string;
  ip: string;
  mask: string;
}

const INITIAL_HOSTS: HostEntry[] = [
  { id: 'gw', name: 'Gateway Router (LAN)', ip: '192.168.10.1', mask: '255.255.255.0' },
  { id: 'pc1', name: 'Engineering PC-1', ip: '192.168.10.300', mask: '255.255.255.0' },
  { id: 'pc2', name: 'Engineering PC-2', ip: '192.168.10.20', mask: '255.255.255.0' },
  { id: 'srv', name: 'File Server', ip: '192.168.10.20', mask: '255.255.0.0' },
];

const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];
const TARGET_DECIMAL = 213; // 11010101

export const Mission09Ipv4ConfigLab: React.FC<Props> = ({ onComplete, isCompleted }) => {
  const [hosts, setHosts] = useState<HostEntry[]>(INITIAL_HOSTS);
  const [bits, setBits] = useState<number[]>([0, 0, 0, 0, 0, 0, 0, 0]);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    title: string;
    message: string;
    detail?: string;
  } | null>(null);

  const bitSum = bits.reduce((acc, b, idx) => acc + (b === 1 ? BIT_WEIGHTS[idx] : 0), 0);

  const updateHost = (id: string, field: 'ip' | 'mask', value: string) => {
    setHosts((prev) => prev.map((h) => (h.id === id ? { ...h, [field]: value } : h)));
    setFeedback(null);
  };

  const toggleBit = (idx: number) => {
    setBits((prev) => prev.map((v, i) => (i === idx ? (v === 1 ? 0 : 1) : v)));
    setFeedback(null);
  };

  const handleValidateAll = () => {
    const errors: string[] = [];
    const seenIps = new Map<string, string>();
    const gw = hosts[0];

    for (const h of hosts) {
      const ip = h.ip.trim();
      const mask = h.mask.trim();
      if (!isValidIpv4(ip)) {
        errors.push(`${h.name}: "${ip}" is not a valid dotted-decimal IPv4 address (each octet must be 0–255).`);
        continue;
      }
      const cidr = maskToCidr(mask);
      if (cidr === null) {
        errors.push(`${h.name}: "${mask}" is not a valid contiguous subnet mask.`);
        continue;
      }
      if (cidr !== 24) {
        errors.push(`${h.name}: Mask should match the 192.168.10.0/24 LAN (255.255.255.0).`);
      }
      const lastOctet = Number(ip.split('.')[3]);
      if (lastOctet === 0 || lastOctet === 255) {
        errors.push(`${h.name}: ${ip} is a network (.0) or broadcast (.255) boundary, not a usable host IP.`);
      }
      if (seenIps.has(ip)) {
        errors.push(`IP Conflict: ${ip} is duplicated between ${seenIps.get(ip)} and ${h.name}.`);
      } else {
        seenIps.set(ip, h.name);
      }
      if (h.id !== 'gw' && isValidIpv4(gw.ip) && !isSameSubnet(ip, gw.ip, 24)) {
        errors.push(`${h.name}: ${ip} is not on the same 192.168.10.0/24 network as the Gateway.`);
      }
    }

    if (bitSum !== TARGET_DECIMAL) {
      errors.push(`Binary Drill: Toggle the 8 bits so their decimal sum equals ${TARGET_DECIMAL} (currently ${bitSum}).`);
    }

    if (errors.length > 0) {
      setFeedback({
        ok: false,
        title: 'IPv4 Audit Found Configuration Issues',
        message: errors[0],
        detail: errors.length > 1 ? `Additional issues (${errors.length - 1}): ${errors.slice(1).join(' | ')}` : undefined,
      });
      return;
    }

    setFeedback({
      ok: true,
      title: 'All IPv4 Hosts & Binary Drill Verified',
      message: 'Every workstation and server has a unique, valid IPv4 host address on 192.168.10.0/24, and 213₁₀ = 11010101₂.',
    });
    onComplete();
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Part 1: Repair NexaTech 192.168.10.0/24 Host Configurations
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Fix invalid octets, duplicate IPs, and mismatched subnet masks so all 4 devices communicate on 192.168.10.0/24.
            </p>
          </div>
          {isCompleted && (
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              Lab Completed
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {hosts.map((h) => {
            const ipOk = isValidIpv4(h.ip);
            const cidr = maskToCidr(h.mask);
            return (
              <div
                key={h.id}
                className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">{h.name}</span>
                  <span className={`font-mono ${ipOk && cidr === 24 ? 'text-emerald-500' : 'text-amber-500'}`}>
                    {ipOk ? (cidr !== null ? `/${cidr}` : 'Bad Mask') : 'Invalid IP'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <label className="space-y-1">
                    <span className="block text-[11px] text-zinc-500">IPv4 Address</span>
                    <input
                      type="text"
                      value={h.ip}
                      onChange={(e) => updateHost(h.id, 'ip', e.target.value)}
                      className="w-full rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-2.5 py-1.5 font-mono text-zinc-900 dark:text-zinc-100"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="block text-[11px] text-zinc-500">Subnet Mask</span>
                    <input
                      type="text"
                      value={h.mask}
                      onChange={(e) => updateHost(h.id, 'mask', e.target.value)}
                      className="w-full rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-2.5 py-1.5 font-mono text-zinc-900 dark:text-zinc-100"
                    />
                  </label>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Binary Conversion Drill */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Part 2: 8-Bit Binary-to-Decimal Octet Builder
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Toggle the 8 bits below to construct decimal value <span className="font-mono font-bold text-zinc-900 dark:text-zinc-100">{TARGET_DECIMAL}</span>.
            </p>
          </div>
          <div className="font-mono text-sm font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
            Current Octet = <span className={bitSum === TARGET_DECIMAL ? 'text-emerald-500' : 'text-zinc-900 dark:text-zinc-100'}>{bitSum}</span>
          </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {BIT_WEIGHTS.map((weight, idx) => {
            const on = bits[idx] === 1;
            return (
              <button
                key={weight}
                type="button"
                onClick={() => toggleBit(idx)}
                className={`rounded-lg border py-2.5 px-2 text-center transition-colors ${
                  on
                    ? 'border-zinc-900 bg-zinc-200 text-zinc-900 dark:border-zinc-100 dark:bg-zinc-800 dark:text-zinc-100'
                    : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-500'
                }`}
              >
                <div className="text-[11px] font-mono opacity-75">{weight}</div>
                <div className="text-base font-mono font-bold mt-0.5">{bits[idx]}</div>
              </button>
            );
          })}
        </div>
      </div>

      {feedback && (
        <FeedbackPanel
          variant={feedback.ok ? 'success' : 'warning'}
          title={feedback.title}
          message={feedback.message}
          detail={feedback.detail}
        />
      )}

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleValidateAll}
          className="px-5 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap"
        >
          Validate IPv4 & Binary Configuration
        </button>
        <button
          type="button"
          onClick={() => {
            setHosts(INITIAL_HOSTS);
            setBits([0, 0, 0, 0, 0, 0, 0, 0]);
            setFeedback(null);
          }}
          className="px-4 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-300 whitespace-nowrap"
        >
          Reset Lab
        </button>
      </div>
    </div>
  );
};
