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

    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#18181B';
    ctx.strokeStyle = 'rgba(244, 244, 245, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(44, 44, width - 88, height - 88, 20);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F4F4F5';
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText('PROJECT NETWORK ZERO · GRADUATE FLASHCARD', 88, 108);

    ctx.fillStyle = '#A1A1AA';
    ctx.textAlign = 'right';
    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillText(completionDate, width - 88, 108);
    ctx.textAlign = 'left';

    ctx.strokeStyle = 'rgba(161, 161, 170, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(88, 134);
    ctx.lineTo(width - 88, 134);
    ctx.stroke();

    ctx.fillStyle = '#A1A1AA';
    ctx.font = '500 18px "DM Sans", sans-serif';
    ctx.fillText('AWARDED TO ENGINEER', 88, 188);

    ctx.fillStyle = '#FAFAFA';
    ctx.font = '700 46px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(progress.nickname, 88, 244);

    ctx.fillStyle = '#D4D4D8';
    ctx.font = '600 22px "DM Sans", sans-serif';
    ctx.fillText(`Network Zero Graduate · Level ${levelNumber} (${levelTitle})`, 88, 288);

    ctx.fillStyle = '#A1A1AA';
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
      ctx.fillStyle = '#09090B';
      ctx.strokeStyle = 'rgba(63, 63, 70, 0.9)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(bx, by, boxW, 108, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#A1A1AA';
      ctx.font = '500 14px "JetBrains Mono", monospace';
      ctx.fillText(m.label, bx + 22, by + 38);

      ctx.fillStyle = '#FAFAFA';
      ctx.font = '700 32px "JetBrains Mono", monospace';
      ctx.fillText(m.value, bx + 22, by + 84);
    });

    ctx.fillStyle = '#A1A1AA';
    ctx.font = '500 16px "DM Sans", sans-serif';
    ctx.fillText('Completely developed by Code n Co (Cyber Security)', 88, 592);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#71717A';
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
    setShareStatus('Flashcard image downloaded as PNG.');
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
      setShareStatus('Share dialog closed. Use Download PNG or Copy Text.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Shareable Achievement Flashcard
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Flip, download as PNG, or share your graduate card.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 hover:border-zinc-500 text-xs font-medium text-zinc-700 dark:text-zinc-200 transition-colors whitespace-nowrap"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{flipped ? 'Show Front' : 'Flip Card'}</span>
        </button>
      </div>

      {/* Flashcard Surface */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 text-zinc-100 p-6 sm:p-8 space-y-6">
        {!flipped ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-100 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-zinc-100">PROJECT NETWORK ZERO</div>
                  <div className="text-xs text-zinc-400">Graduate Flashcard</div>
                </div>
              </div>
              <div className="text-xs font-mono text-zinc-400">{completionDate}</div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-mono text-zinc-400">ENGINEER</div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-white">
                {progress.nickname}
              </div>
              <div className="text-sm font-medium text-zinc-300">
                Network Zero Graduate · Level {levelInfo.level} ({levelInfo.title})
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                <div className="text-[11px] font-mono text-zinc-400">MISSIONS</div>
                <div className="text-xl font-mono font-bold text-white tabular-nums mt-1">
                  {progress.completedMissionIds.length}/{MISSIONS.length}
                </div>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                <div className="text-[11px] font-mono text-zinc-400">EXPERIENCE</div>
                <div className="text-xl font-mono font-bold text-white tabular-nums mt-1">
                  {progress.totalXp} XP
                </div>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                <div className="text-[11px] font-mono text-zinc-400">BADGES</div>
                <div className="text-xl font-mono font-bold text-white tabular-nums mt-1">
                  {progress.earnedAchievementIds.length}/{ACHIEVEMENTS.length}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-zinc-800 text-xs text-zinc-400">
              <span>Completely developed by Code n Co (Cyber Security)</span>
              <span className="font-mono text-zinc-500">Project Network Zero</span>
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-4">
              <div className="text-xs font-mono text-zinc-200">
                VERIFIED SYLLABUS · {progress.nickname}
              </div>
              <div className="text-xs font-mono text-zinc-400">13/13 Completed</div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
              {MISSIONS.map((m) => (
                <div
                  key={m.id}
                  className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 flex items-center justify-between gap-2"
                >
                  <span className="truncate text-zinc-200">
                    <span className="font-mono text-zinc-400 mr-1.5">{m.code}</span>
                    {m.topic}
                  </span>
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-zinc-800 text-xs text-zinc-400">
              <span>Completely developed by Code n Co (Cyber Security)</span>
              <span className="font-mono text-zinc-500">{completionDate}</span>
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
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 disabled:opacity-50 text-white dark:text-zinc-950 text-xs font-semibold transition-colors whitespace-nowrap"
        >
          <Download className="w-4 h-4" />
          <span>{downloading ? 'Generating PNG...' : 'Download PNG'}</span>
        </button>

        <button
          type="button"
          onClick={handleNativeShare}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 hover:border-zinc-500 text-zinc-800 dark:text-zinc-200 text-xs font-semibold transition-colors whitespace-nowrap"
        >
          <Share2 className="w-4 h-4" />
          <span>Share</span>
        </button>

        <button
          type="button"
          onClick={handleCopyText}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 hover:border-zinc-500 text-zinc-800 dark:text-zinc-200 text-xs font-semibold transition-colors whitespace-nowrap"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied' : 'Copy Text'}</span>
        </button>
      </div>

      {shareStatus && (
        <p className="text-xs text-zinc-600 dark:text-zinc-400">{shareStatus}</p>
      )}
    </div>
  );
};
