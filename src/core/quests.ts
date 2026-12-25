import type { DailyQuestProgress, PlayerProgress } from '../types/game';

export interface DailyQuestDef {
  id: string;
  kind: 'earnXp' | 'finishLessons' | 'reviewMistakes' | 'gachaPulled';
  title: string;
  emoji: string;
  target: number;
  rewardGems: number;
}

function hashDate(dateStr: string): number {
  let h = 2166136261;
  for (let i = 0; i < dateStr.length; i++) {
    h ^= dateStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function getDailyQuestsForDate(dateStr: string): DailyQuestDef[] {
  const h = hashDate(dateStr);
  const xpTargets = [30, 50, 80];
  const xpTarget = xpTargets[h % xpTargets.length];

  const lessonTargets = [1, 2];
  const lessonTarget = lessonTargets[(h >> 3) % lessonTargets.length];

  const thirdPool: DailyQuestDef[] = [
    {
      id: 'review-1',
      kind: 'reviewMistakes',
      title: '在魔法复习屋复习 1 题',
      emoji: '🔮',
      target: 1,
      rewardGems: 20,
    },
    {
      id: 'gacha-1',
      kind: 'gachaPulled',
      title: '扭 1 次梦幻星星盲盒',
      emoji: '🎁',
      target: 1,
      rewardGems: 18,
    },
  ];
  const thirdQuest = thirdPool[(h >> 5) % thirdPool.length];

  return [
    {
      id: `xp-${xpTarget}`,
      kind: 'earnXp',
      title: `收集 ${xpTarget} 颗闪亮经验星`,
      emoji: '⭐',
      target: xpTarget,
      rewardGems: xpTarget === 80 ? 30 : 20,
    },
    {
      id: `lesson-${lessonTarget}`,
      kind: 'finishLessons',
      title: `通关 ${lessonTarget} 个学习关卡`,
      emoji: '🏰',
      target: lessonTarget,
      rewardGems: lessonTarget === 2 ? 30 : 18,
    },
    thirdQuest,
  ];
}

export function getQuestCurrentValue(q: DailyQuestDef, progress: DailyQuestProgress): number {
  switch (q.kind) {
    case 'earnXp':
      return progress.earnedXp;
    case 'finishLessons':
      return progress.finishedLessons;
    case 'reviewMistakes':
      return progress.reviewedMistakes;
    case 'gachaPulled':
      return progress.gachaPulled;
  }
}

export interface AchievementDef {
  id: string;
  title: string;
  desc: string;
  emoji: string;
  color: string;
  goal: number;
  rewardGems: number;
  getValue: (p: PlayerProgress) => number;
}

const STARTER_COSMETIC_IDS = new Set([
  'acc_none',
  'held_none',
  'veh_none',
  'comp_star',
  'bg_dreamland',
  'bg_mario_kingdom',
  'theme_kirby_pink',
  'theme_mint_candy',
  'theme_peach_royal',
  'theme_sky_cloud',
  'theme_lavender_magic',
]);

function purchasedCosmeticCount(p: PlayerProgress): number {
  return p.ownedCosmetics.filter((id) => !STARTER_COSMETIC_IDS.has(id)).length;
}

export const ALL_ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first-stage',
    title: '冒险起步',
    desc: '完成第 1 个闯关小课',
    emoji: '🚀',
    color: '#ff69b4',
    goal: 1,
    rewardGems: 25,
    getValue: (p) => Object.keys(p.completedLessons).length,
  },
  {
    id: 'five-stages',
    title: '勇敢小探险家',
    desc: '累计通关 5 个关卡',
    emoji: '🗺️',
    color: '#38bdf8',
    goal: 5,
    rewardGems: 40,
    getValue: (p) => Object.keys(p.completedLessons).length,
  },
  {
    id: 'twenty-stages',
    title: '梦幻城堡英雄',
    desc: '累计通关 20 个关卡',
    emoji: '🏰',
    color: '#a855f7',
    goal: 20,
    rewardGems: 80,
    getValue: (p) => Object.keys(p.completedLessons).length,
  },
  {
    id: 'three-star-1',
    title: '完美三星闪耀',
    desc: '首次获得三星满分通关',
    emoji: '🌟',
    color: '#f59e0b',
    goal: 1,
    rewardGems: 25,
    getValue: (p) => Object.values(p.completedLessons).filter((c) => c.stars === 3).length,
  },
  {
    id: 'three-star-10',
    title: '超级小天才',
    desc: '获得 10 次三星满分',
    emoji: '👑',
    color: '#eab308',
    goal: 10,
    rewardGems: 80,
    getValue: (p) => Object.values(p.completedLessons).filter((c) => c.stars === 3).length,
  },
  {
    id: 'combo-5',
    title: '无敌星五连击',
    desc: '单局连续答对 5 题',
    emoji: '⚡',
    color: '#f97316',
    goal: 5,
    rewardGems: 30,
    getValue: (p) => p.maxComboEver,
  },
  {
    id: 'streak-3',
    title: '三天小太阳',
    desc: '连续学习 3 天',
    emoji: '🔥',
    color: '#ef4444',
    goal: 3,
    rewardGems: 40,
    getValue: (p) => p.longestStreak,
  },
  {
    id: 'sticker-5',
    title: '贴纸收藏家',
    desc: '收集 5 种不同梦幻贴纸',
    emoji: '🎀',
    color: '#ec4899',
    goal: 5,
    rewardGems: 45,
    getValue: (p) => Object.keys(p.collectedStickers).length,
  },
  {
    id: 'dress-up',
    title: '时尚小公主',
    desc: '在衣橱解锁第 1 件新装扮/玩具/宠物/背景',
    emoji: '👗',
    color: '#a884c4',
    goal: 1,
    rewardGems: 30,
    getValue: (p) => purchasedCosmeticCount(p),
  },
  {
    id: 'wardrobe-collector',
    title: '梦幻收藏小达人',
    desc: '拥有 5 件装扮、玩具、宠物、坐骑或背景',
    emoji: '🦄',
    color: '#d88ca3',
    goal: 5,
    rewardGems: 80,
    getValue: (p) => purchasedCosmeticCount(p),
  },
  {
    id: 'all-subjects',
    title: '五科全能小博士',
    desc: '5 个学科都至少通关 1 课',
    emoji: '🌈',
    color: '#10b981',
    goal: 5,
    rewardGems: 100,
    getValue: (p) => {
      const subs = new Set(Object.keys(p.completedLessons).map((id) => id.split('-')[0]));
      return subs.size;
    },
  },
];
