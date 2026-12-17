import React, { useMemo, useRef, useState } from 'react';
import {
  CanvasConnectionData,
  CanvasNodeData,
  NetworkCanvas,
  NetworkConnection,
  NetworkNode,
} from '../shared/NetworkSvgPrimitives';
import { FeedbackPanel } from '../shared/FeedbackPanel';

interface Props {
  onComplete: () => void;
  isCompleted: boolean;
}

type ToolMode = 'select' | 'connect' | 'fail';
type TopologyPreset = 'star' | 'bus' | 'ring' | 'mesh' | 'redundant-hybrid';

function buildPreset(preset: TopologyPreset): {
  nodes: CanvasNodeData[];
  links: CanvasConnectionData[];
} {
  if (preset === 'bus') {
    return {
      nodes: [
        { id: 'n1', label: 'PC-1', type: 'pc', x: 130, y: 110, status: 'healthy' },
        { id: 'n2', label: 'PC-2', type: 'pc', x: 290, y: 110, status: 'healthy' },
        { id: 'n3', label: 'PC-3', type: 'pc', x: 450, y: 110, status: 'healthy' },
        { id: 'n4', label: 'Server', type: 'server', x: 610, y: 110, status: 'healthy' },
      ],
      links: [
        { id: 'l1', from: 'n1', to: 'n2', status: 'active' },
        { id: 'l2', from: 'n2', to: 'n3', status: 'active' },
        { id: 'l3', from: 'n3', to: 'n4', status: 'active' },
      ],
    };
  }
  if (preset === 'ring') {
    return {
      nodes: [
        { id: 'n1', label: 'PC-1', type: 'pc', x: 370, y: 65, status: 'healthy' },
        { id: 'n2', label: 'PC-2', type: 'pc', x: 540, y: 185, status: 'healthy' },
        { id: 'n3', label: 'Server', type: 'server', x: 370, y: 300, status: 'healthy' },
        { id: 'n4', label: 'PC-3', type: 'pc', x: 200, y: 185, status: 'healthy' },
      ],
      links: [
        { id: 'l1', from: 'n1', to: 'n2', status: 'active' },
        { id: 'l2', from: 'n2', to: 'n3', status: 'active' },
        { id: 'l3', from: 'n3', to: 'n4', status: 'active' },
        { id: 'l4', from: 'n4', to: 'n1', status: 'active' },
      ],
    };
  }
  if (preset === 'mesh') {
    const nodes: CanvasNodeData[] = [
      { id: 'n1', label: 'PC-1', type: 'pc', x: 220, y: 80, status: 'healthy' },
      { id: 'n2', label: 'PC-2', type: 'pc', x: 520, y: 80, status: 'healthy' },
      { id: 'n3', label: 'PC-3', type: 'pc', x: 220, y: 280, status: 'healthy' },
      { id: 'n4', label: 'Server', type: 'server', x: 520, y: 280, status: 'healthy' },
    ];
    const links: CanvasConnectionData[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        links.push({ id: `l-${i}-${j}`, from: nodes[i].id, to: nodes[j].id, status: 'active' });
      }
    }
    return { nodes, links };
  }
  if (preset === 'redundant-hybrid') {
    return {
      nodes: [
        { id: 'sw1', label: 'Core SW-1', type: 'switch', x: 270, y: 165, status: 'healthy' },
        { id: 'sw2', label: 'Core SW-2', type: 'switch', x: 470, y: 165, status: 'healthy' },
        { id: 'pc1', label: 'PC-1', type: 'pc', x: 110, y: 85, status: 'healthy' },
        { id: 'pc2', label: 'PC-2', type: 'pc', x: 110, y: 265, status: 'healthy' },
        { id: 'srv', label: 'Server', type: 'server', x: 630, y: 165, status: 'healthy' },
      ],
      links: [
        { id: 'l1', from: 'sw1', to: 'sw2', status: 'active' },
        { id: 'l2', from: 'pc1', to: 'sw1', status: 'active' },
        { id: 'l3', from: 'pc1', to: 'sw2', status: 'active' },
        { id: 'l4', from: 'pc2', to: 'sw1', status: 'active' },
        { id: 'l5', from: 'pc2', to: 'sw2', status: 'active' },
        { id: 'l6', from: 'srv', to: 'sw1', status: 'active' },
        { id: 'l7', from: 'srv', to: 'sw2', status: 'active' },
      ],
    };
  }
  // Star default
  return {
    nodes: [
      { id: 'sw1', label: 'Switch-1', type: 'switch', x: 370, y: 180, status: 'healthy' },
      { id: 'pc1', label: 'PC-1', type: 'pc', x: 170, y: 80, status: 'healthy' },
      { id: 'pc2', label: 'PC-2', type: 'pc', x: 570, y: 80, status: 'healthy' },
      { id: 'pc3', label: 'PC-3', type: 'pc', x: 170, y: 280, status: 'healthy' },
      { id: 'srv', label: 'Server', type: 'server', x: 570, y: 280, status: 'healthy' },
    ],
    links: [
      { id: 'l1', from: 'pc1', to: 'sw1', status: 'active' },
      { id: 'l2', from: 'pc2', to: 'sw1', status: 'active' },
      { id: 'l3', from: 'pc3', to: 'sw1', status: 'active' },
      { id: 'l4', from: 'srv', to: 'sw1', status: 'active' },
    ],
  };
}

