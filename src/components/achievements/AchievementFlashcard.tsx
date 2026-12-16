import React, { useState } from 'react';
import { Award, Check, Copy, Download, RefreshCw, Share2 } from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/achievements';
import { MISSIONS } from '../../data/missions';
import { StudentProgress } from '../../types/network';
import { computeLevelFromXp } from '../../utils/storage';

interface AchievementFlashcardProps {
  progress: StudentProgress;
  completionDate: string;
}

function drawFlashcardPng(
  progress: StudentProgress,
  levelTitle: string,
  levelNumber: number,
  completionDate: string
): Promise<Blob | null> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const width = 1200;
    const height = 675;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      resolve(null);
      return;
    }

    // Background
    ctx.fillStyle = '#070B14';
    ctx.fillRect(0, 0, width, height);

    // Subtle grid lines
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y <= height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Card frame
    ctx.fillStyle = '#0F172A';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(44, 44, width - 88, height - 88, 20);
    ctx.fill();
    ctx.stroke();

    // Header label
    ctx.fillStyle = '#38BDF8';
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText('PROJECT NETWORK ZERO · GRADUATE FLASHCARD', 88, 108);

    // Date top-right
    ctx.fillStyle = '#94A3B8';
    ctx.textAlign = 'right';
    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillText(completionDate, width - 88, 108);
    ctx.textAlign = 'left';

    // Divider
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(88, 134);
    ctx.lineTo(width - 88, 134);
    ctx.stroke();

    // Student Nickname
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 18px "DM Sans", sans-serif';
    ctx.fillText('AWARDED TO ENGINEER', 88, 188);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '700 46px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(progress.nickname, 88, 244);

    ctx.fillStyle = '#34D399';
    ctx.font = '600 22px "DM Sans", sans-serif';
    ctx.fillText(`Network Zero Graduate · Level ${levelNumber} (${levelTitle})`, 88, 288);

    // Summary line
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '400 20px "DM Sans", sans-serif';
    ctx.fillText(
      'Completed all 13 NexaTech networking missions: Topologies, Hardware, OSI/TCP-IP,',
      88,
      344
    );
    ctx.fillText(
      'Encapsulation, Packet Analysis, MAC Switching, IPv4, NAT, CIDR, VLSM & IPv6.',
      88,
      374
    );

    // 3 Metric boxes
    const metrics = [
      { label: 'MISSIONS COMPLETED', value: `${progress.completedMissionIds.length} / ${MISSIONS.length}` },
      { label: 'TOTAL EXPERIENCE', value: `${progress.totalXp} XP` },
      { label: 'BADGES EARNED', value: `${progress.earnedAchievementIds.length} / ${ACHIEVEMENTS.length}` },
    ];
    const boxW = 320;
    const gap = 32;
    metrics.forEach((m, idx) => {
      const bx = 88 + idx * (boxW + gap);
      const by = 420;
      ctx.fillStyle = '#0B1120';
      ctx.strokeStyle = 'rgba(51, 65, 85, 0.9)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(bx, by, boxW, 108, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94A3B8';
      ctx.font = '500 14px "JetBrains Mono", monospace';
      ctx.fillText(m.label, bx + 22, by + 38);

      ctx.fillStyle = '#38BDF8';
      ctx.font = '700 32px "JetBrains Mono", monospace';
      ctx.fillText(m.value, bx + 22, by + 84);
    });

    // Attribution footer
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 16px "DM Sans", sans-serif';
    ctx.fillText('Completely developed by Code n Co (Cyber Security)', 88, 592);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#64748B';
    ctx.font = '400 14px "JetBrains Mono", monospace';
    ctx.fillText('Learn Networking. Complete Missions. Become the Engineer.', width - 88, 592);
    ctx.textAlign = 'left';

    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

