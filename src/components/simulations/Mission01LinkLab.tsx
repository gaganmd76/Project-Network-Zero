import React, { useState } from 'react';
import { NetworkCanvas, NetworkConnection, NetworkNode } from '../shared/NetworkSvgPrimitives';
import { FeedbackPanel } from '../shared/FeedbackPanel';

interface Props {
  onComplete: () => void;
  isCompleted: boolean;
}

type MediumType = 'none' | 'cat6' | 'fiber';
type ProtocolType = 'tcpip' | 'raw_unmatched';
type ArchMode = 'p2p' | 'client-server';

export const Mission01LinkLab: React.FC<Props> = ({ onComplete, isCompleted }) => {
  const [archMode, setArchMode] = useState<ArchMode>('p2p');
  const [medium, setMedium] = useState<MediumType>('none');
  const [protoA, setProtoA] = useState<ProtocolType>('tcpip');
  const [protoB, setProtoB] = useState<ProtocolType>('raw_unmatched');
  const [messageText, setMessageText] = useState('GET /schematics/v1.cad');
  const [testCount, setTestCount] = useState(0);
  const [lastResult, setLastResult] = useState<{
    ok: boolean;
    title: string;
    message: string;
    detail: string;
  } | null>(null);

  const linkReady = medium !== 'none' && protoA === protoB && protoA === 'tcpip';

  const handleSendTest = () => {
    setTestCount((c) => c + 1);
    if (!messageText.trim()) {
      setLastResult({
        ok: false,
        title: 'Empty Message Payload',
        message: 'Enter a test payload before initiating transmission.',
        detail: 'Data communication requires a defined message payload alongside sender, receiver, medium, and protocol.',
      });
      return;
    }
    if (medium === 'none') {
      setLastResult({
        ok: false,
        title: 'Transmission Failed — Missing Medium',
        message: 'No physical transmission medium connects Workstation A and the destination node.',
        detail: 'Select Cat6 Copper Ethernet or Optical Fiber to establish a physical bit pathway.',
      });
      return;
    }
    if (protoA !== protoB) {
      setLastResult({
        ok: false,
        title: 'Transmission Failed — Protocol Mismatch',
        message: 'Bits arrived over the cable, but the receiver rejected them because Node A uses TCP/IP while Node B expects an incompatible framing format.',
        detail: 'Align both endpoints to TCP/IP so syntax, semantics, and timing rules match.',
      });
      return;
    }
    if (protoA !== 'tcpip') {
      setLastResult({
        ok: false,
        title: 'Transmission Failed — Unsupported Unstructured Format',
        message: 'Both nodes lack standard TCP/IP framing, so reliable session delivery cannot be verified.',
        detail: 'Switch both nodes to TCP/IP.',
      });
      return;
    }

    const bandwidth = medium === 'fiber' ? '10 Gbps' : '1 Gbps';
    const throughput = medium === 'fiber' ? '9.4 Gbps' : '940 Mbps';
    const latency = medium === 'fiber' ? '0.18 ms' : '0.45 ms';
    setLastResult({
      ok: true,
      title: 'Message Delivered Successfully',
      message: `"${messageText}" delivered from Workstation A to ${
        archMode === 'client-server' ? 'NexaTech Build Server' : 'Workstation B'
      } over ${medium === 'fiber' ? 'Optical Fiber' : 'Cat6 Twisted Pair'}.`,
      detail: `Rated Bandwidth: ${bandwidth} · Measured Throughput: ${throughput} · Round-Trip Latency: ${latency}`,
    });
    onComplete();
  };

  const handleReset = () => {
    setArchMode('p2p');
    setMedium('none');
    setProtoA('tcpip');
    setProtoB('raw_unmatched');
    setMessageText('GET /schematics/v1.cad');
    setLastResult(null);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-3">
          <NetworkCanvas
            width={680}
            height={280}
            ariaLabel="Point-to-point communication link diagram between two NexaTech nodes"
          >
            {medium !== 'none' && (
              <NetworkConnection
                x1={165}
                y1={140}
                x2={515}
                y2={140}
                label={medium === 'fiber' ? 'Fiber · 10 Gbps' : 'Cat6 · 1 Gbps'}
                status={linkReady && lastResult?.ok ? 'animated' : 'active'}
              />
            )}
            <NetworkNode
              node={{
                id: 'node-a',
                label: 'Workstation A',
                sublabel: protoA === 'tcpip' ? 'TCP/IP Ready' : 'Legacy Raw',
                type: 'pc',
                x: 130,
                y: 140,
                status: protoA === 'tcpip' ? 'healthy' : 'warning',
              }}
            />
            <NetworkNode
              node={{
                id: 'node-b',
                label: archMode === 'client-server' ? 'Build Server' : 'Workstation B',
                sublabel: protoB === 'tcpip' ? 'TCP/IP Ready' : 'Legacy Raw',
                type: archMode === 'client-server' ? 'server' : 'pc',
                x: 550,
                y: 140,
                status: protoB === 'tcpip' ? 'healthy' : 'warning',
              }}
            />
            <text x="340" y="42" textAnchor="middle" className="fill-zinc-400 text-xs">
              {archMode === 'client-server'
                ? 'Architecture: Client-Server Request'
                : 'Architecture: Peer-to-Peer Direct Link'}
            </text>
            {medium === 'none' && (
              <text x="340" y="145" textAnchor="middle" className="fill-rose-400 font-mono text-xs">
                No Transmission Medium Connected
              </text>
            )}
          </NetworkCanvas>

          {lastResult ? (
            <FeedbackPanel
              variant={lastResult.ok ? 'success' : 'error'}
              title={lastResult.title}
              message={lastResult.message}
              detail={lastResult.detail}
            />
          ) : (
            <FeedbackPanel
              variant="info"
              title="Lab Objective"
              message="Connect both endpoints using a valid physical medium, align their communication protocol to TCP/IP, and transmit a verified test message."
              detail={testCount > 0 ? `Tests run: ${testCount}` : undefined}
            />
          )}
        </div>

        <div className="lg:col-span-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Link & Protocol Controls
            </h3>
            {isCompleted && (
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                Lab Completed
              </span>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
              Network Architecture Role
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setArchMode('p2p')}
                className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                  archMode === 'p2p'
                    ? 'border-zinc-900 bg-zinc-100 text-zinc-900 dark:border-zinc-100 dark:bg-zinc-800 dark:text-zinc-100'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Peer-to-Peer
              </button>
              <button
                type="button"
                onClick={() => setArchMode('client-server')}
                className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                  archMode === 'client-server'
                    ? 'border-zinc-900 bg-zinc-100 text-zinc-900 dark:border-zinc-100 dark:bg-zinc-800 dark:text-zinc-100'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Client-Server
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
              Transmission Medium
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'none', label: 'Unwired' },
                { id: 'cat6', label: 'Cat6 Copper' },
                { id: 'fiber', label: 'Fiber Optic' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMedium(m.id as MediumType)}
                  className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                    medium === m.id
                      ? 'border-zinc-900 bg-zinc-100 text-zinc-900 dark:border-zinc-100 dark:bg-zinc-800 dark:text-zinc-100'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="m01-proto-a" className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                Sender Protocol
              </label>
              <select
                id="m01-proto-a"
                value={protoA}
                onChange={(e) => setProtoA(e.target.value as ProtocolType)}
                className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
              >
                <option value="tcpip">TCP/IP Standard</option>
                <option value="raw_unmatched">Legacy Unframed</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="m01-proto-b" className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                Receiver Protocol
              </label>
              <select
                id="m01-proto-b"
                value={protoB}
                onChange={(e) => setProtoB(e.target.value as ProtocolType)}
                className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
              >
                <option value="tcpip">TCP/IP Standard</option>
                <option value="raw_unmatched">Legacy Unframed</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="m01-payload" className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
              Test Message Payload
            </label>
            <input
              id="m01-payload"
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-mono text-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={handleSendTest}
              className="flex-1 px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              Send Test Message
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-medium transition-colors whitespace-nowrap"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
