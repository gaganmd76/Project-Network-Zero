import { ACHIEVEMENTS } from '../data/achievements';
import {
  LocalSessionStore,
  MissionProgressRecord,
  StudentProgress,
  ThemeMode,
} from '../types/network';

const LEGACY_STORAGE_KEY = 'pnz_student_progress_v1';
const SESSION_STORE_KEY = 'pnz_sessions_store_v2';

export function generateProfileId(): string {
  return `eng-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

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

export function createInitialProgress(
  nickname = 'Junior Engineer',
  theme: ThemeMode = 'dark',
  id = generateProfileId()
): StudentProgress {
  const now = new Date().toISOString();
  return {
    id,
    createdAt: now,
    nickname: nickname.trim() || 'Junior Engineer',
    theme,
    totalXp: 0,
    unlockedMissionIds: [1],
    completedMissionIds: [],
    missionRecords: {},
    earnedAchievementIds: [],
    lastVisitedRoute: '#/',
    recentActivity: [
      {
        id: `welcome-${id}`,
        timestamp: now,
        message: 'Joined NexaTech Network Operations as Junior Network Engineer',
        xpEarned: 0,
      },
    ],
    courseCompletedAt: null,
  };
}

function normalizeProfile(
  raw: Partial<StudentProgress>,
  fallbackId: string,
  fallbackTheme: ThemeMode
): StudentProgress {
  const initial = createInitialProgress(raw.nickname ?? 'Junior Engineer', fallbackTheme, fallbackId);
  return {
    ...initial,
    ...raw,
    id: raw.id || fallbackId,
    createdAt: raw.createdAt || initial.createdAt,
    nickname: (raw.nickname || 'Junior Engineer').trim() || 'Junior Engineer',
    unlockedMissionIds:
      Array.isArray(raw.unlockedMissionIds) && raw.unlockedMissionIds.length > 0
        ? Array.from(new Set([1, ...raw.unlockedMissionIds]))
        : [1],
    completedMissionIds: Array.isArray(raw.completedMissionIds)
      ? Array.from(new Set(raw.completedMissionIds))
      : [],
    earnedAchievementIds: Array.isArray(raw.earnedAchievementIds)
      ? Array.from(new Set(raw.earnedAchievementIds))
      : [],
    missionRecords: raw.missionRecords ?? {},
    recentActivity: Array.isArray(raw.recentActivity)
      ? raw.recentActivity.slice(0, 15)
      : initial.recentActivity,
    theme: raw.theme === 'light' ? 'light' : fallbackTheme,
  };
}

export function loadSessionStore(): LocalSessionStore {
  try {
    const rawStore = localStorage.getItem(SESSION_STORE_KEY);
    if (rawStore) {
      const parsed = JSON.parse(rawStore) as Partial<LocalSessionStore>;
      const theme: ThemeMode = parsed.theme === 'light' ? 'light' : 'dark';
      const normalizedProfiles: Record<string, StudentProgress> = {};

      if (parsed.profiles && typeof parsed.profiles === 'object') {
        for (const [pid, prof] of Object.entries(parsed.profiles)) {
          if (prof && typeof prof === 'object') {
            normalizedProfiles[pid] = normalizeProfile(prof, pid, theme);
          }
        }
      }

      const ids = Object.keys(normalizedProfiles);
      if (ids.length > 0) {
        const activeProfileId =
          parsed.activeProfileId && normalizedProfiles[parsed.activeProfileId]
            ? parsed.activeProfileId
            : ids[0];
        return {
          activeProfileId,
          theme,
          profiles: normalizedProfiles,
        };
      }
    }

    // Migrate legacy single-profile v1 data if present
    const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      const legacyParsed = JSON.parse(legacyRaw) as Partial<StudentProgress>;
      const theme: ThemeMode = legacyParsed.theme === 'light' ? 'light' : 'dark';
      const id = generateProfileId();
      const profile = normalizeProfile(legacyParsed, id, theme);
      const migrated: LocalSessionStore = {
        activeProfileId: id,
        theme,
        profiles: { [id]: profile },
      };
      saveSessionStore(migrated);
      return migrated;
    }
  } catch {
    // Fall back to clean initial session store
  }

  const fresh = createInitialProgress();
  const initialStore: LocalSessionStore = {
    activeProfileId: fresh.id,
    theme: 'dark',
    profiles: { [fresh.id]: fresh },
  };
  saveSessionStore(initialStore);
  return initialStore;
}

export function saveSessionStore(store: LocalSessionStore): void {
  try {
    localStorage.setItem(SESSION_STORE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetActiveProfileInStore(store: LocalSessionStore): LocalSessionStore {
  const active = store.profiles[store.activeProfileId];
  const fresh = createInitialProgress(
    active?.nickname ?? 'Junior Engineer',
    store.theme,
    store.activeProfileId
  );
  const next: LocalSessionStore = {
    ...store,
    profiles: {
      ...store.profiles,
      [fresh.id]: fresh,
    },
  };
  saveSessionStore(next);
  return next;
}

export function addNewProfileToStore(
  store: LocalSessionStore,
  nickname: string
): LocalSessionStore {
  const existingCount = Object.keys(store.profiles).length;
  const fallbackName = `Junior Engineer #${existingCount + 1}`;
  const cleanName = nickname.trim() || fallbackName;
  const fresh = createInitialProgress(cleanName, store.theme);
  const next: LocalSessionStore = {
    ...store,
    activeProfileId: fresh.id,
    profiles: {
      ...store.profiles,
      [fresh.id]: fresh,
    },
  };
  saveSessionStore(next);
  return next;
}

export function removeProfileFromStore(
  store: LocalSessionStore,
  profileId: string
): LocalSessionStore {
  const remaining = { ...store.profiles };
  delete remaining[profileId];
  const ids = Object.keys(remaining);
  if (ids.length === 0) {
    const fresh = createInitialProgress('Junior Engineer', store.theme);
    const resetStore: LocalSessionStore = {
      activeProfileId: fresh.id,
      theme: store.theme,
      profiles: { [fresh.id]: fresh },
    };
    saveSessionStore(resetStore);
    return resetStore;
  }
  const nextActive =
    store.activeProfileId === profileId ? ids[0] : store.activeProfileId;
  const next: LocalSessionStore = {
    ...store,
    activeProfileId: nextActive,
    profiles: remaining,
  };
  saveSessionStore(next);
  return next;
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
    currentIdx + 1 < thresholds.length
      ? thresholds[currentIdx + 1].xp
      : thresholds[currentIdx].xp + 1000;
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
