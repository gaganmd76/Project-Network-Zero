import React from 'react';

export type NodeDeviceType = 'pc' | 'server' | 'switch' | 'router' | 'hub' | 'modem' | 'ap' | 'cloud';

export interface CanvasNodeData {
  id: string;
  label: string;
  sublabel?: string;
  type: NodeDeviceType;
  x: number;
  y: number;
  status?: 'healthy' | 'warning' | 'failed' | 'selected';
}

export interface CanvasConnectionData {
  id: string;
  from: string;
  to: string;
  label?: string;
  status?: 'active' | 'idle' | 'failed' | 'animated';
  dashed?: boolean;
}

interface NetworkConnectionProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  status?: 'active' | 'idle' | 'failed' | 'animated';
  dashed?: boolean;
  onClick?: () => void;
}

export const NetworkConnection: React.FC<NetworkConnectionProps> = ({
  x1,
  y1,
  x2,
  y2,
  label,
  status = 'idle',
  dashed = false,
  onClick,
}) => {
  const strokeClass =
    status === 'failed'
      ? 'stroke-rose-500'
      : status === 'active' || status === 'animated'
      ? 'stroke-zinc-800 dark:stroke-zinc-200'
      : 'stroke-zinc-400 dark:stroke-zinc-600';

  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;

  return (
    <g className={onClick ? 'cursor-pointer' : undefined} onClick={onClick}>
      {onClick && (
        <line
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="transparent"
          strokeWidth={14}
        />
      )}
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        strokeWidth={status === 'active' || status === 'animated' ? 2.2 : 1.8}
        strokeDasharray={status === 'failed' ? '5 4' : dashed ? '6 4' : undefined}
        className={`${strokeClass} ${status === 'animated' ? 'animate-flow-dash' : ''}`}
        strokeLinecap="round"
      />
      {status === 'failed' && (
        <g transform={`translate(${midX}, ${midY})`}>
          <circle r={9} className="fill-zinc-900 stroke-rose-500" strokeWidth={1.5} />
          <path d="M-3.5 -3.5 L3.5 3.5 M3.5 -3.5 L-3.5 3.5" className="stroke-rose-500" strokeWidth={1.8} />
        </g>
      )}
      {label && status !== 'failed' && (
        <g transform={`translate(${midX}, ${midY - 8})`}>
          <rect
            x={-label.length * 3.5 - 6}
            y={-9}
            width={label.length * 7 + 12}
            height={17}
            rx={4}
            className="fill-white/95 dark:fill-zinc-900/95 stroke-zinc-300 dark:stroke-zinc-700"
            strokeWidth={1}
          />
          <text
            textAnchor="middle"
            y={3}
            className="fill-zinc-800 dark:fill-zinc-200 font-mono text-[10px]"
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
};

interface NetworkNodeProps {
  node: CanvasNodeData;
  selected?: boolean;
  onClick?: (id: string) => void;
  onPointerDown?: (e: React.PointerEvent<SVGGElement>, id: string) => void;
}

export const NetworkNode: React.FC<NetworkNodeProps> = ({
  node,
  selected = false,
  onClick,
  onPointerDown,
}) => {
  const isFailed = node.status === 'failed';
  const isWarning = node.status === 'warning';
  const isHealthy = node.status === 'healthy';

  const borderStroke = isFailed
    ? '#EF4444'
    : selected
    ? '#FAFAFA'
    : isWarning
    ? '#F59E0B'
    : isHealthy
    ? '#10B981'
    : '#52525B';

  const renderSymbol = () => {
    switch (node.type) {
      case 'router':
        return (
          <g>
            <circle cx={0} cy={-2} r={14} className="fill-zinc-800 stroke-zinc-200" strokeWidth={1.5} />
            <path d="M-7 -2 H7 M0 -9 V5 M-4 -6 L0 -9 L4 -6 M-4 2 L0 5 L4 2" stroke="#E4E4E7" strokeWidth={1.5} fill="none" />
          </g>
        );
      case 'switch':
        return (
          <g>
            <rect x={-17} y={-11} width={34} height={18} rx={3} className="fill-zinc-800 stroke-zinc-200" strokeWidth={1.5} />
            <path d="M-10 -4 H10 M5 -7 L10 -4 L5 -1 M10 2 H-10 M-5 -1 L-10 2 L-5 5" stroke="#E4E4E7" strokeWidth={1.4} fill="none" />
          </g>
        );
      case 'hub':
        return (
          <g>
            <rect x={-16} y={-10} width={32} height={16} rx={3} className="fill-zinc-800 stroke-amber-400" strokeWidth={1.5} />
            <path d="M-9 -2 H9 M4 -5 L9 -2 L4 1" stroke="#FBBF24" strokeWidth={1.5} fill="none" />
          </g>
        );
      case 'modem':
        return (
          <g>
            <rect x={-15} y={-11} width={30} height={18} rx={3} className="fill-zinc-800 stroke-zinc-200" strokeWidth={1.5} />
            <circle cx={-7} cy={-2} r={2} fill="#34D399" />
            <circle cx={0} cy={-2} r={2} fill="#E4E4E7" />
            <circle cx={7} cy={-2} r={2} fill="#A1A1AA" />
          </g>
        );
      case 'ap':
        return (
          <g>
            <path d="M-11 -4 A15 15 0 0 1 11 -4 M-7 0 A9 9 0 0 1 7 0" stroke="#E4E4E7" strokeWidth={1.6} fill="none" />
            <circle cx={0} cy={5} r={3} fill="#E4E4E7" />
          </g>
        );
      case 'server':
        return (
          <g>
            <rect x={-12} y={-14} width={24} height={24} rx={3} className="fill-zinc-800 stroke-zinc-200" strokeWidth={1.5} />
            <line x1={-7} y1={-7} x2={7} y2={-7} stroke="#E4E4E7" strokeWidth={1.5} />
            <line x1={-7} y1={-1} x2={7} y2={-1} stroke="#E4E4E7" strokeWidth={1.5} />
            <line x1={-7} y1={5} x2={2} y2={5} stroke="#A1A1AA" strokeWidth={1.5} />
          </g>
        );
      case 'cloud':
        return (
          <path
            d="M-12 6 H12 A7 7 0 0 0 13 -7 A9 9 0 0 0 -4 -10 A7 7 0 0 0 -13 -3 A6 6 0 0 0 -12 6 Z"
            className="fill-zinc-800 stroke-zinc-200"
            strokeWidth={1.5}
          />
        );
      default:
        return (
          <g>
            <rect x={-14} y={-13} width={28} height={18} rx={2.5} className="fill-zinc-800 stroke-zinc-200" strokeWidth={1.5} />
            <line x1={-6} y1={8} x2={6} y2={8} stroke="#E4E4E7" strokeWidth={1.8} />
            <line x1={0} y1={5} x2={0} y2={8} stroke="#E4E4E7" strokeWidth={1.8} />
          </g>
        );
    }
  };

  return (
    <g
      transform={`translate(${node.x}, ${node.y})`}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(node.id);
      }}
      onPointerDown={(e) => onPointerDown?.(e, node.id)}
      className={onClick || onPointerDown ? 'cursor-pointer select-none' : 'select-none'}
    >
      <rect
        x={-34}
        y={-26}
        width={68}
        height={52}
        rx={10}
        className="fill-zinc-900"
        stroke={borderStroke}
        strokeWidth={selected ? 2.2 : 1.4}
      />
      <g transform="translate(0, -2)">{renderSymbol()}</g>
      {isFailed && (
        <g transform="translate(24, -18)">
          <circle r={7} fill="#EF4444" />
          <path d="M-2.5 -2.5 L2.5 2.5 M2.5 -2.5 L-2.5 2.5" stroke="#FFFFFF" strokeWidth={1.5} />
        </g>
      )}
      <text
        y={40}
        textAnchor="middle"
        className="fill-zinc-800 dark:fill-zinc-100 text-[11px] font-semibold"
      >
        {node.label}
      </text>
      {node.sublabel && (
        <text
          y={53}
          textAnchor="middle"
          className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[10px]"
        >
          {node.sublabel}
        </text>
      )}
    </g>
  );
};

interface NetworkCanvasProps {
  width?: number;
  height?: number;
  ariaLabel: string;
  children: React.ReactNode;
  onBackgroundClick?: () => void;
  svgRef?: React.RefObject<SVGSVGElement | null>;
  onPointerMove?: (e: React.PointerEvent<SVGSVGElement>) => void;
  onPointerUp?: () => void;
}

export const NetworkCanvas: React.FC<NetworkCanvasProps> = ({
  width = 760,
  height = 380,
  ariaLabel,
  children,
  onBackgroundClick,
  svgRef,
  onPointerMove,
  onPointerUp,
}) => {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-950">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={ariaLabel}
        className="w-full h-auto block touch-none"
        onClick={onBackgroundClick}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <defs>
          <pattern id="noc-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              className="stroke-zinc-300/60 dark:stroke-zinc-800/80"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width={width} height={height} fill="url(#noc-grid)" />
        {children}
      </svg>
    </div>
  );
};
