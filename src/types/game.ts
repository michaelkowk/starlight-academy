export type HeroId = 'kirby' | 'peach';

export type SubjectId = 'math' | 'chinese' | 'english' | 'science' | 'biology';

export type GradeNum = 1 | 2 | 3 | 4 | 5 | 6;

export type HeroMood =
  | 'happy'
  | 'cheer'
  | 'proud'
  | 'think'
  | 'sad'
  | 'surprise'
  | 'wave';

export type QuestionKind =
  | 'choice'
  | 'counting'
  | 'truefalse'
  | 'matching'
  | 'sequence';

export interface MatchPair {
  left: string;
  right: string;
  leftEmoji?: string;
  rightEmoji?: string;
}

export interface Question {
  id: string;
  kind: QuestionKind;
  prompt: string;
  /** Optional text read aloud by TTS (if different from prompt, e.g. English word) */
  speechText?: string;
  /** Optional language for TTS ('zh-CN' | 'en-US') */
  speechLang?: 'zh-CN' | 'en-US';
  /** Big cute visual/emoji scene */
  visualEmoji?: string;
  /** Optional Pinyin helper for young readers */
  pinyin?: string;
  /** Optional subtitle/context hint */
  hint?: string;
  /** For choice / truefalse */
  options?: {
    label: string;
    emoji?: string;
    sublabel?: string;
    value: string;
  }[];
  /** Correct answer value (for choice / truefalse / counting) */
  answer: string;
  /** For counting interactive activity */
  counting?: {
    count: number;
    emoji: string;
    itemName: string;
    layout: 'line' | 'scatter' | 'grid';
  };
  /** For matching pairs */
  pairs?: MatchPair[];
  /** For ordering / spelling tiles */
  sequence?: {
    tokens: string[];
    correctOrder: string[];
    instruction?: string;
  };
  /** Kid-friendly warm explanation read after answering */
  explanation: string;
}

export interface KnowledgeCard {
  title: string;
  emoji: string;
  summary: string;
  tip: string;
  example?: string;
  speechText?: string;
  speechLang?: 'zh-CN' | 'en-US';
}

export interface Lesson {
  id: string;
  subject: SubjectId;
  grade: GradeNum;
  unitNumber: number;
  unitTitle: string;
  title: string;
  emoji: string;
  isBoss?: boolean;
  bossName?: string;
  bossEmoji?: string;
  knowledge: KnowledgeCard;
  questions: Question[];
}

export interface SrsMistake {
  questionId: string;
  lessonId: string;
  lessonTitle: string;
  subject: SubjectId;
  grade: GradeNum;
  question: Question;
  addedAt: string;
  box: 1 | 2 | 3;
  correctCount: number;
  lastReviewedAt?: string;
  nextReviewDate: string;
  graduated?: boolean;
}

export interface LessonCompletion {
  stars: 1 | 2 | 3;
  bestAccuracy: number;
  completions: number;
  lastCompletedAt: string;
}

export interface DailyQuestProgress {
  date: string;
  earnedXp: number;
  finishedLessons: number;
  reviewedMistakes: number;
  gachaPulled: number;
  claimedIds: string[];
}

export interface AlbumPhoto {
  id: string;
  dataUrl: string;
  createdAt: string;
  sceneName: string;
  hero: HeroId;
  caption: string;
}

export interface StageProp {
  uid: string;
  kind: 'sticker' | 'pet' | 'toy' | 'emoji';
  itemId: string;
  label: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  scale: number;
}

export interface PlayerProgress {
  playerName: string;
  hero: HeroId;
  selectedGrade: GradeNum;
  selectedSubject: SubjectId;
  onboarded: boolean;

  /** Economy & Engagement */
  xp: number;
  todayXp: number;
  todayDate: string;
  dailyGoalXp: number;
  gems: number;
  lifetimeGems: number;
  hearts: number;
  lastHeartLossAt: string | null;
  gentleMode: boolean; // Unlimited hearts + extra gentle mode for 4.5yo
  eyeShieldMode: boolean; // Extra warm low-blue-light paper tint filter
  autoNextOnCorrect: boolean; // Auto-advance 2 seconds after a correct answer
  autoReadTts: boolean;
  soundMuted: boolean;
  unlockAllStages: boolean; // Let parents/kids jump freely across grades

  /** Streak */
  streak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  freezes: number;
  loginStreakDays: number;
  lastDailyLoginDate: string | null;
  claimedStreakMilestones: number[];

  /** Weekly XP history: YYYY-MM-DD -> xp */
  xpByDate: Record<string, number>;

  /** Lessons & Chests */
  completedLessons: Record<string, LessonCompletion>;
  claimedChests: Record<string, boolean>;

  /** SRS Mistake Review Bank */
  mistakes: SrsMistake[];

  /** Cosmetics & Wardrobe */
  ownedCosmetics: string[];
  equippedAccessory: string; // Outfits & Headwear
  equippedHeld: string;      // Gestures & Toys
  equippedVehicle: string;   // Mounts & Vehicles
  equippedScene: string;     // Photo Studio Background Scene
  equippedTheme: string;
  equippedCompanion: string; // Pets

  /** Photo Studio Stage & Album */
  studioProps: StageProp[];
  photoAlbum: AlbumPhoto[];

  /** Collectible Sticker Album (from Gacha Blind Boxes) */
  collectedStickers: Record<string, number>; // stickerId -> count

  /** Daily Quests & Achievements */
  dailyQuest: DailyQuestProgress;
  unlockedAchievements: string[];
  totalCorrectAnswers: number;
  maxComboEver: number;
}
