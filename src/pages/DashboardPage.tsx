import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Lock, Pencil, Trash2, UserPlus } from 'lucide-react';
import { MISSIONS } from '../data/missions';
import { ACHIEVEMENTS } from '../data/achievements';
import { StudentProgress } from '../types/network';
import { computeLevelFromXp } from '../utils/storage';
import { AchievementCard, ProgressTracker } from '../components/shared/FeedbackPanel';

interface DashboardPageProps {
  progress: StudentProgress;
  allProfiles: StudentProgress[];
  navigate: (route: string) => void;
  onUpdateNickname: (nickname: string) => void;
  onRequestNewSession: () => void;
  onSwitchProfile: (profileId: string) => void;
  onDeleteProfile: (profileId: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  progress,
  allProfiles,
  navigate,
  onUpdateNickname,
  onRequestNewSession,
  onSwitchProfile,
  onDeleteProfile,
}) => {
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(progress.nickname);

  const levelInfo = computeLevelFromXp(progress.totalXp);
  const completedCount = progress.completedMissionIds.length;
  const availableNext =
    MISSIONS.find(
      (m) =>
        progress.unlockedMissionIds.includes(m.id) &&
        !progress.completedMissionIds.includes(m.id)
    ) ?? MISSIONS[MISSIONS.length - 1];

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameDraft.trim() || 'Junior Engineer';
    onUpdateNickname(trimmed);
    setEditingName(false);
  };

  return (
    <div className="space-y-8">
      {/* Header & Profile Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>NexaTech Network Operations Center</span>
            <span aria-hidden="true">·</span>
            <span>Level {levelInfo.level} — {levelInfo.title}</span>
          </div>
          {editingName ? (
            <form onSubmit={handleSaveName} className="flex items-center gap-2">
              <input
                type="text"
                maxLength={32}
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                aria-label="Engineer nickname"
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-base font-semibold text-slate-900 dark:text-slate-100"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setEditingName(false)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs"
              >
                Cancel
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2.5">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
                {progress.nickname}
              </h1>
              <button
                type="button"
                aria-label="Edit engineer nickname"
                onClick={() => {
                  setNameDraft(progress.nickname);
                  setEditingName(true);
                }}
                className="p-1.5 rounded-md text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              >
                <Pencil className="w-4 h-4" />
              </button>
            </div>
          )}
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Individual session stored locally in this browser. Not synchronized across devices.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onRequestNewSession}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-sky-500 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap"
          >
            <UserPlus className="w-4 h-4" />
            <span>New Student Session</span>
          </button>
          <button
            type="button"
            onClick={() => navigate(`#/mission/${availableNext.id}`)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <span>
              {completedCount === MISSIONS.length
                ? 'Review Final Mission 13'
                : `Continue ${availableNext.code}: ${availableNext.title}`}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-4 space-y-1">
          <div className="text-xs text-slate-500">Total Experience</div>
          <div className="text-2xl font-display font-bold font-mono tabular-nums text-sky-600 dark:text-sky-400">
            {progress.totalXp} XP
          </div>
          <div className="text-xs text-slate-500">Level {levelInfo.level} · {levelInfo.progressPercent}% to next</div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-4 space-y-1">
          <div className="text-xs text-slate-500">Completed Missions</div>
          <div className="text-2xl font-display font-bold font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
            {completedCount} / {MISSIONS.length}
          </div>
          <div className="text-xs text-slate-500">{Math.round((completedCount / MISSIONS.length) * 100)}% curriculum</div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-4 space-y-1">
          <div className="text-xs text-slate-500">Available Missions</div>
          <div className="text-2xl font-display font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
            {progress.unlockedMissionIds.length}
          </div>
          <div className="text-xs text-slate-500">
            {MISSIONS.length - progress.unlockedMissionIds.length} remaining locked
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-4 space-y-1">
          <div className="text-xs text-slate-500">Earned Badges</div>
          <div className="text-2xl font-display font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
            {progress.earnedAchievementIds.length} / {ACHIEVEMENTS.length}
          </div>
          <div className="text-xs text-slate-500">
            <button
              type="button"
              onClick={() => navigate('#/achievements')}
              className="text-sky-600 dark:text-sky-400 hover:underline"
            >
              View badges & certificate
            </button>
          </div>
        </div>
      </div>

      {/* Local Student Sessions Manager */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Local Student Sessions ({allProfiles.length})
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Each student session tracks its own missions, XP, and certificate independently in this browser without affecting other learners.
            </p>
          </div>
          <button
            type="button"
            onClick={onRequestNewSession}
            className="px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            + Start Fresh Newcomer Session
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {allProfiles.map((prof) => {
            const isActive = prof.id === progress.id;
            return (
              <div
                key={prof.id}
                className={`rounded-lg border p-3.5 flex items-center justify-between gap-3 ${
                  isActive
                    ? 'border-sky-500 bg-sky-500/10'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {prof.nickname} {isActive && <span className="text-sky-500">(Active)</span>}
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 tabular-nums mt-0.5">
                    {prof.completedMissionIds.length}/{MISSIONS.length} Missions · {prof.totalXp} XP
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {!isActive && (
                    <button
                      type="button"
                      onClick={() => onSwitchProfile(prof.id)}
                      className="px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 hover:border-sky-500 text-xs font-medium text-slate-700 dark:text-slate-200"
                    >
                      Switch
                    </button>
                  )}
                  {allProfiles.length > 1 && (
                    <button
                      type="button"
                      aria-label={`Remove session ${prof.nickname}`}
                      onClick={() => onDeleteProfile(prof.id)}
                      className="p-1.5 rounded-md text-slate-400 hover:text-rose-500"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Course Progress & Next Assignment */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-5 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Mission Progression Track
            </h2>
            <button
              type="button"
              onClick={() => navigate('#/missions')}
              className="text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline"
            >
              Full Map →
            </button>
          </div>

          <ProgressTracker
            label="Overall Course Completion"
            current={completedCount}
            total={MISSIONS.length}
            unitLabel="missions"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 pt-1">
            {MISSIONS.map((m) => {
              const done = progress.completedMissionIds.includes(m.id);
              const unlocked = progress.unlockedMissionIds.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => navigate(`#/mission/${m.id}`)}
                  className={`rounded-lg border p-2.5 text-left transition-colors ${
                    done
                      ? 'border-emerald-500/35 bg-emerald-500/10'
                      : unlocked
                      ? 'border-sky-500/40 bg-sky-500/10 hover:bg-sky-500/15'
                      : 'border-slate-200 dark:border-slate-800 opacity-55 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="font-semibold">{m.code}</span>
                    {done ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    ) : !unlocked ? (
                      <Lock className="w-3 h-3 text-slate-400" />
                    ) : (
                      <span className="text-sky-500">Active</span>
                    )}
                  </div>
                  <div className="text-xs font-medium text-slate-900 dark:text-slate-100 truncate mt-1">
                    {m.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-5 space-y-4">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Recent Engineering Activity
          </h2>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {progress.recentActivity.slice(0, 6).map((act) => (
              <div key={act.id} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                <span className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {act.message}
                </span>
                {act.xpEarned > 0 && (
                  <span className="font-mono text-sky-600 dark:text-sky-400 shrink-0 tabular-nums">
                    +{act.xpEarned} XP
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Achievement Highlights */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Achievement Badges
          </h2>
          <button
            type="button"
            onClick={() => navigate('#/achievements')}
            className="text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline"
          >
            View all {ACHIEVEMENTS.length} badges →
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENTS.slice(0, 6).map((ach) => (
            <AchievementCard
              key={ach.id}
              achievement={ach}
              unlocked={progress.earnedAchievementIds.includes(ach.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
