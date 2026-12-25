import { useCallback, useEffect, useState } from 'react';
import type { AlbumPhoto, GradeNum, HeroId, PlayerProgress, Question, StageProp, SubjectId } from '../types/game';
import {
  calcLessonRewards,
  DAILY_LOGIN_REWARDS,
  daysBetween,
  GACHA_COST,
  getTodayStr,
  MAX_HEARTS,
  STREAK_MILESTONES,
} from '../core/economy';
import { applyMistakeReview, createMistakeEntry } from '../core/srs';
import { ALL_ACHIEVEMENTS, getDailyQuestsForDate, getQuestCurrentValue } from '../core/quests';
import { rollGachaSticker, UI_THEMES } from '../core/cosmetics';
import { setAudioMuted } from '../lib/audio';

const LEGACY_STORAGE_KEY = 'starlight_academy_progress_v1';
const ACCOUNTS_STORAGE_KEY = 'starlight_academy_accounts_v2';

export interface AccountRecord {
  id: string;
  createdAt: string;
  progress: PlayerProgress;
}

interface AccountsStoreData {
  activeAccountId: string;
  accounts: AccountRecord[];
}

export function createInitialProgress(playerName = '小公主', onboarded = false): PlayerProgress {
  const today = getTodayStr();
  return {
    playerName,
    hero: 'kirby',
    selectedGrade: 1,
    selectedSubject: 'math',
    onboarded,

    xp: 0,
    todayXp: 0,
    todayDate: today,
    dailyGoalXp: 50,
    gems: 80,
    lifetimeGems: 80,
    hearts: MAX_HEARTS,
    lastHeartLossAt: null,
    gentleMode: true,
    eyeShieldMode: true,
    autoNextOnCorrect: true,
    autoReadTts: true,
    soundMuted: false,
    unlockAllStages: false,

    streak: 1,
    longestStreak: 1,
    lastActiveDate: null,
    freezes: 2,
    loginStreakDays: 0,
    lastDailyLoginDate: null,
    claimedStreakMilestones: [],

    xpByDate: {},
    completedLessons: {},
    claimedChests: {},
    mistakes: [],

    ownedCosmetics: [
      'acc_none',
      'held_none',
      'veh_none',
      'bg_dreamland',
      'bg_mario_kingdom',
      'theme_kirby_pink',
      'theme_mint_candy',
      'theme_peach_royal',
      'theme_sky_cloud',
      'theme_lavender_magic',
      'comp_star',
    ],
    equippedAccessory: 'acc_none',
    equippedHeld: 'held_none',
    equippedVehicle: 'veh_none',
    equippedScene: 'bg_dreamland',
    equippedTheme: 'theme_kirby_pink',
    equippedCompanion: 'comp_star',

    studioProps: [],
    photoAlbum: [],
    collectedStickers: {},
    dailyQuest: {
      date: today,
      earnedXp: 0,
      finishedLessons: 0,
      reviewedMistakes: 0,
      gachaPulled: 0,
      claimedIds: [],
    },
    unlockedAchievements: [],
    totalCorrectAnswers: 0,
    maxComboEver: 0,
  };
}

function hydrateProgress(parsed: Partial<PlayerProgress> | undefined): PlayerProgress {
  const fallback = createInitialProgress();
  if (!parsed) return fallback;
  const today = getTodayStr();
  return {
    ...fallback,
    ...parsed,
    dailyQuest:
      parsed.dailyQuest && parsed.dailyQuest.date === today
        ? parsed.dailyQuest
        : {
            date: today,
            earnedXp: 0,
            finishedLessons: 0,
            reviewedMistakes: 0,
            gachaPulled: 0,
            claimedIds: [],
          },
    todayXp: parsed.todayDate === today ? (parsed.todayXp ?? 0) : 0,
    todayDate: today,
    equippedHeld: parsed.equippedHeld ?? 'held_none',
    equippedVehicle: parsed.equippedVehicle ?? 'veh_none',
    equippedScene: parsed.equippedScene ?? 'bg_dreamland',
    studioProps: Array.isArray(parsed.studioProps) ? parsed.studioProps : [],
    photoAlbum: Array.isArray(parsed.photoAlbum) ? parsed.photoAlbum : [],
    autoNextOnCorrect: parsed.autoNextOnCorrect ?? true,
    eyeShieldMode: parsed.eyeShieldMode ?? true,
    ownedCosmetics: Array.from(
      new Set([
        ...(parsed.ownedCosmetics ?? fallback.ownedCosmetics),
        'theme_kirby_pink',
        'theme_mint_candy',
        'theme_peach_royal',
        'theme_sky_cloud',
        'theme_lavender_magic',
        'bg_dreamland',
        'bg_mario_kingdom',
        'held_none',
        'veh_none',
      ])
    ),
  };
}

