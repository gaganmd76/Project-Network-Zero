import React, { useState } from 'react';
import { classifyIpv4Address } from '../../utils/networkMath';
import { FeedbackPanel } from '../shared/FeedbackPanel';

interface Props {
  onComplete: () => void;
  isCompleted: boolean;
}

interface AddressSample {
  ip: string;
  device: string;
  expected: 'Private' | 'Public';
}

const SAMPLES: AddressSample[] = [
  { ip: '10.20.4.18', device: 'HQ Build Server', expected: 'Private' },
  { ip: '172.16.5.42', device: 'HR Database VM', expected: 'Private' },
  { ip: '172.32.10.5', device: 'External Partner API', expected: 'Public' },
  { ip: '192.168.88.14', device: 'Floor 2 Printer', expected: 'Private' },
  { ip: '203.0.113.14', device: 'NexaTech Gateway WAN', expected: 'Public' },
  { ip: '198.51.100.77', device: 'Cloud Package Mirror', expected: 'Public' },
];

export const Mission10PublicPrivateNatLab: React.FC<Props> = ({ onComplete, isCompleted }) => {
  const [natLog, setNatLog] = useState<Array<{ internal: string; translated: string; external: string }>>([]);
  const [selectedClient, setSelectedClient] = useState('192.168.10.25:51402');
  const [answers, setAnswers] = useState<Record<string, 'Private' | 'Public'>>({});
  const [checked, setChecked] = useState(false);

  const handleSimulateNat = () => {
    const port = 40001 + natLog.length;
    setNatLog((prev) => [
      {
        internal: selectedClient,
        translated: `203.0.113.14:${port}`,
        external: '93.184.216.34:443',
      },
      ...prev.slice(0, 3),
    ]);
  };

  const correctCount = SAMPLES.filter((s) => answers[s.ip] === s.expected).length;
  const allAnswered = SAMPLES.every((s) => Boolean(answers[s.ip]));
  const allCorrect = correctCount === SAMPLES.length && natLog.length > 0;

  const handleVerify = () => {
    setChecked(true);
    if (allCorrect) {
      onComplete();
    }
  };

  return (
    <div className="space-y-5">
      {/* NAT Gateway Simulator */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Part 1: Gateway PAT / NAT Translation Simulator
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Select an internal RFC 1918 host and send an HTTPS request through NexaTech’s NAT gateway (203.0.113.14).
            </p>
          </div>
          {isCompleted && (
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              Lab Completed
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Internal private host"
            value={selectedClient}
            onChange={(e) => setSelectedClient(e.target.value)}
            className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-mono text-zinc-900 dark:text-zinc-100"
          >
            <option value="192.168.10.25:51402">Laptop-A (192.168.10.25:51402)</option>
            <option value="10.20.4.18:52910">Build-Srv (10.20.4.18:52910)</option>
            <option value="172.16.5.42:53011">HR-Client (172.16.5.42:53011)</option>
          </select>
          <button
            type="button"
            onClick={handleSimulateNat}
            className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold whitespace-nowrap"
          >
            Translate Outbound Session via NAT
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-50 dark:bg-zinc-900 text-zinc-500">
              <tr>
                <th className="px-3 py-2 font-medium">Inside Local (Private)</th>
                <th className="px-3 py-2 font-medium">Inside Global (Public NAT)</th>
                <th className="px-3 py-2 font-medium">Destination (Public Internet)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 font-mono">
              {natLog.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-3 py-3 text-center font-sans text-zinc-500">
                    Click &ldquo;Translate Outbound Session via NAT&rdquo; to inspect active PAT table mappings.
                  </td>
                </tr>
              ) : (
                natLog.map((entry, idx) => (
                  <tr key={idx} className="text-zinc-700 dark:text-zinc-200">
                    <td className="px-3 py-2 text-emerald-600 dark:text-emerald-400">{entry.internal}</td>
                    <td className="px-3 py-2 text-zinc-900 dark:text-zinc-100">{entry.translated}</td>
                    <td className="px-3 py-2">{entry.external}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Classification Challenge */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Part 2: RFC 1918 Private vs. Public Address Audit
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Classify each address carefully—watch out for boundary addresses near 172.16.0.0/12.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SAMPLES.map((s) => {
            const picked = answers[s.ip];
            const info = classifyIpv4Address(s.ip);
            const isRight = picked === s.expected;
            return (
              <div
                key={s.ip}
                className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {s.ip}
                    </div>
                    <div className="text-xs text-zinc-500">{s.device}</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {(['Private', 'Public'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [s.ip]: opt }));
                          setChecked(false);
                        }}
                        className={`px-3 py-1.5 rounded-md border text-xs font-medium transition-colors whitespace-nowrap ${
                          picked === opt
                            ? 'border-zinc-900 bg-zinc-100 text-zinc-900 dark:border-zinc-100 dark:bg-zinc-800 dark:text-zinc-100'
                            : 'border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                {checked && picked && (
                  <div className={`text-[11px] ${isRight ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
                    {isRight ? 'Correct: ' : 'Incorrect: '}
                    {info.detail}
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
                ? 'NAT & RFC 1918 Audit Passed'
                : natLog.length === 0
                ? 'Simulate a NAT Translation in Part 1'
                : `${correctCount}/${SAMPLES.length} Addresses Classified Correctly`
            }
            message={
              allCorrect
                ? 'You verified gateway PAT behavior and separated all RFC 1918 private blocks from public addresses.'
                : natLog.length === 0
                ? 'Run at least one outbound NAT session in Part 1 and verify all 6 addresses in Part 2.'
                : 'Inspect the RFC 1918 range notes above (especially 172.16.0.0 – 172.31.255.255) and retry.'
            }
          />
        )}

        <button
          type="button"
          onClick={handleVerify}
          disabled={!allAnswered}
          className="px-5 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 disabled:opacity-45 disabled:cursor-not-allowed text-white dark:text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap"
        >
          Verify Classification & NAT Audit
        </button>
      </div>
    </div>
  );
};
