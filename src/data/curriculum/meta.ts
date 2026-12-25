import type { GradeNum, SubjectId } from '../../types/game';

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  worldName: string;
  emoji: string;
  color: string;
  darkColor: string;
  softBg: string;
  tagline: string;
}

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'math',
    name: '数学',
    worldName: '星辰数学岛',
    emoji: '🔢',
    color: '#73a9c2',
    darkColor: '#5489a3',
    softBg: '#e6f0f4',
    tagline: '数星星、拼图形、玩转数字魔法',
  },
  {
    id: 'chinese',
    name: '语文',
    worldName: '奇幻诗词谷',
    emoji: '📖',
    color: '#d48d9a',
    darkColor: '#b56d7b',
    softBg: '#f6eaec',
    tagline: '趣味拼音、识字、古诗和童话故事',
  },
  {
    id: 'english',
    name: '英语',
    worldName: '彩虹英语城',
    emoji: '🔤',
    color: '#9e89bd',
    darkColor: '#7f699e',
    softBg: '#efeaf5',
    tagline: '点一点听发音，轻松说地道英文',
  },
  {
    id: 'science',
    name: '科学',
    worldName: '神奇实验室',
    emoji: '🔬',
    color: '#d4a66a',
    darkColor: '#b5864c',
    softBg: '#f6efe4',
    tagline: '磁铁、彩虹、电路与宇宙大探秘',
  },
  {
    id: 'biology',
    name: '生物',
    worldName: '梦幻自然园',
    emoji: '🦋',
    color: '#76ae86',
    darkColor: '#578f68',
    softBg: '#e8f3eb',
    tagline: '小动物、花朵成长与神奇生命奥秘',
  },
];

export const GRADES: { num: GradeNum; label: string; badge: string; tip: string }[] = [
  { num: 1, label: '一年级', badge: '🌱 启蒙起步', tip: '最适合 4岁半～7岁，大图标轻松玩！' },
  { num: 2, label: '二年级', badge: '🌸 快乐成长', tip: '乘法口诀、偏旁识字与小昆虫探秘' },
  { num: 3, label: '三年级', badge: '⭐ 勇敢进阶', tip: '分数初探、蝴蝶蜕变与趣味语法' },
  { num: 4, label: '四年级', badge: '🌈 智慧闪耀', tip: '小数几何、电路食物链与成语典故' },
  { num: 5, label: '五年级', badge: '🚀 探索大师', tip: '简易方程、光合作用与四大名著' },
  { num: 6, label: '六年级', badge: '👑 终极小博士', tip: '太阳系、细胞奥秘与小学全科冲刺' },
];

export function getSubjectMeta(id: SubjectId): SubjectMeta {
  return SUBJECTS.find((s) => s.id === id) ?? SUBJECTS[0];
}
