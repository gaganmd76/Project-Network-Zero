import React, { useState } from 'react';
import { FeedbackPanel } from '../shared/FeedbackPanel';

interface Props {
  onComplete: () => void;
  isCompleted: boolean;
}

interface EncapStep {
  step: number;
  side: 'Sender' | 'Wire' | 'Receiver';
  layer: string;
  pduName: string;
  action: string;
  headersVisible: string[];
  inspectedField: { title: string; fields: Array<[string, string]> };
}

const STEPS: EncapStep[] = [
  {
    step: 0,
    side: 'Sender',
    layer: 'Application Layer',
    pduName: 'Application Data',
    action: 'NexaTech Dashboard prepares an HTTP GET request payload.',
    headersVisible: ['DATA'],
    inspectedField: {
      title: 'Application Payload',
      fields: [
        ['Protocol', 'HTTP/1.1'],
        ['Method', 'GET /api/metrics'],
        ['Payload Size', '128 Bytes'],
      ],
    },
  },
  {
    step: 1,
    side: 'Sender',
    layer: 'Transport Layer',
    pduName: 'TCP Segment',
    action: 'Prepends TCP Header with source/destination ports and sequence tracking.',
    headersVisible: ['TCP', 'DATA'],
    inspectedField: {
      title: 'TCP Header (Added)',
      fields: [
        ['Source Port', '52140 (Ephemeral)'],
        ['Destination Port', '443 (HTTPS)'],
        ['Flags / Seq', 'PSH, ACK · Seq 1042'],
      ],
    },
  },
  {
    step: 2,
    side: 'Sender',
    layer: 'Network Layer',
    pduName: 'IPv4 Packet',
    action: 'Prepends IPv4 Header with logical Source and Destination IP addresses and TTL.',
    headersVisible: ['IP', 'TCP', 'DATA'],
    inspectedField: {
      title: 'IPv4 Header (Added)',
      fields: [
        ['Source IP', '192.168.10.25'],
        ['Destination IP', '192.168.10.5'],
        ['Protocol / TTL', '6 (TCP) · TTL 64'],
      ],
    },
  },
  {
    step: 3,
    side: 'Sender',
    layer: 'Data Link Layer',
    pduName: 'Ethernet II Frame',
    action: 'Prepends Ethernet Header (MAC addresses) and appends 4-byte FCS CRC trailer.',
    headersVisible: ['L2', 'IP', 'TCP', 'DATA', 'FCS'],
    inspectedField: {
      title: 'Ethernet Header & FCS Trailer (Added)',
      fields: [
        ['Src MAC', '00:1A:2B:11:22:33'],
        ['Dst MAC', '00:1A:2B:44:55:66'],
        ['EtherType / FCS', '0x0800 (IPv4) · CRC32 OK'],
      ],
    },
  },
  {
    step: 4,
    side: 'Wire',
    layer: 'Physical Layer',
    pduName: 'Bit Stream (010110...)',
    action: 'Encodes the entire frame into electrical/optical signals traveling across Cat6 cable.',
    headersVisible: ['BITS'],
    inspectedField: {
      title: 'Physical Signal Representation',
      fields: [
        ['Encoding', 'PAM-5 Gigabit Ethernet'],
        ['Raw Bitstream', '10101010 10101011 00011010 ...'],
        ['Note', 'Actual link framing & protocols can vary by medium'],
      ],
    },
  },
  {
    step: 5,
    side: 'Receiver',
    layer: 'Data Link Decapsulation',
    pduName: 'IPv4 Packet Extracted',
    action: 'Receiver NIC validates FCS checksum, matches Dst MAC, and strips L2 Header + FCS.',
    headersVisible: ['IP', 'TCP', 'DATA'],
    inspectedField: {
      title: 'L2 Verification & Removal',
      fields: [
        ['FCS Check', 'Passed (0 bit errors)'],
        ['Stripped', 'Ethernet Header + FCS Trailer'],
        ['Passed Upward', 'IPv4 Packet → Layer 3'],
      ],
    },
  },
  {
    step: 6,
    side: 'Receiver',
    layer: 'Network Decapsulation',
    pduName: 'TCP Segment Extracted',
    action: 'OS verifies Destination IP matches host interface and strips the IPv4 Header.',
    headersVisible: ['TCP', 'DATA'],
    inspectedField: {
      title: 'L3 Verification & Removal',
      fields: [
        ['IP Match', '192.168.10.5 (Local Host)'],
        ['Stripped', 'IPv4 Header'],
        ['Passed Upward', 'TCP Segment (Proto 6) → Layer 4'],
      ],
    },
  },
  {
    step: 7,
    side: 'Receiver',
    layer: 'Transport & Application Delivery',
    pduName: 'Original Application Data',
    action: 'TCP delivers payload to socket listening on port 443 and strips TCP Header.',
    headersVisible: ['DATA'],
    inspectedField: {
      title: 'Final Decapsulation Complete',
      fields: [
        ['Delivered Socket', 'Port 443 (Nginx / API)'],
        ['Stripped', 'TCP Header'],
        ['Original Data', 'GET /api/metrics intact'],
      ],
    },
  },
];

