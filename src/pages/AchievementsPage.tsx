import React from 'react';
import { Award, Printer } from 'lucide-react';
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
    <div className="space-y-8">
      <div className="no-print border-b border-slate-200 dark:border-slate-800 pb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
            Achievements & Completion Certificate
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Earned {progress.earnedAchievementIds.length} of {ACHIEVEMENTS.length} engineering badges through verified labs and assessments.
          </p>
        </div>
        <div className="text-xs font-mono tabular-nums text-slate-500">
          Missions Completed: {progress.completedMissionIds.length}/{MISSIONS.length} · Total XP: {progress.totalXp}
        </div>
      </div>

      {/* Shareable Achievement Flashcard (unlocked after all 13 levels) */}
      <section className="no-print space-y-4">
        {allComplete ? (
          <AchievementFlashcard progress={progress} completionDate={completionDate} />
        ) : (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Shareable Achievement Flashcard ({progress.completedMissionIds.length}/{MISSIONS.length} Levels Completed)
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Complete all 13 missions to unlock your downloadable &amp; shareable Project Network Zero achievement flashcard.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('#/missions')}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-sky-500 text-xs font-semibold whitespace-nowrap shrink-0"
            >
              View Missions
            </button>
          </div>
        )}
      </section>

      {/* Completion Certificate Section */}
      <section className="space-y-4">
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Course Completion Certificate
          </h2>
          {allComplete && (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
          )}
        </div>

        {allComplete ? (
          <div className="print-only-certificate rounded-xl border-2 border-sky-500/40 bg-white dark:bg-[#0F172A] p-8 sm:p-10 text-center space-y-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-sky-500/15 text-sky-500 mx-auto">
              <Award className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-mono text-sky-600 dark:text-sky-400">
                PROJECT NETWORK ZERO
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
                Certificate of Networking Fundamentals Completion
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
              This self-generated record certifies that
            </p>
            <div className="font-display text-2xl font-bold text-sky-600 dark:text-sky-400">
              {progress.nickname}
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
              has completed all {MISSIONS.length} simulated NexaTech engineering missions, interactive laboratories, and scenario assessments covering network architecture, topologies, hardware, OSI &amp; TCP/IP, encapsulation, packet inspection, MAC switching, IPv4, NAT, CIDR, VLSM subnetting, and IPv6 fundamentals.
            </p>
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto pt-4 border-t border-slate-200 dark:border-slate-800 text-xs">
              <div>
                <div className="text-slate-500">Completion Date</div>
                <div className="font-semibold text-slate-900 dark:text-slate-100 mt-0.5">{completionDate}</div>
              </div>
              <div>
                <div className="text-slate-500">Missions Completed</div>
                <div className="font-mono font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                  {progress.completedMissionIds.length} / {MISSIONS.length}
                </div>
              </div>
              <div>
                <div className="text-slate-500">Total XP Earned</div>
                <div className="font-mono font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                  {progress.totalXp} XP
                </div>
              </div>
            </div>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400 pt-1">
              Completely developed by Code n Co (Cyber Security)
            </p>
            <p className="text-[11px] text-slate-500">
              Self-generated browser learning certificate for personal study verification. Not an accredited academic or vendor certification.
            </p>
          </div>
        ) : (
          <div className="no-print rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Certificate Locked ({progress.completedMissionIds.length}/{MISSIONS.length} Missions Completed)
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Complete all 13 NexaTech missions (including Mission 13’s IPv6 upgrade and capstone assessment) to unlock your printable self-generated completion certificate.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('#/missions')}
              className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold whitespace-nowrap shrink-0"
            >
              Continue Missions
            </button>
          </div>
        )}
      </section>

      {/* Achievement Gallery */}
      <section className="no-print space-y-4">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          All Engineering Badges
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
