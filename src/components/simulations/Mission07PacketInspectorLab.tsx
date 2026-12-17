import React, { useState } from 'react';
import { FeedbackPanel } from '../shared/FeedbackPanel';

interface Props {
  onComplete: () => void;
  isCompleted: boolean;
}

interface CapturedFrame {
  id: number;
  time: string;
  srcMac: string;
  dstMac: string;
  etherType: string;
  srcIp: string;
  dstIp: string;
  ipProto: string;
  l4Type: 'TCP Segment' | 'UDP Datagram' | 'ARP Frame (No L4)';
  srcPort: string;
  dstPort: string;
  summary: string;
  detailNote: string;
}

const CAPTURE_LOG: CapturedFrame[] = [
  {
    id: 101,
    time: '0.000412',
    srcMac: '00:1A:2B:10:00:01',
    dstMac: '00:1A:2B:99:00:53',
    etherType: '0x0800 (IPv4)',
    srcIp: '192.168.10.21',
    dstIp: '192.168.10.53',
    ipProto: '17 (UDP)',
    l4Type: 'UDP Datagram',
    srcPort: '55102',
    dstPort: '53 (DNS)',
    summary: 'DNS Standard Query A build.nexatech.local',
    detailNote: '8-byte UDP header inside IPv4 packet (Proto 17) inside Ethernet II frame.',
  },
  {
    id: 102,
    time: '0.001890',
    srcMac: '00:1A:2B:10:00:02',
    dstMac: '00:1A:2B:99:00:80',
    etherType: '0x0800 (IPv4)',
    srcIp: '192.168.10.22',
    dstIp: '192.168.10.10',
    ipProto: '6 (TCP)',
    l4Type: 'TCP Segment',
    srcPort: '49820',
    dstPort: '443 (HTTPS)',
    summary: 'TCP [SYN] Seq=0 Win=64240 MSS=1460',
    detailNote: '24-byte TCP header initiating 3-way handshake inside IPv4 packet (Proto 6).',
  },
  {
    id: 103,
    time: '0.004120',
    srcMac: '00:1A:2B:10:00:03',
    dstMac: 'FF:FF:FF:FF:FF:FF',
    etherType: '0x0806 (ARP)',
    srcIp: '192.168.10.23',
    dstIp: '192.168.10.1',
    ipProto: 'N/A (Layer 2)',
    l4Type: 'ARP Frame (No L4)',
    srcPort: '—',
    dstPort: '—',
    summary: 'ARP Request: Who has 192.168.10.1? Tell 192.168.10.23',
    detailNote: 'Pure Layer 2 Ethernet broadcast frame (EtherType 0x0806); carries no IP packet or TCP/UDP payload.',
  },
  {
    id: 104,
    time: '0.009215',
    srcMac: '00:1A:2B:10:00:04',
    dstMac: '00:1A:2B:99:00:22',
    etherType: '0x0800 (IPv4)',
    srcIp: '192.168.10.24',
    dstIp: '192.168.10.12',
    ipProto: '6 (TCP)',
    l4Type: 'TCP Segment',
    srcPort: '60112',
    dstPort: '22 (SSH)',
    summary: 'TCP [PSH, ACK] Encrypted SSH Payload (112 bytes)',
    detailNote: 'Reliable stateful SSH session carried by TCP Segment (Proto 6).',
  },
];

