import React from 'react';
import { ArrowRight, CheckCircle2, Layers, Network, Shield, Terminal } from 'lucide-react';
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
    <div className="min-h-screen bg-slate-50 dark:bg-[#070B14] text-slate-900 dark:text-slate-100">
      {/* Strict 3-Zone Top Bar */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0B1120]/90 backdrop-blur">
        <div className="max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => navigate('#/')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0"
          >
            Project Network Zero
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <button
              type="button"
              onClick={() => navigate('#/dashboard')}
              className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => navigate('#/missions')}
              className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              Missions
            </button>
            <button
              type="button"
              onClick={() => navigate('#/achievements')}
              className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              Achievements
            </button>
            <a
              href="#curriculum"
              className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              Curriculum
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => navigate(hasStarted ? '#/dashboard' : `#/mission/${nextMissionId}`)}
              className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              {hasStarted ? 'Open Command Center' : 'Start Learning'}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="text-xs font-medium text-sky-600 dark:text-sky-400">
              NexaTech Junior Network Engineer Program · 13 Interactive Missions · Browser-Local
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 text-balance leading-[1.12]">
              Learn Networking. Complete Missions. Become the Engineer.
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              Welcome to NexaTech. Your first assignment is waiting. Step into a growing engineering company—solve real outages, wire topologies, inspect live frames, calculate VLSM subnets, and deploy dual-stack IPv6 inside browser-based interactive labs.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate(hasStarted ? `#/mission/${nextMissionId}` : '#/mission/1')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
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
              {hasStarted && (
                <button
                  type="button"
                  onClick={onRequestNewSession}
                  className="px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  New Student? Start Fresh
                </button>
              )}
              <button
                type="button"
                onClick={() => navigate('#/missions')}
                className="px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-slate-400 text-slate-800 dark:text-slate-200 text-sm font-medium transition-colors whitespace-nowrap"
              >
                View All 13 Missions
              </button>
            </div>
            {allProfiles.length > 1 && (
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>Active local session:</span>
                <select
                  aria-label="Switch local student profile"
                  value={progress.id}
                  onChange={(e) => onSwitchProfile(e.target.value)}
                  className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs text-slate-900 dark:text-slate-100"
                >
                  {allProfiles.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nickname} ({p.completedMissionIds.length}/13 · {p.totalXp} XP)
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="text-xs text-slate-500 dark:text-slate-400 pt-1">
              100% client-side interactive simulations · Individual sessions saved locally per browser
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-4 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  NexaTech Production Topology Target
                </span>
                <span className="font-mono">HQ + London WAN + IPv6</span>
              </div>
              <NetworkCanvas
                width={640}
                height={310}
                ariaLabel="Overview diagram of NexaTech corporate network architecture"
              >
                <NetworkConnection x1={120} y1={85} x2={280} y2={155} label="VLAN 10 · /26" status="animated" />
                <NetworkConnection x1={120} y1={230} x2={280} y2={155} label="VLAN 20 · /27" status="active" />
                <NetworkConnection x1={280} y1={155} x2={440} y2={155} label="192.168.10.1" status="animated" />
                <NetworkConnection x1={440} y1={155} x2={555} y2={85} label="NAT / IPv6" status="active" />
                <NetworkConnection x1={440} y1={155} x2={555} y2={230} label="WAN MPLS" status="animated" />

                <NetworkNode node={{ id: 'eng', label: 'Engineering', sublabel: '60 Hosts', type: 'pc', x: 110, y: 85, status: 'healthy' }} />
                <NetworkNode node={{ id: 'fin', label: 'Servers & Fin', sublabel: 'Core LAN', type: 'server', x: 110, y: 230, status: 'healthy' }} />
                <NetworkNode node={{ id: 'sw', label: 'Core Switch', sublabel: 'CAM Table', type: 'switch', x: 280, y: 155, status: 'healthy' }} />
                <NetworkNode node={{ id: 'rtr', label: 'Edge Router', sublabel: '203.0.113.14', type: 'router', x: 440, y: 155, status: 'healthy' }} />
                <NetworkNode node={{ id: 'inet', label: 'IPv6 / Cloud', sublabel: '2001:db8::/32', type: 'cloud', x: 560, y: 85, status: 'healthy' }} />
                <NetworkNode node={{ id: 'lon', label: 'London WAN', sublabel: '5,570 km', type: 'ap', x: 560, y: 230, status: 'healthy' }} />
              </NetworkCanvas>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 border-y border-slate-200 dark:border-slate-800 py-6">
          <div>
            <div className="text-2xl font-display font-bold tabular-nums text-slate-900 dark:text-slate-50">13 Missions</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Sequential syllabus progression</div>
          </div>
          <div>
            <div className="text-2xl font-display font-bold tabular-nums text-slate-900 dark:text-slate-50">13 Interactive Labs</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Topology, CAM, packet & VLSM tools</div>
          </div>
          <div>
            <div className="text-2xl font-display font-bold tabular-nums text-slate-900 dark:text-slate-50">12 Badges</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Earned from verified engineering tasks</div>
          </div>
          <div>
            <div className="text-2xl font-display font-bold tabular-nums text-slate-900 dark:text-slate-50">0 Dependencies</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Static client-side learning environment</div>
          </div>
        </div>
      </section>

      {/* Learning Objectives & Architecture */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
            Engineering Practice Beyond Memorization
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Every mission pairs NexaTech operational incidents with undergraduate-level technical theory, visual diagrams, and interactive labs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: Network,
              title: 'Physical & Topology Design',
              desc: 'Wire nodes, test Star/Mesh/Ring resilience, and place Switches, Routers, Modems, and Access Points accurately.',
            },
            {
              icon: Layers,
              title: 'Protocol Stacks & PDUs',
              desc: 'Trace OSI and TCP/IP layers, animate encapsulation headers and FCS trailers, and inspect wire captures.',
            },
            {
              icon: Terminal,
              title: 'IPv4, NAT & VLSM Subnetting',
              desc: 'Convert binary octets, audit RFC 1918 vs. Public NAT boundaries, and allocate zero-overlap department subnets.',
            },
            {
              icon: Shield,
              title: '128-Bit IPv6 Architecture',
              desc: 'Compress and expand hextets per RFC 5952, classify Global Unicast and Link-Local types, and graduate.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-5 space-y-2.5"
              >
                <Icon className="w-5 h-5 text-sky-500" />
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{card.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Complete 13-Mission Syllabus Overview */}
      <section id="curriculum" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
              13-Mission Syllabus Roadmap
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Complete missions sequentially to unlock NexaTech’s full enterprise network upgrade.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('#/missions')}
            className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline whitespace-nowrap"
          >
            Open Interactive Mission Map →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MISSIONS.map((m) => {
            const done = progress.completedMissionIds.includes(m.id);
            const unlocked = progress.unlockedMissionIds.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => navigate(unlocked ? `#/mission/${m.id}` : '#/missions')}
                className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] hover:border-sky-500/50 p-4 space-y-2 transition-colors"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono font-semibold text-sky-600 dark:text-sky-400">
                    {m.code} · {m.difficulty}
                  </span>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                </div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{m.title}</h3>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{m.topic}</div>
                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {m.summary}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>Project Network Zero · Completely developed by Code n Co (Cyber Security)</span>
          <span>Progress is stored locally in your browser (not synced across devices).</span>
        </div>
      </footer>
    </div>
  );
};
