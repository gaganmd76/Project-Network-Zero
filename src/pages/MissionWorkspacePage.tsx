import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  FlaskConical,
  HelpCircle,
  Lock,
  Terminal,
} from 'lucide-react';
import { CHARACTERS } from '../data/characters';
import { getMissionById, MISSIONS } from '../data/missions';
import { MissionTab, StudentProgress } from '../types/network';
import { createEmptyMissionRecord } from '../utils/storage';
import { LessonDiagram } from '../components/lessons/LessonDiagram';
import { LabDispatcher } from '../components/simulations/LabDispatcher';
import { FeedbackPanel } from '../components/shared/FeedbackPanel';

interface MissionWorkspacePageProps {
  missionId: number;
  progress: StudentProgress;
  navigate: (route: string) => void;
  onCompleteLesson: (missionId: number, lessonId: string) => void;
  onCompleteLab: (missionId: number) => void;
  onSubmitAssessment: (missionId: number, score: number, total: number) => void;
}

export const MissionWorkspacePage: React.FC<MissionWorkspacePageProps> = ({
  missionId,
  progress,
  navigate,
  onCompleteLesson,
  onCompleteLab,
  onSubmitAssessment,
}) => {
  const mission = getMissionById(missionId);
  const [activeTab, setActiveTab] = useState<MissionTab>('briefing');
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [expandedDetailIds, setExpandedDetailIds] = useState<Record<string, boolean>>({});
  const [kcSelections, setKcSelections] = useState<Record<string, number>>({});
  const [kcSubmitted, setKcSubmitted] = useState<Record<string, boolean>>({});

  // Assessment local state
  const [assessAnswers, setAssessAnswers] = useState<Record<string, number>>({});
  const [assessSubmitted, setAssessSubmitted] = useState(false);
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveTab('briefing');
    setActiveLessonIdx(0);
    setKcSelections({});
    setKcSubmitted({});
    setAssessAnswers({});
    setAssessSubmitted(false);
    setRevealedHints({});
  }, [missionId]);

  if (!mission) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-8 text-center space-y-3">
        <h1 className="text-lg font-bold">Mission Not Found</h1>
        <button
          type="button"
          onClick={() => navigate('#/missions')}
          className="px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold"
        >
          Back to Mission Map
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
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-8 text-center space-y-4 max-w-xl mx-auto">
        <Lock className="w-8 h-8 text-slate-400 mx-auto" />
        <h1 className="font-display text-xl font-bold">
          Mission {String(mission.id).padStart(2, '0')} Is Locked
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Complete Mission {String(mission.id - 1).padStart(2, '0')}’s practical lab and scenario assessment to unlock &ldquo;{mission.title}&rdquo;.
        </p>
        <button
          type="button"
          onClick={() => navigate('#/missions')}
          className="px-4 py-2.5 rounded-lg bg-sky-600 text-white text-xs font-semibold"
        >
          Return to Mission Map
        </button>
      </div>
    );
  }

  const lead = CHARACTERS[mission.briefing.leadCharacter];
  const currentLesson = mission.lessons[activeLessonIdx] ?? mission.lessons[0];

  const toggleDetail = (key: string) => {
    setExpandedDetailIds((prev) => ({ ...prev, [key]: !prev[key] }));
  };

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
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono font-semibold text-sky-600 dark:text-sky-400">
              Mission {String(mission.id).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{mission.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{mission.difficulty}</span>
            <span aria-hidden="true">·</span>
            <span>Est. {mission.briefing.estimatedTime}</span>
          </div>
          {isCompleted && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" /> Mission Completed
            </span>
          )}
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
          {mission.title}
        </h1>

        {/* Tab Bar */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2">
          {(
            [
              ['briefing', '1. Briefing', Terminal],
              ['learn', `2. Learning Zone (${record.completedLessons.length}/${mission.lessons.length})`, BookOpen],
              ['lab', `3. Practical Lab${record.labCompleted ? ' (Done)' : ''}`, FlaskConical],
              ['assessment', `4. Assessment${record.assessmentPassed ? ' (Passed)' : ''}`, ClipboardCheck],
            ] as Array<[MissionTab, string, React.ComponentType<{ className?: string }>]>
          ).map(([tabId, label, Icon]) => {
            const active = activeTab === tabId;
            return (
              <button
                key={tabId}
                type="button"
                onClick={() => setActiveTab(tabId)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                  active
                    ? 'border-sky-500 bg-sky-600 text-white'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] text-slate-700 dark:text-slate-300 hover:border-slate-400'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: MISSION BRIEFING */}
      {activeTab === 'briefing' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-5">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-6 space-y-5">
              <div className="space-y-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  NexaTech Situation Report
                </h2>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {mission.briefing.companyContext}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                    Current Operational Problem
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {mission.briefing.currentProblem}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                    Reported Incident
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {mission.briefing.incident}
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-sky-500/30 bg-sky-500/8 p-4 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center font-mono text-xs font-bold text-sky-400 shrink-0">
                    {lead.initials}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {lead.name}
                    </div>
                    <div className="text-[11px] text-slate-500">{lead.role}</div>
                  </div>
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  &ldquo;{mission.briefing.managerInstructions}&rdquo;
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-6 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Mission Objectives
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {mission.briefing.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-sky-500 font-bold mt-0.5">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-5 space-y-4 text-xs">
              <div>
                <div className="text-slate-500">Assigned Role</div>
                <div className="font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                  {mission.briefing.yourRole}
                </div>
              </div>
              <div>
                <div className="text-slate-500">Expected Outcome</div>
                <p className="text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">
                  {mission.briefing.expectedOutcome}
                </p>
              </div>
              <div>
                <div className="text-slate-500">Skills Practiced</div>
                <div className="text-slate-700 dark:text-slate-200 mt-1">
                  {mission.briefing.skillsRequired.join(' · ')}
                </div>
              </div>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="text-slate-500 mb-1">Mission XP Breakdown</div>
                <div className="font-mono tabular-nums text-slate-700 dark:text-slate-300 space-y-0.5">
                  <div>Lessons: +{mission.xpReward.lesson} XP</div>
                  <div>Practical Lab: +{mission.xpReward.lab} XP</div>
                  <div>Assessment: +{mission.xpReward.assessment} XP</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('learn')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors"
              >
                <span>Enter Learning Zone</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: LEARNING ZONE */}
      {activeTab === 'learn' && currentLesson && (
        <div className="space-y-6">
          {mission.lessons.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              {mission.lessons.map((l, idx) => {
                const lDone = record.completedLessons.includes(l.id);
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setActiveLessonIdx(idx)}
                    className={`px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${
                      activeLessonIdx === idx
                        ? 'border-sky-500 bg-sky-500/15 text-sky-600 dark:text-sky-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Lesson {idx + 1}: {l.title} {lDone ? '✓' : ''}
                  </button>
                );
              })}
            </div>
          )}

          <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <div className="text-xs text-sky-600 dark:text-sky-400 font-medium">
                  Engineering Concept Module
                </div>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {currentLesson.title}
                </h2>
              </div>
              {record.completedLessons.includes(currentLesson.id) && (
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  Lesson Verified ✓
                </span>
              )}
            </div>

            {/* Definition + Simple */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-slate-500">Formal Definition</h3>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {currentLesson.definition}
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-slate-500">Intuitive Explanation</h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {currentLesson.simpleExplanation}
                </p>
              </div>
            </div>

            {/* SVG Diagram */}
            <LessonDiagram diagramId={currentLesson.diagramId} caption={currentLesson.diagramCaption} />

            {/* Detailed Technical Explanation */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Detailed Engineering Explanation
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line max-w-[75ch]">
                {currentLesson.technicalExplanation}
              </p>
            </div>

            {/* Real-World Analogy */}
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-4 space-y-1">
              <div className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                Real-World Analogy
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {currentLesson.analogy}
              </p>
            </div>

            {/* Formulas & Worked Examples */}
            {(currentLesson.formulas || currentLesson.workedExamples) && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {currentLesson.formulas && (
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                    <h4 className="text-xs font-semibold text-slate-500">Key Formulas</h4>
                    <ul className="space-y-1.5 font-mono text-xs text-sky-600 dark:text-sky-300">
                      {currentLesson.formulas.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {currentLesson.workedExamples && (
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                    {currentLesson.workedExamples.map((ex, i) => (
                      <div key={i} className="space-y-1.5">
                        <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                          Worked Example: {ex.title}
                        </h4>
                        <ol className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-decimal list-inside">
                          {ex.steps.map((st, idx) => (
                            <li key={idx} className="font-mono leading-relaxed">{st}</li>
                          ))}
                        </ol>
                        <div className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 pt-1">
                          Result: {ex.result}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Terminology & Expandable Reference Panels */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Core Technical Terminology
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentLesson.terminology.map((t) => (
                  <div
                    key={t.term}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 p-3 text-xs space-y-1"
                  >
                    <div className="font-semibold text-slate-900 dark:text-slate-100">{t.term}</div>
                    <div className="text-slate-600 dark:text-slate-400 leading-relaxed">{t.definition}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Expandable Engineering Notes */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800">
              {[
                ['examples', 'Practical Engineering Examples', currentLesson.examples],
                ['tradeoffs', 'Advantages & Limitations', [...currentLesson.advantages.map((a) => `Advantage: ${a}`), ...currentLesson.limitations.map((l) => `Limitation: ${l}`)]],
                ['mistakes', 'Common Engineering Mistakes & Key Facts', [...currentLesson.commonMistakes.map((m) => `Common Mistake: ${m}`), ...currentLesson.importantFacts.map((f) => `Key Fact: ${f}`)]],
              ].map(([key, title, items]) => {
                const open = Boolean(expandedDetailIds[String(key)]);
                return (
                  <div key={String(key)}>
                    <button
                      type="button"
                      onClick={() => toggleDetail(String(key))}
                      className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900/50"
                    >
                      <span>{String(title)}</span>
                      {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                    {open && (
                      <ul className="px-4 pb-4 pt-1 space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc list-inside">
                        {(items as string[]).map((item, idx) => (
                          <li key={idx} className="leading-relaxed">{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Lesson Knowledge Check */}
            <div className="rounded-xl border border-sky-500/30 bg-sky-500/5 p-5 space-y-4">
              <div className="text-xs font-semibold text-sky-600 dark:text-sky-400">
                Quick Knowledge Check (Required for Lesson Credit)
              </div>
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {currentLesson.knowledgeCheck.question}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
                          ? 'border-sky-500 bg-sky-500/15 text-slate-900 dark:text-slate-100 font-medium'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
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
                      ? 'Knowledge Check Passed'
                      : 'Re-examine the Concept'
                  }
                  message={
                    kcSelections[currentLesson.id] === currentLesson.knowledgeCheck.correctIndex
                      ? currentLesson.knowledgeCheck.explanation
                      : 'Review the technical explanation and diagram above, then select the option that aligns with the standard.'
                  }
                />
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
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
                  className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white text-xs font-semibold whitespace-nowrap"
                >
                  Check Understanding
                </button>

                <div className="flex items-center gap-2">
                  {activeLessonIdx > 0 && (
                    <button
                      type="button"
                      onClick={() => setActiveLessonIdx((i) => i - 1)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Prev Lesson
                    </button>
                  )}
                  {activeLessonIdx < mission.lessons.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setActiveLessonIdx((i) => i + 1)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium"
                    >
                      Next Lesson <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveTab('lab')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
                    >
                      <span>Proceed to Practical Lab</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </article>
        </div>
      )}

      {/* TAB 3: PRACTICAL LAB */}
      {activeTab === 'lab' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                {mission.labTitle}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {mission.labSummary}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('assessment')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-sky-500 text-xs font-semibold whitespace-nowrap"
            >
              <span>Go to Assessment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <LabDispatcher
            missionId={mission.id}
            isCompleted={record.labCompleted}
            onComplete={() => onCompleteLab(mission.id)}
          />
        </div>
      )}

      {/* TAB 4: MISSION ASSESSMENT */}
      {activeTab === 'assessment' && (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                Mission {String(mission.id).padStart(2, '0')} Scenario Assessment
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Score at least {passingScore} out of {mission.assessment.length} to pass and unlock the next mission.
                {!record.labCompleted && ' Note: Complete the Practical Lab as well to finalize mission completion.'}
              </p>
            </div>
            <div className="text-xs font-mono tabular-nums text-slate-500">
              Attempts: {record.attempts} · Best: {record.bestScore}/{mission.assessment.length}
            </div>
          </div>

          <div className="space-y-4">
            {mission.assessment.map((q, qIdx) => {
              const selected = assessAnswers[q.id];
              const isRight = selected === q.correctIndex;
              const hintVisible = Boolean(revealedHints[q.id]);

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-5 space-y-3.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="text-xs font-mono text-sky-600 dark:text-sky-400">
                        Scenario {qIdx + 1} of {mission.assessment.length}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {q.scenario}
                      </p>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 pt-1">
                        {q.question}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setRevealedHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 hover:border-sky-500 shrink-0 whitespace-nowrap"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>{hintVisible ? 'Hide Hint' : 'Hint'}</span>
                    </button>
                  </div>

                  {hintVisible && (
                    <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-800 dark:text-amber-200">
                      Hint: {q.hint}
                    </div>
                  )}

                  <div className="space-y-2">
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
                          className={`w-full text-left px-4 py-2.5 rounded-lg border text-xs transition-colors ${
                            picked
                              ? 'border-sky-500 bg-sky-500/15 text-slate-900 dark:text-slate-100 font-medium'
                              : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 text-slate-700 dark:text-slate-300'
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
                      title={isRight ? 'Correct Analysis' : 'Incorrect Selection'}
                      message={
                        isRight
                          ? q.explanation
                          : q.wrongOptionExplanations[selected] || q.explanation
                      }
                      detail={!isRight ? `Engineering Reasoning: ${q.explanation}` : undefined}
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
                  ? `Assessment Passed (${assessmentScore}/${mission.assessment.length})`
                  : `Score: ${assessmentScore}/${mission.assessment.length} — Review Diagnostics`
              }
              message={
                justPassed
                  ? record.labCompleted
                    ? hasNextMission
                      ? `Mission ${String(mission.id).padStart(2, '0')} complete! Mission ${String(mission.id + 1).padStart(2, '0')} is now unlocked.`
                      : 'Congratulations! You have completed all 13 missions of Project Network Zero. Visit Achievements to print your completion certificate.'
                    : 'Assessment passed! Complete the Practical Lab tab to finalize full mission completion and unlock the next mission.'
                  : `You need at least ${passingScore}/${mission.assessment.length} to pass. Review the explanations above and retry.`
              }
            />
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={!allAssessAnswered}
              onClick={handleAssessmentSubmit}
              className="px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              Submit Assessment
            </button>

            <div className="flex items-center gap-3">
              {!record.labCompleted && (
                <button
                  type="button"
                  onClick={() => setActiveTab('lab')}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium"
                >
                  Open Practical Lab
                </button>
              )}
              {isCompleted && hasNextMission && (
                <button
                  type="button"
                  onClick={() => navigate(`#/mission/${mission.id + 1}`)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold whitespace-nowrap"
                >
                  <span>Next: Mission {String(mission.id + 1).padStart(2, '0')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
              {isCompleted && !hasNextMission && (
                <button
                  type="button"
                  onClick={() => navigate('#/achievements')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold whitespace-nowrap"
                >
                  <span>Claim Completion Certificate</span>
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
