import React, { useState } from 'react';
import { FeedbackPanel } from '../shared/FeedbackPanel';

interface Props {
  onComplete: () => void;
  isCompleted: boolean;
}

interface OsiLayerSpec {
  num: number;
  name: string;
  pdu: string;
  tcpipLayer: 'Application' | 'Transport' | 'Internet' | 'Network Access';
  functionSummary: string;
  protocols: string;
  addressing: string;
}

const OSI_LAYERS: OsiLayerSpec[] = [
  {
    num: 7,
    name: 'Application',
    pdu: 'Data',
    tcpipLayer: 'Application',
    functionSummary: 'Provides network services directly to user applications and APIs.',
    protocols: 'HTTP/HTTPS, DNS, SMTP, SSH, DHCP',
    addressing: 'Domain names, URIs, application identifiers',
  },
  {
    num: 6,
    name: 'Presentation',
    pdu: 'Data',
    tcpipLayer: 'Application',
    functionSummary: 'Handles data syntax translation, character encoding, compression, and TLS formatting.',
    protocols: 'TLS/SSL formatting, JSON, UTF-8, JPEG',
    addressing: 'Format & cipher negotiation metadata',
  },
  {
    num: 5,
    name: 'Session',
    pdu: 'Data',
    tcpipLayer: 'Application',
    functionSummary: 'Establishes, synchronizes, and terminates communication dialogs between endpoints.',
    protocols: 'RPC, NetBIOS, SIP session control',
    addressing: 'Session tokens / dialog identifiers',
  },
  {
    num: 4,
    name: 'Transport',
    pdu: 'Segment (TCP) / Datagram (UDP)',
    tcpipLayer: 'Transport',
    functionSummary: 'Provides process-to-process multiplexing, segmentation, and optional reliability/flow control.',
    protocols: 'TCP, UDP, QUIC',
    addressing: '16-bit Source & Destination Port numbers (e.g., 443, 53)',
  },
  {
    num: 3,
    name: 'Network',
    pdu: 'Packet',
    tcpipLayer: 'Internet',
    functionSummary: 'Determines logical end-to-end addressing and best-path routing across multiple networks.',
    protocols: 'IPv4, IPv6, ICMP, OSPF',
    addressing: '32-bit IPv4 or 128-bit IPv6 logical addresses',
  },
  {
    num: 2,
    name: 'Data Link',
    pdu: 'Frame',
    tcpipLayer: 'Network Access',
    functionSummary: 'Packages bits into frames for node-to-node delivery on the local link with error detection.',
    protocols: 'Ethernet (IEEE 802.3), Wi-Fi (IEEE 802.11), ARP',
    addressing: '48-bit physical MAC addresses (e.g., 00:1A:2B:3C:4D:5E)',
  },
  {
    num: 1,
    name: 'Physical',
    pdu: 'Bits',
    tcpipLayer: 'Network Access',
    functionSummary: 'Transmits raw binary bit streams as electrical voltages, optical pulses, or radio waves.',
    protocols: '1000BASE-T, SFP+ Fiber, RF 5 GHz',
    addressing: 'Physical port / medium signaling (no software address)',
  },
];

