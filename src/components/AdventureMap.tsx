import React, { useState } from 'react';
import { Lock, Star, Gift, Sparkles, Check, Swords, Calendar } from 'lucide-react';
import type { GradeNum, Lesson, PlayerProgress, SubjectId } from '../types/game';
import { GRADES, SUBJECTS, getSubjectMeta } from '../data/curriculum/meta';
import { getLessonsFor, getSubjectProgress } from '../data/curriculum';
import { HeroAvatar } from './HeroAvatar';
import { BlueDiamond, GoldLightning } from './StatIcons';
import { GameModal } from './GameModal';
import { ConfettiBurst } from './ConfettiBurst';
import { getDailyQuestsForDate, getQuestCurrentValue } from '../core/quests';
import { DAILY_LOGIN_REWARDS, getTodayStr, rollTreasureChest } from '../core/economy';
import { playSfx, speakText } from '../lib/audio';

interface AdventureMapProps {
  progress: PlayerProgress;
  onSelectSubject: (s: SubjectId) => void;
  onSelectGrade: (g: GradeNum) => void;
  onStartLesson: (lesson: Lesson) => void;
  onClaimChest: (chestId: string, gems: number) => void;
  onClaimDailyQuest: (questId: string) => number;
  onClaimDailyLogin: () => { rewardGems: number; dayNum: number };
}

const SNAKE_OFFSETS = [0, 48, 72, 24, -44, -68, -22];

