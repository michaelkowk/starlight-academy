import type { SrsMistake, Question, SubjectId, GradeNum } from '../types/game';
import { getTodayStr, dateNDaysFromNow } from './economy';

/**
 * Leitner 3-box spaced repetition system (absorbed from congcong-school)
 * Box 1: review today
 * Box 2: review tomorrow
 * Box 3: review in 3 days -> after 2 total corrects in Box 3, graduates!
 */
export function isMistakeGraduated(m: SrsMistake): boolean {
  return m.graduated === true || (m.box >= 3 && m.correctCount >= 2);
}

export function createMistakeEntry(params: {
  lessonId: string;
  lessonTitle: string;
  subject: SubjectId;
  grade: GradeNum;
  question: Question;
}): SrsMistake {
  return {
    questionId: params.question.id,
    lessonId: params.lessonId,
    lessonTitle: params.lessonTitle,
    subject: params.subject,
    grade: params.grade,
    question: params.question,
    addedAt: new Date().toISOString(),
    box: 1,
    correctCount: 0,
    nextReviewDate: getTodayStr(),
    graduated: false,
  };
}

export function applyMistakeReview(entry: SrsMistake, isCorrect: boolean): SrsMistake {
  const now = new Date().toISOString();
  if (!isCorrect) {
    return {
      ...entry,
      box: 1,
      correctCount: 0,
      lastReviewedAt: now,
      nextReviewDate: getTodayStr(),
      graduated: false,
    };
  }

  const nextCorrect = entry.correctCount + 1;
  if (entry.box === 1) {
    return {
      ...entry,
      box: 2,
      correctCount: nextCorrect,
      lastReviewedAt: now,
      nextReviewDate: dateNDaysFromNow(1),
    };
  }
  if (entry.box === 2) {
    return {
      ...entry,
      box: 3,
      correctCount: nextCorrect,
      lastReviewedAt: now,
      nextReviewDate: dateNDaysFromNow(3),
      graduated: nextCorrect >= 2,
    };
  }
  return {
    ...entry,
    box: 3,
    correctCount: nextCorrect,
    lastReviewedAt: now,
    nextReviewDate: dateNDaysFromNow(7),
    graduated: true,
  };
}

export function getDueMistakes(mistakes: SrsMistake[]): SrsMistake[] {
  const today = getTodayStr();
  return mistakes
    .filter((m) => !isMistakeGraduated(m) && m.nextReviewDate <= today)
    .sort((a, b) => {
      if (a.box !== b.box) return a.box - b.box;
      return (a.lastReviewedAt ?? a.addedAt).localeCompare(b.lastReviewedAt ?? b.addedAt);
    });
}