export const Mission03TopologyLab: React.FC<Props> = ({ onComplete, isCompleted }) => {
  const initial = useMemo(() => buildPreset('star'), []);
  const [nodes, setNodes] = useState<CanvasNodeData[]>(initial.nodes);
  const [links, setLinks] = useState<CanvasConnectionData[]>(initial.links);
  const [mode, setMode] = useState<ToolMode>('select');
  const [pendingConnectId, setPendingConnectId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [failedNodeIds, setFailedNodeIds] = useState<string[]>([]);
  const [failedLinkIds, setFailedLinkIds] = useState<string[]>([]);
  const [testedFailureOnce, setTestedFailureOnce] = useState(false);
  const [verificationFeedback, setVerificationFeedback] = useState<{
    ok: boolean;
    title: string;
    message: string;
  } | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);

  // Reachability BFS from Server (or first healthy node)
  const reachability = useMemo(() => {
    const healthyNodes = nodes.filter((n) => !failedNodeIds.includes(n.id));
    const anchor =
      healthyNodes.find((n) => n.type === 'server') ??
      healthyNodes.find((n) => n.type === 'pc') ??
      healthyNodes[0];

    if (!anchor) {
      return { reachableIds: new Set<string>(), healthyCount: 0, connectedHealthyCount: 0 };
    }

    const adj = new Map<string, string[]>();
    for (const n of healthyNodes) adj.set(n.id, []);
    for (const l of links) {
      if (failedLinkIds.includes(l.id)) continue;
      if (failedNodeIds.includes(l.from) || failedNodeIds.includes(l.to)) continue;
      adj.get(l.from)?.push(l.to);
      adj.get(l.to)?.push(l.from);
    }

    const visited = new Set<string>([anchor.id]);
    const queue = [anchor.id];
    while (queue.length > 0) {
      const cur = queue.shift()!;
      for (const nxt of adj.get(cur) ?? []) {
        if (!visited.has(nxt)) {
          visited.add(nxt);
          queue.push(nxt);
        }
      }
    }

    return {
      reachableIds: visited,
      healthyCount: healthyNodes.length,
      connectedHealthyCount: visited.size,
    };
  }, [nodes, links, failedNodeIds, failedLinkIds]);

  const applyPreset = (preset: TopologyPreset) => {
    const p = buildPreset(preset);
    setNodes(p.nodes);
    setLinks(p.links);
    setFailedNodeIds([]);
    setFailedLinkIds([]);
    setPendingConnectId(null);
    setVerificationFeedback(null);
  };

  const addNode = (type: 'pc' | 'switch') => {
    const idx = nodes.length + 1;
    const x = 140 + ((idx * 97) % 480);
    const y = 90 + ((idx * 67) % 200);
    setNodes((prev) => [
      ...prev,
      {
        id: `${type}-${Date.now()}`,
        label: type === 'switch' ? `Switch-${idx}` : `PC-${idx}`,
        type,
        x,
        y,
        status: 'healthy',
      },
    ]);
  };

  const handleNodeClick = (id: string) => {
    if (mode === 'fail') {
      setTestedFailureOnce(true);
      setFailedNodeIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
      return;
    }
    if (mode === 'connect') {
      if (!pendingConnectId) {
        setPendingConnectId(id);
        return;
      }
      if (pendingConnectId === id) {
        setPendingConnectId(null);
        return;
      }
      const exists = links.some(
        (l) =>
          (l.from === pendingConnectId && l.to === id) ||
          (l.from === id && l.to === pendingConnectId)
      );
      if (!exists) {
        setLinks((prev) => [
          ...prev,
          { id: `l-${Date.now()}`, from: pendingConnectId, to: id, status: 'active' },
        ]);
      }
      setPendingConnectId(null);
    }
  };

  const handleLinkClick = (linkId: string) => {
    if (mode === 'fail') {
      setTestedFailureOnce(true);
      setFailedLinkIds((prev) =>
        prev.includes(linkId) ? prev.filter((x) => x !== linkId) : [...prev, linkId]
      );
    } else if (mode === 'connect') {
      setLinks((prev) => prev.filter((l) => l.id !== linkId));
      setFailedLinkIds((prev) => prev.filter((x) => x !== linkId));
    }
  };

  const handlePointerDown = (_e: React.PointerEvent<SVGGElement>, id: string) => {
    if (mode === 'select') {
      setDraggingId(id);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingId || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = 760 / rect.width;
    const scaleY = 360 / rect.height;
    const nx = Math.max(55, Math.min(705, (e.clientX - rect.left) * scaleX));
    const ny = Math.max(45, Math.min(300, (e.clientY - rect.top) * scaleY));
    setNodes((prev) => prev.map((n) => (n.id === draggingId ? { ...n, x: nx, y: ny } : n)));
  };

  const handleVerifyResilience = () => {
    const endpoints = nodes.filter((n) => n.type === 'pc' || n.type === 'server');
    if (endpoints.length < 3) {
      setVerificationFeedback({
        ok: false,
        title: 'Insufficient Endpoints',
        message: 'Ensure at least 3 endpoint devices (PCs/Server) exist in your design.',
      });
      return;
    }
    if (!testedFailureOnce) {
      setVerificationFeedback({
        ok: false,
        title: 'Simulate a Failure First',
        message: 'Switch to "Inject Failure" mode and click a cable or node to observe how your topology reacts to hardware faults.',
      });
      return;
    }
    // Check single-link-failure survivability across healthy endpoints
    const activeLinks = links.filter((l) => !failedLinkIds.includes(l.id));
    let survivesSingleLinkCut = activeLinks.length > 0;
    for (const cut of activeLinks) {
      const adj = new Map<string, string[]>();
      for (const n of nodes) adj.set(n.id, []);
      for (const l of activeLinks) {
        if (l.id === cut.id) continue;
        adj.get(l.from)?.push(l.to);
        adj.get(l.to)?.push(l.from);
      }
      const start = endpoints[0].id;
      const seen = new Set([start]);
      const q = [start];
      while (q.length) {
        const cur = q.shift()!;
        for (const nxt of adj.get(cur) ?? []) {
          if (!seen.has(nxt)) {
            seen.add(nxt);
            q.push(nxt);
          }
        }
      }
      if (!endpoints.every((ep) => seen.has(ep.id))) {
        survivesSingleLinkCut = false;
        break;
      }
    }

    if (!survivesSingleLinkCut) {
      setVerificationFeedback({
        ok: false,
        title: 'Single Point of Failure Detected',
        message: 'Cutting a single cable disconnects at least one endpoint from the server. Add redundant links (Ring, Mesh, or Redundant Hybrid) so all endpoints remain reachable if one cable breaks.',
      });
      return;
    }

    setVerificationFeedback({
      ok: true,
      title: 'Fault-Tolerant Topology Verified',
      message: 'Every endpoint remains reachable even if any single cable fails, and you tested live failure injection.',
    });
    onComplete();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-zinc-500 mr-1">Presets:</span>
          {(
            [
              ['star', 'Star'],
              ['bus', 'Bus'],
              ['ring', 'Ring'],
              ['mesh', 'Full Mesh'],
              ['redundant-hybrid', 'Redundant Hybrid'],
            ] as [TopologyPreset, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => applyPreset(id)}
              className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-zinc-500 text-xs font-medium text-zinc-700 dark:text-zinc-200 transition-colors whitespace-nowrap"
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => addNode('pc')}
            className="px-2.5 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-100 whitespace-nowrap"
          >
            + Add PC
          </button>
          <button
            type="button"
            onClick={() => addNode('switch')}
            className="px-2.5 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-100 whitespace-nowrap"
          >
            + Add Switch
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 p-1 rounded-lg bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800">
          {(
            [
              ['select', 'Drag Nodes'],
              ['connect', 'Wire / Unwire Link'],
              ['fail', 'Inject Failure'],
            ] as [ToolMode, string][]
          ).map(([m, lbl]) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setPendingConnectId(null);
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                mode === m
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="text-xs font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
          Reachable Healthy Nodes: {reachability.connectedHealthyCount}/{reachability.healthyCount}
          {isCompleted && ' · Lab Completed'}
        </div>
      </div>

      <NetworkCanvas
        width={760}
        height={360}
        svgRef={svgRef}
        ariaLabel="Interactive network topology builder canvas"
        onBackgroundClick={() => setPendingConnectId(null)}
        onPointerMove={handlePointerMove}
        onPointerUp={() => setDraggingId(null)}
      >
        {links.map((l) => {
          const fromNode = nodes.find((n) => n.id === l.from);
          const toNode = nodes.find((n) => n.id === l.to);
          if (!fromNode || !toNode) return null;
          const isFailed =
            failedLinkIds.includes(l.id) ||
            failedNodeIds.includes(l.from) ||
            failedNodeIds.includes(l.to);
          return (
            <NetworkConnection
              key={l.id}
              x1={fromNode.x}
              y1={fromNode.y}
              x2={toNode.x}
              y2={toNode.y}
              status={isFailed ? 'failed' : 'active'}
              onClick={() => handleLinkClick(l.id)}
            />
          );
        })}
        {nodes.map((n) => {
          const isFailed = failedNodeIds.includes(n.id);
          const isReachable = reachability.reachableIds.has(n.id);
          return (
            <NetworkNode
              key={n.id}
              node={{
                ...n,
                status: isFailed ? 'failed' : isReachable ? 'healthy' : 'warning',
              }}
              selected={pendingConnectId === n.id}
              onClick={handleNodeClick}
              onPointerDown={handlePointerDown}
            />
          );
        })}
      </NetworkCanvas>

      <p className="text-xs text-zinc-500 dark:text-zinc-400">
        {mode === 'select' && 'Tip: Drag devices to arrange layout. Switch modes above to wire cables or test failures.'}
        {mode === 'connect' &&
          (pendingConnectId
            ? 'Click a second node to add a cable, or click an existing cable to remove it.'
            : 'Click any two nodes to wire a new link, or click an existing cable to delete it.')}
        {mode === 'fail' && 'Click any node or cable to toggle a simulated hardware/link failure and watch live reachability update.'}
      </p>

      {verificationFeedback && (
        <FeedbackPanel
          variant={verificationFeedback.ok ? 'success' : 'warning'}
          title={verificationFeedback.title}
          message={verificationFeedback.message}
        />
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleVerifyResilience}
          className="px-5 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap"
        >
          Verify Fault-Tolerant Design
        </button>
        <button
          type="button"
          onClick={() => {
            setFailedNodeIds([]);
            setFailedLinkIds([]);
            setVerificationFeedback(null);
          }}
          className="px-4 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-medium transition-colors whitespace-nowrap"
        >
          Restore Failed Nodes/Links
        </button>
      </div>
    </div>
  );
};
