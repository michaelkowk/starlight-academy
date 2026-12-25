import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, Sparkles, ArrowLeft, Heart, Star, RotateCcw, Lightbulb, Pause } from 'lucide-react';
import type { HeroMood, Lesson, PlayerProgress, Question } from '../types/game';
import { HeroAvatar } from './HeroAvatar';
import { BlueDiamond, GoldLightning, RedFlame } from './StatIcons';
import { ConfettiBurst } from './ConfettiBurst';
import { playSfx, speakText, stopSpeaking } from '../lib/audio';
import { MAX_HEARTS } from '../core/economy';

interface LessonRunnerProps {
  lesson: Lesson;
  progress: PlayerProgress;
  isReviewMode?: boolean;
  onExit: () => void;
  onFinishLesson: (result: {
    correctFirstTry: number;
    totalCount: number;
    maxCombo: number;
    wrongQuestions: Question[];
    reviewResults: { questionId: string; isCorrect: boolean }[];
  }) => {
    stars: 1 | 2 | 3;
    xp: number;
    gems: number;
    weekendDouble?: boolean;
    newlyUnlockedAchievements?: string[];
  };
}

const PRAISE_LINES = [
  '哇！答对啦，你好聪明！',
  '太棒啦！星星都在为你鼓掌！',
  '耶！超级完美！',
  '厉害极了，继续冲呀！',
  '你简直是魔法小天才！',
];

