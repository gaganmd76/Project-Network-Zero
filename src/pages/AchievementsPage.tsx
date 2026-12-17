import React from 'react';
import { Award, Lock, Printer } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { MISSIONS } from '../data/missions';
import { StudentProgress } from '../types/network';
import { AchievementCard } from '../components/shared/FeedbackPanel';
import { AchievementFlashcard } from '../components/achievements/AchievementFlashcard';

interface AchievementsPageProps {
  progress: StudentProgress;
  navigate: (route: string) => void;
}

export const AchievementsPage: React.FC<AchievementsPageProps> = ({
  progress,
  navigate,
}) => {
  const allComplete = progress.completedMissionIds.length >= MISSIONS.length;
  const completionDate = progress.courseCompletedAt
    ? new Date(progress.courseCompletedAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });

  return (
    <div className="space-y-6">
      <div className="no-print border-b border-zinc-200 dark:border-zinc-800 pb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            Badges & Certificate
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            {progress.earnedAchievementIds.length}/{ACHIEVEMENTS.length} badges · {progress.completedMissionIds.length}/{MISSIONS.length} missions · {progress.totalXp} XP
          </p>
        </div>
        {allComplete && (
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            <span>Print Certificate</span>
          </button>
        )}
      </div>

      {allComplete ? (
        <>
          <section className="no-print">
            <AchievementFlashcard progress={progress} completionDate={completionDate} />
          </section>

          <section>
            <div className="print-only-certificate rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-8 text-center space-y-5">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 mx-auto">
                <Award className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  PROJECT NETWORK ZERO
                </div>
                <h2 className="font-display text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                  Certificate of Completion
                </h2>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Awarded to</p>
              <div className="font-display text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                {progress.nickname}
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-xl mx-auto leading-relaxed">
                For completing all {MISSIONS.length} simulated NexaTech networking missions, interactive labs, and assessments.
              </p>
              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto pt-4 border-t border-zinc-200 dark:border-zinc-800 text-xs">
                <div>
                  <div className="text-zinc-500">Date</div>
                  <div className="font-semibold text-zinc-900 dark:text-zinc-100 mt-0.5">{completionDate}</div>
                </div>
                <div>
                  <div className="text-zinc-500">Missions</div>
                  <div className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 mt-0.5">
                    {progress.completedMissionIds.length}/{MISSIONS.length}
                  </div>
                </div>
                <div>
                  <div className="text-zinc-500">Total XP</div>
                  <div className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 mt-0.5">
                    {progress.totalXp} XP
                  </div>
                </div>
              </div>
              <p className="text-xs text-zinc-500 pt-1">
                Completely developed by Code n Co (Cyber Security)
              </p>
            </div>
          </section>
        </>
      ) : (
        <div className="no-print rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Certificate & Shareable Flashcard Locked
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Complete all 13 missions ({progress.completedMissionIds.length}/13 done) to unlock both.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('#/missions')}
            className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold whitespace-nowrap shrink-0"
          >
            Continue Missions
          </button>
        </div>
      )}

      <section className="no-print space-y-3">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Badges
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {ACHIEVEMENTS.map((ach) => (
            <AchievementCard
              key={ach.id}
              achievement={ach}
              unlocked={progress.earnedAchievementIds.includes(ach.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
