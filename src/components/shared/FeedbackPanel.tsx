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
      box: 'border-emerald-500/30 bg-emerald-500/5 text-zinc-900 dark:text-zinc-100',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />,
    },
    error: {
      box: 'border-rose-500/30 bg-rose-500/5 text-zinc-900 dark:text-zinc-100',
      icon: <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />,
    },
    warning: {
      box: 'border-amber-500/30 bg-amber-500/5 text-zinc-900 dark:text-zinc-100',
      icon: <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />,
    },
    info: {
      box: 'border-zinc-300 dark:border-zinc-700 bg-zinc-100/70 dark:bg-zinc-800/40 text-zinc-900 dark:text-zinc-100',
      icon: <Info className="w-5 h-5 text-zinc-600 dark:text-zinc-300 shrink-0 mt-0.5" />,
    },
  }[variant];

  return (
    <div
      role="status"
      className={`rounded-xl border px-4 py-3 transition-colors ${styles.box}`}
    >
      <div className="flex items-start gap-3">
        {styles.icon}
        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="text-sm font-semibold">{title}</div>
          <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">{message}</p>
          {detail && <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed pt-0.5">{detail}</p>}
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
      className="no-print fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-900 dark:bg-zinc-100 text-zinc-100 dark:text-zinc-900 shadow-lg px-4 py-3 flex items-center gap-3"
    >
      <div className="w-8 h-8 rounded-lg bg-zinc-800 dark:bg-zinc-200 text-zinc-100 dark:text-zinc-900 flex items-center justify-center shrink-0">
        <Award className="w-4 h-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[11px] font-mono opacity-75 tabular-nums">
          {xpAmount > 0 ? `+${xpAmount} XP` : 'Notification'}
        </div>
        <div className="text-xs font-medium truncate">{message}</div>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        className="text-xs opacity-70 hover:opacity-100 px-2 py-1 rounded whitespace-nowrap shrink-0"
      >
        Close
      </button>
    </div>
  );
};

function renderAchievementIcon(iconName: string, unlocked: boolean) {
  const cls = `w-4 h-4 ${unlocked ? 'text-zinc-900 dark:text-zinc-100' : 'text-zinc-400 dark:text-zinc-600'}`;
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
          ? 'border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900'
          : 'border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/60 dark:bg-zinc-900/40 opacity-65'
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
            unlocked
              ? 'border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800'
              : 'border-zinc-200 dark:border-zinc-800 bg-zinc-200/50 dark:bg-zinc-900'
          }`}
        >
          {unlocked ? (
            renderAchievementIcon(achievement.iconName, true)
          ) : (
            <Lock className="w-4 h-4 text-zinc-400 dark:text-zinc-600" />
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
              {achievement.title}
            </h3>
            <span
              className={`text-xs font-medium shrink-0 ${
                unlocked ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-400'
              }`}
            >
              {unlocked ? 'Earned' : 'Locked'}
            </span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            {unlocked ? achievement.description : achievement.criteriaText}
          </p>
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
        <span className="font-medium text-zinc-700 dark:text-zinc-300">{label}</span>
        <span className="font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
          {current}/{total} {unitLabel} ({pct}%)
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
        <div
          className="h-full rounded-full bg-zinc-900 dark:bg-zinc-100 transition-[width] duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