function loadAccountsStore(): AccountsStoreData {
  try {
    const rawV2 = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as AccountsStoreData;
      if (Array.isArray(parsed.accounts) && parsed.accounts.length > 0) {
        const accounts = parsed.accounts.map((acc) => ({
          ...acc,
          progress: hydrateProgress(acc.progress),
        }));
        const activeId = accounts.some((a) => a.id === parsed.activeAccountId)
          ? parsed.activeAccountId
          : accounts[0].id;
        return { activeAccountId: activeId, accounts };
      }
    }

    // Smooth migration from v1 single save: preserve current save + create a fresh daughter account ready to play!
    const rawV1 = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV1) {
      const legacyProgress = hydrateProgress(JSON.parse(rawV1) as Partial<PlayerProgress>);
      const dadAcc: AccountRecord = {
        id: 'acc_dad_demo',
        createdAt: new Date().toISOString(),
        progress: {
          ...legacyProgress,
          playerName: legacyProgress.playerName === '小公主' ? '体验测试号' : legacyProgress.playerName,
        },
      };
      const daughterAcc: AccountRecord = {
        id: 'acc_daughter_fresh',
        createdAt: new Date().toISOString(),
        progress: createInitialProgress('小公主', false),
      };
      return {
        activeAccountId: dadAcc.id,
        accounts: [daughterAcc, dadAcc],
      };
    }
  } catch {
    // Fallback cleanly
  }

  const starterAcc: AccountRecord = {
    id: 'acc_daughter_fresh',
    createdAt: new Date().toISOString(),
    progress: createInitialProgress('小公主', false),
  };
  return {
    activeAccountId: starterAcc.id,
    accounts: [starterAcc],
  };
}

export function applyThemeCssVars(themeId: string) {
  const theme = UI_THEMES.find((t) => t.id === themeId) ?? UI_THEMES[0];
  const root = document.documentElement;
  root.style.setProperty('--theme-primary', theme.colors.primary);
  root.style.setProperty('--theme-primary-dark', theme.colors.primaryDark);
  root.style.setProperty('--theme-secondary', theme.colors.secondary);
  root.style.setProperty('--theme-secondary-dark', theme.colors.secondaryDark);
  root.style.setProperty('--theme-accent', theme.colors.accent);
  root.style.setProperty('--theme-accent-dark', theme.colors.accentDark);
  root.style.setProperty('--theme-bg', theme.colors.bg);
  root.style.setProperty('--theme-card', theme.colors.card);
  root.style.setProperty('--theme-border', theme.colors.border);
  root.style.setProperty('--theme-ink', theme.colors.ink);
  root.style.setProperty('--theme-ink-soft', theme.colors.inkSoft);
}

