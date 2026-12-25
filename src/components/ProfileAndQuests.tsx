import React, { useState } from 'react';
import { Award, ShieldCheck, Volume2, Unlock, RotateCcw, Eye, Palette, Check, Users } from 'lucide-react';
import type { PlayerProgress } from '../types/game';
import { ALL_ACHIEVEMENTS } from '../core/quests';
import { UI_THEMES } from '../core/cosmetics';
import { dateNDaysFromNow } from '../core/economy';
import { HeroAvatar } from './HeroAvatar';
import { BlueDiamond, GoldLightning, RedFlame } from './StatIcons';
import { GameModal } from './GameModal';
import { playSfx } from '../lib/audio';

interface ProfileAndQuestsProps {
  progress: PlayerProgress;
  accountCount: number;
  onOpenAccounts: () => void;
  onUpdateSettings: (
    patch: Partial<
      Pick<
        PlayerProgress,
        'gentleMode' | 'eyeShieldMode' | 'autoNextOnCorrect' | 'autoReadTts' | 'soundMuted' | 'unlockAllStages' | 'dailyGoalXp' | 'playerName'
      >
    >
  ) => void;
  onSelectTheme: (themeId: string) => void;
  onResetProgress: () => void;
}

export const ProfileAndQuests: React.FC<ProfileAndQuestsProps> = ({
  progress,
  accountCount,
  onOpenAccounts,
  onUpdateSettings,
  onSelectTheme,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  // Build 7-day weekly XP bar chart
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const key = dateNDaysFromNow(i - 6);
    const label = key.slice(5);
    return { key, label, xp: progress.xpByDate[key] ?? 0 };
  });
  const maxXp = Math.max(50, ...last7Days.map((d) => d.xp));

  return (
    <div className="space-y-6">
      {/* Player Hero Card */}
      <div className="duo-card p-6 bg-gradient-to-br from-[#f6f1eb] via-[#fbf9f4] to-[#eff4ef] flex flex-col sm:flex-row items-center gap-5">
        <HeroAvatar
          hero={progress.hero}
          mood="proud"
          accessoryId={progress.equippedAccessory}
          heldId={progress.equippedHeld}
          vehicleId={progress.equippedVehicle}
          companionId={progress.equippedCompanion}
          size={118}
        />
        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2">
            <h2 className="text-2xl font-black text-[var(--theme-ink)]">{progress.playerName} 的荣耀殿堂</h2>
            <button
              type="button"
              onClick={() => {
                playSfx('tap');
                onOpenAccounts();
              }}
              className="duo-btn duo-btn-diamond px-4 py-2 text-xs sm:text-sm"
            >
              <Users className="w-4 h-4" />
              <span>切换 / 新建账号（{accountCount}）</span>
            </button>
          </div>
          <p className="text-sm text-[var(--theme-ink-soft)] mt-0.5">
            每一次认真闯关，都在让大脑变得像星星一样闪闪发光！
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4">
            <div className="rounded-2xl bg-[#faf3df] border border-[#e8d6a4] p-2.5 text-center">
              <div className="text-xs text-[#9b7518] font-bold inline-flex items-center justify-center gap-1">
                <GoldLightning size={13} /> 总经验
              </div>
              <div className="text-xl font-black text-[#b58416] tabular-nums">{progress.xp}</div>
            </div>
            <div className="rounded-2xl bg-[#e8f3fa] border border-[#bdd8eb] p-2.5 text-center">
              <div className="text-xs text-[#2d74a3] font-bold inline-flex items-center justify-center gap-1">
                <BlueDiamond size={13} /> 累计蓝钻
              </div>
              <div className="text-xl font-black text-[#2d74a3] tabular-nums">{progress.lifetimeGems}</div>
            </div>
            <div className="rounded-2xl bg-[#faebeb] border border-[#ecc5c5] p-2.5 text-center">
              <div className="text-xs text-[#b84444] font-bold inline-flex items-center justify-center gap-1">
                <RedFlame size={13} /> 连续学习
              </div>
              <div className="text-xl font-black text-[#c74646] tabular-nums">{progress.streak} 天</div>
            </div>
            <div className="rounded-2xl bg-[#f3eef6] border border-[#ddd3e6] p-2.5 text-center">
              <div className="text-xs text-[#6f5785] font-bold">🏆 通关数</div>
              <div className="text-xl font-black text-[#7f6399] tabular-nums">{Object.keys(progress.completedLessons).length}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Progress Bar Chart */}
      <div className="duo-card p-5 space-y-4">
        <h3 className="text-lg font-extrabold text-[var(--theme-ink)]">📊 最近 7 天成长曲线</h3>
        <div className="grid grid-cols-7 gap-2 items-end h-36 pt-4">
          {last7Days.map((d) => {
            const hPct = Math.max(8, Math.round((d.xp / maxXp) * 100));
            return (
              <div key={d.key} className="flex flex-col items-center h-full justify-end gap-1.5">
                <span className="text-[11px] font-bold text-pink-600">{d.xp > 0 ? d.xp : ''}</span>
                <div
                  className="w-full max-w-[36px] rounded-t-xl bg-gradient-to-t from-[var(--theme-primary)] to-[#d9c084] transition-all duration-500"
                  style={{ height: `${hPct}%` }}
                />
                <span className="text-[11px] font-bold text-[var(--theme-ink-soft)]">{d.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievement Wall */}
      <div className="duo-card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-[var(--theme-ink)] flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            成就奖杯墙（{progress.unlockedAchievements.length} / {ALL_ACHIEVEMENTS.length}）
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ALL_ACHIEVEMENTS.map((ach) => {
            const val = Math.min(ach.goal, ach.getValue(progress));
            const unlocked = progress.unlockedAchievements.includes(ach.id) || val >= ach.goal;
            const pct = Math.round((val / ach.goal) * 100);
            return (
              <div
                key={ach.id}
                className={`rounded-2xl border-2 p-3.5 flex items-center gap-3.5 ${
                  unlocked ? 'bg-amber-50/60 border-amber-300' : 'bg-slate-50/70 border-slate-200 opacity-80'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                    unlocked ? 'bg-white shadow-sm' : 'bg-slate-200 grayscale'
                  }`}
                >
                  {ach.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-sm text-[var(--theme-ink)]">{ach.title}</span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#e8f3fa] border border-[#bdd8eb] text-xs font-black text-[#2d74a3] tabular-nums">
                      +{ach.rewardGems} <BlueDiamond size={12} />
                    </span>
                  </div>
                  <p className="text-xs text-[var(--theme-ink-soft)]">{ach.desc}</p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="flex-1 h-2 rounded-full bg-white overflow-hidden border border-slate-200">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, background: ach.color }}
                      />
                    </div>
                    <span className="text-[11px] font-bold text-[var(--theme-ink-soft)]">
                      {val}/{ach.goal}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Parent Gentle Settings */}
      <div className="duo-card p-5 space-y-4">
        <h3 className="text-lg font-extrabold text-[var(--theme-ink)]">👨‍👩‍👧 爸爸妈妈贴心设置（适配 4.5 岁宝贝）</h3>
        <div className="space-y-3">
          <label className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-[#eef4ed] border border-[#d2e2d0] cursor-pointer">
            <div className="flex items-center gap-3">
              <Eye className="w-5 h-5 text-[#588a63] shrink-0" />
              <div>
                <div className="font-bold text-sm text-[var(--theme-ink)]">柔光暖纸护眼滤镜 🍃</div>
                <div className="text-xs text-[var(--theme-ink-soft)]">降低屏幕蓝光与刺眼反光，像翻阅纸质绘本一样柔和</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={progress.eyeShieldMode}
              onChange={(e) => {
                playSfx('tap');
                onUpdateSettings({ eyeShieldMode: e.target.checked });
              }}
              className="w-6 h-6 accent-[#6da884]"
            />
          </label>

          {/* Eye-Care Color Palette Selector (Moved here from Wardrobe!) */}
          <div className="p-3.5 rounded-2xl bg-[#f5f2ea] border border-[var(--theme-border)] space-y-2.5">
            <div className="flex items-center gap-2 font-bold text-sm text-[var(--theme-ink)]">
              <Palette className="w-4 h-4 text-[var(--theme-primary-dark)]" />
              <span>护眼界面色调（全部免费自由切换）</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {UI_THEMES.map((t) => {
                const active = progress.equippedTheme === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      playSfx('tap');
                      onSelectTheme(t.id);
                    }}
                    className={`rounded-xl p-2 border-2 text-left transition cursor-pointer flex flex-col gap-1.5 ${
                      active
                        ? 'border-[var(--theme-primary)] bg-[#fbf9f4] shadow-sm'
                        : 'border-[var(--theme-border)] bg-[#fbf9f4]/70 hover:bg-[#fbf9f4]'
                    }`}
                  >
                    <div
                      className="h-8 rounded-lg flex items-center justify-center gap-1 border"
                      style={{ background: t.colors.bg, borderColor: t.colors.border }}
                    >
                      <span className="w-4 h-4 rounded-full" style={{ background: t.colors.primary }} />
                      <span className="w-4 h-4 rounded-full" style={{ background: t.colors.secondary }} />
                    </div>
                    <div className="text-[11px] font-extrabold text-[var(--theme-ink)] flex items-center justify-between gap-1">
                      <span className="truncate">{t.name.split('（')[0]}</span>
                      {active && <Check className="w-3.5 h-3.5 text-[#588a63] shrink-0" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-[#f5efec] border border-[var(--theme-border)] cursor-pointer">
            <div className="flex items-center gap-3">
              <GoldLightning size={20} />
              <div>
                <div className="font-bold text-sm text-[var(--theme-ink)]">答对 2 秒后自动切换下一题</div>
                <div className="text-xs text-[var(--theme-ink-soft)]">答对时流畅自动进入下一题，答错时会停留等待看完讲解</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={progress.autoNextOnCorrect}
              onChange={(e) => {
                playSfx('tap');
                onUpdateSettings({ autoNextOnCorrect: e.target.checked });
              }}
              className="w-6 h-6 accent-[#c47a93]"
            />
          </label>

          <label className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-[#f5efec] border border-[var(--theme-border)] cursor-pointer">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[var(--theme-primary-dark)] shrink-0" />
              <div>
                <div className="font-bold text-sm text-[var(--theme-ink)]">宝贝无忧模式（无限爱心 ❤️）</div>
                <div className="text-xs text-[var(--theme-ink-soft)]">答错不扣红心、零挫败感，强烈推荐 4–6 岁开启</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={progress.gentleMode}
              onChange={(e) => {
                playSfx('tap');
                onUpdateSettings({ gentleMode: e.target.checked });
              }}
              className="w-6 h-6 accent-[#c47a93]"
            />
          </label>

          <label className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-sky-50/60 border border-sky-100 cursor-pointer">
            <div className="flex items-center gap-3">
              <Volume2 className="w-5 h-5 text-sky-500 shrink-0" />
              <div>
                <div className="font-bold text-sm text-[var(--theme-ink)]">全站自动朗读题目与讲解 🔊</div>
                <div className="text-xs text-[var(--theme-ink-soft)]">还不认字也能独立听题闯关，英语题自动美式发音</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={progress.autoReadTts}
              onChange={(e) => {
                playSfx('tap');
                onUpdateSettings({ autoReadTts: e.target.checked });
              }}
              className="w-6 h-6 accent-sky-500"
            />
          </label>

          <label className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-amber-50/60 border border-amber-100 cursor-pointer">
            <div className="flex items-center gap-3">
              <Unlock className="w-5 h-5 text-amber-500 shrink-0" />
              <div>
                <div className="font-bold text-sm text-[var(--theme-ink)]">自由探索模式（解锁全部关卡）</div>
                <div className="text-xs text-[var(--theme-ink-soft)]">打开后可以直接点击任意 Boss 关和 1–6 年级全部课程</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={progress.unlockAllStages}
              onChange={(e) => {
                playSfx('tap');
                onUpdateSettings({ unlockAllStages: e.target.checked });
              }}
              className="w-6 h-6 accent-amber-500"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[var(--theme-ink)]">每日经验目标：</span>
              {[30, 50, 100].map((goal) => (
                <button
                  key={goal}
                  type="button"
                  onClick={() => {
                    playSfx('tap');
                    onUpdateSettings({ dailyGoalXp: goal });
                  }}
                  className={`duo-btn px-3.5 py-1.5 text-xs ${
                    progress.dailyGoalXp === goal ? 'duo-btn-primary' : 'duo-btn-soft'
                  }`}
                >
                  {goal} XP
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="text-xs font-bold text-rose-500 hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> 重置存档
            </button>
          </div>
        </div>
      </div>

      <GameModal open={confirmReset} onClose={() => setConfirmReset(false)} title="确定要重置所有进度吗？">
        <div className="space-y-4">
          <p className="text-sm text-[var(--theme-ink-soft)]">
            重置后所有的星星、贴纸、宝石和衣橱装扮都会重新开始哦。
          </p>
          <div className="flex gap-3 justify-end">
            <button
              type="button"
              autoFocus
              onClick={() => setConfirmReset(false)}
              className="duo-btn duo-btn-soft px-5 py-2.5 text-sm"
            >
              先保留吧
            </button>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="duo-btn bg-rose-500 text-white px-5 py-2.5 text-sm"
            >
              确认重置
            </button>
          </div>
        </div>
      </GameModal>
    </div>
  );
};
