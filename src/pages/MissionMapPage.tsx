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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-5">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            Missions
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Complete the scenario task in each mission to unlock the next one.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            {(
              [
                ['all', 'All'],
                ['available', 'Open'],
                ['completed', 'Done'],
                ['locked', 'Locked'],
              ] as [StatusFilter, string][]
            ).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                onClick={() => setStatusFilter(val)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  statusFilter === val
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'text-zinc-600 dark:text-zinc-400'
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
            className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200"
          >
            <option value="All">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 text-center space-y-2">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            No missions match your filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('all');
              setDifficultyFilter('All');
            }}
            className="text-xs text-zinc-700 dark:text-zinc-300 underline"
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
                className={`rounded-xl border p-4 flex flex-col justify-between gap-4 transition-colors ${
                  done
                    ? 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900'
                    : unlocked
                    ? 'border-zinc-400 dark:border-zinc-700 bg-white dark:bg-zinc-900'
                    : 'border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/60 dark:bg-zinc-900/40 opacity-60'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-mono font-semibold text-zinc-600 dark:text-zinc-300">
                      {m.code} · {m.difficulty} · {totalXpPossible} XP
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium">
                      {done ? (
                        <span className="text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Done
                        </span>
                      ) : unlocked ? (
                        <span className="text-zinc-900 dark:text-zinc-100 inline-flex items-center gap-1">
                          <PlayCircle className="w-3.5 h-3.5" /> Open
                        </span>
                      ) : (
                        <span className="text-zinc-400 inline-flex items-center gap-1">
                          <Lock className="w-3.5 h-3.5" /> Locked
                        </span>
                      )}
                    </span>
                  </div>

                  <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                    {m.title}
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {m.topic}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-zinc-200 dark:border-zinc-800 text-xs">
                  <span className="text-zinc-500 font-mono tabular-nums">
                    {rec
                      ? `Lessons ${rec.completedLessons.length}/${m.lessons.length} · Task ${rec.bestScore}/${m.assessment.length}`
                      : m.briefing.estimatedTime}
                  </span>
                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => navigate(`#/mission/${m.id}`)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      unlocked
                        ? 'bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950'
                        : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed'
                    }`}
                  >
                    {done ? 'Review' : unlocked ? 'Start' : 'Locked'}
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
