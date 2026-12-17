import React, { useState } from 'react';
import { NetworkCanvas, NetworkConnection, NetworkNode, NodeDeviceType } from '../shared/NetworkSvgPrimitives';
import { FeedbackPanel } from '../shared/FeedbackPanel';

interface Props {
  onComplete: () => void;
  isCompleted: boolean;
}

type HardwareChoice = 'hub' | 'switch' | 'router' | 'modem' | 'ap';

interface SlotConfig {
  id: 'demarc' | 'edge' | 'core' | 'wireless';
  label: string;
  roleDescription: string;
  x: number;
  y: number;
  expected: HardwareChoice;
}

const SLOTS: SlotConfig[] = [
  {
    id: 'demarc',
    label: 'ISP Wall Demarcation',
    roleDescription: 'Modulates/demodulates coaxial ISP carrier line into local Ethernet handoff.',
    x: 150,
    y: 150,
    expected: 'modem',
  },
  {
    id: 'edge',
    label: 'WAN-to-LAN Gateway',
    roleDescription: 'Routes packets between NexaTech LAN and ISP WAN at Layer 3; blocks broadcasts.',
    x: 310,
    y: 150,
    expected: 'router',
  },
  {
    id: 'core',
    label: 'Floor Distribution Closet',
    roleDescription: 'Forwards Layer 2 Ethernet frames via MAC table with dedicated per-port collision domains.',
    x: 470,
    y: 150,
    expected: 'switch',
  },
  {
    id: 'wireless',
    label: 'East Wing Ceiling Mount',
    roleDescription: 'Bridges IEEE 802.11 Wi-Fi laptops onto the wired Ethernet LAN.',
    x: 630,
    y: 80,
    expected: 'ap',
  },
];

const DEVICE_INFO: Record<HardwareChoice, { name: string; layer: string; note: string }> = {
  modem: { name: 'Modem', layer: 'L1 / L2 Boundary', note: 'Converts ISP coax/DSL/fiber modulation to Ethernet.' },
  router: { name: 'Router', layer: 'Layer 3 (Network)', note: 'Routes packets between IP networks and isolates broadcast domains.' },
  switch: { name: 'Switch', layer: 'Layer 2 (Data Link)', note: 'Learns MAC addresses and delivers frames selectively per port.' },
  hub: { name: 'Hub (Legacy)', layer: 'Layer 1 (Physical)', note: 'Repeats electrical signals to all ports; creates heavy collisions.' },
  ap: { name: 'Access Point', layer: 'Layers 1–2', note: 'Connects wireless Wi-Fi clients into the wired LAN.' },
};

