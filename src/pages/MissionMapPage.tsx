import React, { useState } from 'react';
import { CheckCircle2, Lock, PlayCircle } from 'lucide-react';
import { MISSIONS } from '../data/missions';
import { DifficultyLevel, StudentProgress } from '../types/network';

interface MissionMapPageProps {
  progress: StudentProgress;
  navigate: (route: string) => void;
}

type StatusFilter = 'all' | 'available' | 'completed' | 'locked';

export const MissionMapPage: React.FC<MissionMapPageProps> = ({ progress, navigate }) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | DifficultyLevel>('All');

  const filtered = MISSIONS.filter((m) => {
    const done = progress.completedMissionIds.includes(m.id);
    const unlocked = progress.unlockedMissionIds.includes(m.id);

    if (statusFilter === 'completed' && !done) return false;
    if (statusFilter === 'available' && (!unlocked || done)) return false;
    if (statusFilter === 'locked' && unlocked) return false;
    if (difficultyFilter !== 'All' && m.difficulty !== difficultyFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
            NexaTech Mission Map
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Complete each mission’s practical lab and scenario assessment to unlock the next assignment. Completed missions remain open for review anytime.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-900 border border-slate-300 dark:border-slate-800">
            {(
              [
                ['all', 'All'],
                ['available', 'Open'],
                ['completed', 'Completed'],
                ['locked', 'Locked'],
              ] as [StatusFilter, string][]
            ).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                onClick={() => setStatusFilter(val)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  statusFilter === val
                    ? 'bg-white dark:bg-sky-600 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter by difficulty"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as 'All' | DifficultyLevel)}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-800 dark:text-slate-200"
          >
            <option value="All">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-8 text-center space-y-2">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            No missions match the selected filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('all');
              setDifficultyFilter('All');
            }}
            className="text-xs text-sky-600 dark:text-sky-400 hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((m) => {
            const done = progress.completedMissionIds.includes(m.id);
            const unlocked = progress.unlockedMissionIds.includes(m.id);
            const rec = progress.missionRecords[m.id];
            const totalXpPossible = m.xpReward.lesson + m.xpReward.lab + m.xpReward.assessment;

            return (
              <div
                key={m.id}
                className={`rounded-xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                  done
                    ? 'border-emerald-500/35 bg-white dark:bg-[#0F172A]'
                    : unlocked
                    ? 'border-sky-500/40 bg-white dark:bg-[#0F172A]'
                    : 'border-slate-200 dark:border-slate-800/80 bg-slate-100/70 dark:bg-[#0B1120]/60 opacity-70'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-semibold text-sky-600 dark:text-sky-400">
                        Mission {String(m.id).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{m.difficulty}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{totalXpPossible} XP</span>
                    </div>
                    <span className="flex items-center gap-1 font-medium">
                      {done ? (
                        <span className="text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                        </span>
                      ) : unlocked ? (
                        <span className="text-sky-600 dark:text-sky-400 inline-flex items-center gap-1">
                          <PlayCircle className="w-3.5 h-3.5" /> Available
                        </span>
                      ) : (
                        <span className="text-slate-400 inline-flex items-center gap-1">
                          <Lock className="w-3.5 h-3.5" /> Locked
                        </span>
                      )}
                    </span>
                  </div>

                  <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {m.title}
                  </h2>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Topic: {m.topic}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {m.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs">
                  <span className="text-slate-500 font-mono tabular-nums">
                    {rec
                      ? `Lessons ${rec.completedLessons.length}/${m.lessons.length} · Lab ${
                          rec.labCompleted ? 'Done' : 'Open'
                        } · Quiz ${rec.bestScore}/${m.assessment.length}`
                      : `Estimated: ${m.briefing.estimatedTime}`}
                  </span>
                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => navigate(`#/mission/${m.id}`)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      unlocked
                        ? 'bg-sky-600 hover:bg-sky-500 text-white'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {done ? 'Review Mission' : unlocked ? 'Enter Mission' : 'Locked'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
