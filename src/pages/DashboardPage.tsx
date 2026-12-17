import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Lock, Pencil, Trash2, UserPlus } from 'lucide-react';
import { MISSIONS } from '../data/missions';
import { ACHIEVEMENTS } from '../data/achievements';
import { StudentProgress } from '../types/network';
import { computeLevelFromXp } from '../utils/storage';
import { ProgressTracker } from '../components/shared/FeedbackPanel';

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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-5">
        <div className="space-y-1">
          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            Level {levelInfo.level} · {levelInfo.title}
          </div>
          {editingName ? (
            <form onSubmit={handleSaveName} className="flex items-center gap-2">
              <input
                type="text"
                maxLength={32}
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                aria-label="Engineer nickname"
                className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-1.5 text-base font-semibold text-zinc-900 dark:text-zinc-100"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 text-xs font-semibold"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setEditingName(false)}
                className="px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs"
              >
                Cancel
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                {progress.nickname}
              </h1>
              <button
                type="button"
                aria-label="Edit engineer nickname"
                onClick={() => {
                  setNameDraft(progress.nickname);
                  setEditingName(true);
                }}
                className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                <Pencil className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onRequestNewSession}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 hover:border-zinc-500 text-xs font-semibold text-zinc-800 dark:text-zinc-200 transition-colors whitespace-nowrap"
          >
            <UserPlus className="w-4 h-4" />
            <span>New Student</span>
          </button>
          <button
            type="button"
            onClick={() => navigate(`#/mission/${availableNext.id}`)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <span>
              {completedCount === MISSIONS.length
                ? 'Review Mission 13'
                : `Continue ${availableNext.code}`}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 4 Clean KPI Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
          <div className="text-xs text-zinc-500">Experience</div>
          <div className="text-2xl font-display font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100 mt-1">
            {progress.totalXp} XP
          </div>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
          <div className="text-xs text-zinc-500">Completed</div>
          <div className="text-2xl font-display font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100 mt-1">
            {completedCount}/{MISSIONS.length}
          </div>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
          <div className="text-xs text-zinc-500">Unlocked</div>
          <div className="text-2xl font-display font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100 mt-1">
            {progress.unlockedMissionIds.length}/{MISSIONS.length}
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate('#/achievements')}
          className="text-left rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-400 dark:hover:border-zinc-600 p-4 transition-colors"
        >
          <div className="text-xs text-zinc-500">Badges Earned</div>
          <div className="text-2xl font-display font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100 mt-1">
            {progress.earnedAchievementIds.length}/{ACHIEVEMENTS.length}
          </div>
        </button>
      </div>

      {/* Compact Student Sessions */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Student Sessions ({allProfiles.length})
          </h2>
          <button
            type="button"
            onClick={onRequestNewSession}
            className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:underline whitespace-nowrap"
          >
            + Add Student
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {allProfiles.map((prof) => {
            const isActive = prof.id === progress.id;
            return (
              <div
                key={prof.id}
                className={`rounded-lg border px-3 py-2.5 flex items-center justify-between gap-2 ${
                  isActive
                    ? 'border-zinc-900 dark:border-zinc-100 bg-zinc-100/80 dark:bg-zinc-800/70'
                    : 'border-zinc-200 dark:border-zinc-800'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                    {prof.nickname}
                  </div>
                  <div className="text-[11px] font-mono text-zinc-500 tabular-nums">
                    {prof.completedMissionIds.length}/13 · {prof.totalXp} XP
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {!isActive && (
                    <button
                      type="button"
                      onClick={() => onSwitchProfile(prof.id)}
                      className="px-2 py-1 rounded border border-zinc-300 dark:border-zinc-700 hover:border-zinc-500 text-[11px] font-medium text-zinc-700 dark:text-zinc-200"
                    >
                      Use
                    </button>
                  )}
                  {allProfiles.length > 1 && (
                    <button
                      type="button"
                      aria-label={`Remove session ${prof.nickname}`}
                      onClick={() => onDeleteProfile(prof.id)}
                      className="p-1 rounded text-zinc-400 hover:text-rose-500"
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

      {/* Course Progress & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Mission Progress
            </h2>
            <button
              type="button"
              onClick={() => navigate('#/missions')}
              className="text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:underline"
            >
              Mission Map →
            </button>
          </div>

          <ProgressTracker
            label="Overall Progress"
            current={completedCount}
            total={MISSIONS.length}
            unitLabel="missions"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-1">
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
                      ? 'border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/40'
                      : unlocked
                      ? 'border-zinc-400 dark:border-zinc-600 bg-white dark:bg-zinc-900 hover:border-zinc-900 dark:hover:border-zinc-300'
                      : 'border-zinc-200 dark:border-zinc-800 opacity-45 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                    <span className="font-semibold">{m.code}</span>
                    {done ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    ) : !unlocked ? (
                      <Lock className="w-3 h-3 text-zinc-400" />
                    ) : null}
                  </div>
                  <div className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate mt-1">
                    {m.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-3">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Recent Activity
          </h2>
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {progress.recentActivity.slice(0, 4).map((act) => (
              <div key={act.id} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                <span className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {act.message}
                </span>
                {act.xpEarned > 0 && (
                  <span className="font-mono text-zinc-500 dark:text-zinc-400 shrink-0 tabular-nums">
                    +{act.xpEarned} XP
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