export const Mission04HardwareLab: React.FC<Props> = ({ onComplete, isCompleted }) => {
  const [placed, setPlaced] = useState<Record<string, HardwareChoice>>({
    demarc: 'modem',
    edge: 'router',
    core: 'hub', // Intentional pre-existing bug from Daniel's incident!
    wireless: 'switch',
  });
  const [activeSlot, setActiveSlot] = useState<SlotConfig['id']>('core');
  const [testResult, setTestResult] = useState<{
    ok: boolean;
    title: string;
    message: string;
    detail?: string;
  } | null>(null);

  const assignDevice = (device: HardwareChoice) => {
    setPlaced((prev) => ({ ...prev, [activeSlot]: device }));
    setTestResult(null);
  };

  const runConnectivityAudit = () => {
    if (placed.demarc !== 'modem') {
      setTestResult({
        ok: false,
        title: 'ISP Carrier Link Down',
        message: `You placed a ${DEVICE_INFO[placed.demarc].name} at the ISP Wall Demarcation.`,
        detail: 'Only a Modem can demodulate the incoming carrier coax/fiber line into standard Ethernet frames.',
      });
      return;
    }
    if (placed.edge !== 'router') {
      setTestResult({
        ok: false,
        title: 'Inter-Network Routing Failed',
        message: `A ${DEVICE_INFO[placed.edge].name} at the WAN-to-LAN Gateway cannot route between NexaTech private IP space and the public ISP network.`,
        detail: 'Deploy a Layer 3 Router to separate WAN/LAN broadcast domains and route IP packets.',
      });
      return;
    }
    if (placed.core === 'hub') {
      setTestResult({
        ok: false,
        title: 'Collision Domain Bottleneck Detected',
        message: 'A Layer 1 Hub is repeating every workstation frame out all ports, causing collisions when Maya transfers OS images.',
        detail: 'Replace the Hub in the Floor Distribution Closet with a Layer 2 Switch so each port gets an isolated collision domain.',
      });
      return;
    }
    if (placed.core !== 'switch') {
      setTestResult({
        ok: false,
        title: 'Distribution Closet Misconfigured',
        message: `A ${DEVICE_INFO[placed.core].name} is not ideal for aggregating multi-port wired LAN workstations.`,
        detail: 'Install a Layer 2 Switch to learn workstation MAC addresses and forward unicast traffic cleanly.',
      });
      return;
    }
    if (placed.wireless !== 'ap') {
      setTestResult({
        ok: false,
        title: 'East Wing Wireless Offline',
        message: `Laptops cannot connect wirelessly to a ${DEVICE_INFO[placed.wireless].name}.`,
        detail: 'Mount a Wireless Access Point (AP) in the East Wing to bridge 802.11 Wi-Fi onto the wired switch.',
      });
      return;
    }

    setTestResult({
      ok: true,
      title: 'NexaTech Hardware Chain Verified',
      message: 'ISP → Modem → Router → Switch → Wired PCs & Access Point passed full throughput and collision isolation tests.',
      detail: 'Unicast switching delivers full-duplex 1 Gbps per port, and broadcasts stop cleanly at the Router WAN boundary.',
    });
    onComplete();
  };

  const currentSlot = SLOTS.find((s) => s.id === activeSlot)!;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-3">
          <NetworkCanvas
            width={760}
            height={310}
            ariaLabel="NexaTech office hardware rack and floor chain diagram"
          >
            <NetworkConnection x1={55} y1={150} x2={150} y2={150} label="ISP" status="active" />
            <NetworkConnection x1={150} y1={150} x2={310} y2={150} status={placed.demarc === 'modem' ? 'active' : 'failed'} />
            <NetworkConnection x1={310} y1={150} x2={470} y2={150} status={placed.edge === 'router' ? 'active' : 'failed'} />
            <NetworkConnection x1={470} y1={150} x2={630} y2={80} status={placed.wireless === 'ap' ? 'active' : 'idle'} />
            <NetworkConnection x1={470} y1={150} x2={630} y2={235} status={placed.core === 'switch' ? 'active' : 'idle'} />

            <NetworkNode
              node={{ id: 'isp', label: 'ISP Cloud', type: 'cloud', x: 52, y: 150, status: 'healthy' }}
            />
            {SLOTS.map((slot) => {
              const dev = placed[slot.id];
              const isExpected = dev === slot.expected;
              return (
                <NetworkNode
                  key={slot.id}
                  node={{
                    id: slot.id,
                    label: DEVICE_INFO[dev].name,
                    sublabel: slot.id.toUpperCase(),
                    type: dev as NodeDeviceType,
                    x: slot.x,
                    y: slot.y,
                    status: testResult ? (isExpected ? 'healthy' : 'warning') : 'healthy',
                  }}
                  selected={activeSlot === slot.id}
                  onClick={() => setActiveSlot(slot.id)}
                />
              );
            })}
            <NetworkNode
              node={{
                id: 'wired-pcs',
                label: 'Workstations',
                sublabel: '24 Wired PCs',
                type: 'pc',
                x: 630,
                y: 235,
                status: placed.core === 'switch' ? 'healthy' : 'warning',
              }}
            />
          </NetworkCanvas>

          {testResult ? (
            <FeedbackPanel
              variant={testResult.ok ? 'success' : 'error'}
              title={testResult.title}
              message={testResult.message}
              detail={testResult.detail}
            />
          ) : (
            <FeedbackPanel
              variant="info"
              title="Diagnostic Briefing"
              message="Click any slot in the diagram (or select it on the right) and install the correct networking device. Notice a legacy Hub is currently causing bottlenecks."
            />
          )}
        </div>

        <div className="lg:col-span-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Device Selector & Rack Slot
            </h3>
            {isCompleted && (
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                Lab Completed
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {SLOTS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlot(s.id)}
                className={`px-3 py-2 rounded-lg text-left border text-xs transition-colors ${
                  activeSlot === s.id
                    ? 'border-zinc-900 bg-zinc-100 text-zinc-900 dark:border-zinc-100 dark:bg-zinc-800 dark:text-zinc-100'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                <div className="font-semibold truncate">{s.label}</div>
                <div className="font-mono text-[11px] opacity-80">
                  Installed: {DEVICE_INFO[placed[s.id]].name}
                </div>
              </button>
            ))}
          </div>

          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-3 text-xs space-y-1">
            <div className="font-semibold text-zinc-900 dark:text-zinc-100">
              Slot Requirement: {currentSlot.label}
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {currentSlot.roleDescription}
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
              Assign Equipment to Selected Slot:
            </div>
            <div className="space-y-1.5">
              {(Object.keys(DEVICE_INFO) as HardwareChoice[]).map((devKey) => {
                const info = DEVICE_INFO[devKey];
                const isSelected = placed[activeSlot] === devKey;
                return (
                  <button
                    key={devKey}
                    type="button"
                    onClick={() => assignDevice(devKey)}
                    className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors ${
                      isSelected
                        ? 'border-zinc-900 bg-zinc-100 text-zinc-900 dark:border-zinc-100 dark:bg-zinc-800 dark:text-zinc-100'
                        : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold">{info.name}</span>
                      <span className="font-mono text-[11px] text-zinc-900 dark:text-zinc-100">
                        {info.layer}
                      </span>
                    </div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {info.note}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={runConnectivityAudit}
            className="w-full px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap"
          >
            Test Connectivity & Audit Hardware
          </button>
        </div>
      </div>
    </div>
  );
};
