export function getTodayStr(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function dateNDaysFromNow(n: number, base: Date = new Date()): string {
  const d = new Date(base);
  d.setDate(d.getDate() + n);
  return getTodayStr(d);
}

export function daysBetween(fromDateStr: string, toDateStr: string): number {
  const [fy, fm, fd] = fromDateStr.split('-').map(Number);
  const [ty, tm, td] = toDateStr.split('-').map(Number);
  const a = new Date(fy, fm - 1, fd).getTime();
  const b = new Date(ty, tm - 1, td).getTime();
  return Math.round((b - a) / (24 * 60 * 60 * 1000));
}

export const MAX_HEARTS = 5;
export const HEART_REGEN_MS = 5 * 60 * 1000;
export const GACHA_COST = 40;

export function starsFromAccuracy(accuracy: number): 1 | 2 | 3 {
  if (accuracy >= 0.9) return 3;
  if (accuracy >= 0.7) return 2;
  return 1;
}

export function isWeekend(date: Date = new Date()): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}

export function calcLessonRewards(params: {
  correctCount: number;
  totalCount: number;
  isFirstPerfect: boolean;
  isBoss?: boolean;
  maxCombo: number;
  crossedDailyGoal: boolean;
}): {
  stars: 1 | 2 | 3;
  xp: number;
  gems: number;
  weekendDouble: boolean;
} {
  const accuracy = params.totalCount > 0 ? params.correctCount / params.totalCount : 1;
  const stars = starsFromAccuracy(accuracy);
  const weekendDouble = isWeekend();

  let xp = params.correctCount * 10 + (stars === 3 ? 10 : 0) + (params.maxCombo >= 3 ? 5 : 0);
  if (params.isBoss) xp *= 2;
  if (weekendDouble) xp *= 2;

  let gems = 8;
  if (stars === 3) gems += 14;
  else if (stars === 2) gems += 7;
  if (params.isFirstPerfect) gems += 15;
  if (params.isBoss) gems += 20;
  if (params.crossedDailyGoal) gems += 20;

  return { stars, xp, gems, weekendDouble };
}

export type ChestTier = 'common' | 'rare' | 'epic';

export function rollTreasureChest(): { gems: number; tier: ChestTier; label: string } {
  const r = Math.random();
  if (r < 0.72) {
    return { gems: 18 + Math.floor(Math.random() * 12), tier: 'common', label: '闪亮星星宝箱' };
  }
  if (r < 0.92) {
    return { gems: 35 + Math.floor(Math.random() * 15), tier: 'rare', label: '彩虹公主宝箱' };
  }
  return { gems: 60 + Math.floor(Math.random() * 25), tier: 'epic', label: '超级无敌星大宝藏！' };
}

export const DAILY_LOGIN_REWARDS = [15, 20, 25, 30, 40, 50, 80] as const;

export const STREAK_MILESTONES: Record<number, number> = {
  3: 40,
  7: 100,
  14: 180,
  30: 350,
};
