import type { Lesson, Question } from '../../types/game';

function eChoice(
  id: string,
  prompt: string,
  speechText: string,
  options: { label: string; emoji?: string; sublabel?: string; value: string }[],
  answer: string,
  explanation: string,
  visualEmoji?: string
): Question {
  return {
    id,
    kind: 'choice',
    prompt,
    speechText,
    speechLang: 'en-US',
    visualEmoji,
    options,
    answer,
    explanation,
  };
}

export const ENGLISH_LESSONS: Lesson[] = [
  // ==================== 一年级 (4.5yo 零基础听音玩英语!) ====================
  {
    id: 'english-g1-u1-l1',
    subject: 'english',
    grade: 1,
    unitNumber: 1,
    unitTitle: 'Unit 1: Colors, Fruits & Hello!',
    title: 'Rainbow Colors 彩虹颜色',
    emoji: '🌈',
    knowledge: {
      title: '用英文叫出彩虹的颜色！',
      emoji: '🎨',
      summary: 'Red 红色、Pink 粉色、Yellow 黄色、Blue 蓝色、Green 绿色！',
      tip: '星之卡比和碧琪公主最喜欢的颜色是 Pink（粉色）哦！点喇叭听发音！',
      speechText: 'Red, Pink, Yellow, Blue, Green!',
      speechLang: 'en-US',
    },
    questions: [
      eChoice(
        'e1-1-1',
        '听一听：哪一个是 “Pink”（星之卡比的颜色）？',
        'Pink! Kirby is pink!',
        [
          { label: '粉色 Pink', emoji: '🩷', value: 'pink' },
          { label: '蓝色 Blue', emoji: '💙', value: 'blue' },
          { label: '绿色 Green', emoji: '💚', value: 'green' },
        ],
        'pink',
        'Pink 就是粉红色！Kirby is pink!',
        '🩷✨'
      ),
      eChoice(
        'e1-1-2',
        '红红的大苹果，英文是什么颜色？',
        'Red! A red apple!',
        [
          { label: 'Red', emoji: '❤️', value: 'Red' },
          { label: 'Yellow', emoji: '💛', value: 'Yellow' },
          { label: 'Purple', emoji: '💜', value: 'Purple' },
        ],
        'Red',
        'Red 是红色！Red apple 红苹果！',
        '🍎'
      ),
      eChoice(
        'e1-1-3',
        '碧琪公主的金色皇冠和香蕉一样，是哪种颜色？',
        'Yellow! Yellow banana!',
        [
          { label: 'Green', emoji: '💚', value: 'Green' },
          { label: 'Yellow', emoji: '💛', value: 'Yellow' },
          { label: 'Blue', emoji: '💙', value: 'Blue' },
        ],
        'Yellow',
        'Yellow 是黄色！亮晶晶的黄色星星 Yellow star!',
        '🍌⭐'
      ),
      {
        id: 'e1-1-4',
        kind: 'matching',
        prompt: '把英文颜色单词和对应的颜色连起来！',
        speechText: 'Match the colors! Red, Blue, Green!',
        speechLang: 'en-US',
        pairs: [
          { left: 'Red', right: '红色', rightEmoji: '🍓' },
          { left: 'Blue', right: '蓝色', rightEmoji: '🐳' },
          { left: 'Green', right: '绿色', rightEmoji: '🐸' },
        ],
        answer: 'matched',
        explanation: '太厉害啦！Red 红、Blue 蓝、Green 绿全记住了！',
      },
      eChoice(
        'e1-1-5',
        '早上见到好朋友打招呼，应该说什么？',
        'Hello! Good morning!',
        [
          { label: 'Hello!', emoji: '👋', sublabel: '你好！', value: 'Hello!' },
          { label: 'Goodbye!', emoji: '🌙', sublabel: '再见！', value: 'Goodbye!' },
          { label: 'Sorry!', emoji: '😅', sublabel: '对不起！', value: 'Sorry!' },
        ],
        'Hello!',
        '见到朋友挥挥手说 Hello! 或者 Hi! 最有礼貌啦！',
        '👋😊'
      ),
    ],
  },
  {
    id: 'english-g1-u1-l2',
    subject: 'english',
    grade: 1,
    unitNumber: 1,
    unitTitle: 'Unit 1: Colors, Fruits & Hello!',
    title: 'Cute Animals 可爱动物园',
    emoji: '🐱',
    knowledge: {
      title: '小动物们的英文名字',
      emoji: '🐾',
      summary: 'Cat 小猫、Dog 小狗、Bird 小鸟、Rabbit 小兔、Panda 熊猫！',
      tip: '大声跟着读三遍，记住每个小动物的叫声和英文名！',
      speechText: 'Cat, Dog, Bird, Rabbit, Panda!',
      speechLang: 'en-US',
    },
    questions: [
      eChoice(
        'e1-2-1',
        '听声音找朋友：哪一个是 “Cat”？',
        'Cat! Meow! Cat!',
        [
          { label: '小猫', emoji: '🐱', value: 'cat' },
          { label: '小狗', emoji: '🐶', value: 'dog' },
          { label: '小鸭', emoji: '🦆', value: 'duck' },
        ],
        'cat',
        'Cat 就是喵喵叫的小猫咪！',
        '🔊'
      ),
      eChoice(
        'e1-2-2',
        '汪汪叫的好朋友小狗，英文怎么说？',
        'Dog! Woof woof!',
        [
          { label: 'Dog', emoji: '🐶', value: 'Dog' },
          { label: 'Pig', emoji: '🐷', value: 'Pig' },
          { label: 'Fish', emoji: '🐟', value: 'Fish' },
        ],
        'Dog',
        'Dog 是小狗！A cute dog!',
        '🐶'
      ),
      {
        id: 'e1-2-3',
        kind: 'sequence',
        prompt: '拼一拼小猫的英文单词 “CAT”！',
        speechText: 'Spell CAT! C, A, T!',
        speechLang: 'en-US',
        visualEmoji: '🐱',
        sequence: { tokens: ['T', 'C', 'A'], correctOrder: ['C', 'A', 'T'], instruction: '依次点 C - A - T' },
        answer: 'C,A,T',
        explanation: 'C-A-T, Cat! 你会拼英文单词啦，超级棒！',
      },
      {
        id: 'e1-2-4',
        kind: 'matching',
        prompt: '帮小动物找到它们的英文名牌！',
        speechText: 'Rabbit, Bird, Panda!',
        speechLang: 'en-US',
        pairs: [
          { left: 'Rabbit', right: '兔子', rightEmoji: '🐰' },
          { left: 'Bird', right: '小鸟', rightEmoji: '🐦' },
          { left: 'Panda', right: '熊猫', rightEmoji: '🐼' },
        ],
        answer: 'matched',
        explanation: 'Rabbit 兔子、Bird 小鸟、Panda 熊猫，百分百正确！',
      },
      eChoice(
        'e1-2-5',
        '收到礼物后，最有礼貌的英文是？',
        'Thank you!',
        [
          { label: 'Thank you!', emoji: '💝', value: 'Thank you!' },
          { label: 'Apple!', emoji: '🍎', value: 'Apple!' },
          { label: 'Jump!', emoji: '🦘', value: 'Jump!' },
        ],
        'Thank you!',
        'Thank you! 就是“谢谢你！”',
        '🎁'
      ),
    ],
  },
  {
    id: 'english-g1-u1-boss',
    subject: 'english',
    grade: 1,
    unitNumber: 1,
    unitTitle: 'Unit 1: Colors, Fruits & Hello!',
    title: 'Boss挑战：英文数字与水果派对',
    emoji: '🍓',
    isBoss: true,
    bossName: '苹果大树王',
    bossEmoji: '🌳',
    knowledge: {
      title: 'One, Two, Three & Sweet Fruits!',
      emoji: '🍎',
      summary: 'One(1) Two(2) Three(3) Four(4) Five(5)! Apple 苹果、Banana 香蕉、Peach 桃子！',
      tip: '碧琪公主的英文名 Princess Peach 里的 Peach 就是香甜的“桃子”哦！',
      speechText: 'One, two, three, four, five! Apple, banana, peach!',
      speechLang: 'en-US',
    },
    questions: [
      eChoice(
        'e1-b-1',
        '碧琪公主名字里的 “Peach” 是哪种水果？',
        'Peach! Princess Peach!',
        [
          { label: '桃子', emoji: '🍑', value: 'peach' },
          { label: '西瓜', emoji: '🍉', value: 'watermelon' },
          { label: '葡萄', emoji: '🍇', value: 'grape' },
        ],
        'peach',
        'Peach 就是粉嫩甜甜的桃子！Princess Peach!',
        '👑🍑'
      ),
      eChoice(
        'e1-b-2',
        '英文数字 “Three” 是几？',
        'Three! One, two, three!',
        [
          { label: '2', emoji: '✌️', value: '2' },
          { label: '3', emoji: '👌', value: '3' },
          { label: '5', emoji: '🖐️', value: '5' },
        ],
        '3',
        'One(1), Two(2), Three(3)！Three 就是 3！',
        '⭐⭐⭐'
      ),
      {
        id: 'e1-b-3',
        kind: 'sequence',
        prompt: '把英文数字 1 到 4 排好队！',
        speechText: 'One, two, three, four!',
        speechLang: 'en-US',
        visualEmoji: '🔢',
        sequence: { tokens: ['Three', 'One', 'Four', 'Two'], correctOrder: ['One', 'Two', 'Three', 'Four'] },
        answer: 'One,Two,Three,Four',
        explanation: 'One, Two, Three, Four! 英文数数太流利啦！',
      },
      eChoice(
        'e1-b-4',
        '“I like apples.” 是什么意思？',
        'I like apples.',
        [
          { label: '我喜欢苹果', emoji: '🍎', value: 'like' },
          { label: '我是一只猫', emoji: '🐱', value: 'cat' },
          { label: '天黑了', emoji: '🌙', value: 'night' },
        ],
        'like',
        'I like... 就是“我喜欢……”！',
        '🍎❤️'
      ),
      eChoice(
        'e1-b-5',
        '香甜的草莓，英文是？',
        'Strawberry!',
        [
          { label: 'Strawberry', emoji: '🍓', value: 'Strawberry' },
          { label: 'Banana', emoji: '🍌', value: 'Banana' },
          { label: 'Orange', emoji: '🍊', value: 'Orange' },
        ],
        'Strawberry',
        'Strawberry 是草莓！卡比最爱草莓蛋糕啦！',
        '🍓'
      ),
    ],
  },

  // ==================== 二年级 ====================
  {
    id: 'english-g2-u1-l1',
    subject: 'english',
    grade: 2,
    unitNumber: 1,
    unitTitle: 'Unit 1: Family & Body Parts',
    title: 'My Family & My Face',
    emoji: '👨‍👩‍👧',
    knowledge: {
      title: '介绍家人和身体小部位',
      emoji: '💖',
      summary: 'Mother(妈妈), Father(爸爸), Sister(姐妹), Brother(兄弟); Eye(眼睛), Nose(鼻子), Mouth(嘴巴), Ear(耳朵)!',
      tip: '用 “This is my mother.” 介绍你的妈妈吧！',
      speechText: 'This is my mother. Touch your nose!',
      speechLang: 'en-US',
    },
    questions: [
      eChoice('e2-1-1', '“Touch your nose!” 应该摸哪里？', 'Touch your nose!', [
        { label: '鼻子', emoji: '👃', value: 'nose' },
        { label: '耳朵', emoji: '👂', value: 'ear' },
        { label: '眼睛', emoji: '👀', value: 'eye' },
      ], 'nose', 'Nose 是鼻子！Touch your nose 摸摸你的小鼻子！', '👃'),
      eChoice('e2-1-2', '“Mother” 是家里的哪一位？', 'I love my mother!', [
        { label: '妈妈', emoji: '👩', value: 'mom' },
        { label: '爸爸', emoji: '👨', value: 'dad' },
        { label: '爷爷', emoji: '👴', value: 'grandpa' },
      ], 'mom', 'Mother / Mom 就是亲爱的妈妈！', '👩❤️'),
      {
        id: 'e2-1-3',
        kind: 'matching',
        prompt: '把身体部位和英文连起来！',
        speechText: 'Eye, Ear, Mouth!',
        speechLang: 'en-US',
        pairs: [
          { left: 'Eye', right: '眼睛', rightEmoji: '👁️' },
          { left: 'Ear', right: '耳朵', rightEmoji: '👂' },
          { left: 'Mouth', right: '嘴巴', rightEmoji: '👄' },
        ],
        answer: 'matched',
        explanation: 'Eye 眼睛、Ear 耳朵、Mouth 嘴巴，全对啦！',
      },
      eChoice('e2-1-4', '“This is my book.” 的意思是？', 'This is my book.', [
        { label: '这是我的书', value: 'book' },
        { label: '那是我的笔', value: 'pen' },
        { label: '我有一只猫', value: 'cat' },
      ], 'book', 'This is my... 是“这是我的……”，book 是书！', '📘'),
      {
        id: 'e2-1-5',
        kind: 'sequence',
        prompt: '拼出“爸爸”的英文单词 DAD！',
        speechText: 'Spell DAD! D, A, D!',
        speechLang: 'en-US',
        visualEmoji: '👨',
        sequence: { tokens: ['A', 'D', 'D'], correctOrder: ['D', 'A', 'D'] },
        answer: 'D,A,D',
        explanation: 'D-A-D, Dad! 爸爸听到一定会超开心！',
      },
    ],
  },

  // ==================== 三年级 ====================
  {
    id: 'english-g3-u1-l1',
    subject: 'english',
    grade: 3,
    unitNumber: 1,
    unitTitle: 'Unit 1: Weather, Actions & Prepositions',
    title: 'Sunny Days & Where Is It?',
    emoji: '☀️',
    knowledge: {
      title: '天气与神奇方位词 in / on / under',
      emoji: '🌦️',
      summary: 'Sunny 晴天、Rainy 下雨、Snowy 下雪！in 在里面、on 在上面、under 在下面！',
      tip: '“The cat is under the desk.” 小猫在桌子下面！',
      speechText: 'It is sunny today! In, on, under!',
      speechLang: 'en-US',
    },
    questions: [
      eChoice('e3-1-1', '外面下着小雨，用英文怎么描述天气？', 'It is rainy today.', [
        { label: 'Sunny', emoji: '☀️', value: 'Sunny' },
        { label: 'Rainy', emoji: '🌧️', value: 'Rainy' },
        { label: 'Snowy', emoji: '❄️', value: 'Snowy' },
      ], 'Rainy', 'Rain 是雨，Rainy 就是下雨的！', '🌧️☂️'),
      eChoice('e3-1-2', '小星星藏在盒子“里面”，应该用哪个词？', 'The star is in the box.', [
        { label: 'in', sublabel: '在……里面', value: 'in' },
        { label: 'on', sublabel: '在……上面', value: 'on' },
        { label: 'under', sublabel: '在……下面', value: 'under' },
      ], 'in', 'in 表示在里面！in the box 在盒子里！', '📦⭐'),
      eChoice('e3-1-3', '“I can jump high!” 里的 “jump” 是什么动作？', 'I can jump high!', [
        { label: '跳', emoji: '🦘', value: 'jump' },
        { label: '睡觉', emoji: '😴', value: 'sleep' },
        { label: '唱歌', emoji: '🎤', value: 'sing' },
      ], 'jump', 'Jump 是跳！Kirby can jump and fly!', '🌟'),
      {
        id: 'e3-1-4',
        kind: 'matching',
        prompt: '把季节和英文连起来！',
        speechText: 'Spring, Summer, Winter!',
        speechLang: 'en-US',
        pairs: [
          { left: 'Spring', right: '春天', rightEmoji: '🌸' },
          { left: 'Summer', right: '夏天', rightEmoji: '🍉' },
          { left: 'Winter', right: '冬天', rightEmoji: '⛄' },
        ],
        answer: 'matched',
        explanation: 'Spring 春、Summer 夏、Winter 冬，记得好牢！',
      },
      eChoice('e3-1-5', 'How many stars? Five stars! 这句话在问什么？', 'How many stars?', [
        { label: '有多少颗星星？', value: 'howmany' },
        { label: '星星是什么颜色？', value: 'color' },
        { label: '星星在哪里？', value: 'where' },
      ], 'howmany', 'How many...? 用来问“有多少个……？”', '⭐⭐⭐⭐⭐'),
    ],
  },

  // ==================== 四年级 ====================
  {
    id: 'english-g4-u1-l1',
    subject: 'english',
    grade: 4,
    unitNumber: 1,
    unitTitle: 'Unit 1: Time & Present Continuous',
    title: 'What Are You Doing?',
    emoji: '⏰',
    knowledge: {
      title: '现在进行时：be + 动词ing',
      emoji: '🎵',
      summary: '表示“正在做某事”，用 am / is / are 加上动词 -ing！例如：She is reading a book.（她正在看书）',
      tip: 'I 用 am，He/She/It 用 is，You/We/They 用 are！',
      speechText: 'Kirby is eating a cake. Princess Peach is reading a book.',
      speechLang: 'en-US',
    },
    questions: [
      eChoice('e4-1-1', 'Look! Kirby ___ eating a strawberry cake.', 'Look! Kirby is eating a strawberry cake.', [
        { label: 'am', value: 'am' },
        { label: 'is', value: 'is' },
        { label: 'are', value: 'are' },
      ], 'is', 'Kirby 是第三人称单数，所以用 is eating！', '🍰'),
      eChoice('e4-1-2', '“It is seven o’clock. Time for breakfast!” 现在是几点？', 'It is seven o clock.', [
        { label: '7点', emoji: '🕖', value: '7' },
        { label: '9点', emoji: '🕘', value: '9' },
        { label: '11点', emoji: '🕚', value: '11' },
      ], '7', 'Seven o’clock 就是 7 点整，该吃早餐啦！', '🥞'),
      eChoice('e4-1-3', '在商店问“这个多少钱？”，怎么说？', 'How much is this?', [
        { label: 'How much is this?', value: 'much' },
        { label: 'How old are you?', value: 'old' },
        { label: 'What is your name?', value: 'name' },
      ], 'much', 'How much is it? 是购物必备金句！', '🛍️'),
      eChoice('e4-1-4', 'They ___ singing a happy song now.', 'They are singing a happy song now.', [
        { label: 'am', value: 'am' },
        { label: 'is', value: 'is' },
        { label: 'are', value: 'are' },
      ], 'are', 'They 是复数“他们”，搭配 are singing！', '🎤🎶'),
      eChoice('e4-1-5', '在医院帮助病人的职业是？', 'A doctor helps sick people.', [
        { label: 'Doctor', emoji: '👩‍⚕️', value: 'Doctor' },
        { label: 'Farmer', emoji: '👩‍🌾', value: 'Farmer' },
        { label: 'Pilot', emoji: '👩‍✈️', value: 'Pilot' },
      ], 'Doctor', 'Doctor 是医生！', '🏥'),
    ],
  },

  // ==================== 五年级 ====================
  {
    id: 'english-g5-u1-l1',
    subject: 'english',
    grade: 5,
    unitNumber: 1,
    unitTitle: 'Unit 1: Plans, Travel & Daily Habits',
    title: 'Going to Dreamland!',
    emoji: '✈️',
    knowledge: {
      title: '一般将来时：be going to / will',
      emoji: '🚀',
      summary: '计划未来要做的事，用 “be going to + 动词原形” 或 “will + 动词原形”！',
      tip: '频率词大小排排坐：always(总是) > usually(通常) > sometimes(有时) > never(从不)！',
      speechText: 'I am going to visit the science museum tomorrow!',
      speechLang: 'en-US',
    },
    questions: [
      eChoice('e5-1-1', 'We ___ going to fly to the moon tomorrow!', 'We are going to fly to the moon tomorrow!', [
        { label: 'are', value: 'are' },
        { label: 'is', value: 'is' },
        { label: 'am', value: 'am' },
      ], 'are', 'We 搭配 are going to，表示“我们打算明天飞向月球”！', '🚀🌙'),
      eChoice('e5-1-2', '哪个单词表示“总是、一直”？', 'I always brush my teeth.', [
        { label: 'always', value: 'always' },
        { label: 'never', value: 'never' },
        { label: 'seldom', value: 'seldom' },
      ], 'always', 'always = 100% 总是！', '✨'),
      eChoice('e5-1-3', '“I go to school by subway.” 是乘什么去上学？', 'I go to school by subway.', [
        { label: '地铁', emoji: '🚇', value: 'subway' },
        { label: '自行车', emoji: '🚲', value: 'bike' },
        { label: '轮船', emoji: '🚢', value: 'ship' },
      ], 'subway', 'by subway 就是坐地铁！', '🚇'),
      eChoice('e5-1-4', 'She ___ reading English stories every night.', 'She likes reading English stories every night.', [
        { label: 'like', value: 'like' },
        { label: 'likes', value: 'likes' },
        { label: 'liking', value: 'liking' },
      ], 'likes', '一般现在时，主语是 She（第三人称单数），动词要加 s → likes！', '📖'),
      eChoice('e5-1-5', 'What will you do this weekend? — I will ___ a picture.', 'I will draw a picture.', [
        { label: 'draw', value: 'draw' },
        { label: 'drew', value: 'drew' },
        { label: 'drawing', value: 'drawing' },
      ], 'draw', 'will 后面永远跟动词原形 draw！', '🎨'),
    ],
  },

  // ==================== 六年级 ====================
  {
    id: 'english-g6-u1-l1',
    subject: 'english',
    grade: 6,
    unitNumber: 1,
    unitTitle: 'Unit 1: Past Tense & Comparatives',
    title: 'Yesterday’s Adventure & Bigger Stars',
    emoji: '👑',
    knowledge: {
      title: '一般过去时 & 形容词比较级',
      emoji: '🌟',
      summary: '说昨天(yesterday)发生的事用过去式：play→played, go→went, eat→ate！比较两者用 -er + than（taller than）。',
      tip: '不规则过去式要特别记住：go → went, see → saw, have → had！',
      speechText: 'Yesterday I went to the park. The elephant is bigger than the mouse.',
      speechLang: 'en-US',
    },
    questions: [
      eChoice('e6-1-1', 'Yesterday, Princess Peach ___ to the magic forest.', 'Yesterday, Princess Peach went to the magic forest.', [
        { label: 'go', value: 'go' },
        { label: 'went', value: 'went' },
        { label: 'goes', value: 'goes' },
      ], 'went', '看到 yesterday（昨天）要用过去式，go 的过去式是 went！', '🌲👑'),
      eChoice('e6-1-2', 'An elephant is much ___ than a rabbit.', 'An elephant is much bigger than a rabbit.', [
        { label: 'big', value: 'big' },
        { label: 'bigger', value: 'bigger' },
        { label: 'biggest', value: 'biggest' },
      ], 'bigger', '看到 than（比）用比较级，big 双写 g 加 er 变成 bigger！', '🐘 vs 🐰'),
      eChoice('e6-1-3', 'Did you ___ your homework last night?', 'Did you finish your homework last night?', [
        { label: 'finish', value: 'finish' },
        { label: 'finished', value: 'finished' },
        { label: 'finishing', value: 'finishing' },
      ], 'finish', '助动词 Did 就像照妖镜，后面的动词变回原形 finish！', '📝'),
      eChoice('e6-1-4', 'The blue whale is the ___ animal in the world.', 'The blue whale is the largest animal in the world.', [
        { label: 'large', value: 'large' },
        { label: 'larger', value: 'larger' },
        { label: 'largest', value: 'largest' },
      ], 'largest', '在全世界范围里比较（in the world），用最高级 the largest！', '🐋'),
      eChoice('e6-1-5', 'We should ___ trees to protect the Earth.', 'We should plant trees to protect the Earth.', [
        { label: 'plant', emoji: '🌳', value: 'plant' },
        { label: 'cut', emoji: '🪓', value: 'cut' },
        { label: 'burn', emoji: '🔥', value: 'burn' },
      ], 'plant', 'Plant trees 植树造林，保护我们美丽的地球家园！', '🌍💚'),
    ],
  },
];
