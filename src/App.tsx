import { useCallback, useEffect, useState } from 'react';
import { getMissionById, MISSIONS } from './data/missions';
import { StudentProgress } from './types/network';
import {
  applyThemeToDocument,
  createEmptyMissionRecord,
  evaluateAchievements,
  loadProgress,
  resetProgressStorage,
  saveProgress,
} from './utils/storage';
import { AppShell } from './components/layout/AppShell';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { MissionMapPage } from './pages/MissionMapPage';
import { MissionWorkspacePage } from './pages/MissionWorkspacePage';
import { AchievementsPage } from './pages/AchievementsPage';
import { XPNotification } from './components/shared/FeedbackPanel';

function parseHashRoute(): string {
  const hash = window.location.hash;
  if (!hash || hash === '#') return '#/';
  return hash;
}

export default function App() {
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());
  const [route, setRoute] = useState<string>(() => parseHashRoute());
  const [toast, setToast] = useState<{ message: string | null; xp: number }>({
    message: null,
    xp: 0,
  });
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  // Sync theme on mount and change
  useEffect(() => {
    applyThemeToDocument(progress.theme);
  }, [progress.theme]);

  // Persist progress automatically
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Listen to browser hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setRoute(next);
      setProgress((prev) => ({ ...prev, lastVisitedRoute: next }));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextRoute: string) => {
    window.location.hash = nextRoute.replace(/^#/, '');
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const showToast = useCallback((message: string, xp: number) => {
    setToast({ message, xp });
    window.setTimeout(() => {
      setToast((prev) => (prev.message === message ? { message: null, xp: 0 } : prev));
    }, 4500);
  }, []);

  const handleToggleTheme = () => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const handleUpdateNickname = (nickname: string) => {
    setProgress((prev) => ({ ...prev, nickname }));
  };

  const handleCompleteLesson = (missionId: number, lessonId: string) => {
    const mission = getMissionById(missionId);
    if (!mission) return;

    setProgress((prev) => {
      const rec = prev.missionRecords[missionId] ?? createEmptyMissionRecord(mission.assessment.length);
      const alreadyLesson = rec.completedLessons.includes(lessonId);
      const alreadyXp = rec.awardedLessonXp.includes(lessonId);

      if (alreadyLesson && alreadyXp) return prev;

      const xpPerLesson = Math.round(mission.xpReward.lesson / mission.lessons.length);
      const gainedXp = alreadyXp ? 0 : xpPerLesson;

      const nextRec = {
        ...rec,
        completedLessons: alreadyLesson ? rec.completedLessons : [...rec.completedLessons, lessonId],
        awardedLessonXp: alreadyXp ? rec.awardedLessonXp : [...rec.awardedLessonXp, lessonId],
      };

      const draft: StudentProgress = {
        ...prev,
        totalXp: prev.totalXp + gainedXp,
        missionRecords: { ...prev.missionRecords, [missionId]: nextRec },
        recentActivity:
          gainedXp > 0
            ? [
                {
                  id: `lesson-${lessonId}-${Date.now()}`,
                  timestamp: new Date().toISOString(),
                  message: `Completed ${mission.code} lesson check`,
                  xpEarned: gainedXp,
                },
                ...prev.recentActivity,
              ].slice(0, 15)
            : prev.recentActivity,
      };

      if (gainedXp > 0) showToast(`Lesson verified (${mission.code})`, gainedXp);
      return evaluateAchievements(draft).updated;
    });
  };

  const finalizeMissionCompletion = (
    state: StudentProgress,
    missionId: number
  ): StudentProgress => {
    const rec = state.missionRecords[missionId];
    if (!rec || !rec.labCompleted || !rec.assessmentPassed) return state;

    const alreadyCompleted = state.completedMissionIds.includes(missionId);
    const nextCompleted = alreadyCompleted
      ? state.completedMissionIds
      : [...state.completedMissionIds, missionId];
    const nextUnlocked =
      missionId < MISSIONS.length && !state.unlockedMissionIds.includes(missionId + 1)
        ? [...state.unlockedMissionIds, missionId + 1]
        : state.unlockedMissionIds;

    const allDone = nextCompleted.length >= MISSIONS.length;
    return {
      ...state,
      completedMissionIds: nextCompleted,
      unlockedMissionIds: nextUnlocked,
      courseCompletedAt:
        allDone && !state.courseCompletedAt ? new Date().toISOString() : state.courseCompletedAt,
    };
  };

  const handleCompleteLab = (missionId: number) => {
    const mission = getMissionById(missionId);
    if (!mission) return;

    setProgress((prev) => {
      const rec = prev.missionRecords[missionId] ?? createEmptyMissionRecord(mission.assessment.length);
      if (rec.labCompleted && rec.awardedLabXp) return prev;

      const gainedXp = rec.awardedLabXp ? 0 : mission.xpReward.lab;
      const nextRec = {
        ...rec,
        labCompleted: true,
        awardedLabXp: true,
      };

      let draft: StudentProgress = {
        ...prev,
        totalXp: prev.totalXp + gainedXp,
        missionRecords: { ...prev.missionRecords, [missionId]: nextRec },
        recentActivity:
          gainedXp > 0
            ? [
                {
                  id: `lab-${missionId}-${Date.now()}`,
                  timestamp: new Date().toISOString(),
                  message: `Passed ${mission.code} Practical Lab: ${mission.labTitle}`,
                  xpEarned: gainedXp,
                },
                ...prev.recentActivity,
              ].slice(0, 15)
            : prev.recentActivity,
      };

      draft = finalizeMissionCompletion(draft, missionId);
      const ach = evaluateAchievements(draft);
      if (gainedXp > 0) {
        showToast(`${mission.code} Practical Lab verified`, gainedXp);
      }
      return ach.updated;
    });
  };

  const handleSubmitAssessment = (missionId: number, score: number, total: number) => {
    const mission = getMissionById(missionId);
    if (!mission) return;
    const passingScore = Math.ceil(total * 0.66);
    const passed = score >= passingScore;

    setProgress((prev) => {
      const rec = prev.missionRecords[missionId] ?? createEmptyMissionRecord(total);
      const gainedXp = passed && !rec.awardedAssessmentXp ? mission.xpReward.assessment : 0;

      const nextRec = {
        ...rec,
        attempts: rec.attempts + 1,
        bestScore: Math.max(rec.bestScore, score),
        totalQuestions: total,
        assessmentPassed: rec.assessmentPassed || passed,
        awardedAssessmentXp: rec.awardedAssessmentXp || passed,
      };

      let draft: StudentProgress = {
        ...prev,
        totalXp: prev.totalXp + gainedXp,
        missionRecords: { ...prev.missionRecords, [missionId]: nextRec },
        recentActivity: [
          {
            id: `assess-${missionId}-${Date.now()}`,
            timestamp: new Date().toISOString(),
            message: passed
              ? `Passed ${mission.code} Assessment (${score}/${total})`
              : `Attempted ${mission.code} Assessment (${score}/${total})`,
            xpEarned: gainedXp,
          },
          ...prev.recentActivity,
        ].slice(0, 15),
      };

      draft = finalizeMissionCompletion(draft, missionId);
      const ach = evaluateAchievements(draft);
      if (gainedXp > 0) {
        showToast(`${mission.code} Assessment passed`, gainedXp);
      }
      return ach.updated;
    });
  };

  const handleConfirmReset = () => {
    const fresh = resetProgressStorage();
    setProgress(fresh);
    setConfirmResetOpen(false);
    navigate('#/dashboard');
  };

  // Route matching
  const missionMatch = route.match(/^#\/mission\/(\d+)$/);

  if (route === '#/' || route === '') {
    return (
      <>
        <LandingPage progress={progress} navigate={navigate} />
        <XPNotification
          message={toast.message}
          xpAmount={toast.xp}
          onDismiss={() => setToast({ message: null, xp: 0 })}
        />
      </>
    );
  }

  let breadcrumbs: Array<{ label: string; route?: string }> = [
    { label: 'Command Center', route: '#/dashboard' },
  ];
  let pageContent = (
    <DashboardPage
      progress={progress}
      navigate={navigate}
      onUpdateNickname={handleUpdateNickname}
    />
  );

  if (route === '#/missions') {
    breadcrumbs = [
      { label: 'Command Center', route: '#/dashboard' },
      { label: 'Mission Map' },
    ];
    pageContent = <MissionMapPage progress={progress} navigate={navigate} />;
  } else if (route === '#/achievements') {
    breadcrumbs = [
      { label: 'Command Center', route: '#/dashboard' },
      { label: 'Achievements & Certificate' },
    ];
    pageContent = <AchievementsPage progress={progress} navigate={navigate} />;
  } else if (missionMatch) {
    const mId = Number(missionMatch[1]);
    const m = getMissionById(mId);
    breadcrumbs = [
      { label: 'Command Center', route: '#/dashboard' },
      { label: 'Missions', route: '#/missions' },
      { label: m ? `${m.code}: ${m.title}` : `Mission ${mId}` },
    ];
    pageContent = (
      <MissionWorkspacePage
        missionId={mId}
        progress={progress}
        navigate={navigate}
        onCompleteLesson={handleCompleteLesson}
        onCompleteLab={handleCompleteLab}
        onSubmitAssessment={handleSubmitAssessment}
      />
    );
  }

  return (
    <>
      <AppShell
        currentRoute={route}
        navigate={navigate}
        progress={progress}
        onToggleTheme={handleToggleTheme}
        onRequestReset={() => setConfirmResetOpen(true)}
        breadcrumbs={breadcrumbs}
      >
        {pageContent}
      </AppShell>

      <XPNotification
        message={toast.message}
        xpAmount={toast.xp}
        onDismiss={() => setToast({ message: null, xp: 0 })}
      />

      {confirmResetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
        >
          <div className="max-w-md w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-6 space-y-4 shadow-xl">
            <h2 id="reset-dialog-title" className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Reset All Local Progress?
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              This clears your XP, completed lessons, labs, unlocked missions, and earned badges from this browser’s LocalStorage. Because no cloud database is used, this action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold"
              >
                Reset Progress
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