export const Mission05ModelsLab: React.FC<Props> = ({ onComplete, isCompleted }) => {
  const [selectedLayerNum, setSelectedLayerNum] = useState<number>(7);
  const [traceStep, setTraceStep] = useState<number | null>(null);
  const [inspectedLayers, setInspectedLayers] = useState<number[]>([7]);
  const [mappingAnswers, setMappingAnswers] = useState<Record<number, string>>({});
  const [mappingFeedback, setMappingFeedback] = useState<{
    ok: boolean;
    title: string;
    message: string;
  } | null>(null);

  const selectedLayer = OSI_LAYERS.find((l) => l.num === selectedLayerNum)!;

  const handleSelectLayer = (num: number) => {
    setSelectedLayerNum(num);
    setInspectedLayers((prev) => (prev.includes(num) ? prev : [...prev, num]));
  };

  const handleTraceMessage = () => {
    setTraceStep(7);
    const allNums = [7, 6, 5, 4, 3, 2, 1];
    setInspectedLayers(allNums);
    let current = 7;
    const timer = window.setInterval(() => {
      current -= 1;
      if (current < 1) {
        window.clearInterval(timer);
        setTraceStep(1);
        setSelectedLayerNum(1);
      } else {
        setTraceStep(current);
        setSelectedLayerNum(current);
      }
    }, 320);
  };

  const handleVerifyMapping = () => {
    const allAnswered = OSI_LAYERS.every((l) => Boolean(mappingAnswers[l.num]));
    if (!allAnswered) {
      setMappingFeedback({
        ok: false,
        title: 'Incomplete Layer Mapping',
        message: 'Assign a TCP/IP layer to all 7 OSI layers on the right before verifying.',
      });
      return;
    }

    const wrong = OSI_LAYERS.filter((l) => mappingAnswers[l.num] !== l.tcpipLayer);
    if (wrong.length > 0) {
      setMappingFeedback({
        ok: false,
        title: `${wrong.length} Mapping Mismatch${wrong.length > 1 ? 'es' : ''}`,
        message: `Check OSI Layer ${wrong[0].num} (${wrong[0].name}). Remember: OSI L5–L7 consolidate into TCP/IP Application, and OSI L1–L2 consolidate into TCP/IP Network Access.`,
      });
      return;
    }

    setMappingFeedback({
      ok: true,
      title: 'OSI-to-TCP/IP Mapping & Stack Trace Verified',
      message: 'Every OSI layer maps cleanly to its corresponding TCP/IP layer.',
    });
    onComplete();
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Interactive Protocol Stack Explorer
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Click any OSI layer to inspect its PDU, protocols, and TCP/IP mapping.
              </p>
            </div>
            <button
              type="button"
              onClick={handleTraceMessage}
              className="px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              Simulate HTTPS Request
            </button>
          </div>

          <div className="space-y-1.5">
            {OSI_LAYERS.map((layer) => {
              const isSelected = selectedLayerNum === layer.num;
              const isTracing = traceStep === layer.num;
              return (
                <div
                  key={layer.num}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border px-3 py-2.5 transition-colors ${
                    isSelected
                      ? 'border-sky-500 bg-sky-500/12'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectLayer(layer.num)}
                    className="flex items-center gap-3 text-left flex-1 min-w-0"
                  >
                    <span className="font-mono text-xs font-bold text-sky-600 dark:text-sky-400 w-7 shrink-0">
                      L{layer.num}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                        <span>{layer.name}</span>
                        {isTracing && (
                          <span className="text-[11px] font-mono text-emerald-500">
                            · Active PDU
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 truncate">
                        PDU: {layer.pdu}
                      </div>
                    </div>
                  </button>

                  <select
                    aria-label={`Map OSI Layer ${layer.num} ${layer.name} to TCP/IP`}
                    value={mappingAnswers[layer.num] ?? ''}
                    onChange={(e) => {
                      setMappingAnswers((prev) => ({ ...prev, [layer.num]: e.target.value }));
                      setMappingFeedback(null);
                    }}
                    className="rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-200 sm:w-44 shrink-0"
                  >
                    <option value="">Map to TCP/IP...</option>
                    <option value="Application">TCP/IP: Application</option>
                    <option value="Transport">TCP/IP: Transport</option>
                    <option value="Internet">TCP/IP: Internet</option>
                    <option value="Network Access">TCP/IP: Network Access</option>
                  </select>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-mono text-sky-600 dark:text-sky-400">
                OSI Layer {selectedLayer.num} · Inspected {inspectedLayers.length}/7
              </div>
              {isCompleted && (
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  Lab Completed
                </span>
              )}
            </div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {selectedLayer.name} Layer
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {selectedLayer.functionSummary}
            </p>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs">
              <div>
                <span className="font-semibold text-slate-700 dark:text-slate-200">Data Unit (PDU): </span>
                <span className="font-mono text-cyan-600 dark:text-cyan-300">{selectedLayer.pdu}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-700 dark:text-slate-200">Example Protocols: </span>
                <span className="text-slate-600 dark:text-slate-300">{selectedLayer.protocols}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-700 dark:text-slate-200">Addressing Info: </span>
                <span className="font-mono text-slate-600 dark:text-slate-300">{selectedLayer.addressing}</span>
              </div>
            </div>
          </div>

          {mappingFeedback && (
            <FeedbackPanel
              variant={mappingFeedback.ok ? 'success' : 'warning'}
              title={mappingFeedback.title}
              message={mappingFeedback.message}
            />
          )}

          <button
            type="button"
            onClick={handleVerifyMapping}
            className="w-full px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            Verify OSI-to-TCP/IP Mapping
          </button>
        </div>
      </div>
    </div>
  );
};
