import React, { useState } from 'react';
import { NetworkCanvas, NetworkConnection, NetworkNode } from '../shared/NetworkSvgPrimitives';
import { FeedbackPanel } from '../shared/FeedbackPanel';

interface Props {
  onComplete: () => void;
  isCompleted: boolean;
}

interface HostDevice {
  id: string;
  label: string;
  port: string;
  mac: string;
  x: number;
  y: number;
  type: 'pc' | 'server';
}

const HOSTS: HostDevice[] = [
  { id: 'pc-a', label: 'PC-A', port: 'Fa0/1', mac: '00:1A:2B:00:00:01', x: 140, y: 75, type: 'pc' },
  { id: 'pc-b', label: 'PC-B', port: 'Fa0/2', mac: '00:1A:2B:00:00:02', x: 600, y: 75, type: 'pc' },
  { id: 'pc-c', label: 'PC-C', port: 'Fa0/3', mac: '00:1A:2B:00:00:03', x: 140, y: 265, type: 'pc' },
  { id: 'srv-1', label: 'File-Srv', port: 'Fa0/4', mac: '00:1A:2B:00:00:04', x: 600, y: 265, type: 'server' },
];

export const Mission08MacTableLab: React.FC<Props> = ({ onComplete, isCompleted }) => {
  const [camTable, setCamTable] = useState<Record<string, string>>({});
  const [sourceId, setSourceId] = useState<string>('pc-a');
  const [destOption, setDestOption] = useState<string>('srv-1');
  const [activePorts, setActivePorts] = useState<string[]>([]);
  const [eventLog, setEventLog] = useState<string>(
    'Switch SW-01 booted with an empty CAM table. Send a frame to observe Source MAC learning and forwarding.'
  );
  const [observedModes, setObservedModes] = useState<{
    flood: boolean;
    unicast: boolean;
    broadcast: boolean;
  }>({ flood: false, unicast: false, broadcast: false });

  const handleSendFrame = () => {
    const src = HOSTS.find((h) => h.id === sourceId)!;
    const updatedCam = { ...camTable, [src.mac]: src.port };

    if (destOption === 'broadcast') {
      const flooded = HOSTS.filter((h) => h.id !== src.id).map((h) => h.id);
      setActivePorts(flooded);
      setCamTable(updatedCam);
      setObservedModes((m) => {
        const next = { ...m, broadcast: true };
        if (next.flood && next.unicast && next.broadcast) onComplete();
        return next;
      });
      setEventLog(
        `Learned ${src.mac} on ${src.port}. Destination is FF:FF:FF:FF:FF:FF (Broadcast), so SW-01 flooded the frame to all other ports (${flooded.length} devices).`
      );
      return;
    }

    if (destOption === src.id) {
      setEventLog('Choose a destination device different from the sender.');
      return;
    }

    const dst = HOSTS.find((h) => h.id === destOption)!;
    const knownOutPort = updatedCam[dst.mac];

    if (knownOutPort) {
      setActivePorts([dst.id]);
      setCamTable(updatedCam);
      setObservedModes((m) => {
        const next = { ...m, unicast: true };
        if (next.flood && next.unicast && next.broadcast) onComplete();
        return next;
      });
      setEventLog(
        `CAM Hit! Learned/refreshed ${src.mac} → ${src.port}. Destination ${dst.mac} found on ${knownOutPort}; forwarded privately ONLY to ${dst.label}!`
      );
    } else {
      const flooded = HOSTS.filter((h) => h.id !== src.id).map((h) => h.id);
      setActivePorts(flooded);
      setCamTable(updatedCam);
      setObservedModes((m) => {
        const next = { ...m, flood: true };
        if (next.flood && next.unicast && next.broadcast) onComplete();
        return next;
      });
      setEventLog(
        `Unknown Unicast! Learned ${src.mac} → ${src.port}, but ${dst.mac} is not yet in CAM table—flooded out all other ports. Now send a reply FROM ${dst.label} TO ${src.label} to see direct unicast!`
      );
    }
  };

  const handleClearCam = () => {
    setCamTable({});
    setActivePorts([]);
    setEventLog('Cleared SW-01 MAC address table.');
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-3">
          <NetworkCanvas width={740} height={335} ariaLabel="Switch MAC learning and frame forwarding topology">
            {HOSTS.map((h) => {
              const isInvolved = h.id === sourceId || activePorts.includes(h.id);
              return (
                <NetworkConnection
                  key={h.id}
                  x1={h.x}
                  y1={h.y}
                  x2={370}
                  y2={170}
                  label={h.port}
                  status={isInvolved && activePorts.length > 0 ? 'animated' : 'idle'}
                />
              );
            })}
            <NetworkNode
              node={{ id: 'sw1', label: 'Switch SW-01', sublabel: `${Object.keys(camTable).length}/4 MACs`, type: 'switch', x: 370, y: 170, status: 'healthy' }}
            />
            {HOSTS.map((h) => (
              <NetworkNode
                key={h.id}
                node={{
                  id: h.id,
                  label: h.label,
                  sublabel: h.mac.slice(9),
                  type: h.type,
                  x: h.x,
                  y: h.y,
                  status: activePorts.includes(h.id) ? 'healthy' : undefined,
                }}
                selected={sourceId === h.id}
                onClick={() => setSourceId(h.id)}
              />
            ))}
          </NetworkCanvas>

          <FeedbackPanel
            variant={isCompleted ? 'success' : 'info'}
            title="Switch Forwarding Trace"
            message={eventLog}
            detail={`Lab Checklist — Unknown Unicast Flood: ${observedModes.flood ? 'Done' : 'Pending'} · Known Unicast Delivery: ${observedModes.unicast ? 'Done' : 'Pending'} · Broadcast (FF:FF:FF:FF:FF:FF): ${observedModes.broadcast ? 'Done' : 'Pending'}`}
          />
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Frame Generator
              </h3>
              {isCompleted && (
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  Lab Completed
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label htmlFor="m08-src" className="block font-medium text-zinc-500">Sender Host</label>
                <select
                  id="m08-src"
                  value={sourceId}
                  onChange={(e) => setSourceId(e.target.value)}
                  className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-2 text-zinc-900 dark:text-zinc-100"
                >
                  {HOSTS.map((h) => (
                    <option key={h.id} value={h.id}>{h.label} ({h.port})</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label htmlFor="m08-dst" className="block font-medium text-zinc-500">Destination MAC</label>
                <select
                  id="m08-dst"
                  value={destOption}
                  onChange={(e) => setDestOption(e.target.value)}
                  className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-2 text-zinc-900 dark:text-zinc-100"
                >
                  {HOSTS.map((h) => (
                    <option key={h.id} value={h.id}>{h.label} (Unicast)</option>
                  ))}
                  <option value="broadcast">FF:FF:FF:FF:FF:FF (Broadcast)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSendFrame}
                className="flex-1 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold whitespace-nowrap"
              >
                Transmit Ethernet Frame
              </button>
              <button
                type="button"
                onClick={handleClearCam}
                className="px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-300 whitespace-nowrap"
              >
                Clear CAM
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              SW-01 Dynamic MAC (CAM) Table
            </div>
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-50 dark:bg-zinc-900/70 text-zinc-500">
                <tr>
                  <th className="px-3 py-2 font-medium">Learned MAC Address</th>
                  <th className="px-3 py-2 font-medium">Port</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 font-mono">
                {Object.keys(camTable).length === 0 ? (
                  <tr>
                    <td colSpan={2} className="px-3 py-4 text-center font-sans text-zinc-500">
                      Table is empty. Send a frame to populate entries.
                    </td>
                  </tr>
                ) : (
                  Object.entries(camTable).map(([mac, port]) => (
                    <tr key={mac} className="text-zinc-700 dark:text-zinc-200">
                      <td className="px-3 py-2">{mac}</td>
                      <td className="px-3 py-2 text-zinc-900 dark:text-zinc-100">{port}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
