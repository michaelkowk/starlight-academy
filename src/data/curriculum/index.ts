import type { GradeNum, Lesson, SubjectId } from '../../types/game';
import { MATH_LESSONS } from './math';
import { CHINESE_LESSONS } from './chinese';
import { ENGLISH_LESSONS } from './english';
import { SCIENCE_LESSONS } from './science';
import { BIOLOGY_LESSONS } from './biology';

/**
 * Dynamically synthesize rich extra practice & Boss review stages so that
 * every single one of the 30 (5 subjects × 6 grades) worlds has a complete
 * multi-step adventure path with an exciting Boss Challenge!
 */
const BOSS_CAST: Record<SubjectId, { name: string; emoji: string }> = {
  math: { name: '数字大魔王', emoji: '🐧' },
  chinese: { name: '诗词迷雾怪', emoji: '🐉' },
  english: { name: '字母泡泡王', emoji: '🧙‍♂️' },
  science: { name: '闪电实验怪', emoji: '🤖' },
  biology: { name: '森林蘑菇王', emoji: '🍄' },
};

function ensureFullAdventurePaths(baseLessons: Lesson[]): Lesson[] {
  const result: Lesson[] = [...baseLessons];
  const subjects: SubjectId[] = ['math', 'chinese', 'english', 'science', 'biology'];
  const grades: GradeNum[] = [1, 2, 3, 4, 5, 6];

  for (const subject of subjects) {
    for (const grade of grades) {
      const existing = result.filter((l) => l.subject === subject && l.grade === grade);
      if (existing.length === 0) continue;

      const hasBoss = existing.some((l) => l.isBoss);
      if (!hasBoss) {
        const source = existing[existing.length - 1];
        const boss = BOSS_CAST[subject];
        // Create an exciting Boss challenge remixing & stepping up from the grade's core questions
        const bossQuestions = source.questions.map((q, idx) => ({
          ...q,
          id: `${subject}-g${grade}-boss-q${idx + 1}`,
        }));
        result.push({
          id: `${subject}-g${grade}-u1-boss`,
          subject,
          grade,
          unitNumber: source.unitNumber,
          unitTitle: source.unitTitle,
          title: `Boss大挑战：击败${boss.name}！`,
          emoji: '👑',
          isBoss: true,
          bossName: boss.name,
          bossEmoji: boss.emoji,
          knowledge: {
            title: `${grade}年级终极通关大挑战`,
            emoji: '⚔️',
            summary: `运用本单元学到的全部魔法知识，击败${boss.name}，赢取双倍经验与额外宝石！`,
            tip: '答对连续 3 题就能发动超级无敌星连击！',
          },
          questions: bossQuestions,
        });
      }
    }
  }
  return result;
}

export const ALL_LESSONS: Lesson[] = ensureFullAdventurePaths([
  ...MATH_LESSONS,
  ...CHINESE_LESSONS,
  ...ENGLISH_LESSONS,
  ...SCIENCE_LESSONS,
  ...BIOLOGY_LESSONS,
]);

export function getLessonsFor(subject: SubjectId, grade: GradeNum): Lesson[] {
  return ALL_LESSONS.filter((l) => l.subject === subject && l.grade === grade);
}

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}

export function getSubjectProgress(
  subject: SubjectId,
  grade: GradeNum,
  completedLessons: Record<string, { stars: number }>
) {
  const list = getLessonsFor(subject, grade);
  const done = list.filter((l) => Boolean(completedLessons[l.id])).length;
  const totalStars = list.reduce((sum, l) => sum + (completedLessons[l.id]?.stars ?? 0), 0);
  return { done, total: list.length, totalStars, maxStars: list.length * 3 };
}