export function useGameStore() {
  const [store, setStore] = useState<AccountsStoreData>(loadAccountsStore);

  const activeAccount =
    store.accounts.find((a) => a.id === store.activeAccountId) ?? store.accounts[0];
  const progress = activeAccount.progress;

  const setProgress = useCallback(
    (updater: PlayerProgress | ((prev: PlayerProgress) => PlayerProgress)) => {
      setStore((prevStore) => ({
        ...prevStore,
        accounts: prevStore.accounts.map((acc) => {
          if (acc.id !== prevStore.activeAccountId) return acc;
          const nextProg =
            typeof updater === 'function' ? updater(acc.progress) : updater;
          return { ...acc, progress: nextProg };
        }),
      }));
    },
    []
  );

  useEffect(() => {
    try {
      localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore quota errors
    }
  }, [store]);

  useEffect(() => {
    applyThemeCssVars(progress.equippedTheme);
  }, [progress.equippedTheme]);

  useEffect(() => {
    setAudioMuted(progress.soundMuted);
  }, [progress.soundMuted]);

  useEffect(() => {
    if (progress.eyeShieldMode) {
      document.body.classList.add('warm-eye-shield');
    } else {
      document.body.classList.remove('warm-eye-shield');
    }
  }, [progress.eyeShieldMode]);

  const switchAccount = useCallback((accountId: string) => {
    setStore((prev) => {
      if (!prev.accounts.some((a) => a.id === accountId)) return prev;
      return { ...prev, activeAccountId: accountId };
    });
  }, []);

  const createAccount = useCallback((name: string, startFreshOnboarding = true) => {
    const newId = `acc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const newAcc: AccountRecord = {
      id: newId,
      createdAt: new Date().toISOString(),
      progress: createInitialProgress(name.trim() || '小公主', !startFreshOnboarding),
    };
    setStore((prev) => ({
      activeAccountId: newId,
      accounts: [newAcc, ...prev.accounts],
    }));
    return newId;
  }, []);

  const deleteAccount = useCallback((accountId: string) => {
    setStore((prev) => {
      if (prev.accounts.length <= 1) return prev;
      const remaining = prev.accounts.filter((a) => a.id !== accountId);
      const nextActive =
        prev.activeAccountId === accountId ? remaining[0].id : prev.activeAccountId;
      return { activeAccountId: nextActive, accounts: remaining };
    });
  }, []);

  const checkNewAchievements = (next: PlayerProgress): { updated: PlayerProgress; newlyUnlocked: string[] } => {
    const owned = new Set(next.unlockedAchievements);
    const newlyUnlocked: string[] = [];
    let bonusGems = 0;
    for (const ach of ALL_ACHIEVEMENTS) {
      if (!owned.has(ach.id) && ach.getValue(next) >= ach.goal) {
        owned.add(ach.id);
        newlyUnlocked.push(ach.id);
        bonusGems += ach.rewardGems;
      }
    }
    if (newlyUnlocked.length === 0) return { updated: next, newlyUnlocked };
    return {
      newlyUnlocked,
      updated: {
        ...next,
        gems: next.gems + bonusGems,
        lifetimeGems: next.lifetimeGems + bonusGems,
        unlockedAchievements: Array.from(owned),
      },
    };
  };

  const completeOnboarding = useCallback((hero: HeroId, playerName: string, grade: GradeNum) => {
    setProgress((prev) => ({
      ...prev,
      hero,
      playerName: playerName.trim() || '小公主',
      selectedGrade: grade,
      onboarded: true,
    }));
  }, [setProgress]);

  const setHero = useCallback((hero: HeroId) => {
    setProgress((prev) => ({ ...prev, hero }));
  }, [setProgress]);

  const setSelectedGrade = useCallback((selectedGrade: GradeNum) => {
    setProgress((prev) => ({ ...prev, selectedGrade }));
  }, [setProgress]);

  const setSelectedSubject = useCallback((selectedSubject: SubjectId) => {
    setProgress((prev) => ({ ...prev, selectedSubject }));
  }, [setProgress]);

  const updateSettings = useCallback(
    (
      patch: Partial<
        Pick<
          PlayerProgress,
          'gentleMode' | 'eyeShieldMode' | 'autoNextOnCorrect' | 'autoReadTts' | 'soundMuted' | 'unlockAllStages' | 'dailyGoalXp' | 'playerName'
        >
      >
    ) => {
      setProgress((prev) => ({ ...prev, ...patch }));
    },
    [setProgress]
  );

  const claimDailyLogin = useCallback(() => {
    let rewardGems = 0;
    let dayNum = 1;
    setProgress((prev) => {
      const today = getTodayStr();
      if (prev.lastDailyLoginDate === today) return prev;
      const gap = prev.lastDailyLoginDate ? daysBetween(prev.lastDailyLoginDate, today) : 1;
      const nextLoginStreak = gap === 1 ? (prev.loginStreakDays % 7) + 1 : 1;
      dayNum = nextLoginStreak;
      rewardGems = DAILY_LOGIN_REWARDS[nextLoginStreak - 1] ?? 15;
      return {
        ...prev,
        loginStreakDays: nextLoginStreak,
        lastDailyLoginDate: today,
        gems: prev.gems + rewardGems,
        lifetimeGems: prev.lifetimeGems + rewardGems,
      };
    });
    return { rewardGems, dayNum };
  }, [setProgress]);

  const recordLessonResult = useCallback(
    (params: {
      lessonId: string;
      lessonTitle: string;
      subject: SubjectId;
      grade: GradeNum;
      correctFirstTry: number;
      totalCount: number;
      maxCombo: number;
      isBoss?: boolean;
      wrongQuestions: Question[];
    }) => {
      const today = getTodayStr();
      let summary = {
        stars: 3 as 1 | 2 | 3,
        xp: 0,
        gems: 0,
        weekendDouble: false,
        newlyUnlockedAchievements: [] as string[],
        streakMilestoneBonus: 0,
      };

      setProgress((prev) => {
        const existing = prev.completedLessons[params.lessonId];
        const accuracy = params.totalCount > 0 ? params.correctFirstTry / params.totalCount : 1;
        const isFirstPerfect = accuracy >= 0.9 && (!existing || existing.stars < 3);

        const baseTodayXp = prev.todayDate === today ? prev.todayXp : 0;
        const preview = calcLessonRewards({
          correctCount: params.correctFirstTry,
          totalCount: params.totalCount,
          isFirstPerfect,
          isBoss: params.isBoss,
          maxCombo: params.maxCombo,
          crossedDailyGoal: false,
        });
        const crossedDailyGoal = baseTodayXp < prev.dailyGoalXp && baseTodayXp + preview.xp >= prev.dailyGoalXp;
        const rewards = calcLessonRewards({
          correctCount: params.correctFirstTry,
          totalCount: params.totalCount,
          isFirstPerfect,
          isBoss: params.isBoss,
          maxCombo: params.maxCombo,
          crossedDailyGoal,
        });

        let nextStreak = prev.streak;
        let nextFreezes = prev.freezes;
        if (!prev.lastActiveDate) {
          nextStreak = 1;
        } else {
          const gap = daysBetween(prev.lastActiveDate, today);
          if (gap === 1) {
            nextStreak = prev.streak + 1;
          } else if (gap >= 2) {
            const missed = gap - 1;
            if (prev.freezes >= missed) {
              nextStreak = prev.streak + 1;
              nextFreezes = prev.freezes - missed;
            } else {
              nextStreak = 1;
            }
          }
        }

        let streakBonus = 0;
        const claimedMilestones = [...prev.claimedStreakMilestones];
        if (STREAK_MILESTONES[nextStreak] && !claimedMilestones.includes(nextStreak)) {
          streakBonus = STREAK_MILESTONES[nextStreak];
          claimedMilestones.push(nextStreak);
        }

        const mistakes = [...prev.mistakes];
        for (const q of params.wrongQuestions) {
          const idx = mistakes.findIndex((m) => m.questionId === q.id);
          if (idx >= 0) {
            mistakes[idx] = applyMistakeReview(mistakes[idx], false);
          } else {
            mistakes.push(
              createMistakeEntry({
                lessonId: params.lessonId,
                lessonTitle: params.lessonTitle,
                subject: params.subject,
                grade: params.grade,
                question: q,
              })
            );
          }
        }

        const totalGemsEarned = rewards.gems + streakBonus;
        const nextDailyQuest =
          prev.dailyQuest.date === today
            ? {
                ...prev.dailyQuest,
                earnedXp: prev.dailyQuest.earnedXp + rewards.xp,
                finishedLessons: prev.dailyQuest.finishedLessons + 1,
              }
            : {
                date: today,
                earnedXp: rewards.xp,
                finishedLessons: 1,
                reviewedMistakes: 0,
                gachaPulled: 0,
                claimedIds: [],
              };

        const nextState: PlayerProgress = {
          ...prev,
          xp: prev.xp + rewards.xp,
          todayXp: baseTodayXp + rewards.xp,
          todayDate: today,
          gems: prev.gems + totalGemsEarned,
          lifetimeGems: prev.lifetimeGems + totalGemsEarned,
          hearts: MAX_HEARTS,
          streak: nextStreak,
          longestStreak: Math.max(prev.longestStreak, nextStreak),
          lastActiveDate: today,
          freezes: nextFreezes,
          claimedStreakMilestones: claimedMilestones,
          xpByDate: {
            ...prev.xpByDate,
            [today]: (prev.xpByDate[today] ?? 0) + rewards.xp,
          },
          completedLessons: {
            ...prev.completedLessons,
            [params.lessonId]: {
              stars: existing ? (Math.max(existing.stars, rewards.stars) as 1 | 2 | 3) : rewards.stars,
              bestAccuracy: existing ? Math.max(existing.bestAccuracy, accuracy) : accuracy,
              completions: (existing?.completions ?? 0) + 1,
              lastCompletedAt: new Date().toISOString(),
            },
          },
          mistakes,
          dailyQuest: nextDailyQuest,
          totalCorrectAnswers: prev.totalCorrectAnswers + params.correctFirstTry,
          maxComboEver: Math.max(prev.maxComboEver, params.maxCombo),
        };

        const { updated, newlyUnlocked } = checkNewAchievements(nextState);
        summary = {
          stars: rewards.stars,
          xp: rewards.xp,
          gems: totalGemsEarned,
          weekendDouble: rewards.weekendDouble,
          newlyUnlockedAchievements: newlyUnlocked,
          streakMilestoneBonus: streakBonus,
        };
        return updated;
      });

      return summary;
    },
    [setProgress]
  );

  const recordMistakeReviewResult = useCallback(
    (results: { questionId: string; isCorrect: boolean }[]) => {
      const today = getTodayStr();
      const correctCount = results.filter((r) => r.isCorrect).length;
      const xpGain = correctCount * 12;
      const gemGain = Math.max(8, correctCount * 6);

      setProgress((prev) => {
        const mistakes = prev.mistakes.map((m) => {
          const res = results.find((r) => r.questionId === m.questionId);
          return res ? applyMistakeReview(m, res.isCorrect) : m;
        });

        const baseTodayXp = prev.todayDate === today ? prev.todayXp : 0;
        const dq =
          prev.dailyQuest.date === today
            ? {
                ...prev.dailyQuest,
                earnedXp: prev.dailyQuest.earnedXp + xpGain,
                reviewedMistakes: prev.dailyQuest.reviewedMistakes + results.length,
              }
            : {
                date: today,
                earnedXp: xpGain,
                finishedLessons: 0,
                reviewedMistakes: results.length,
                gachaPulled: 0,
                claimedIds: [],
              };

        const next: PlayerProgress = {
          ...prev,
          xp: prev.xp + xpGain,
          todayXp: baseTodayXp + xpGain,
          todayDate: today,
          gems: prev.gems + gemGain,
          lifetimeGems: prev.lifetimeGems + gemGain,
          hearts: MAX_HEARTS,
          xpByDate: { ...prev.xpByDate, [today]: (prev.xpByDate[today] ?? 0) + xpGain },
          mistakes,
          dailyQuest: dq,
        };
        return checkNewAchievements(next).updated;
      });

      return { xpGain, gemGain };
    },
    [setProgress]
  );

  const claimChest = useCallback(
    (chestId: string, gems: number) => {
      setProgress((prev) => {
        if (prev.claimedChests[chestId]) return prev;
        return {
          ...prev,
          gems: prev.gems + gems,
          lifetimeGems: prev.lifetimeGems + gems,
          claimedChests: { ...prev.claimedChests, [chestId]: true },
        };
      });
    },
    [setProgress]
  );

  const claimDailyQuest = useCallback(
    (questId: string) => {
      const today = getTodayStr();
      const defs = getDailyQuestsForDate(today);
      const q = defs.find((d) => d.id === questId);
      if (!q) return 0;
      let rewarded = 0;
      setProgress((prev) => {
        if (prev.dailyQuest.claimedIds.includes(questId)) return prev;
        if (getQuestCurrentValue(q, prev.dailyQuest) < q.target) return prev;
        rewarded = q.rewardGems;
        return {
          ...prev,
          gems: prev.gems + q.rewardGems,
          lifetimeGems: prev.lifetimeGems + q.rewardGems,
          dailyQuest: {
            ...prev.dailyQuest,
            claimedIds: [...prev.dailyQuest.claimedIds, questId],
          },
        };
      });
      return rewarded;
    },
    [setProgress]
  );

  const buyOrEquipCosmetic = useCallback(
    (category: 'accessory' | 'held' | 'vehicle' | 'scene' | 'theme' | 'companion', id: string, cost: number): boolean => {
      let ok = false;
      setProgress((prev) => {
        const isOwned = prev.ownedCosmetics.includes(id) || cost === 0;
        if (!isOwned && prev.gems < cost) return prev;
        ok = true;
        const next: PlayerProgress = {
          ...prev,
          gems: isOwned ? prev.gems : prev.gems - cost,
          ownedCosmetics: prev.ownedCosmetics.includes(id) ? prev.ownedCosmetics : [...prev.ownedCosmetics, id],
          equippedAccessory: category === 'accessory' ? id : prev.equippedAccessory,
          equippedHeld: category === 'held' ? id : prev.equippedHeld,
          equippedVehicle: category === 'vehicle' ? id : prev.equippedVehicle,
          equippedScene: category === 'scene' ? id : prev.equippedScene,
          equippedTheme: category === 'theme' ? id : prev.equippedTheme,
          equippedCompanion: category === 'companion' ? id : prev.equippedCompanion,
        };
        return checkNewAchievements(next).updated;
      });
      return ok;
    },
    [setProgress]
  );

  const setStudioProps = useCallback(
    (updater: StageProp[] | ((prev: StageProp[]) => StageProp[])) => {
      setProgress((prev) => ({
        ...prev,
        studioProps: typeof updater === 'function' ? updater(prev.studioProps) : updater,
      }));
    },
    [setProgress]
  );

  const addAlbumPhoto = useCallback(
    (photo: AlbumPhoto) => {
      setProgress((prev) => ({
        ...prev,
        photoAlbum: [photo, ...prev.photoAlbum].slice(0, 24),
      }));
    },
    [setProgress]
  );

  const deleteAlbumPhoto = useCallback(
    (photoId: string) => {
      setProgress((prev) => ({
        ...prev,
        photoAlbum: prev.photoAlbum.filter((p) => p.id !== photoId),
      }));
    },
    [setProgress]
  );

  const pullGacha = useCallback(() => {
    let result: ReturnType<typeof rollGachaSticker> | null = null;
    const today = getTodayStr();
    setProgress((prev) => {
      if (prev.gems < GACHA_COST) return prev;
      result = rollGachaSticker(prev.collectedStickers);
      const count = prev.collectedStickers[result.sticker.id] ?? 0;
      const dq =
        prev.dailyQuest.date === today
          ? { ...prev.dailyQuest, gachaPulled: prev.dailyQuest.gachaPulled + 1 }
          : { date: today, earnedXp: 0, finishedLessons: 0, reviewedMistakes: 0, gachaPulled: 1, claimedIds: [] };

      const next: PlayerProgress = {
        ...prev,
        gems: prev.gems - GACHA_COST + result.duplicateRefund,
        collectedStickers: {
          ...prev.collectedStickers,
          [result.sticker.id]: count + 1,
        },
        dailyQuest: dq,
      };
      return checkNewAchievements(next).updated;
    });
    return result;
  }, [setProgress]);

  const resetProgress = useCallback(() => {
    setProgress((prev) => createInitialProgress(prev.playerName, false));
  }, [setProgress]);

  return {
    progress,
    accounts: store.accounts,
    activeAccountId: store.activeAccountId,
    switchAccount,
    createAccount,
    deleteAccount,
    completeOnboarding,
    setHero,
    setSelectedGrade,
    setSelectedSubject,
    updateSettings,
    claimDailyLogin,
    recordLessonResult,
    recordMistakeReviewResult,
    claimChest,
    claimDailyQuest,
    buyOrEquipCosmetic,
    setStudioProps,
    addAlbumPhoto,
    deleteAlbumPhoto,
    pullGacha,
    resetProgress,
  };
}