const BLOCK_STYLES: Record<string, string> = {
  L2: 'border-sky-400 bg-sky-500/20 text-sky-200',
  IP: 'border-indigo-400 bg-indigo-500/20 text-indigo-200',
  TCP: 'border-cyan-400 bg-cyan-500/20 text-cyan-200',
  DATA: 'border-emerald-400 bg-emerald-500/20 text-emerald-200',
  FCS: 'border-amber-400 bg-amber-500/20 text-amber-200',
  BITS: 'border-zinc-500 bg-zinc-800 text-sky-300',
};

const BLOCK_LABELS: Record<string, string> = {
  L2: 'Ethernet Hdr',
  IP: 'IPv4 Hdr',
  TCP: 'TCP Hdr',
  DATA: 'HTTP Data',
  FCS: 'FCS Trailer',
  BITS: '01011001 11001010 00111011 10100101 (Physical Line Signals)',
};

export const Mission06EncapsulationLab: React.FC<Props> = ({ onComplete, isCompleted }) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [visitedSteps, setVisitedSteps] = useState<number[]>([0]);

  const current = STEPS[stepIdx];

  const goToStep = (next: number) => {
    const clamped = Math.max(0, Math.min(STEPS.length - 1, next));
    setStepIdx(clamped);
    setVisitedSteps((prev) => {
      const nextList = prev.includes(clamped) ? prev : [...prev, clamped];
      if (clamped === STEPS.length - 1 && nextList.length >= 6) {
        onComplete();
      }
      return nextList;
    });
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-mono text-zinc-900 dark:text-zinc-100">
              Step {stepIdx + 1} of {STEPS.length} · {current.side} · {current.layer}
            </div>
            <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">
              PDU State: {current.pduName}
            </h3>
          </div>
          {isCompleted && (
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              Lab Completed
            </span>
          )}
        </div>

        {/* Visual PDU Stack */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
          <div className="flex flex-wrap items-center justify-center gap-2 min-h-[76px]">
            {current.headersVisible.map((block, i) => (
              <div
                key={`${block}-${i}`}
                className={`rounded-lg border px-3.5 py-3 text-xs font-mono font-semibold transition-all ${BLOCK_STYLES[block]}`}
              >
                {BLOCK_LABELS[block]}
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
          {current.action}
        </p>

        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-4">
          <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
            {current.inspectedField.title}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            {current.inspectedField.fields.map(([k, v]) => (
              <div key={k} className="space-y-0.5">
                <div className="text-zinc-500">{k}</div>
                <div className="font-mono text-zinc-900 dark:text-zinc-200">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToStep(stepIdx - 1)}
              disabled={stepIdx === 0}
              className="px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 disabled:opacity-40 text-xs font-medium text-zinc-700 dark:text-zinc-200 whitespace-nowrap"
            >
              Previous Step
            </button>
            <button
              type="button"
              onClick={() => goToStep(stepIdx + 1)}
              disabled={stepIdx === STEPS.length - 1}
              className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 disabled:opacity-40 text-white dark:text-zinc-950 text-xs font-semibold whitespace-nowrap"
            >
              Next Step
            </button>
            <button
              type="button"
              onClick={() => goToStep(0)}
              className="px-3 py-2 rounded-lg text-xs text-zinc-500 hover:text-zinc-300 whitespace-nowrap"
            >
              Restart
            </button>
          </div>
          <span className="text-xs font-mono tabular-nums text-zinc-500">
            Stages Inspected: {visitedSteps.length}/{STEPS.length}
          </span>
        </div>
      </div>

      {isCompleted ? (
        <FeedbackPanel
          variant="success"
          title="Encapsulation & Decapsulation Cycle Verified"
          message="You traced the full sender-to-receiver header attachment and removal lifecycle."
        />
      ) : (
        <FeedbackPanel
          variant="info"
          title="Lab Objective"
          message="Step all the way from Sender Application Data (Step 1) through Physical Transmission and complete Receiver Decapsulation (Step 8) to unlock lab completion."
        />
      )}
    </div>
  );
};