export const AchievementFlashcard: React.FC<AchievementFlashcardProps> = ({
  progress,
  completionDate,
}) => {
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareStatus, setShareStatus] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);

  const levelInfo = computeLevelFromXp(progress.totalXp);

  const shareText = [
    `I completed all ${MISSIONS.length} missions in Project Network Zero!`,
    `Engineer: ${progress.nickname}`,
    `Rank: Level ${levelInfo.level} — ${levelInfo.title}`,
    `Score: ${progress.totalXp} XP · ${progress.earnedAchievementIds.length}/${ACHIEVEMENTS.length} Badges`,
    `Completed: ${completionDate}`,
    `Completely developed by Code n Co (Cyber Security).`,
  ].join('\n');

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setShareStatus('Achievement flashcard summary copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setShareStatus('Clipboard permission blocked by browser. Use Download PNG instead.');
    }
  };

  const handleDownloadPng = async () => {
    setDownloading(true);
    setShareStatus(null);
    const blob = await drawFlashcardPng(
      progress,
      levelInfo.title,
      levelInfo.level,
      completionDate
    );
    setDownloading(false);
    if (!blob) {
      setShareStatus('Unable to generate PNG in this browser.');
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'project-network-zero-flashcard.png';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setShareStatus('Flashcard image downloaded as PNG — ready to share anywhere.');
  };

  const handleNativeShare = async () => {
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
      await handleCopyText();
      return;
    }
    try {
      const blob = await drawFlashcardPng(
        progress,
        levelInfo.title,
        levelInfo.level,
        completionDate
      );
      if (blob && typeof File !== 'undefined') {
        const file = new File([blob], 'project-network-zero-flashcard.png', {
          type: 'image/png',
        });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: 'Project Network Zero — Graduate Achievement Flashcard',
            text: shareText,
            files: [file],
          });
          setShareStatus('Shared flashcard image successfully.');
          return;
        }
      }
      await navigator.share({
        title: 'Project Network Zero — Graduate Achievement Flashcard',
        text: shareText,
      });
      setShareStatus('Shared achievement summary successfully.');
    } catch {
      setShareStatus('Share dialog closed or unsupported. You can Download PNG or Copy Share Text.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Shareable Achievement Flashcard
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Flip the card to inspect your 13-topic mastery summary, download it as a PNG card, or share your achievement.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-sky-500 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{flipped ? 'Show Front Card' : 'Flip to Skills Summary'}</span>
        </button>
      </div>

      {/* Flashcard Surface */}
      <div className="rounded-2xl border border-sky-500/40 bg-[#0B1120] text-slate-100 p-6 sm:p-8 space-y-6">
        {!flipped ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-sky-400">PROJECT NETWORK ZERO</div>
                  <div className="text-xs text-slate-400">Graduate Achievement Flashcard</div>
                </div>
              </div>
              <div className="text-xs font-mono text-slate-400">{completionDate}</div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-mono text-slate-400">ENGINEER PROFILE</div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-white">
                {progress.nickname}
              </div>
              <div className="text-sm font-medium text-emerald-400">
                Network Zero Graduate · Level {levelInfo.level} ({levelInfo.title})
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-800 bg-[#070B14] p-4">
                <div className="text-[11px] font-mono text-slate-400">MISSIONS COMPLETED</div>
                <div className="text-xl font-mono font-bold text-sky-400 tabular-nums mt-1">
                  {progress.completedMissionIds.length} / {MISSIONS.length}
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#070B14] p-4">
                <div className="text-[11px] font-mono text-slate-400">TOTAL EXPERIENCE</div>
                <div className="text-xl font-mono font-bold text-sky-400 tabular-nums mt-1">
                  {progress.totalXp} XP
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#070B14] p-4">
                <div className="text-[11px] font-mono text-slate-400">BADGES EARNED</div>
                <div className="text-xl font-mono font-bold text-sky-400 tabular-nums mt-1">
                  {progress.earnedAchievementIds.length} / {ACHIEVEMENTS.length}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-slate-800 text-xs text-slate-400">
              <span>Completely developed by Code n Co (Cyber Security)</span>
              <span className="font-mono text-slate-500">
                Learn Networking. Complete Missions. Become the Engineer.
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div className="text-xs font-mono text-sky-400">
                VERIFIED SYLLABUS MASTERY · {progress.nickname}
              </div>
              <div className="text-xs font-mono text-emerald-400">13 / 13 Labs &amp; Assessments</div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
              {MISSIONS.map((m) => (
                <div
                  key={m.id}
                  className="rounded-lg border border-slate-800 bg-[#070B14] px-3 py-2 flex items-center justify-between gap-2"
                >
                  <span className="truncate text-slate-200">
                    <span className="font-mono text-sky-400 mr-1.5">{m.code}</span>
                    {m.topic}
                  </span>
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-slate-800 text-xs text-slate-400">
              <span>Completely developed by Code n Co (Cyber Security)</span>
              <span className="font-mono text-slate-500">{completionDate}</span>
            </div>
          </>
        )}
      </div>

      {/* Share Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleDownloadPng}
          disabled={downloading}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white text-xs font-semibold transition-colors whitespace-nowrap"
        >
          <Download className="w-4 h-4" />
          <span>{downloading ? 'Generating PNG...' : 'Download Flashcard PNG'}</span>
        </button>

        <button
          type="button"
          onClick={handleNativeShare}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors whitespace-nowrap"
        >
          <Share2 className="w-4 h-4" />
          <span>Share Flashcard</span>
        </button>

        <button
          type="button"
          onClick={handleCopyText}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-sky-500 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-colors whitespace-nowrap"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied Summary' : 'Copy Share Text'}</span>
        </button>
      </div>

      {shareStatus && (
        <p className="text-xs text-sky-600 dark:text-sky-400">{shareStatus}</p>
      )}
    </div>
  );
};
