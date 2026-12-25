import React, { useState } from 'react';
import { Sparkles, Volume2, Users } from 'lucide-react';
import type { GradeNum, HeroId } from '../types/game';
import { HeroAvatar } from './HeroAvatar';
import { GRADES } from '../data/curriculum/meta';
import { playSfx, speakText } from '../lib/audio';

interface OnboardingProps {
  initialName?: string;
  hasOtherAccounts?: boolean;
  onOpenAccountSwitcher?: () => void;
  onComplete: (hero: HeroId, name: string, grade: GradeNum) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({
  initialName = '小公主',
  hasOtherAccounts = false,
  onOpenAccountSwitcher,
  onComplete,
}) => {
  const [hero, setHero] = useState<HeroId>('kirby');
  const [name, setName] = useState(initialName);
  const [grade, setGrade] = useState<GradeNum>(1);

  const selectHero = (h: HeroId) => {
    setHero(h);
    playSfx('star');
    speakText(
      h === 'kirby'
        ? '你好呀！我是星之卡比，让我们坐上传送星去冒险吧！'
        : '你好呀！我是碧琪公主，欢迎来到彩虹智慧城堡！',
      'zh-CN'
    );
  };

  return (
    <div className="min-h-dvh dreamy-bg flex items-center justify-center p-4 sm:p-6">
      <div className="duo-card anim-pop w-full max-w-2xl p-6 sm:p-8 space-y-6 relative">
        {hasOtherAccounts && onOpenAccountSwitcher && (
          <button
            type="button"
            onClick={onOpenAccountSwitcher}
            className="duo-btn duo-btn-soft px-3.5 py-2 text-xs absolute top-4 right-4"
          >
            <Users className="w-4 h-4 text-[var(--theme-primary-dark)]" />
            <span>切换已有账号</span>
          </button>
        )}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f1eae4] text-[var(--theme-primary-dark)] font-extrabold text-sm">
            <Sparkles className="w-4 h-4" />
            <span>星梦公主与卡比学园 · 小学 1–6 年级五科护眼闯关</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[var(--theme-ink)]">
            选一位最喜欢的冒险主角吧！
          </h1>
          <p className="text-sm sm:text-base text-[var(--theme-ink-soft)]">
            以后随时都可以免费切换星之卡比和碧琪公主哦 ✨
          </p>
        </div>

        {/* Hero Picker Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => selectHero('kirby')}
            className={`duo-card p-5 flex flex-col items-center text-center transition-all cursor-pointer ${
              hero === 'kirby'
                ? '!border-[#c9839a] bg-gradient-to-b from-[#f6eef0] to-[#fbf9f4] ring-4 ring-[#ead8df] scale-[1.02]'
                : 'hover:border-[#dfc7cf] opacity-85'
            }`}
          >
            <HeroAvatar hero="kirby" mood={hero === 'kirby' ? 'cheer' : 'happy'} size={126} />
            <div className="mt-2 text-xl font-black text-[#b56b83]">⭐ 星之卡比 Kirby</div>
            <p className="text-xs sm:text-sm text-[var(--theme-ink-soft)] mt-1">
              粉嫩软萌、会吸入知识变成超能力，最爱草莓蛋糕和传送星！
            </p>
          </button>

          <button
            type="button"
            onClick={() => selectHero('peach')}
            className={`duo-card p-5 flex flex-col items-center text-center transition-all cursor-pointer ${
              hero === 'peach'
                ? '!border-[#cfa964] bg-gradient-to-b from-[#f7f2e6] to-[#fbf9f4] ring-4 ring-[#eee4cc] scale-[1.02]'
                : 'hover:border-[#e2d3b5] opacity-85'
            }`}
          >
            <HeroAvatar hero="peach" mood={hero === 'peach' ? 'cheer' : 'happy'} size={126} />
            <div className="mt-2 text-xl font-black text-[#b4747e]">👑 碧琪公主 Peach</div>
            <p className="text-xs sm:text-sm text-[var(--theme-ink-soft)] mt-1">
              优雅勇敢的蘑菇王国公主，带着彩虹小伞探索魔法知识世界！
            </p>
          </button>
        </div>

        {/* Nickname + Starting Grade */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#f3eee5] rounded-2xl p-4 border-2 border-[var(--theme-border)]">
          <div>
            <label htmlFor="player-name" className="block text-sm font-extrabold text-[var(--theme-ink)] mb-1.5">
              🎀 宝贝的专属昵称
            </label>
            <input
              id="player-name"
              type="text"
              maxLength={12}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="比如：小公主、糖糖..."
              className="w-full rounded-xl border-2 border-[var(--theme-border)] bg-[#fbf9f4] px-4 py-2.5 text-base font-bold text-[var(--theme-ink)] focus:outline-none focus:border-[var(--theme-primary)]"
            />
          </div>
          <div>
            <label htmlFor="start-grade" className="block text-sm font-extrabold text-[var(--theme-ink)] mb-1.5">
              🌱 从哪个年级开始玩？
            </label>
            <select
              id="start-grade"
              value={grade}
              onChange={(e) => setGrade(Number(e.target.value) as GradeNum)}
              className="w-full rounded-xl border-2 border-[var(--theme-border)] bg-[#fbf9f4] px-4 py-2.5 text-base font-bold text-[var(--theme-ink)] focus:outline-none focus:border-[var(--theme-primary)]"
            >
              {GRADES.map((g) => (
                <option key={g.num} value={g.num}>
                  {g.label}（{g.badge}）
                </option>
              ))}
            </select>
            <p className="text-xs text-[var(--theme-primary-dark)] mt-1 font-medium">
              4岁半宝贝推荐「一年级·启蒙起步」，随时可自由切换 1–6 年级！
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() =>
              speakText(
                `欢迎${name || '小公主'}！让我们和${hero === 'kirby' ? '星之卡比' : '碧琪公主'}一起出发学英语、语文、数学、科学和生物吧！`,
                'zh-CN'
              )
            }
            className="duo-btn duo-btn-soft px-4 py-3.5 text-base"
          >
            <Volume2 className="w-5 h-5 text-pink-500" />
            试听语音
          </button>

          <button
            type="button"
            onClick={() => {
              playSfx('complete');
              onComplete(hero, name, grade);
            }}
            className="duo-btn duo-btn-primary px-8 py-4 text-xl flex-1 min-w-[220px]"
          >
            <Sparkles className="w-6 h-6" />
            开启梦幻闯关之旅！
          </button>
        </div>
      </div>
    </div>
  );
};
