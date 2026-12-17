import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { MISSIONS } from '../data/missions';
import { StudentProgress } from '../types/network';
import { NetworkCanvas, NetworkConnection, NetworkNode } from '../components/shared/NetworkSvgPrimitives';

interface LandingPageProps {
  progress: StudentProgress;
  allProfiles: StudentProgress[];
  navigate: (route: string) => void;
  onRequestNewSession: () => void;
  onSwitchProfile: (profileId: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  progress,
  allProfiles,
  navigate,
  onRequestNewSession,
  onSwitchProfile,
}) => {
  const hasStarted = progress.totalXp > 0 || progress.completedMissionIds.length > 0;
  const nextMissionId =
    MISSIONS.find((m) => !progress.completedMissionIds.includes(m.id))?.id ?? 1;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      {/* Top Bar */}
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 backdrop-blur">
        <div className="max-w-6xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => navigate('#/')}
            className="font-display text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0"
          >
            Project Network Zero
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-500 dark:text-zinc-400">
            <button
              type="button"
              onClick={() => navigate('#/dashboard')}
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors whitespace-nowrap"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => navigate('#/missions')}
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors whitespace-nowrap"
            >
              Missions
            </button>
            <button
              type="button"
              onClick={() => navigate('#/achievements')}
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors whitespace-nowrap"
            >
              Badges
            </button>
          </nav>

          <button
            type="button"
            onClick={() => navigate(hasStarted ? '#/dashboard' : `#/mission/${nextMissionId}`)}
            className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            {hasStarted ? 'Dashboard' : 'Start Learning'}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              13 Interactive Networking Labs
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.12]">
              Learn Networking by Fixing Real Outages.
            </h1>
            <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-lg leading-relaxed">
              Wire topologies, inspect packets, calculate VLSM subnets, and deploy IPv6 directly in your browser.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate(hasStarted ? `#/mission/${nextMissionId}` : '#/mission/1')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>
                  {hasStarted
                    ? progress.completedMissionIds.length >= MISSIONS.length
                      ? `Review ${progress.nickname}'s Run`
                      : `Resume Mission ${String(nextMissionId).padStart(2, '0')}`
                    : 'Start Mission 01'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
              {hasStarted ? (
                <button
                  type="button"
                  onClick={onRequestNewSession}
                  className="px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 hover:border-zinc-500 text-zinc-800 dark:text-zinc-200 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  New Student
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate('#/missions')}
                  className="px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 hover:border-zinc-500 text-zinc-800 dark:text-zinc-200 text-sm font-medium transition-colors whitespace-nowrap"
                >
                  View Syllabus
                </button>
              )}
            </div>

            {allProfiles.length > 1 && (
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span>Session:</span>
                <select
                  aria-label="Switch local student profile"
                  value={progress.id}
                  onChange={(e) => onSwitchProfile(e.target.value)}
                  className="rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1 text-xs text-zinc-900 dark:text-zinc-100"
                >
                  {allProfiles.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nickname} ({p.completedMissionIds.length}/13 · {p.totalXp} XP)
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  NexaTech Network Target
                </span>
                <span className="font-mono">HQ · WAN · IPv6</span>
              </div>
              <NetworkCanvas
                width={640}
                height={300}
                ariaLabel="Overview diagram of NexaTech corporate network architecture"
              >
                <NetworkConnection x1={120} y1={85} x2={280} y2={155} label="VLAN 10 · /26" status="animated" />
                <NetworkConnection x1={120} y1={230} x2={280} y2={155} label="VLAN 20 · /27" status="active" />
                <NetworkConnection x1={280} y1={155} x2={440} y2={155} label="192.168.10.1" status="animated" />
                <NetworkConnection x1={440} y1={155} x2={555} y2={85} label="NAT / IPv6" status="active" />
                <NetworkConnection x1={440} y1={155} x2={555} y2={230} label="WAN MPLS" status="animated" />

                <NetworkNode node={{ id: 'eng', label: 'Engineering', sublabel: '60 Hosts', type: 'pc', x: 110, y: 85, status: 'healthy' }} />
                <NetworkNode node={{ id: 'fin', label: 'Servers', sublabel: 'Core LAN', type: 'server', x: 110, y: 230, status: 'healthy' }} />
                <NetworkNode node={{ id: 'sw', label: 'Core Switch', sublabel: 'CAM Table', type: 'switch', x: 280, y: 155, status: 'healthy' }} />
                <NetworkNode node={{ id: 'rtr', label: 'Edge Router', sublabel: '203.0.113.14', type: 'router', x: 440, y: 155, status: 'healthy' }} />
                <NetworkNode node={{ id: 'inet', label: 'IPv6 / Cloud', sublabel: '2001:db8::/32', type: 'cloud', x: 560, y: 85, status: 'healthy' }} />
                <NetworkNode node={{ id: 'lon', label: 'London WAN', sublabel: '5,570 km', type: 'ap', x: 560, y: 230, status: 'healthy' }} />
              </NetworkCanvas>
            </div>
          </div>
        </div>

        {/* Clean 4-Metric Strip */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-zinc-200 dark:border-zinc-800 py-5">
          <div>
            <div className="text-xl font-display font-bold tabular-nums">13</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">Missions</div>
          </div>
          <div>
            <div className="text-xl font-display font-bold tabular-nums">13</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">Interactive Labs</div>
          </div>
          <div>
            <div className="text-xl font-display font-bold tabular-nums">12</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">Skill Badges</div>
          </div>
          <div>
            <div className="text-xl font-display font-bold tabular-nums">100%</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">Browser-Based</div>
          </div>
        </div>
      </section>

      {/* Compact Curriculum List */}
      <section id="curriculum" className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-zinc-50">
            Curriculum Roadmap
          </h2>
          <button
            type="button"
            onClick={() => navigate('#/missions')}
            className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:underline whitespace-nowrap"
          >
            Open Mission Map →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {MISSIONS.map((m) => {
            const done = progress.completedMissionIds.includes(m.id);
            const unlocked = progress.unlockedMissionIds.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => navigate(unlocked ? `#/mission/${m.id}` : '#/missions')}
                className="text-left rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-400 dark:hover:border-zinc-600 px-4 py-3.5 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-zinc-500 dark:text-zinc-400">
                    {m.code}
                  </span>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                </div>
                <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mt-1 truncate">
                  {m.title}
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                  {m.topic}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <span>Project Network Zero · Developed by Code n Co (Cyber Security)</span>
          <span>Saved locally in browser</span>
        </div>
      </footer>
    </div>
  );
};
