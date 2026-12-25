import { writeFileSync } from 'node:fs';
import { ALL_LESSONS } from '../src/data/curriculum/index.ts';
import { STICKERS } from '../src/core/cosmetics.ts';

function fnv1aHex(str: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function makeKey(text: string, lang: 'zh-CN' | 'en-US'): string {
  const clean = text.trim();
  return `${lang === 'en-US' ? 'en' : 'zh'}_${fnv1aHex(`${lang}|${clean}`)}`;
}

const map = new Map<string, { key: string; text: string; lang: 'zh-CN' | 'en-US' }>();
const add = (text: string | undefined, lang: 'zh-CN' | 'en-US' = 'zh-CN') => {
  if (!text || !text.trim()) return;
  const clean = text.trim();
  const key = makeKey(clean, lang);
  if (!map.has(key)) {
    map.set(key, { key, text: clean, lang });
  }
};

// 1) Curriculum: warmups, questions, hints, explanations
for (const lesson of ALL_LESSONS) {
  const k = lesson.knowledge;
  const kText = k.speechText || `${k.title}。${k.summary}`;
  add(kText, k.speechLang || 'zh-CN');

  for (const q of lesson.questions) {
    add(q.speechText || q.prompt, q.speechLang || 'zh-CN');
    if (q.hint) add(q.hint, 'zh-CN');
    add(`答对啦！${q.explanation}`, 'zh-CN');
    add(`没关系，看看解析哦：${q.explanation}`, 'zh-CN');
  }
}

// 2) Numbers 1..12 for interactive tap-to-count
for (let n = 1; n <= 12; n++) {
  add(String(n), 'zh-CN');
}

// 3) Stickers fun facts
for (const st of STICKERS) {
  add(`${st.name}！${st.funFact}`, 'zh-CN');
  add(`哇！扭到了${st.name}！${st.funFact}`, 'zh-CN');
}

// 4) Common UI greetings & encouragements
const UI_PHRASES = [
  '你好呀！我是星之卡比，让我们坐上传送星去冒险吧！',
  '你好呀！我是碧琪公主，欢迎来到彩虹智慧城堡！',
  '星之卡比来啦！Poyo！',
  '碧琪公主登场啦！',
  '先完成上面的小关卡，就能打开这个闪亮宝箱啦！',
  '完成上一关就能解锁这一关啦，或者让爸爸妈妈在设置里打开自由探索哦！',
  '咔嚓！拍得太好看啦，已经放进你的梦幻相册里啦！',
  '太棒啦！闯关大成功！',
];
for (const p of UI_PHRASES) add(p, 'zh-CN');

const items = Array.from(map.values());
writeFileSync('/tmp/tts-phrases.json', JSON.stringify(items, null, 2), 'utf8');
console.log(`Extracted ${items.length} unique phrases to /tmp/tts-phrases.json`);