export const AdventureMap: React.FC<AdventureMapProps> = ({
  progress,
  onSelectSubject,
  onSelectGrade,
  onStartLesson,
  onClaimChest,
  onClaimDailyQuest,
  onClaimDailyLogin,
}) => {
  const [chestModal, setChestModal] = useState<{ label: string; gems: number; tier: string } | null>(null);
  const [confettiKey, setConfettiKey] = useState(0);
  const [loginToast, setLoginToast] = useState<string | null>(null);

  const today = getTodayStr();
  const canClaimLogin = progress.lastDailyLoginDate !== today;
  const activeSubject = getSubjectMeta(progress.selectedSubject);
  const lessons = getLessonsFor(progress.selectedSubject, progress.selectedGrade);
  const quests = getDailyQuestsForDate(today);

  // Determine first incomplete lesson index
  const firstUnfinishedIdx = lessons.findIndex((l) => !progress.completedLessons[l.id]);
  const currentIdx = firstUnfinishedIdx === -1 ? lessons.length - 1 : firstUnfinishedIdx;

  const handleOpenChest = (chestId: string, unlocked: boolean) => {
    if (!unlocked) {
      playSfx('tap');
      speakText('先完成上面的小关卡，就能打开这个闪亮宝箱啦！', 'zh-CN');
      return;
    }
    if (progress.claimedChests[chestId]) {
      playSfx('tap');
      return;
    }
    const rolled = rollTreasureChest();
    onClaimChest(chestId, rolled.gems);
    playSfx('chest');
    setConfettiKey((k) => k + 1);
    setChestModal(rolled);
    if (progress.autoReadTts) {
      speakText(`哇！打开了${rolled.label}，获得了 ${rolled.gems} 颗魔法宝石！`, 'zh-CN');
    }
  };

  const handleLoginClaim = () => {
    const res = onClaimDailyLogin();
    if (res.rewardGems > 0) {
      playSfx('chest');
      setConfettiKey((k) => k + 1);
      setLoginToast(`🎁 第 ${res.dayNum} 天签到成功！获得 +${res.rewardGems} 颗魔法宝石！`);
      if (progress.autoReadTts) {
        speakText(`欢迎回来！今天签到获得了 ${res.rewardGems} 颗宝石！`, 'zh-CN');
      }
      setTimeout(() => setLoginToast(null), 4000);
    }
  };

  const dailyPct = Math.min(100, Math.round((progress.todayXp / Math.max(1, progress.dailyGoalXp)) * 100));

  return (
    <div className="space-y-5">
      <ConfettiBurst triggerKey={confettiKey} intensity="epic" />

      {/* Daily Login 7-Day Reward Bar */}
      {(canClaimLogin || loginToast) && (
        <div className="duo-card p-4 bg-gradient-to-r from-[#f7f2e6] via-[#f8f1ee] to-[#f1f3ea] border-[#e2d4be] flex flex-col sm:flex-row items-center justify-between gap-3">
          {loginToast ? (
            <div className="font-extrabold text-[#7d5e28] text-base text-center w-full">{loginToast}</div>
          ) : (
            <>
              <div className="flex items-center gap-3">
                <span className="text-3xl anim-float">🎁</span>
                <div>
                  <div className="font-extrabold text-[var(--theme-ink)] flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[var(--theme-primary-dark)]" />
                    今日魔法签到礼盒等你拆开！
                  </div>
                  <div className="text-xs text-[var(--theme-ink-soft)]">
                    连续签到 7 天最高可得 {DAILY_LOGIN_REWARDS[6]} 颗闪亮宝石！
                  </div>
                </div>
              </div>
              <button type="button" onClick={handleLoginClaim} className="duo-btn duo-btn-diamond px-5 py-2.5 text-sm shrink-0">
                <BlueDiamond size={16} />
                <span>领取今日蓝钻礼盒</span>
              </button>
            </>
          )}
        </div>
      )}

      {/* Subject Islands Selector (5 Subjects) */}
      <div className="grid grid-cols-5 gap-2 sm:gap-3">
        {SUBJECTS.map((sub) => {
          const isSelected = progress.selectedSubject === sub.id;
          const stats = getSubjectProgress(sub.id, progress.selectedGrade, progress.completedLessons);
          return (
            <button
              key={sub.id}
              type="button"
              onClick={() => {
                playSfx('tap');
                onSelectSubject(sub.id);
              }}
              className={`duo-btn flex-col !gap-1 py-2.5 sm:py-3.5 px-1.5 sm:px-3 transition-all ${
                isSelected ? 'scale-[1.03] text-white' : 'duo-btn-soft hover:scale-[1.01]'
              }`}
              style={
                isSelected
                  ? ({
                      background: `linear-gradient(180deg, ${sub.color} 0%, ${sub.darkColor} 100%)`,
                      '--btn-shadow': sub.darkColor,
                    } as React.CSSProperties)
                  : undefined
              }
            >
              <span className="text-2xl sm:text-3xl leading-none">{sub.emoji}</span>
              <span className="text-xs sm:text-sm font-black">{sub.name}</span>
              <span
                className={`text-[10px] sm:text-xs font-bold px-1.5 py-0.5 rounded-full ${
                  isSelected ? 'bg-white/25 text-white' : 'bg-[#f2ebe4] text-[var(--theme-ink-soft)]'
                }`}
              >
                ⭐ {stats.totalStars}/{stats.maxStars}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grade 1–6 Progressive Switcher */}
      <div className="duo-card p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="text-xs sm:text-sm font-extrabold text-[var(--theme-ink)]">
            🎓 选择小学年级（1–6年级循序渐进）
          </span>
          <span className="text-xs font-bold text-[var(--theme-primary-dark)]">
            {GRADES.find((g) => g.num === progress.selectedGrade)?.tip}
          </span>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {GRADES.map((g) => {
            const active = progress.selectedGrade === g.num;
            return (
              <button
                key={g.num}
                type="button"
                onClick={() => {
                  playSfx('tap');
                  onSelectGrade(g.num);
                }}
                className={`duo-btn py-2 px-2 text-xs sm:text-sm flex-col !gap-0.5 ${
                  active ? 'duo-btn-primary' : 'duo-btn-soft'
                }`}
              >
                <span className="font-black">{g.label}</span>
                <span className={`text-[10px] ${active ? 'text-white/90' : 'text-[var(--theme-ink-soft)]'}`}>
                  {g.badge.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Layout: Winding Adventure Path + Right Daily Quests & Goal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Adventure Trail */}
        <div className="lg:col-span-8 duo-card overflow-hidden">
          {/* Subject Banner */}
          <div
            className="p-5 text-white flex items-center justify-between gap-3"
            style={{
              background: `linear-gradient(135deg, ${activeSubject.color} 0%, ${activeSubject.darkColor} 100%)`,
            }}
          >
            <div>
              <div className="text-xs font-bold opacity-90">
                {progress.selectedGrade}年级 · {activeSubject.name}冒险岛
              </div>
              <h2 className="text-2xl font-black flex items-center gap-2 mt-0.5">
                <span>{activeSubject.emoji}</span>
                <span>{activeSubject.worldName}</span>
              </h2>
              <p className="text-xs sm:text-sm opacity-95 mt-0.5">{activeSubject.tagline}</p>
            </div>
            <div className="text-right shrink-0 bg-white/20 backdrop-blur-sm rounded-2xl px-3.5 py-2">
              <div className="text-xs font-bold">本年级进度</div>
              <div className="text-xl font-black">
                {lessons.filter((l) => Boolean(progress.completedLessons[l.id])).length} / {lessons.length} 关
              </div>
            </div>
          </div>

          {/* Serpentine Nodes */}
          <div className="relative py-8 px-4 bg-gradient-to-b from-[#fbf9f4] via-[#f7f4ec] to-[#f3f2ea] flex flex-col items-center gap-7">
            {lessons.map((lesson, idx) => {
              const comp = progress.completedLessons[lesson.id];
              const isCompleted = Boolean(comp);
              const isUnlocked =
                progress.unlockAllStages || idx === 0 || Boolean(progress.completedLessons[lessons[idx - 1].id]);
              const isCurrent = idx === currentIdx && isUnlocked;
              const offset = SNAKE_OFFSETS[idx % SNAKE_OFFSETS.length];
              const showChestAfter = idx === 1 && lessons.length >= 3;
              const chestId = `${progress.selectedSubject}-g${progress.selectedGrade}-chest-1`;
              const chestClaimed = Boolean(progress.claimedChests[chestId]);

              return (
                <React.Fragment key={lesson.id}>
                  {/* Unit divider */}
                  {(idx === 0 || lessons[idx - 1].unitNumber !== lesson.unitNumber) && (
                    <div className="w-full max-w-md flex items-center gap-3 my-1">
                      <div className="h-0.5 flex-1 bg-[#e5dbd1] rounded-full" />
                      <span className="text-xs font-extrabold text-[var(--theme-ink-soft)] bg-[#f4efe7] border border-[#e5dbd1] px-3 py-1 rounded-full">
                        {lesson.unitTitle}
                      </span>
                      <div className="h-0.5 flex-1 bg-[#e5dbd1] rounded-full" />
                    </div>
                  )}

                  {/* Stage Node */}
                  <div
                    className="relative flex items-center justify-center transition-transform"
                    style={{ transform: `translateX(${offset}px)` }}
                  >
                    {/* Hero stands right beside the active stage! */}
                    {isCurrent && (
                      <div className="absolute -left-24 sm:-left-28 top-1/2 -translate-y-1/2 pointer-events-none">
                        <HeroAvatar
                          hero={progress.hero}
                          mood="wave"
                          accessoryId={progress.equippedAccessory}
                          heldId={progress.equippedHeld}
                          vehicleId={progress.equippedVehicle}
                          companionId={progress.equippedCompanion}
                          size={88}
                        />
                      </div>
                    )}

                    <div className="flex flex-col items-center">
                      {isCurrent && (
                        <div className="mb-2 px-3 py-1 rounded-full bg-[var(--theme-primary)] text-[#fffdf9] text-xs font-black shadow-sm animate-bounce">
                          点我开始玩！👇
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          if (!isUnlocked) {
                            playSfx('tap');
                            speakText('完成上一关就能解锁这一关啦，或者让爸爸妈妈在设置里打开自由探索哦！', 'zh-CN');
                            return;
                          }
                          playSfx('star');
                          onStartLesson(lesson);
                        }}
                        className={`duo-btn !w-24 !h-24 !rounded-full flex-col !gap-0.5 text-3xl transition-transform ${
                          isCurrent ? 'anim-pulse-halo scale-105' : ''
                        } ${
                          !isUnlocked
                            ? 'bg-slate-200 text-slate-400 !shadow-[0_6px_0_0_#cbd5e1]'
                            : lesson.isBoss
                            ? 'duo-btn-gold !shadow-[0_7px_0_0_#c27803]'
                            : isCompleted
                            ? 'duo-btn-mint'
                            : 'duo-btn-primary'
                        }`}
                        aria-label={`${lesson.title}${!isUnlocked ? '（未解锁）' : ''}`}
                      >
                        {!isUnlocked ? (
                          <Lock className="w-8 h-8" />
                        ) : lesson.isBoss ? (
                          <>
                            <span className="text-3xl leading-none">{lesson.bossEmoji || '👑'}</span>
                            <Swords className="w-4 h-4" />
                          </>
                        ) : (
                          <span>{lesson.emoji}</span>
                        )}
                      </button>

                      {/* 1-3 Stars */}
                      <div className="flex items-center gap-0.5 mt-2">
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className="w-4 h-4"
                            fill={comp && s <= comp.stars ? '#ffd166' : '#e2e8f0'}
                            color={comp && s <= comp.stars ? '#d97706' : '#cbd5e1'}
                          />
                        ))}
                      </div>

                      <div className="mt-1 text-center max-w-[175px]">
                        <div className="text-sm font-extrabold text-[var(--theme-ink)] leading-tight">
                          {lesson.title}
                        </div>
                        {lesson.isBoss && (
                          <span className="inline-block mt-0.5 text-[10px] font-black bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                            双倍XP · 额外宝石
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Surprise Treasure Chest Node */}
                  {showChestAfter && (
                    <div
                      className="flex flex-col items-center"
                      style={{ transform: `translateX(${-offset * 0.5}px)` }}
                    >
                      <button
                        type="button"
                        onClick={() => handleOpenChest(chestId, isCompleted)}
                        className={`duo-btn !w-20 !h-20 !rounded-3xl flex-col text-3xl ${
                          chestClaimed
                            ? 'bg-emerald-100 text-emerald-600 !shadow-[0_4px_0_0_#a7f3d0]'
                            : isCompleted
                            ? 'duo-btn-gold anim-pulse-halo'
                            : 'bg-amber-50 text-amber-300 border-amber-200 !shadow-[0_5px_0_0_#fde68a]'
                        }`}
                        aria-label="打开惊喜宝箱"
                      >
                        {chestClaimed ? <Check className="w-8 h-8" /> : <Gift className="w-9 h-9" />}
                      </button>
                      <span className="text-xs font-extrabold text-amber-700 mt-1">
                        {chestClaimed ? '宝箱已领取 ✓' : isCompleted ? '✨ 点我开宝箱！' : '通关解锁神秘宝箱'}
                      </span>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Right Side: Daily Goal + Daily Quests */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Today's Energy Goal */}
          <div className="duo-card p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-extrabold text-[var(--theme-ink)] inline-flex items-center gap-1.5">
                <GoldLightning size={19} />
                <span>今日经验目标</span>
              </h3>
              <span className="text-sm font-black text-[#9b7518] inline-flex items-center gap-1 tabular-nums">
                <GoldLightning size={15} />
                <span>{progress.todayXp} / {progress.dailyGoalXp} XP</span>
              </span>
            </div>
            <div className="h-4 rounded-full bg-[#efeae2] overflow-hidden p-0.5 border border-[var(--theme-border)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#e5bc4b] to-[#d49d2a] transition-all duration-500"
                style={{ width: `${Math.max(4, dailyPct)}%` }}
              />
            </div>
            <p className="text-xs text-[var(--theme-ink-soft)] inline-flex items-center flex-wrap gap-1">
              {dailyPct >= 100 ? (
                <>🎉 太棒啦！今日目标已达成，额外奖励 +20 <BlueDiamond size={13} /> 已入账！</>
              ) : (
                <>达成今日目标就能自动获得额外 +20 颗 <BlueDiamond size={13} /> 蓝钻石哦！</>
              )}
            </p>
          </div>

          {/* 3 Deterministic Daily Quests */}
          <div className="duo-card p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[var(--theme-ink)]">🎯 今日三个小任务</h3>
              <span className="text-xs font-bold text-[#9b7518]">每天刷新</span>
            </div>
            <div className="space-y-3">
              {quests.map((q) => {
                const cur = Math.min(q.target, getQuestCurrentValue(q, progress.dailyQuest));
                const done = cur >= q.target;
                const claimed = progress.dailyQuest.claimedIds.includes(q.id);
                const pct = Math.round((cur / q.target) * 100);
                return (
                  <div key={q.id} className="rounded-2xl bg-[#f5f1e9] border border-[var(--theme-border)] p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-sm font-extrabold text-[var(--theme-ink)]">
                        <span className="text-xl">{q.emoji}</span>
                        <span>{q.title}</span>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#e8f3fa] border border-[#bdd8eb] text-xs font-black text-[#2d74a3] shrink-0 tabular-nums">
                        +{q.rewardGems} <BlueDiamond size={12} />
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2.5 rounded-full bg-[#fbf9f4] overflow-hidden border border-[var(--theme-border)]">
                        <div
                          className="h-full bg-gradient-to-r from-[#76ae86] to-[#8ec49d] transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-[var(--theme-ink-soft)] tabular-nums">
                        {cur}/{q.target}
                      </span>
                    </div>
                    {done && !claimed && (
                      <button
                        type="button"
                        onClick={() => {
                          const got = onClaimDailyQuest(q.id);
                          if (got > 0) {
                            playSfx('chest');
                            setConfettiKey((k) => k + 1);
                          }
                        }}
                        className="duo-btn duo-btn-diamond w-full py-2 text-xs"
                      >
                        <BlueDiamond size={14} />
                        <span>领取 +{q.rewardGems} 颗蓝钻石！</span>
                      </button>
                    )}
                    {claimed && (
                      <div className="text-center text-xs font-bold text-emerald-600">✓ 已领取奖励</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>

      {/* Treasure Chest Result Modal */}
      <GameModal
        open={Boolean(chestModal)}
        onClose={() => setChestModal(null)}
        title="🎁 惊喜宝箱打开啦！"
      >
        {chestModal && (
          <div className="text-center space-y-4 py-2">
            <div className="flex justify-center anim-float">
              <BlueDiamond size={76} />
            </div>
            <div className="text-xl font-black text-[#9b7518]">{chestModal.label}</div>
            <div className="text-4xl font-black text-[#2d74a3] inline-flex items-center justify-center gap-2">
              <span>+{chestModal.gems}</span>
              <span>蓝钻石</span>
            </div>
            <p className="text-sm text-[var(--theme-ink-soft)]">
              快去「梦幻衣橱」解锁卡比武器和魅塔骑士，或者去「盲盒贴纸」抽稀有贴纸吧！
            </p>
            <button
              type="button"
              onClick={() => setChestModal(null)}
              className="duo-btn duo-btn-diamond w-full py-3.5 text-lg"
            >
              <BlueDiamond size={18} />
              <span>太开心啦！收下蓝钻石</span>
            </button>
          </div>
        )}
      </GameModal>
    </div>
  );
};
