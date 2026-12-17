import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  HelpCircle,
  Lock,
  Terminal,
} from 'lucide-react';
import { CHARACTERS } from '../data/characters';
import { getMissionById, MISSIONS } from '../data/missions';
import { MissionTab, StudentProgress } from '../types/network';
import { createEmptyMissionRecord } from '../utils/storage';
import { LessonDiagram } from '../components/lessons/LessonDiagram';
import { FeedbackPanel } from '../components/shared/FeedbackPanel';

interface MissionWorkspacePageProps {
  missionId: number;
  progress: StudentProgress;
  navigate: (route: string) => void;
  onCompleteLesson: (missionId: number, lessonId: string) => void;
  onSubmitAssessment: (missionId: number, score: number, total: number) => void;
}

export const MissionWorkspacePage: React.FC<MissionWorkspacePageProps> = ({
  missionId,
  progress,
  navigate,
  onCompleteLesson,
  onSubmitAssessment,
}) => {
  const mission = getMissionById(missionId);
  const [activeTab, setActiveTab] = useState<MissionTab>('briefing');
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [showStudyNotes, setShowStudyNotes] = useState(false);
  const [kcSelections, setKcSelections] = useState<Record<string, number>>({});
  const [kcSubmitted, setKcSubmitted] = useState<Record<string, boolean>>({});

  // Assessment local state
  const [assessAnswers, setAssessAnswers] = useState<Record<string, number>>({});
  const [assessSubmitted, setAssessSubmitted] = useState(false);
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveTab('briefing');
    setActiveLessonIdx(0);
    setShowStudyNotes(false);
    setKcSelections({});
    setKcSubmitted({});
    setAssessAnswers({});
    setAssessSubmitted(false);
    setRevealedHints({});
  }, [missionId]);

  useEffect(() => {
    setShowStudyNotes(false);
  }, [activeLessonIdx]);

  if (!mission) {
    return (
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 text-center space-y-3">
        <h1 className="text-lg font-bold">Mission Not Found</h1>
        <button
          type="button"
          onClick={() => navigate('#/missions')}
          className="px-4 py-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 text-xs font-semibold"
        >
          Back to Missions
        </button>
      </div>
    );
  }

  const isUnlocked = progress.unlockedMissionIds.includes(mission.id);
  const isCompleted = progress.completedMissionIds.includes(mission.id);
  const record =
    progress.missionRecords[mission.id] ?? createEmptyMissionRecord(mission.assessment.length);

  if (!isUnlocked) {
    return (
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 text-center space-y-4 max-w-lg mx-auto">
        <Lock className="w-8 h-8 text-zinc-400 mx-auto" />
        <h1 className="font-display text-xl font-bold">
          {mission.code} Locked
        </h1>
        <p className="text-xs text-zinc-600 dark:text-zinc-400">
          Complete Mission {String(mission.id - 1).padStart(2, '0')} first to unlock &ldquo;{mission.title}&rdquo;.
        </p>
        <button
          type="button"
          onClick={() => navigate('#/missions')}
          className="px-4 py-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 text-xs font-semibold"
        >
          Back to Missions
        </button>
      </div>
    );
  }

  const lead = CHARACTERS[mission.briefing.leadCharacter];
  const currentLesson = mission.lessons[activeLessonIdx] ?? mission.lessons[0];
  const totalMissionXp =
    mission.xpReward.lesson + mission.xpReward.lab + mission.xpReward.assessment;

  const handleCheckKnowledge = (lessonId: string, selectedIdx: number, correctIdx: number) => {
    setKcSubmitted((prev) => ({ ...prev, [lessonId]: true }));
    if (selectedIdx === correctIdx) {
      onCompleteLesson(mission.id, lessonId);
    }
  };

  const handleAssessmentSubmit = () => {
    setAssessSubmitted(true);
    let score = 0;
    for (const q of mission.assessment) {
      if (assessAnswers[q.id] === q.correctIndex) score++;
    }
    onSubmitAssessment(mission.id, score, mission.assessment.length);
  };

  const assessmentScore = mission.assessment.filter(
    (q) => assessAnswers[q.id] === q.correctIndex
  ).length;
  const allAssessAnswered = mission.assessment.every((q) => assessAnswers[q.id] !== undefined);
  const passingScore = Math.ceil(mission.assessment.length * 0.66);
  const justPassed = assessSubmitted && assessmentScore >= passingScore;
  const hasNextMission = mission.id < MISSIONS.length;

  return (
    <div className="space-y-6">
      {/* Mission Header */}
      <div className="border-b border-zinc-200 dark:border-zinc-800 pb-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
              {mission.code}
            </span>
            <span className="mx-1.5">·</span>
            <span>{mission.topic}</span>
            <span className="mx-1.5">·</span>
            <span>{mission.briefing.estimatedTime}</span>
          </div>
          {isCompleted && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" /> Completed
            </span>
          )}
        </div>

        <h1 className="font-display text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          {mission.title}
        </h1>

        {/* Clean Tab Bar */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {(
            [
              ['briefing', '1. Briefing', Terminal],
              ['learn', `2. Learn (${record.completedLessons.length}/${mission.lessons.length})`, BookOpen],
              ['task', `3. Task${record.assessmentPassed ? ' ✓' : ''}`, ClipboardCheck],
            ] as Array<[MissionTab, string, React.ComponentType<{ className?: string }>]>
          ).map(([tabId, label, Icon]) => {
            const active = activeTab === tabId;
            return (
              <button
                key={tabId}
                type="button"
                onClick={() => setActiveTab(tabId)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                  active
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                    : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: BRIEFING */}
      {activeTab === 'briefing' && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-5 max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100 shrink-0">
                {lead.initials}
              </div>
              <div>
                <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {lead.name} · {lead.role}
                </div>
                <div className="text-[11px] text-zinc-500">
                  Your Role: {mission.briefing.yourRole}
                </div>
              </div>
            </div>
            <div className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
              +{totalMissionXp} XP Total
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
              {mission.briefing.incident}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 italic leading-relaxed">
              &ldquo;{mission.briefing.managerInstructions}&rdquo;
            </p>
          </div>

          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2.5">
            <h2 className="text-xs font-semibold text-zinc-500">
              Objectives
            </h2>
            <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
              {mission.briefing.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-mono text-xs text-zinc-400 font-semibold mt-0.5">
                    {idx + 1}.
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md">
              {mission.briefing.expectedOutcome}
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('learn')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Start Learning</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: LEARN */}
      {activeTab === 'learn' && currentLesson && (
        <div className="space-y-5 max-w-4xl">
          {mission.lessons.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              {mission.lessons.map((l, idx) => {
                const lDone = record.completedLessons.includes(l.id);
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setActiveLessonIdx(idx)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${
                      activeLessonIdx === idx
                        ? 'border-zinc-900 bg-zinc-100 text-zinc-900 dark:border-zinc-100 dark:bg-zinc-800 dark:text-zinc-100'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    {idx + 1}. {l.title} {lDone ? '✓' : ''}
                  </button>
                );
              })}
            </div>
          )}

          <article className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-zinc-200 dark:border-zinc-800">
              <h2 className="font-display text-lg font-bold text-zinc-900 dark:text-zinc-100">
                {currentLesson.title}
              </h2>
              {record.completedLessons.includes(currentLesson.id) && (
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  Verified ✓
                </span>
              )}
            </div>

            <p className="text-sm text-zinc-700 dark:text-zinc-200 leading-relaxed max-w-[70ch]">
              {currentLesson.simpleExplanation}
            </p>

            <LessonDiagram diagramId={currentLesson.diagramId} caption={currentLesson.diagramCaption} />

            {currentLesson.formulas && currentLesson.formulas.length > 0 && (
              <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-1.5">
                <div className="text-xs font-semibold text-zinc-500">Key Formulas</div>
                <ul className="space-y-1 font-mono text-xs text-zinc-800 dark:text-zinc-200">
                  {currentLesson.formulas.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4">
              <button
                type="button"
                onClick={() => setShowStudyNotes((prev) => !prev)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:underline"
              >
                <span>{showStudyNotes ? 'Hide Study Notes' : 'Read Study Notes & Worked Examples'}</span>
                {showStudyNotes ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {showStudyNotes && (
                <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-5 text-sm">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-zinc-500">Definition</div>
                    <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-[70ch]">
                      {currentLesson.definition}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-zinc-500">Technical Details</div>
                    <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-line max-w-[70ch]">
                      {currentLesson.technicalExplanation}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-zinc-500">Analogy</div>
                    <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-[70ch]">
                      {currentLesson.analogy}
                    </p>
                  </div>

                  {currentLesson.workedExamples && currentLesson.workedExamples.length > 0 && (
                    <div className="space-y-3">
                      <div className="text-xs font-semibold text-zinc-500">Worked Examples</div>
                      {currentLesson.workedExamples.map((ex, i) => (
                        <div key={i} className="space-y-1 text-xs">
                          <div className="font-semibold text-zinc-900 dark:text-zinc-100">{ex.title}</div>
                          <ol className="space-y-0.5 text-zinc-600 dark:text-zinc-300 list-decimal list-inside font-mono">
                            {ex.steps.map((st, idx) => (
                              <li key={idx}>{st}</li>
                            ))}
                          </ol>
                          <div className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                            Result: {ex.result}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-zinc-500">Key Terms</div>
                    <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                      {currentLesson.terminology.map((t) => (
                        <div key={t.term}>
                          <dt className="font-semibold text-zinc-900 dark:text-zinc-100">{t.term}</dt>
                          <dd className="text-zinc-600 dark:text-zinc-400">{t.definition}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1">
                      <div className="font-semibold text-zinc-500">Key Facts</div>
                      <ul className="space-y-1 text-zinc-600 dark:text-zinc-300 list-disc list-inside">
                        {currentLesson.importantFacts.map((f, idx) => (
                          <li key={idx}>{f}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-1">
                      <div className="font-semibold text-zinc-500">Common Mistakes</div>
                      <ul className="space-y-1 text-zinc-600 dark:text-zinc-300 list-disc list-inside">
                        {currentLesson.commonMistakes.map((m, idx) => (
                          <li key={idx}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Inline Knowledge Check */}
            <div className="border-t border-zinc-200 dark:border-zinc-800 pt-5 space-y-3.5">
              <div className="text-xs font-semibold text-zinc-500">
                Quick Check
              </div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {currentLesson.knowledgeCheck.question}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentLesson.knowledgeCheck.options.map((opt, idx) => {
                  const chosen = kcSelections[currentLesson.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setKcSelections((prev) => ({ ...prev, [currentLesson.id]: idx }));
                        setKcSubmitted((prev) => ({ ...prev, [currentLesson.id]: false }));
                      }}
                      className={`text-left px-3.5 py-2.5 rounded-lg border text-xs transition-colors ${
                        chosen
                          ? 'border-zinc-900 bg-zinc-100 text-zinc-900 dark:border-zinc-100 dark:bg-zinc-800 dark:text-zinc-100 font-medium'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {kcSubmitted[currentLesson.id] && (
                <FeedbackPanel
                  variant={
                    kcSelections[currentLesson.id] === currentLesson.knowledgeCheck.correctIndex
                      ? 'success'
                      : 'warning'
                  }
                  title={
                    kcSelections[currentLesson.id] === currentLesson.knowledgeCheck.correctIndex
                      ? 'Correct'
                      : 'Try Again'
                  }
                  message={
                    kcSelections[currentLesson.id] === currentLesson.knowledgeCheck.correctIndex
                      ? currentLesson.knowledgeCheck.explanation
                      : 'Review the diagram and key idea above, then try another option.'
                  }
                />
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  disabled={kcSelections[currentLesson.id] === undefined}
                  onClick={() =>
                    handleCheckKnowledge(
                      currentLesson.id,
                      kcSelections[currentLesson.id],
                      currentLesson.knowledgeCheck.correctIndex
                    )
                  }
                  className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 disabled:opacity-40 text-white dark:text-zinc-950 text-xs font-semibold whitespace-nowrap"
                >
                  Check Answer
                </button>

                <div className="flex items-center gap-2">
                  {activeLessonIdx > 0 && (
                    <button
                      type="button"
                      onClick={() => setActiveLessonIdx((i) => i - 1)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-medium"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Prev
                    </button>
                  )}
                  {activeLessonIdx < mission.lessons.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setActiveLessonIdx((i) => i + 1)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-medium"
                    >
                      Next <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveTab('task')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold"
                    >
                      <span>Start Task</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </article>
        </div>
      )}

      {/* TAB 3: SCENARIO TASK */}
      {activeTab === 'task' && (
        <div className="space-y-5 max-w-3xl">
          {/* Complete Scenario Description */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Scenario
              </span>
              <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                Pass: {passingScore}/{mission.assessment.length} · Best: {record.bestScore}/{mission.assessment.length}
              </span>
            </div>
            <h2 className="font-display text-lg font-bold text-zinc-900 dark:text-zinc-100">
              {mission.taskScenario.title}
            </h2>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {mission.taskScenario.description}
            </p>
          </div>

          {/* Scenario-Based Questions */}
          <div className="space-y-4">
            {mission.assessment.map((q, qIdx) => {
              const selected = assessAnswers[q.id];
              const isRight = selected === q.correctIndex;
              const hintVisible = Boolean(revealedHints[q.id]);

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                        <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 mr-1.5">
                          Q{qIdx + 1}.
                        </span>
                        {q.scenario}
                      </p>
                      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                        {q.question}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setRevealedHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-500 hover:border-zinc-400 shrink-0 whitespace-nowrap"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>{hintVisible ? 'Hide' : 'Hint'}</span>
                    </button>
                  </div>

                  {hintVisible && (
                    <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-200">
                      {q.hint}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    {q.options.map((opt, optIdx) => {
                      const picked = selected === optIdx;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => {
                            setAssessAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                            setAssessSubmitted(false);
                          }}
                          className={`w-full text-left px-3.5 py-2 rounded-lg border text-xs transition-colors ${
                            picked
                              ? 'border-zinc-900 bg-zinc-100 text-zinc-900 dark:border-zinc-100 dark:bg-zinc-800 dark:text-zinc-100 font-medium'
                              : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 text-zinc-700 dark:text-zinc-300'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {assessSubmitted && selected !== undefined && (
                    <FeedbackPanel
                      variant={isRight ? 'success' : 'error'}
                      title={isRight ? 'Correct' : 'Incorrect'}
                      message={
                        isRight
                          ? q.explanation
                          : q.wrongOptionExplanations[selected] || q.explanation
                      }
                      detail={!isRight ? q.explanation : undefined}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {assessSubmitted && (
            <FeedbackPanel
              variant={justPassed ? 'success' : 'warning'}
              title={
                justPassed
                  ? `Task Passed (${assessmentScore}/${mission.assessment.length})`
                  : `Score: ${assessmentScore}/${mission.assessment.length}`
              }
              message={
                justPassed
                  ? hasNextMission
                    ? `Mission ${String(mission.id).padStart(2, '0')} complete. Next mission unlocked.`
                    : 'All 13 missions complete. Visit Badges to claim your certificate.'
                  : `Need ${passingScore}/${mission.assessment.length} to pass.`
              }
            />
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={!allAssessAnswered}
              onClick={handleAssessmentSubmit}
              className="px-5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 disabled:opacity-45 disabled:cursor-not-allowed text-white dark:text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              Submit Task
            </button>

            <div className="flex items-center gap-2.5">
              {isCompleted && hasNextMission && (
                <button
                  type="button"
                  onClick={() => navigate(`#/mission/${mission.id + 1}`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold whitespace-nowrap"
                >
                  <span>Next: M{String(mission.id + 1).padStart(2, '0')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
              {isCompleted && !hasNextMission && (
                <button
                  type="button"
                  onClick={() => navigate('#/achievements')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold whitespace-nowrap"
                >
                  <span>Claim Certificate</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
