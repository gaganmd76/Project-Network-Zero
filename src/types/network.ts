export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type CharacterId = 'alex' | 'sarah' | 'daniel' | 'maya';

export interface CharacterProfile {
  id: CharacterId;
  name: string;
  role: string;
  initials: string;
  accentColor: string;
  bio: string;
}

export interface LessonTerm {
  term: string;
  definition: string;
}

export interface WorkedExample {
  title: string;
  steps: string[];
  result: string;
}

export interface KnowledgeCheckQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonSection {
  id: string;
  title: string;
  definition: string;
  simpleExplanation: string;
  technicalExplanation: string;
  analogy: string;
  terminology: LessonTerm[];
  diagramId: string;
  diagramCaption: string;
  examples: string[];
  formulas?: string[];
  workedExamples?: WorkedExample[];
  advantages: string[];
  limitations: string[];
  commonMistakes: string[];
  importantFacts: string[];
  knowledgeCheck: KnowledgeCheckQuestion;
}

export interface AssessmentQuestion {
  id: string;
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
  wrongOptionExplanations: string[];
}

export interface MissionBriefing {
  companyContext: string;
  currentProblem: string;
  incident: string;
  yourRole: string;
  leadCharacter: CharacterId;
  managerInstructions: string;
  objectives: string[];
  expectedOutcome: string;
  skillsRequired: string[];
  estimatedTime: string;
}

export interface TaskScenario {
  title: string;
  description: string;
}

export interface MissionDefinition {
  id: number;
  code: string;
  title: string;
  topic: string;
  summary: string;
  difficulty: DifficultyLevel;
  xpReward: {
    lesson: number;
    lab: number;
    assessment: number;
  };
  briefing: MissionBriefing;
  lessons: LessonSection[];
  labTitle: string;
  labSummary: string;
  taskScenario: TaskScenario;
  assessment: AssessmentQuestion[];
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  criteriaText: string;
  iconName: string;
  checkUnlocked: (progress: StudentProgress) => boolean;
}

export interface ActivityEvent {
  id: string;
  timestamp: string;
  message: string;
  xpEarned: number;
}

export interface MissionProgressRecord {
  completedLessons: string[];
  labCompleted: boolean;
  assessmentPassed: boolean;
  bestScore: number;
  totalQuestions: number;
  attempts: number;
  awardedLessonXp: string[];
  awardedLabXp: boolean;
  awardedAssessmentXp: boolean;
}

export type ThemeMode = 'dark' | 'light';

export interface StudentProgress {
  id: string;
  createdAt: string;
  nickname: string;
  theme: ThemeMode;
  totalXp: number;
  unlockedMissionIds: number[];
  completedMissionIds: number[];
  missionRecords: Record<number, MissionProgressRecord>;
  earnedAchievementIds: string[];
  lastVisitedRoute: string;
  recentActivity: ActivityEvent[];
  courseCompletedAt: string | null;
}

export interface LocalSessionStore {
  activeProfileId: string;
  theme: ThemeMode;
  profiles: Record<string, StudentProgress>;
}

export type MissionTab = 'briefing' | 'learn' | 'task';

export interface SubnetDetails {
  ip: string;
  cidr: number;
  mask: string;
  wildcardMask: string;
  networkAddress: string;
  broadcastAddress: string;
  firstUsable: string;
  lastUsable: string;
  totalAddresses: number;
  usableHosts: number;
  ipBinary: string;
  maskBinary: string;
  networkBinary: string;
}
