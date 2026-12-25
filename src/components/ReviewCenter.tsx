import React from 'react';
import { Sparkles, CheckCircle2, Clock } from 'lucide-react';
import type { Lesson, PlayerProgress, SrsMistake } from '../types/game';
import { getDueMistakes, isMistakeGraduated } from '../core/srs';
import { getSubjectMeta } from '../data/curriculum/meta';
import { HeroAvatar } from './HeroAvatar';
import { playSfx } from '../lib/audio';

interface ReviewCenterProps {
  progress: PlayerProgress;
  onStartReviewSession: (syntheticLesson: Lesson) => void;
}

export const ReviewCenter: React.FC<ReviewCenterProps> = ({ progress, onStartReviewSession }) => {
  const dueMistakes = getDueMistakes(progress.mistakes);
  const graduatedCount = progress.mistakes.filter(isMistakeGraduated).length;
  const activeCount = progress.mistakes.length - graduatedCount;

  const launchReview = (list: SrsMistake[]) => {
    if (list.length === 0) return;
    playSfx('star');
    const batch = list.slice(0, 6);
    const synthetic: Lesson = {
      id: `review-session-${Date.now()}`,
      subject: batch[0].subject,
      grade: batch[0].grade,
      unitNumber: 0,
      unitTitle: '魔法错题复习屋',
      title: `魔法复习小挑战（${batch.length} 题）`,
      emoji: '🔮',
      knowledge: {
        title: '温故而知新',
        emoji: '🔮',
        summary: '把曾经的小难题变成闪亮星星！',
        tip: '错题复习不会扣心心，还有丰厚宝石奖励！',
      },
      questions: batch.map((m) => m.question),
    };
    onStartReviewSession(synthetic);
  };

  return (
    <div className="space-y-5">
      {/* Header Hero Banner */}
      <div className="duo-card p-5 sm:p-6 bg-gradient-to-br from-[#f3eff6] via-[#f6f1eb] to-[#f4f1e6] flex flex-col sm:flex-row items-center gap-5">
        <HeroAvatar
          hero={progress.hero}
          mood={dueMistakes.length > 0 ? 'wave' : 'proud'}
          accessoryId={progress.equippedAccessory}
          heldId={progress.equippedHeld}
          vehicleId={progress.equippedVehicle}
          companionId={progress.equippedCompanion}
          size={110}
        />
        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-2xl font-extrabold text-[var(--theme-ink)]">
            🔮 魔法记忆复习屋（艾宾浩斯 SRS）
          </h2>
          <p className="text-sm sm:text-base text-[var(--theme-ink-soft)] mt-1">
            做错的小题目会自动飞进这里！在 1天、3天、7天时温柔提醒复习，答对升级后就会毕业变成闪亮勋章！
          </p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2.5 mt-3">
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold">
              ⏰ 今日待复习：{dueMistakes.length} 题
            </span>
            <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-extrabold">
              📦 巩固中：{activeCount} 题
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
              🎓 已掌握毕业：{graduatedCount} 题
            </span>
          </div>
        </div>
        <button
          type="button"
          disabled={dueMistakes.length === 0}
          onClick={() => launchReview(dueMistakes)}
          className="duo-btn duo-btn-primary px-6 py-3.5 text-base shrink-0"
        >
          <Sparkles className="w-5 h-5" />
          {dueMistakes.length > 0 ? `开始今日复习 (${Math.min(6, dueMistakes.length)}题)` : '今日复习全清啦！'}
        </button>
      </div>

      {/* Empty State or Mistake Cards */}
      {progress.mistakes.length === 0 ? (
        <div className="duo-card p-8 text-center space-y-3">
          <div className="text-6xl">🌟</div>
          <h3 className="text-xl font-extrabold text-[var(--theme-ink)]">太厉害啦，目前一题都没错！</h3>
          <p className="text-sm text-[var(--theme-ink-soft)]">
            快去冒险地图挑战更多关卡吧！遇到小难题也没关系，魔法复习屋会帮你轻松记住它！
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {progress.mistakes.map((m) => {
            const sub = getSubjectMeta(m.subject);
            const grad = isMistakeGraduated(m);
            return (
              <div
                key={m.questionId}
                className={`duo-card p-4 flex flex-col justify-between gap-2 ${
                  grad ? 'opacity-75 bg-emerald-50/40' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="px-2.5 py-0.5 rounded-full text-xs font-extrabold"
                    style={{ background: sub.softBg, color: sub.darkColor }}
                  >
                    {sub.emoji} {sub.name} · {m.grade}年级
                  </span>
                  {grad ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                      <CheckCircle2 className="w-4 h-4" /> 已掌握毕业
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700">
                      <Clock className="w-3.5 h-3.5" /> 记忆盒 Lv.{m.box}
                    </span>
                  )}
                </div>
                <p className="text-sm sm:text-base font-bold text-[var(--theme-ink)]">{m.question.prompt}</p>
                <div className="text-xs text-[var(--theme-ink-soft)] bg-slate-50 rounded-xl p-2.5">
                  💡 {m.question.explanation}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
