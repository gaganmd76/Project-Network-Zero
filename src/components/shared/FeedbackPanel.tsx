import React from 'react';
import {
  AlertTriangle,
  Award,
  Binary,
  Cable,
  CheckCircle2,
  Cpu,
  Fingerprint,
  Globe,
  Grid,
  Info,
  Layers,
  Lock,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { AchievementDefinition } from '../../types/network';

interface FeedbackPanelProps {
  variant: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  detail?: string;
}

export const FeedbackPanel: React.FC<FeedbackPanelProps> = ({
  variant,
  title,
  message,
  detail,
}) => {
  const styles = {
    success: {
      box: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />,
      badge: 'Verified',
    },
    error: {
      box: 'border-rose-500/35 bg-rose-500/10 text-rose-900 dark:text-rose-100',
      icon: <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />,
      badge: 'Action Required',
    },
    warning: {
      box: 'border-amber-500/35 bg-amber-500/10 text-amber-900 dark:text-amber-100',
      icon: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />,
      badge: 'Diagnostic Note',
    },
    info: {
      box: 'border-sky-500/35 bg-sky-500/10 text-sky-900 dark:text-sky-100',
      icon: <Info className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />,
      badge: 'Guidance',
    },
  }[variant];

  return (
    <div
      role="status"
      className={`rounded-xl border px-4 py-3.5 transition-colors ${styles.box}`}
    >
      <div className="flex items-start gap-3">
        {styles.icon}
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold">{title}</span>
            <span className="text-xs opacity-75">· {styles.badge}</span>
          </div>
          <p className="text-sm opacity-90 leading-relaxed">{message}</p>
          {detail && <p className="text-xs opacity-80 leading-relaxed pt-0.5">{detail}</p>}
        </div>
      </div>
    </div>
  );
};

interface XPNotificationProps {
  message: string | null;
  xpAmount: number;
  onDismiss: () => void;
}

export const XPNotification: React.FC<XPNotificationProps> = ({
  message,
  xpAmount,
  onDismiss,
}) => {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border border-sky-500/40 bg-slate-900 text-slate-100 shadow-xl px-4 py-3 flex items-center gap-3"
    >
      <div className="w-9 h-9 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
        <Award className="w-5 h-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-xs font-mono text-sky-400 tabular-nums">
          {xpAmount > 0 ? `+${xpAmount} XP Earned` : 'Achievement Unlocked'}
        </div>
        <div className="text-sm font-medium truncate">{message}</div>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        className="text-xs text-slate-400 hover:text-slate-200 px-2 py-1 rounded whitespace-nowrap shrink-0"
      >
        Dismiss
      </button>
    </div>
  );
};

function renderAchievementIcon(iconName: string, unlocked: boolean) {
  const cls = `w-5 h-5 ${unlocked ? 'text-sky-500 dark:text-sky-400' : 'text-slate-400 dark:text-slate-600'}`;
  switch (iconName) {
    case 'Cable':
      return <Cable className={cls} />;
    case 'Network':
      return <Network className={cls} />;
    case 'Cpu':
      return <Cpu className={cls} />;
    case 'Layers':
      return <Layers className={cls} />;
    case 'Search':
      return <Search className={cls} />;
    case 'Fingerprint':
      return <Fingerprint className={cls} />;
    case 'Globe':
      return <Globe className={cls} />;
    case 'Binary':
      return <Binary className={cls} />;
    case 'Grid':
      return <Grid className={cls} />;
    case 'Sparkles':
      return <Sparkles className={cls} />;
    case 'ShieldCheck':
      return <ShieldCheck className={cls} />;
    default:
      return <Award className={cls} />;
  }
}

interface AchievementCardProps {
  achievement: AchievementDefinition;
  unlocked: boolean;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({
  achievement,
  unlocked,
}) => {
  return (
    <div
      className={`rounded-xl border p-4 transition-colors ${
        unlocked
          ? 'border-sky-500/35 bg-white dark:bg-[#0F172A]'
          : 'border-slate-200 dark:border-slate-800/80 bg-slate-100/60 dark:bg-[#0B1120]/70 opacity-75'
      }`}
    >
      <div className="flex items-start gap-3.5">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${
            unlocked
              ? 'border-sky-500/30 bg-sky-500/10'
              : 'border-slate-200 dark:border-slate-800 bg-slate-200/60 dark:bg-slate-900'
          }`}
        >
          {unlocked ? (
            renderAchievementIcon(achievement.iconName, true)
          ) : (
            <Lock className="w-4 h-4 text-slate-400 dark:text-slate-600" />
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
              {achievement.title}
            </h3>
            <span
              className={`text-xs font-medium shrink-0 ${
                unlocked ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500'
              }`}
            >
              {unlocked ? 'Earned' : 'Locked'}
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {achievement.description}
          </p>
          <div className="text-xs text-slate-500 dark:text-slate-500 pt-1">
            Requirement: {achievement.criteriaText}
          </div>
        </div>
      </div>
    </div>
  );
};

interface ProgressTrackerProps {
  label: string;
  current: number;
  total: number;
  unitLabel?: string;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  label,
  current,
  total,
  unitLabel = '',
}) => {
  const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-700 dark:text-slate-300">{label}</span>
        <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
          {current}/{total} {unitLabel} ({pct}%)
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full rounded-full bg-sky-500 transition-[width] duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