const COMFORT_LINES = [
  '没关系呀，再想想看，我们一起加油！',
  '差一点点就对啦，看看小提示吧！',
  '勇敢尝试最棒了，一会儿再挑战它！',
];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const LessonRunner: React.FC<LessonRunnerProps> = ({
  lesson,
  progress,
  isReviewMode = false,
  onExit,
  onFinishLesson,
}) => {
  const [phase, setPhase] = useState<'warmup' | 'quiz' | 'victory'>(isReviewMode ? 'quiz' : 'warmup');
  const [queue, setQueue] = useState<Question[]>(() => [...lesson.questions]);
  const [qIndex, setQIndex] = useState(0);
  const [completedUniqueIds, setCompletedUniqueIds] = useState<Set<string>>(() => new Set());
  const [wrongFirstTryIds, setWrongFirstTryIds] = useState<Set<string>>(() => new Set());
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);

  // Interactive per-question states
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [bubbleText, setBubbleText] = useState<string>('我们一起闯关吧！');
  const [mood, setMood] = useState<HeroMood>('wave');
  const [confettiKey, setConfettiKey] = useState(0);
  const [confettiIntensity, setConfettiIntensity] = useState<'normal' | 'epic'>('normal');
  const [bossShake, setBossShake] = useState(false);

  // Counting state
  const [countedIndices, setCountedIndices] = useState<number[]>([]);

  // Matching state
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedLefts, setMatchedLefts] = useState<string[]>([]);
  const [wrongPairFlash, setWrongPairFlash] = useState(false);

  // Sequence state
  const [pickedTokens, setPickedTokens] = useState<{ idx: number; text: string }[]>([]);

  // Auto-advance 2 seconds after correct answer
  const [autoAdvancePaused, setAutoAdvancePaused] = useState(false);
  const [autoProgress, setAutoProgress] = useState(100);
  const handleNextRef = useRef<() => void>(() => {});

  // Victory summary
  const [victoryData, setVictoryData] = useState<{
    stars: 1 | 2 | 3;
    xp: number;
    gems: number;
    weekendDouble?: boolean;
    newlyUnlockedAchievements?: string[];
  } | null>(null);

  const currentQ = queue[qIndex];
  const totalUnique = lesson.questions.length;
  const bossHpPct = Math.max(0, Math.round(((totalUnique - completedUniqueIds.size) / totalUnique) * 100));

  const shuffledRightPairs = useMemo(() => {
    if (!currentQ?.pairs) return [];
    return shuffleArray(currentQ.pairs);
  }, [currentQ]);

  const shuffledSeqTokens = useMemo(() => {
    if (!currentQ?.sequence) return [];
    return currentQ.sequence.tokens.map((text, idx) => ({ idx, text }));
  }, [currentQ]);

  // Reset per-question interactive state on question change
  useEffect(() => {
    setFeedback('idle');
    setSelectedChoice(null);
    setShowHint(false);
    setCountedIndices([]);
    setSelectedLeft(null);
    setMatchedLefts([]);
    setPickedTokens([]);
    if (phase === 'quiz' && currentQ) {
      setMood(combo >= 3 ? 'cheer' : 'happy');
      setBubbleText(
        qIndex >= totalUnique
          ? '刚才的小难题又回来啦，这次一定能打败它！'
          : progress.hero === 'kirby'
          ? 'Poyo~ 仔细听题目哦！'
          : '相信你一定可以的！'
      );
      if (progress.autoReadTts) {
        const textToRead = currentQ.speechText || currentQ.prompt;
        const lang = currentQ.speechLang || 'zh-CN';
        speakText(textToRead, lang);
      }
    }
  }, [qIndex, phase, currentQ, progress.autoReadTts, progress.hero, totalUnique]);

  // Read warmup card aloud
  useEffect(() => {
    if (phase === 'warmup' && progress.autoReadTts) {
      const k = lesson.knowledge;
      speakText(k.speechText || `${k.title}。${k.summary}`, k.speechLang || 'zh-CN');
    }
    return () => stopSpeaking();
  }, [phase, lesson.knowledge, progress.autoReadTts]);

  const handleCorrectAnswer = () => {
    const nextCombo = combo + 1;
    setCombo(nextCombo);
    setMaxCombo((m) => Math.max(m, nextCombo));
    setFeedback('correct');

    const newDone = new Set(completedUniqueIds);
    newDone.add(currentQ.id);
    setCompletedUniqueIds(newDone);

    if (nextCombo >= 3) {
      playSfx('combo', nextCombo);
      setMood('proud');
      setBubbleText(`🔥 ${nextCombo}连击！超级无敌星魔法爆发啦！`);
      setConfettiIntensity('epic');
      setConfettiKey((k) => k + 1);
    } else {
      playSfx('correct', nextCombo);
      setMood('cheer');
      setBubbleText(PRAISE_LINES[Math.floor(Math.random() * PRAISE_LINES.length)]);
      setConfettiIntensity('normal');
      setConfettiKey((k) => k + 1);
    }

    if (lesson.isBoss) {
      setBossShake(true);
      setTimeout(() => setBossShake(false), 500);
    }

    if (progress.autoReadTts) {
      speakText(`答对啦！${currentQ.explanation}`, 'zh-CN');
    }
  };

  const handleWrongAnswer = () => {
    playSfx('wrong');
    setCombo(0);
    setFeedback('wrong');
    setMood('think');
    setBubbleText(COMFORT_LINES[Math.floor(Math.random() * COMFORT_LINES.length)]);

    const nextWrong = new Set(wrongFirstTryIds);
    nextWrong.add(currentQ.id);
    setWrongFirstTryIds(nextWrong);

    if (!progress.gentleMode && !isReviewMode) {
      setHearts((h) => Math.max(1, h - 1));
    }

    // Re-queue missed question gently at the end (congcong-school "回炉重练")
    setQueue((prev) => {
      const alreadyQueuedAhead = prev.slice(qIndex + 1).some((item) => item.id === currentQ.id);
      if (alreadyQueuedAhead || isReviewMode) return prev;
      return [...prev, currentQ];
    });

    if (progress.autoReadTts) {
      speakText(`没关系，看看解析哦：${currentQ.explanation}`, 'zh-CN');
    }
  };

  const handleChoiceClick = (value: string) => {
    if (feedback !== 'idle') return;
    setSelectedChoice(value);
    if (value === currentQ.answer) {
      handleCorrectAnswer();
    } else {
      handleWrongAnswer();
    }
  };

  const handleCountTap = (idx: number) => {
    if (feedback !== 'idle') return;
    if (countedIndices.includes(idx)) return;
    const next = [...countedIndices, idx];
    setCountedIndices(next);
    playSfx('pop', next.length);
    if (progress.autoReadTts) {
      speakText(String(next.length), 'zh-CN');
    }
  };

  const handleMatchRight = (rightText: string) => {
    if (!selectedLeft || !currentQ.pairs || feedback !== 'idle') return;
    const pair = currentQ.pairs.find((p) => p.left === selectedLeft);
    if (pair && pair.right === rightText) {
      playSfx('pop', matchedLefts.length + 2);
      const nextMatched = [...matchedLefts, selectedLeft];
      setMatchedLefts(nextMatched);
      setSelectedLeft(null);
      if (nextMatched.length === currentQ.pairs.length) {
        handleCorrectAnswer();
      }
    } else {
      playSfx('wrong');
      setWrongPairFlash(true);
      setTimeout(() => setWrongPairFlash(false), 420);
      setSelectedLeft(null);
    }
  };

  const handlePickSequence = (item: { idx: number; text: string }) => {
    if (feedback !== 'idle' || !currentQ.sequence) return;
    if (pickedTokens.some((p) => p.idx === item.idx)) return;
    playSfx('tap');
    const next = [...pickedTokens, item];
    setPickedTokens(next);
    if (next.length === currentQ.sequence.correctOrder.length) {
      const joined = next.map((n) => n.text).join(',');
      if (joined === currentQ.sequence.correctOrder.join(',')) {
        handleCorrectAnswer();
      } else {
        handleWrongAnswer();
      }
    }
  };

  const handleNext = useCallback(() => {
    stopSpeaking();
    playSfx('tap');
    if (qIndex + 1 < queue.length) {
      setQIndex((i) => i + 1);
    } else {
      // Finished the whole lesson!
      const wrongQuestions = lesson.questions.filter((q) => wrongFirstTryIds.has(q.id));
      const correctFirstTry = lesson.questions.length - wrongQuestions.length;
      const reviewResults = lesson.questions.map((q) => ({
        questionId: q.id,
        isCorrect: !wrongFirstTryIds.has(q.id),
      }));
      const res = onFinishLesson({
        correctFirstTry,
        totalCount: lesson.questions.length,
        maxCombo,
        wrongQuestions,
        reviewResults,
      });
      setVictoryData(res);
      setPhase('victory');
      playSfx('complete');
      setConfettiIntensity('epic');
      setConfettiKey((k) => k + 1);
      if (progress.autoReadTts) {
        speakText(
          `太棒啦！${progress.playerName}通关成功！获得了 ${res.stars} 颗大星星和 ${res.gems} 颗闪亮钻石！`,
          'zh-CN'
        );
      }
    }
  }, [lesson.questions, maxCombo, onFinishLesson, progress.autoReadTts, progress.playerName, qIndex, queue.length, wrongFirstTryIds]);

  handleNextRef.current = handleNext;

  // 2-second auto-advance countdown after answering correctly
  useEffect(() => {
    if (phase !== 'quiz' || feedback !== 'correct' || !progress.autoNextOnCorrect || autoAdvancePaused) {
      return;
    }
    const duration = 2000;
    const start = performance.now();
    setAutoProgress(100);

    const interval = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const remainPct = Math.max(0, 100 - (elapsed / duration) * 100);
      setAutoProgress(remainPct);
    }, 50);

    const timeout = window.setTimeout(() => {
      handleNextRef.current();
    }, duration);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [phase, feedback, progress.autoNextOnCorrect, autoAdvancePaused, qIndex]);

  // Reset pause state whenever question changes
  useEffect(() => {
    setAutoAdvancePaused(false);
    setAutoProgress(100);
  }, [qIndex]);

  // ==================== WARMUP PHASE ====================
  if (phase === 'warmup') {
    const k = lesson.knowledge;
    return (
      <div className="min-h-dvh dreamy-bg flex flex-col items-center justify-center p-4 sm:p-6">
        <div className="duo-card anim-pop w-full max-w-xl p-6 sm:p-8 text-center relative overflow-hidden">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onExit();
            }}
            aria-label="返回地图"
            className="duo-btn duo-btn-soft !min-w-[44px] !min-h-[44px] !p-2 !rounded-full absolute top-4 left-4"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f3eae5] text-[var(--theme-primary-dark)] font-bold text-sm mb-4">
            <Sparkles className="w-4 h-4" />
            <span>{lesson.isBoss ? '⚔️ 终极 Boss 魔法秘籍' : '✨ 课前魔法小课堂'}</span>
          </div>

          <div className="flex items-center justify-center gap-4 my-2">
            <HeroAvatar
              hero={progress.hero}
              mood="wave"
              accessoryId={progress.equippedAccessory}
              heldId={progress.equippedHeld}
              vehicleId={progress.equippedVehicle}
              companionId={progress.equippedCompanion}
              size={118}
            />
            {lesson.isBoss && (
              <div className="flex flex-col items-center">
                <span className="text-6xl anim-float">{lesson.bossEmoji || '👾'}</span>
                <span className="text-xs font-bold bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full mt-1">
                  VS {lesson.bossName}
                </span>
              </div>
            )}
          </div>

          <div className="text-5xl my-2" aria-hidden="true">{k.emoji}</div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-ink)] mb-3">
            {k.title}
          </h1>

          <div className="bg-gradient-to-br from-[#f6f1ea] to-[#f4efe3] border-2 border-[var(--theme-border)] rounded-2xl p-4 text-left space-y-2.5 mb-5">
            <p className="text-base sm:text-lg font-bold text-[var(--theme-ink)] leading-relaxed">
              {k.summary}
            </p>
            {k.example && (
              <div className="bg-[#fbf9f4] rounded-xl px-3.5 py-2.5 text-base font-bold text-[var(--theme-primary-dark)] border border-[var(--theme-border)]">
                🌟 举例：{k.example}
              </div>
            )}
            <p className="text-sm text-[var(--theme-ink-soft)] flex items-start gap-1.5">
              <span aria-hidden="true">💡</span>
              <span>{k.tip}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                playSfx('tap');
                speakText(k.speechText || `${k.title}。${k.summary}`, k.speechLang || 'zh-CN');
              }}
              className="duo-btn duo-btn-soft px-5 py-3 text-base"
            >
              <Volume2 className="w-5 h-5 text-[var(--theme-primary)]" />
              再听一遍
            </button>

            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                playSfx('star');
                setPhase('quiz');
              }}
              className="duo-btn duo-btn-primary px-8 py-3.5 text-lg flex-1 min-w-[200px]"
            >
              <Sparkles className="w-5 h-5" />
              学会啦！出发闯关！
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== VICTORY PHASE ====================
  if (phase === 'victory' && victoryData) {
    return (
      <div className="min-h-dvh dreamy-bg flex flex-col items-center justify-center p-4 sm:p-6">
        <ConfettiBurst triggerKey={confettiKey} intensity="epic" />
        <div className="duo-card anim-pop w-full max-w-lg p-6 sm:p-8 text-center">
          <div className="flex justify-center gap-3 mb-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className={`transition-all duration-500 ${
                  n <= victoryData.stars ? 'scale-110' : 'opacity-25 grayscale scale-90'
                }`}
              >
                <Star
                  className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow"
                  fill={n <= victoryData.stars ? '#ffd166' : '#e2e8f0'}
                  color={n <= victoryData.stars ? '#d97706' : '#94a3b8'}
                />
              </div>
            ))}
          </div>

          <HeroAvatar
            hero={progress.hero}
            mood="proud"
            accessoryId={progress.equippedAccessory}
            heldId={progress.equippedHeld}
            vehicleId={progress.equippedVehicle}
            companionId={progress.equippedCompanion}
            size={134}
          />

          <h1 className="text-3xl font-extrabold text-[var(--theme-ink)] mt-2">
            {lesson.isBoss ? '🎉 打败 Boss 啦！' : isReviewMode ? '🔮 魔法复习完成！' : '🎉 闯关大成功！'}
          </h1>
          <p className="text-base text-[var(--theme-ink-soft)] mt-1 mb-5">
            {progress.playerName}真棒！{progress.hero === 'kirby' ? '卡比为你跳起了胜利之舞！' : '碧琪公主为你颁发了智慧勋章！'}
          </p>

          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="rounded-2xl bg-[#faf3df] border-2 border-[#e8d6a4] p-3.5">
              <div className="text-xs font-bold text-[#9b7518] inline-flex items-center justify-center gap-1">
                <GoldLightning size={14} /> 闪亮经验
              </div>
              <div className="text-3xl font-black text-[#b58416] tabular-nums">+{victoryData.xp} XP</div>
              {victoryData.weekendDouble && (
                <span className="inline-block mt-1 text-xs font-bold bg-[#f0dfae] text-[#7a580e] px-2 py-0.5 rounded-full">
                  周末双倍 ✨
                </span>
              )}
            </div>
            <div className="rounded-2xl bg-[#e8f3fa] border-2 border-[#bdd8eb] p-3.5">
              <div className="text-xs font-bold text-[#2d74a3] inline-flex items-center justify-center gap-1">
                <BlueDiamond size={14} /> 闪亮蓝钻
              </div>
              <div className="text-3xl font-black text-[#2d74a3] inline-flex items-center justify-center gap-1.5 tabular-nums">
                <span>+{victoryData.gems}</span>
                <BlueDiamond size={24} />
              </div>
              <span className="block mt-1 text-xs text-[#4a84ab]">快去买武器、同盟和马车！</span>
            </div>
          </div>

          {maxCombo >= 3 && (
            <div className="mb-5 rounded-xl bg-[#faebeb] border border-[#ecc5c5] py-2 px-4 text-sm font-bold text-[#b84444] inline-flex items-center justify-center gap-1.5">
              <RedFlame size={16} />
              <span>最高连击达成：{maxCombo} 连击无敌星！</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              playSfx('tap');
              onExit();
            }}
            className="duo-btn duo-btn-primary w-full py-4 text-xl"
          >
            收下奖励，继续冒险！ ✨
          </button>
        </div>
      </div>
    );
  }

  // ==================== QUIZ PHASE ====================
  const progressPct = Math.min(100, Math.round((completedUniqueIds.size / totalUnique) * 100));

  return (
    <div className="min-h-dvh dreamy-bg flex flex-col">
      <ConfettiBurst triggerKey={confettiKey} intensity={confettiIntensity} />

      {/* Top HUD */}
      <header className="sticky top-0 z-20 bg-[#fbf9f4]/92 backdrop-blur-md border-b-2 border-[var(--theme-border)] px-3 sm:px-6 py-3">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onExit();
            }}
            aria-label="退出关卡"
            className="duo-btn duo-btn-soft !min-w-[44px] !min-h-[44px] !p-2 !rounded-full shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* Progress bar */}
          <div className="flex-1">
            <div className="flex items-center justify-between text-xs font-bold text-[var(--theme-ink-soft)] mb-1">
              <span>{lesson.title}</span>
              <span>
                {completedUniqueIds.size} / {totalUnique}
              </span>
            </div>
            <div className="h-4 rounded-full bg-[#eee9df] overflow-hidden border border-[var(--theme-border)] p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[var(--theme-primary)] via-[#c998b0] to-[#d9b974] transition-all duration-500"
                style={{ width: `${Math.max(8, progressPct)}%` }}
              />
            </div>
          </div>

          {/* Combo badge (Unified Red Flame!) */}
          {combo >= 2 && (
            <div className="anim-pop h-9 inline-flex items-center justify-center gap-1 px-3 rounded-full bg-[#faebeb] border border-[#ecc5c5] text-[#b84444] font-black text-sm shadow-sm shrink-0">
              <RedFlame size={16} />
              <span>{combo}连击</span>
            </div>
          )}

          {/* Hearts */}
          <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#f6ecee] border border-[#e4cfd4] text-[#b5677a] font-extrabold text-sm shrink-0">
            <Heart className="w-4 h-4 fill-[#cf8294] text-[#cf8294]" />
            <span>{progress.gentleMode ? '∞' : hearts}</span>
          </div>
        </div>
      </header>

      {/* Main Quiz Arena — Side-by-side layout on iPad Landscape & Desktop! */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-4 sm:py-5 pb-36 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
        {/* Left Column (4 cols on iPad Landscape): Boss + Hero Companion + Speech Bubble */}
        <div className="md:col-span-4 flex flex-col gap-3 md:sticky md:top-20">
          {lesson.isBoss && (
            <div
              className={`duo-card p-3.5 flex items-center justify-between gap-3 bg-gradient-to-r from-[#f7f0e4] to-[#f5eaee] ${
                bossShake ? 'anim-shake' : ''
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-4xl">{lesson.bossEmoji || '👾'}</span>
                <div>
                  <div className="text-sm font-extrabold text-[#a85b6d]">⚔️ {lesson.bossName}</div>
                  <div className="text-[11px] text-[#8a6870]">答对发射星星光波！</div>
                </div>
              </div>
              <div className="w-24">
                <div className="text-xs font-bold text-right text-[#a85b6d] mb-1">HP {bossHpPct}%</div>
                <div className="h-3 rounded-full bg-[#ead6dc] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#d48296] to-[#d9a864] transition-all duration-500"
                    style={{ width: `${bossHpPct}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          <div className="duo-card p-4 flex md:flex-col items-center gap-3 text-left md:text-center">
            <HeroAvatar
              hero={progress.hero}
              mood={mood}
              accessoryId={progress.equippedAccessory}
              heldId={progress.equippedHeld}
              vehicleId={progress.equippedVehicle}
              companionId={progress.equippedCompanion}
              size={98}
              floating={false}
            />
            <div className="flex-1 w-full bg-[#f4efe7] border border-[var(--theme-border)] rounded-2xl px-3.5 py-2.5">
              <p className="text-sm sm:text-base font-bold text-[var(--theme-ink)]">{bubbleText}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                playSfx('tap');
                speakText(currentQ.speechText || currentQ.prompt, currentQ.speechLang || 'zh-CN');
              }}
              aria-label="朗读题目"
              className="duo-btn duo-btn-sky px-4 py-3 md:w-full shrink-0"
              title="点击再听一遍题目"
            >
              <Volume2 className="w-5 h-5" />
              <span className="hidden md:inline text-sm">再听一遍题目</span>
            </button>
          </div>
        </div>

        {/* Right Column (8 cols on iPad Landscape): Touch-First Question Card */}
        <section className="md:col-span-8 duo-card p-5 sm:p-7 flex flex-col gap-5">
          <div className="text-center space-y-2">
            {currentQ.pinyin && (
              <div className="text-sm sm:text-base font-bold tracking-widest text-pink-500">
                {currentQ.pinyin}
              </div>
            )}
            <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--theme-ink)] leading-snug">
              {currentQ.prompt}
            </h2>
            {currentQ.visualEmoji && (
              <div className="text-4xl sm:text-5xl py-2 whitespace-pre-line select-none">
                {currentQ.visualEmoji}
              </div>
            )}
          </div>

          {/* 1) Interactive Tap-to-Count Board */}
          {currentQ.kind === 'counting' && currentQ.counting && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-gradient-to-br from-[#f6f1e6] to-[#f4ece9] border-2 border-[#e4d7c8] p-4 sm:p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-[#7c6134]">
                    👆 小手点一点，已经数了 <strong className="text-xl text-[var(--theme-primary-dark)]">{countedIndices.length}</strong> 个！
                  </span>
                  {countedIndices.length > 0 && feedback === 'idle' && (
                    <button
                      type="button"
                      onClick={() => setCountedIndices([])}
                      className="text-xs font-bold text-[#8a6d3b] underline flex items-center gap-1"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> 重新数
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 py-2">
                  {Array.from({ length: currentQ.counting.count }, (_, idx) => {
                    const order = countedIndices.indexOf(idx);
                    const isTapped = order >= 0;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleCountTap(idx)}
                        className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center text-4xl sm:text-5xl border-2 transition-all cursor-pointer ${
                          isTapped
                            ? 'bg-[#f3e9d2] border-[#d3b06b] scale-105 shadow-md'
                            : 'bg-[#fbf9f4] border-[var(--theme-border)] hover:scale-105 shadow-sm'
                        }`}
                      >
                        <span>{currentQ.counting!.emoji}</span>
                        {isTapped && (
                          <span className="anim-pop absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[var(--theme-primary)] text-white text-sm font-black flex items-center justify-center shadow">
                            {order + 1}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {currentQ.options?.map((opt) => {
                  const isSelected = selectedChoice === opt.value;
                  const isCorrectOpt = feedback !== 'idle' && opt.value === currentQ.answer;
                  const isWrongOpt = feedback === 'wrong' && isSelected;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      disabled={feedback !== 'idle'}
                      onClick={() => handleChoiceClick(opt.value)}
                      className={`duo-btn py-4 text-xl sm:text-2xl ${
                        isCorrectOpt
                          ? 'duo-btn-mint'
                          : isWrongOpt
                          ? 'bg-rose-400 text-white anim-shake'
                          : 'duo-btn-soft hover:border-[var(--theme-primary)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2) Multiple Choice & True/False */}
          {(currentQ.kind === 'choice' || currentQ.kind === 'truefalse') && currentQ.options && (
            <div
              className={`grid gap-3 ${
                currentQ.kind === 'truefalse' ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {currentQ.options.map((opt) => {
                const isSelected = selectedChoice === opt.value;
                const isCorrectOpt = feedback !== 'idle' && opt.value === currentQ.answer;
                const isWrongOpt = feedback === 'wrong' && isSelected;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    disabled={feedback !== 'idle'}
                    onClick={() => handleChoiceClick(opt.value)}
                    className={`duo-btn w-full px-5 py-4 text-left justify-start text-lg sm:text-xl ${
                      isCorrectOpt
                        ? 'duo-btn-mint'
                        : isWrongOpt
                        ? 'bg-rose-400 text-white anim-shake'
                        : 'duo-btn-soft hover:border-[var(--theme-primary)]'
                    }`}
                  >
                    {opt.emoji && <span className="text-2xl sm:text-3xl">{opt.emoji}</span>}
                    <div className="flex flex-col text-left">
                      <span>{opt.label}</span>
                      {opt.sublabel && <span className="text-xs opacity-80">{opt.sublabel}</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* 3) Pair Matching */}
          {currentQ.kind === 'matching' && currentQ.pairs && (
            <div className={`grid grid-cols-2 gap-3 sm:gap-4 ${wrongPairFlash ? 'anim-shake' : ''}`}>
              <div className="flex flex-col gap-3">
                {currentQ.pairs.map((p) => {
                  const done = matchedLefts.includes(p.left);
                  const active = selectedLeft === p.left;
                  return (
                    <button
                      key={p.left}
                      type="button"
                      disabled={done || feedback !== 'idle'}
                      onClick={() => {
                        playSfx('tap');
                        setSelectedLeft(p.left);
                      }}
                      className={`duo-btn py-4 px-3 text-base sm:text-lg ${
                        done
                          ? 'duo-btn-mint opacity-75'
                          : active
                          ? 'duo-btn-primary scale-[1.02]'
                          : 'duo-btn-soft'
                      }`}
                    >
                      {p.leftEmoji && <span className="text-2xl">{p.leftEmoji}</span>}
                      <span>{p.left}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-col gap-3">
                {shuffledRightPairs.map((p) => {
                  const done = matchedLefts.includes(p.left);
                  return (
                    <button
                      key={p.right}
                      type="button"
                      disabled={done || feedback !== 'idle'}
                      onClick={() => handleMatchRight(p.right)}
                      className={`duo-btn py-4 px-3 text-base sm:text-lg ${
                        done ? 'duo-btn-mint opacity-75' : 'duo-btn-soft hover:border-[var(--theme-primary)]'
                      }`}
                    >
                      {p.rightEmoji && <span className="text-2xl">{p.rightEmoji}</span>}
                      <span>{p.right}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4) Sequence / Word Spelling */}
          {currentQ.kind === 'sequence' && currentQ.sequence && (
            <div className="space-y-4">
              {currentQ.sequence.instruction && (
                <p className="text-center text-sm font-bold text-pink-600">{currentQ.sequence.instruction}</p>
              )}
              <div className="min-h-[68px] rounded-2xl border-2 border-dashed border-pink-300 bg-pink-50/70 p-3 flex flex-wrap items-center justify-center gap-2.5">
                {pickedTokens.length === 0 ? (
                  <span className="text-sm text-pink-400 font-bold">点下面的方块，按顺序排在这里 ✨</span>
                ) : (
                  pickedTokens.map((item, pos) => (
                    <button
                      key={`${item.idx}-${pos}`}
                      type="button"
                      disabled={feedback !== 'idle'}
                      onClick={() => {
                        playSfx('tap');
                        setPickedTokens((prev) => prev.filter((_, i) => i !== pos));
                      }}
                      className="duo-btn duo-btn-primary px-4 py-2 text-lg"
                    >
                      {item.text}
                    </button>
                  ))
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {shuffledSeqTokens.map((item) => {
                  const used = pickedTokens.some((p) => p.idx === item.idx);
                  return (
                    <button
                      key={item.idx}
                      type="button"
                      disabled={used || feedback !== 'idle'}
                      onClick={() => handlePickSequence(item)}
                      className={`duo-btn px-5 py-3 text-lg ${
                        used ? 'opacity-25 pointer-events-none duo-btn-soft' : 'duo-btn-gold'
                      }`}
                    >
                      {item.text}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Gentle Hint Button */}
          {currentQ.hint && feedback === 'idle' && (
            <div className="text-center pt-1">
              {showHint ? (
                <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl px-4 py-2 text-sm font-bold">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  <span>{currentQ.hint}</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    playSfx('tap');
                    setShowHint(true);
                    if (progress.autoReadTts) speakText(currentQ.hint!, 'zh-CN');
                  }}
                  className="text-sm font-bold text-amber-600 hover:text-amber-700 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Lightbulb className="w-4 h-4" />
                  给我一点小提示
                </button>
              )}
            </div>
          )}
        </section>
      </main>

      {/* Bottom Sticky Feedback Drawer */}
      {feedback !== 'idle' && (
        <div
          className={`fixed bottom-0 left-0 right-0 z-30 border-t-4 px-4 py-4 shadow-2xl anim-pop ${
            feedback === 'correct'
              ? 'bg-[#edf5ee] border-[#76ae86]'
              : 'bg-[#f7f1e3] border-[#d4a66a]'
          }`}
          style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom, 0px))' }}
        >
          {/* Smooth 2-second auto-advance countdown strip on correct answers */}
          {feedback === 'correct' && progress.autoNextOnCorrect && !autoAdvancePaused && (
            <div className="max-w-3xl mx-auto mb-2.5">
              <div className="h-1.5 rounded-full bg-[#d6e7d8] overflow-hidden">
                <div
                  className="h-full bg-[#5ea978] transition-[width] duration-75 ease-linear"
                  style={{ width: `${autoProgress}%` }}
                />
              </div>
            </div>
          )}

          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-center sm:text-left">
              <div
                className={`text-xl font-black ${
                  feedback === 'correct' ? 'text-[#3c6e4b]' : 'text-[#876228]'
                }`}
              >
                {feedback === 'correct' ? '🌟 太棒啦！回答正确！' : '💡 原来如此！记住它哦：'}
              </div>
              <p className="text-sm sm:text-base font-bold text-[#4a4347] mt-0.5">
                {currentQ.explanation}
              </p>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              {feedback === 'correct' && progress.autoNextOnCorrect && !autoAdvancePaused && (
                <button
                  type="button"
                  onClick={() => setAutoAdvancePaused(true)}
                  aria-label="暂停自动切换"
                  title="先不切换，再看一会儿"
                  className="duo-btn duo-btn-soft px-3 py-3 text-sm"
                >
                  <Pause className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={handleNext}
                className={`duo-btn px-7 py-3.5 text-lg flex-1 sm:flex-initial ${
                  feedback === 'correct' ? 'duo-btn-mint' : 'duo-btn-gold'
                }`}
              >
                {qIndex + 1 < queue.length
                  ? feedback === 'correct' && progress.autoNextOnCorrect && !autoAdvancePaused
                    ? '马上继续 ➜'
                    : '下一题 ➜'
                  : '领取通关大奖励 🎉'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
