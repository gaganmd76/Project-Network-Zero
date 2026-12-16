import { ACHIEVEMENTS } from '../data/achievements';
import { MissionProgressRecord, StudentProgress, ThemeMode } from '../types/network';

const STORAGE_KEY = 'pnz_student_progress_v1';

export function createEmptyMissionRecord(totalQuestions = 3): MissionProgressRecord {
  return {
    completedLessons: [],
    labCompleted: false,
    assessmentPassed: false,
    bestScore: 0,
    totalQuestions,
    attempts: 0,
    awardedLessonXp: [],
    awardedLabXp: false,
    awardedAssessmentXp: false,
  };
}

export function createInitialProgress(): StudentProgress {
  return {
    nickname: 'Junior Engineer',
    theme: 'dark',
    totalXp: 0,
    unlockedMissionIds: [1],
    completedMissionIds: [],
    missionRecords: {},
    earnedAchievementIds: [],
    lastVisitedRoute: '#/',
    recentActivity: [
      {
        id: 'welcome-event',
        timestamp: new Date().toISOString(),
        message: 'Joined NexaTech Network Operations as Junior Network Engineer',
        xpEarned: 0,
      },
    ],
    courseCompletedAt: null,
  };
}

export function loadProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    const initial = createInitialProgress();
    return {
      ...initial,
      ...parsed,
      unlockedMissionIds:
        Array.isArray(parsed.unlockedMissionIds) && parsed.unlockedMissionIds.length > 0
          ? Array.from(new Set([1, ...parsed.unlockedMissionIds]))
          : [1],
      completedMissionIds: Array.isArray(parsed.completedMissionIds)
        ? Array.from(new Set(parsed.completedMissionIds))
        : [],
      earnedAchievementIds: Array.isArray(parsed.earnedAchievementIds)
        ? Array.from(new Set(parsed.earnedAchievementIds))
        : [],
      missionRecords: parsed.missionRecords ?? {},
      recentActivity: Array.isArray(parsed.recentActivity)
        ? parsed.recentActivity.slice(0, 15)
        : initial.recentActivity,
      theme: parsed.theme === 'light' ? 'light' : 'dark',
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: StudentProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetProgressStorage(): StudentProgress {
  const fresh = createInitialProgress();
  saveProgress(fresh);
  return fresh;
}

export function applyThemeToDocument(theme: ThemeMode): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

export function computeLevelFromXp(xp: number): {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
} {
  const thresholds = [
    { xp: 0, title: 'Apprentice Technician' },
    { xp: 300, title: 'Junior Network Engineer' },
    { xp: 800, title: 'Infrastructure Analyst' },
    { xp: 1500, title: 'Systems & Protocol Specialist' },
    { xp: 2400, title: 'Subnet Architect' },
    { xp: 3400, title: 'Principal Network Engineer' },
  ];

  let currentIdx = 0;
  for (let i = 0; i < thresholds.length; i++) {
    if (xp >= thresholds[i].xp) {
      currentIdx = i;
    }
  }

  const currentFloor = thresholds[currentIdx].xp;
  const nextFloor =
    currentIdx + 1 < thresholds.length ? thresholds[currentIdx + 1].xp : thresholds[currentIdx].xp + 1000;
  const span = nextFloor - currentFloor;
  const progressPercent =
    currentIdx + 1 >= thresholds.length && xp >= currentFloor
      ? 100
      : Math.min(100, Math.round(((xp - currentFloor) / span) * 100));

  return {
    level: currentIdx + 1,
    title: thresholds[currentIdx].title,
    currentLevelXp: xp - currentFloor,
    nextLevelXp: span,
    progressPercent,
  };
}

export function evaluateAchievements(progress: StudentProgress): {
  updated: StudentProgress;
  newlyUnlockedIds: string[];
} {
  const newlyUnlockedIds: string[] = [];
  const nextEarned = new Set(progress.earnedAchievementIds);

  for (const achievement of ACHIEVEMENTS) {
    if (!nextEarned.has(achievement.id) && achievement.checkUnlocked(progress)) {
      nextEarned.add(achievement.id);
      newlyUnlockedIds.push(achievement.id);
    }
  }

  if (newlyUnlockedIds.length === 0) {
    return { updated: progress, newlyUnlockedIds: [] };
  }

  const activityAdditions = newlyUnlockedIds.map((id) => {
    const def = ACHIEVEMENTS.find((a) => a.id === id);
    return {
      id: `ach-${id}-${Date.now()}`,
      timestamp: new Date().toISOString(),
      message: `Unlocked achievement: ${def?.title ?? id}`,
      xpEarned: 0,
    };
  });

  const updated: StudentProgress = {
    ...progress,
    earnedAchievementIds: Array.from(nextEarned),
    recentActivity: [...activityAdditions, ...progress.recentActivity].slice(0, 15),
  };

  return { updated, newlyUnlockedIds };
}
