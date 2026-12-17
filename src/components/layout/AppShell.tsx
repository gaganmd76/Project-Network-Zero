import React, { useState } from 'react';
import {
  Award,
  Check,
  Compass,
  LayoutDashboard,
  Map as MapIcon,
  Menu,
  Moon,
  RotateCcw,
  Sun,
  UserPlus,
  X,
} from 'lucide-react';
import { MISSIONS } from '../../data/missions';
import { StudentProgress } from '../../types/network';
import { computeLevelFromXp } from '../../utils/storage';

interface AppShellProps {
  currentRoute: string;
  navigate: (route: string) => void;
  progress: StudentProgress;
  profileCount: number;
  onToggleTheme: () => void;
  onRequestNewSession: () => void;
  onRequestReset: () => void;
  breadcrumbs: Array<{ label: string; route?: string }>;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  currentRoute,
  navigate,
  progress,
  profileCount,
  onToggleTheme,
  onRequestNewSession,
  onRequestReset,
  breadcrumbs,
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const levelInfo = computeLevelFromXp(progress.totalXp);
  const completedCount = progress.completedMissionIds.length;

  const navItems = [
    { label: 'Dashboard', route: '#/dashboard', icon: LayoutDashboard },
    { label: 'Missions', route: '#/missions', icon: MapIcon },
    { label: 'Badges', route: '#/achievements', icon: Award },
    { label: 'Home', route: '#/', icon: Compass },
  ];

  const handleNav = (route: string) => {
    navigate(route);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden lg:flex lg:w-60 lg:flex-col lg:fixed lg:inset-y-0 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="h-14 px-4 flex items-center border-b border-zinc-200 dark:border-zinc-800">
          <button
            type="button"
            onClick={() => handleNav('#/')}
            className="font-display text-sm font-bold tracking-tight text-zinc-900 dark:text-zinc-100 whitespace-nowrap truncate text-left"
          >
            Project Network Zero
          </button>
        </div>

        <div className="px-4 py-3.5 border-b border-zinc-200 dark:border-zinc-800 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-zinc-900 dark:text-zinc-100 truncate">
              {progress.nickname}
            </span>
            <button
              type="button"
              onClick={onRequestNewSession}
              className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:underline whitespace-nowrap shrink-0"
            >
              + New
            </button>
          </div>
          <div className="flex items-baseline justify-between text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
            <span>Lv {levelInfo.level} · {completedCount}/13</span>
            <span>{progress.totalXp} XP</span>
          </div>
          <div className="h-1 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
            <div
              className="h-full bg-zinc-900 dark:bg-zinc-100 rounded-full transition-[width] duration-300"
              style={{ width: `${Math.round((completedCount / MISSIONS.length) * 100)}%` }}
            />
          </div>
        </div>

        <nav aria-label="Primary Sidebar Navigation" className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/70 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}

          <div className="pt-4 pb-1 px-3 text-[11px] font-medium text-zinc-400 dark:text-zinc-500">
            Missions
          </div>
          <div className="space-y-0.5">
            {MISSIONS.map((m) => {
              const unlocked = progress.unlockedMissionIds.includes(m.id);
              const done = progress.completedMissionIds.includes(m.id);
              const isHere = currentRoute === `#/mission/${m.id}`;
              return (
                <button
                  key={m.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => handleNav(`#/mission/${m.id}`)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-md text-xs transition-colors ${
                    isHere
                      ? 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-semibold'
                      : unlocked
                      ? 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
                      : 'text-zinc-400 dark:text-zinc-600 opacity-50 cursor-not-allowed'
                  }`}
                >
                  <span className="truncate">
                    <span className="font-mono text-[11px] mr-1.5">{m.code}</span>
                    {m.title}
                  </span>
                  {done && <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 space-y-1">
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors"
          >
            {progress.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span>{progress.theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
          </button>
          <button
            type="button"
            onClick={onRequestReset}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Session</span>
          </button>
          <div className="px-3 pt-1 text-[11px] text-zinc-400 dark:text-zinc-500 truncate">
            Code n Co (Cyber Security)
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-60 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="no-print sticky top-0 z-30 h-14 px-4 sm:px-6 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200"
            >
              <Menu className="w-4 h-4" />
            </button>

            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 min-w-0 truncate">
              {breadcrumbs.map((bc, idx) => (
                <React.Fragment key={`${bc.label}-${idx}`}>
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {bc.route ? (
                    <button
                      type="button"
                      onClick={() => handleNav(bc.route!)}
                      className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors whitespace-nowrap"
                    >
                      {bc.label}
                    </button>
                  ) : (
                    <span className="font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      {bc.label}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4 text-xs shrink-0">
            <span className="hidden sm:inline font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
              {completedCount}/13 · {progress.totalXp} XP
            </span>
            <button
              type="button"
              onClick={() => handleNav('#/missions')}
              className="px-3.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Missions
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-5xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-zinc-950/70"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 h-full flex flex-col z-10">
            <div className="h-14 px-4 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800">
              <span className="font-display text-sm font-bold">Project Network Zero</span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg text-zinc-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <div className="pt-3 pb-1 px-3 text-[11px] font-medium text-zinc-500">Missions</div>
              {MISSIONS.map((m) => {
                const unlocked = progress.unlockedMissionIds.includes(m.id);
                const done = progress.completedMissionIds.includes(m.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => handleNav(`#/mission/${m.id}`)}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-md text-xs ${
                      unlocked
                        ? 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                        : 'text-zinc-400 dark:text-zinc-600 opacity-50'
                    }`}
                  >
                    <span className="truncate">{m.code} · {m.title}</span>
                    {done && <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
            <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 space-y-1">
              <div className="px-3 py-1 flex items-center justify-between text-xs text-zinc-500">
                <span className="truncate font-medium text-zinc-900 dark:text-zinc-100">
                  {progress.nickname}
                </span>
                <span className="font-mono text-[11px] shrink-0">
                  {profileCount} {profileCount === 1 ? 'session' : 'sessions'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onRequestNewSession();
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <UserPlus className="w-4 h-4" />
                <span>New Student</span>
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-zinc-700 dark:text-zinc-300"
              >
                {progress.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                <span>{progress.theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onRequestReset();
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-rose-500"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Session</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