export const Mission07PacketInspectorLab: React.FC<Props> = ({ onComplete, isCompleted }) => {
  const [selectedId, setSelectedId] = useState<number>(101);
  const [q1, setQ1] = useState('');
  const [q2, setQ2] = useState('');
  const [q3, setQ3] = useState('');
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    title: string;
    message: string;
  } | null>(null);

  const selected = CAPTURE_LOG.find((f) => f.id === selectedId)!;

  const handleCheckChallenge = () => {
    if (!q1 || !q2 || !q3) {
      setFeedback({
        ok: false,
        title: 'Incomplete Capture Audit',
        message: 'Answer all three inspection questions using the capture table above.',
      });
      return;
    }

    const errors: string[] = [];
    if (q1 !== '101') {
      errors.push('Question 1: Check which frame uses IP Protocol 17 (UDP) on port 53.');
    }
    if (q2 !== '0x0806') {
      errors.push('Question 2: Click Frame #103 and inspect its EtherType field.');
    }
    if (q3 !== '192.168.10.12:22') {
      errors.push('Question 3: Inspect Frame #104’s Destination IP and Destination Port.');
    }

    if (errors.length > 0) {
      setFeedback({
        ok: false,
        title: 'Inspection Mismatch',
        message: errors.join(' '),
      });
      return;
    }

    setFeedback({
      ok: true,
      title: 'Wire Capture Audit Passed',
      message: 'You accurately isolated Ethernet frames, IPv4 protocols, UDP datagrams, and TCP segments.',
    });
    onComplete();
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
        <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            NexaTech Live Wire Capture Log
          </h3>
          {isCompleted && (
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              Lab Completed
            </span>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-50 dark:bg-zinc-900/80 text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-3 py-2.5 font-medium">Frame</th>
                <th className="px-3 py-2.5 font-medium">Time (s)</th>
                <th className="px-3 py-2.5 font-medium">Source IP</th>
                <th className="px-3 py-2.5 font-medium">Destination IP</th>
                <th className="px-3 py-2.5 font-medium">PDU Type</th>
                <th className="px-3 py-2.5 font-medium">Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {CAPTURE_LOG.map((row) => {
                const active = row.id === selectedId;
                return (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedId(row.id)}
                    className={`cursor-pointer transition-colors ${
                      active
                        ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-medium'
                        : 'hover:bg-zinc-50 dark:hover:bg-zinc-900/50 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    <td className="px-3 py-2.5 font-mono font-semibold tabular-nums">#{row.id}</td>
                    <td className="px-3 py-2.5 font-mono tabular-nums">{row.time}</td>
                    <td className="px-3 py-2.5 font-mono">{row.srcIp}</td>
                    <td className="px-3 py-2.5 font-mono">{row.dstIp}</td>
                    <td className="px-3 py-2.5 font-mono text-zinc-900 dark:text-zinc-100">{row.l4Type}</td>
                    <td className="px-3 py-2.5">{row.summary}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Header Inspector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2 text-xs">
          <div className="font-semibold text-zinc-900 dark:text-zinc-100">Layer 2 · Ethernet II Frame</div>
          <div><span className="text-zinc-500">Src MAC:</span> <span className="font-mono">{selected.srcMac}</span></div>
          <div><span className="text-zinc-500">Dst MAC:</span> <span className="font-mono">{selected.dstMac}</span></div>
          <div><span className="text-zinc-500">EtherType:</span> <span className="font-mono">{selected.etherType}</span></div>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2 text-xs">
          <div className="font-semibold text-indigo-600 dark:text-indigo-400">Layer 3 · IPv4 Packet</div>
          <div><span className="text-zinc-500">Src IP:</span> <span className="font-mono">{selected.srcIp}</span></div>
          <div><span className="text-zinc-500">Dst IP:</span> <span className="font-mono">{selected.dstIp}</span></div>
          <div><span className="text-zinc-500">Protocol:</span> <span className="font-mono">{selected.ipProto}</span></div>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2 text-xs">
          <div className="font-semibold text-emerald-600 dark:text-emerald-400">Layer 4 · {selected.l4Type}</div>
          <div><span className="text-zinc-500">Src Port:</span> <span className="font-mono">{selected.srcPort}</span></div>
          <div><span className="text-zinc-500">Dst Port:</span> <span className="font-mono">{selected.dstPort}</span></div>
          <p className="text-zinc-500 pt-1 leading-relaxed">{selected.detailNote}</p>
        </div>
      </div>

      {/* Inspection Challenge */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
        <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Packet Identification Challenge
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="space-y-1.5">
            <label htmlFor="m07-q1" className="block font-medium text-zinc-700 dark:text-zinc-300">
              1. Which captured frame carries a UDP Datagram?
            </label>
            <select
              id="m07-q1"
              value={q1}
              onChange={(e) => setQ1(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-zinc-900 dark:text-zinc-100"
            >
              <option value="">Select frame...</option>
              <option value="101">Frame #101</option>
              <option value="102">Frame #102</option>
              <option value="103">Frame #103</option>
              <option value="104">Frame #104</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="m07-q2" className="block font-medium text-zinc-700 dark:text-zinc-300">
              2. What EtherType identifies the ARP broadcast in #103?
            </label>
            <select
              id="m07-q2"
              value={q2}
              onChange={(e) => setQ2(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-zinc-900 dark:text-zinc-100"
            >
              <option value="">Select EtherType...</option>
              <option value="0x0800">0x0800</option>
              <option value="0x0806">0x0806</option>
              <option value="0x86DD">0x86DD</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="m07-q3" className="block font-medium text-zinc-700 dark:text-zinc-300">
              3. What Destination IP:Port receives the SSH TCP Segment (#104)?
            </label>
            <select
              id="m07-q3"
              value={q3}
              onChange={(e) => setQ3(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-zinc-900 dark:text-zinc-100"
            >
              <option value="">Select target...</option>
              <option value="192.168.10.10:443">192.168.10.10:443</option>
              <option value="192.168.10.12:22">192.168.10.12:22</option>
              <option value="192.168.10.53:53">192.168.10.53:53</option>
            </select>
          </div>
        </div>

        {feedback && (
          <FeedbackPanel
            variant={feedback.ok ? 'success' : 'warning'}
            title={feedback.title}
            message={feedback.message}
          />
        )}

        <button
          type="button"
          onClick={handleCheckChallenge}
          className="px-5 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap"
        >
          Verify Packet Audit
        </button>
      </div>
    </div>
  );
};
