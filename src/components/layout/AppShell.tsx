import React, { useState } from 'react';
import {
  Award,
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
    { label: 'Command Center', route: '#/dashboard', icon: LayoutDashboard },
    { label: 'Mission Map', route: '#/missions', icon: MapIcon },
    { label: 'Achievements & Certificate', route: '#/achievements', icon: Award },
    { label: 'Overview', route: '#/', icon: Compass },
  ];

  const handleNav = (route: string) => {
    navigate(route);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#070B14] text-slate-900 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120]">
        <div className="h-16 px-5 flex items-center border-b border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => handleNav('#/')}
            className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap truncate text-left"
          >
            Project Network Zero
          </button>
        </div>

        <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-slate-500 dark:text-slate-400 truncate">
              <span className="font-medium text-slate-900 dark:text-slate-100">{progress.nickname}</span>
            </span>
            <span className="font-mono text-[11px] text-slate-500 shrink-0">
              {profileCount} {profileCount === 1 ? 'session' : 'sessions'}
            </span>
          </div>
          <div className="flex items-baseline justify-between text-xs">
            <span className="font-medium text-sky-600 dark:text-sky-400">Level {levelInfo.level}</span>
            <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
              {progress.totalXp} XP
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-sky-500 rounded-full transition-[width] duration-300"
              style={{ width: `${Math.round((completedCount / MISSIONS.length) * 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-slate-500">
            <span>{completedCount}/{MISSIONS.length} Missions</span>
            <button
              type="button"
              onClick={onRequestNewSession}
              className="font-sans font-semibold text-sky-600 dark:text-sky-400 hover:underline whitespace-nowrap"
            >
              + New Student
            </button>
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
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-sky-500/12 text-sky-600 dark:text-sky-300'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}

          <div className="pt-4 pb-1 px-3 text-[11px] font-medium text-slate-500">
            NexaTech Curriculum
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
                      ? 'bg-sky-500/15 text-sky-600 dark:text-sky-300 font-semibold'
                      : unlocked
                      ? 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                      : 'text-slate-400 dark:text-slate-600 cursor-not-allowed'
                  }`}
                >
                  <span className="truncate">
                    <span className="font-mono text-[11px] mr-1.5">{m.code}</span>
                    {m.title}
                  </span>
                  <span className="font-mono text-[10px] shrink-0">
                    {done ? 'Done' : unlocked ? 'Open' : 'Locked'}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
          >
            {progress.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span>{progress.theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}</span>
          </button>
          <button
            type="button"
            onClick={onRequestReset}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Local Progress</span>
          </button>
          <div className="px-3 pt-1.5 text-[11px] text-slate-500 dark:text-slate-500 leading-snug">
            Developed by Code n Co (Cyber Security)
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="no-print sticky top-0 z-30 h-16 px-4 sm:px-6 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
            >
              <Menu className="w-4 h-4" />
            </button>

            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 min-w-0 truncate">
              {breadcrumbs.map((bc, idx) => (
                <React.Fragment key={`${bc.label}-${idx}`}>
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {bc.route ? (
                    <button
                      type="button"
                      onClick={() => handleNav(bc.route!)}
                      className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap"
                    >
                      {bc.label}
                    </button>
                  ) : (
                    <span className="font-medium text-slate-900 dark:text-slate-100 truncate">
                      {bc.label}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4 text-xs shrink-0">
            <span className="hidden sm:inline font-mono tabular-nums text-slate-600 dark:text-slate-300">
              {progress.totalXp} XP · {completedCount}/13 Missions
            </span>
            <button
              type="button"
              onClick={() => handleNav('#/missions')}
              className="px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Mission Map
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/70"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-white dark:bg-[#0B1120] border-r border-slate-200 dark:border-slate-800 h-full flex flex-col z-10">
            <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
              <span className="font-display text-sm font-bold">Project Network Zero</span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-lg text-slate-500"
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
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <div className="pt-3 pb-1 px-3 text-[11px] font-medium text-slate-500">Missions</div>
              {MISSIONS.map((m) => {
                const unlocked = progress.unlockedMissionIds.includes(m.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => handleNav(`#/mission/${m.id}`)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs ${
                      unlocked
                        ? 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        : 'text-slate-400 dark:text-slate-600'
                    }`}
                  >
                    <span className="truncate">{m.code} · {m.title}</span>
                  </button>
                );
              })}
            </div>
            <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="px-3 py-1 flex items-center justify-between text-xs text-slate-500">
                <span className="truncate font-medium text-slate-900 dark:text-slate-100">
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
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-sky-600 dark:text-sky-400 hover:bg-sky-500/10"
              >
                <UserPlus className="w-4 h-4" />
                <span>New Student Session</span>
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-slate-700 dark:text-slate-300"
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
                <span>Reset Active Session</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
