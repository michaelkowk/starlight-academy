export type CosmeticRarity = 'common' | 'rare' | 'epic' | 'legendary';

export type WardrobeCategory = 'accessory' | 'held' | 'companion' | 'vehicle' | 'scene' | 'theme';

export interface CosmeticBase {
  id: string;
  name: string;
  desc: string;
  emoji: string;
  cost: number;
  rarity: CosmeticRarity;
  starter?: boolean;
}

export type AccessoryItem = CosmeticBase;
export type HeldItem = CosmeticBase;
export type CompanionItem = CosmeticBase;
export type VehicleItem = CosmeticBase;
export type SceneItem = CosmeticBase;

export interface ThemeItem extends Omit<CosmeticBase, 'emoji'> {
  emoji?: string;
  colors: {
    primary: string;
    primaryDark: string;
    secondary: string;
    secondaryDark: string;
    accent: string;
    accentDark: string;
    bg: string;
    card: string;
    border: string;
    ink: string;
    inkSoft: string;
  };
}

export interface StickerItem {
  id: string;
  name: string;
  emoji: string;
  series: 'dreamland' | 'mushroom' | 'nature' | 'space';
  rarity: CosmeticRarity;
  funFact: string;
}

// ==================== 1. 精致服装与头饰 (16款 · 越精致华丽越贵) ====================
export const ACCESSORIES: AccessoryItem[] = [
  { id: 'acc_none', name: '经典可爱', desc: '软萌清爽的原版造型', emoji: '✨', cost: 0, rarity: 'common', starter: true },
  { id: 'acc_bow', name: '双层蕾丝草莓结', desc: '珍珠点缀的双层草莓蝴蝶结', emoji: '🎀', cost: 40, rarity: 'common' },
  { id: 'acc_bunny_ears', name: '毛绒垂耳兔发箍', desc: '镶嵌粉钻蝴蝶结的奶油兔耳朵', emoji: '🐰', cost: 65, rarity: 'common' },
  { id: 'acc_flowers', name: '森系樱花花仙环', desc: '樱花、小雏菊与翡翠藤蔓编织', emoji: '🌸', cost: 90, rarity: 'common' },
  { id: 'acc_beret', name: '法式草莓画家贝雷帽', desc: '缎带珍珠贝雷帽配立体小草莓', emoji: '🍓', cost: 120, rarity: 'rare' },
  { id: 'acc_glasses', name: '星光渐变太阳镜', desc: '镶金边星芒渐变魔法护目镜', emoji: '🕶️', cost: 145, rarity: 'rare' },
  { id: 'acc_chef', name: '皇家甜点师礼服', desc: '蓬蓬褶皱厨师帽 + 蕾丝草莓围裙', emoji: '👩‍🍳', cost: 180, rarity: 'rare' },
  { id: 'acc_sailor', name: '星海海军水手服', desc: '金锚水手帽 + 丝绒红结水手领', emoji: '⚓', cost: 210, rarity: 'rare' },
  { id: 'acc_crown', name: '蓝钻宝石女王冠', desc: '镂空雕花金冠镶嵌心形粉钻蓝宝', emoji: '👑', cost: 280, rarity: 'epic' },
  { id: 'acc_ballet', name: '星梦薄纱芭蕾蓬蓬裙', desc: '多层星粉薄纱裙 + 珍珠芭蕾发冠', emoji: '🩰', cost: 340, rarity: 'epic' },
  { id: 'acc_wizard', name: '月光星辰魔法斗篷', desc: '镶金星月尖帽 + 流星璀璨披风', emoji: '🧙‍♀️', cost: 400, rarity: 'epic' },
  { id: 'acc_fairy', name: '幻彩蝶翼花仙礼服', desc: '半透明流光蝴蝶羽翼 + 水晶花冠', emoji: '🧚‍♀️', cost: 480, rarity: 'epic' },
  { id: 'acc_mermaid', name: '珍珠人鱼公主礼服', desc: '幻彩贝壳发冠 + 珍珠鳞光礼裙', emoji: '🧜‍♀️', cost: 580, rarity: 'legendary' },
  { id: 'acc_angel', name: '圣光双翼天使套装', desc: '璀璨光环 + 双层柔光大天使羽翼', emoji: '👼', cost: 680, rarity: 'legendary' },
  { id: 'acc_unicorn', name: '虹光独角兽礼服', desc: '螺旋彩虹魔法角 + 梦幻星河披风', emoji: '🦄', cost: 780, rarity: 'legendary' },
  { id: 'acc_queen_gown', name: '至尊星梦花嫁礼服', desc: '最华丽的多层星光拖尾纱裙与钻石皇冠！', emoji: '💎', cost: 960, rarity: 'legendary' },
];

// ==================== 2. 魔法手势、卡比武器与精致玩具 (21款 · 越精致越贵) ====================
export const HELD_ITEMS: HeldItem[] = [
  { id: 'held_none', name: '空手欢呼', desc: '开开心心挥挥小手', emoji: '🙌', cost: 0, rarity: 'common', starter: true },
  { id: 'held_heart', name: '双星暖暖比心', desc: '捧起闪耀微光的立体水晶爱心', emoji: '💖', cost: 35, rarity: 'common' },
  { id: 'held_lollipop', name: '七彩糖霜棒棒糖', desc: '丝带蝴蝶结扎好的彩虹大糖果', emoji: '🍭', cost: 60, rarity: 'common' },
  { id: 'held_balloon', name: '马卡龙星云气球束', desc: '三只带闪粉高光的云朵爱心气球', emoji: '🎈', cost: 85, rarity: 'common' },
  { id: 'held_icecream', name: '三球樱桃华夫圣代', desc: '脆筒配奶油三球与马卡龙点缀', emoji: '🍨', cost: 120, rarity: 'rare' },
  { id: 'held_teddy', name: '皇冠蝴蝶结泰迪熊', desc: '软萌毛绒小熊玩偶，戴着小金冠', emoji: '🧸', cost: 150, rarity: 'rare' },
  { id: 'held_kirby_sword', name: '剑士卡比圣剑', desc: '卡比经典蓝色星柄骑士宝剑！', emoji: '⚔️', cost: 165, rarity: 'rare' },
  { id: 'held_bouquet', name: '法式玫瑰郁金香花束', desc: '蕾丝包装纸束起的皇家鲜花', emoji: '💐', cost: 190, rarity: 'rare' },
  { id: 'held_dedede_hammer', name: '帝帝帝星星大木锤', desc: '镶嵌金色五角星的强力卡比锤！', emoji: '🔨', cost: 220, rarity: 'rare' },
  { id: 'held_bubble', name: '梦幻星辰泡泡机', desc: '吹出五彩流光大泡泡的魔法棒', emoji: '🫧', cost: 240, rarity: 'epic' },
  { id: 'held_fire_rod', name: '卡比烈焰火球法杖', desc: '燃烧着温暖火焰宝石的火系武器！', emoji: '🔥', cost: 260, rarity: 'epic' },
  { id: 'held_ice_wand', name: '冰雪水晶雪花权杖', desc: '晶莹冰蓝六角雪花冻结魔法杖！', emoji: '❄️', cost: 290, rarity: 'epic' },
  { id: 'held_ukulele', name: '星光珍珠尤克里里', desc: '镶嵌星星音孔的童话小吉他', emoji: '🎸', cost: 300, rarity: 'epic' },
  { id: 'held_beam_wand', name: '光束卡比宝珠魔杖', desc: '星之卡比经典光束鞭激光魔杖！', emoji: '⚡', cost: 330, rarity: 'epic' },
  { id: 'held_parasol', name: '碧琪皇家蕾丝阳伞', desc: '公主专属花边珍珠阳伞，优雅满分！', emoji: '☂️', cost: 380, rarity: 'epic' },
  { id: 'held_friend_heart', name: '星之同盟·盟友爱心', desc: '丢出就能把小伙伴变成星之同盟！', emoji: '💗', cost: 420, rarity: 'epic' },
  { id: 'held_starrod', name: '梦之泉星辰魔杖', desc: '星之卡比传说级闪耀星辰法杖！', emoji: '🪄', cost: 480, rarity: 'legendary' },
  { id: 'held_butterfly_wand', name: '水晶蓝蝶女王权杖', desc: '挥动时洒满星屑的皇家蝶翼权杖', emoji: '🦋', cost: 620, rarity: 'legendary' },
  { id: 'held_galaxia', name: '魅塔骑士·加拉夏圣剑', desc: '传说中黄金翼护手锯齿神剑！', emoji: '🗡️', cost: 680, rarity: 'legendary' },
  { id: 'held_harp', name: '至尊星河魔法竖琴', desc: '拨动琴弦就会飘出金色音符与彩虹！', emoji: '🎵', cost: 760, rarity: 'legendary' },
  { id: 'held_ultra_sword', name: '究极星之同盟彩虹巨剑', desc: '卡比终极必杀技！七彩星辉超级大剑！', emoji: '🌈', cost: 880, rarity: 'legendary' },
];

// ==================== 3. 萌宠与《星之同盟》经典角色 (21款 · 越精致稀有越贵) ====================
export const COMPANIONS: CompanionItem[] = [
  { id: 'comp_star', name: '小星星精灵', desc: '带着腮红永远为你发光的小星星', emoji: '⭐', cost: 0, rarity: 'common', starter: true },
  { id: 'comp_waddle', name: '橘橘瓦豆鲁迪', desc: '卡比最忠实的暖橘色小跟班', emoji: '🟠', cost: 50, rarity: 'common' },
  { id: 'comp_toad', name: '蘑菇小管家', desc: '碧琪城堡里戴红帽的波点蘑菇', emoji: '🍄', cost: 70, rarity: 'common' },
  { id: 'comp_bunny', name: '珍珠垂耳云朵兔', desc: '戴蝴蝶结耳朵软软的奶油小兔', emoji: '🐰', cost: 110, rarity: 'rare' },
  { id: 'comp_kitty', name: '铃铛蓝眼布偶猫', desc: '蓬松奶糖毛色与蓝宝石大眼睛', emoji: '🐱', cost: 140, rarity: 'rare' },
  { id: 'comp_bandana_dee', name: '头巾瓦豆鲁迪（星之同盟）', desc: '戴蓝头巾拿长枪的勇敢同盟伙伴！', emoji: '🧣', cost: 155, rarity: 'rare' },
  { id: 'comp_shiba', name: '围巾微笑小柴犬', desc: '圆滚滚摇尾巴的暖萌柴犬宝宝', emoji: '🐶', cost: 175, rarity: 'rare' },
  { id: 'comp_chick', name: '金冠胖奶油小鸡', desc: '戴着迷你皇冠圆嘟嘟的绒毛鸡', emoji: '🐥', cost: 205, rarity: 'rare' },
  { id: 'comp_ribbon', name: '妖精莉宝（星之同盟）', desc: '戴红蝴蝶结会飞的粉色小妖精！', emoji: '🎀', cost: 250, rarity: 'epic' },
  { id: 'comp_butterfly', name: '幻彩蓝闪蝶仙子', desc: '带有星光鳞粉的大蓝闪蝶精灵', emoji: '🦋', cost: 270, rarity: 'epic' },
  { id: 'comp_fox', name: '樱花大耳小仙狐', desc: '蓬松大尾巴的童话粉色小狐狸', emoji: '🦊', cost: 320, rarity: 'epic' },
  { id: 'comp_dedede', name: '帝帝帝大王（星之同盟）', desc: '自称国王但其实超讲义气的企鹅王！', emoji: '👑', cost: 360, rarity: 'epic' },
  { id: 'comp_susie', name: '秘书苏姿（星之同盟）', desc: '粉发护目镜的聪明科技小精灵！', emoji: '🤖', cost: 390, rarity: 'epic' },
  { id: 'comp_dolphin', name: '水晶珍珠小海豚', desc: '顶着闪亮水泡泡的微笑海豚宝宝', emoji: '🐬', cost: 410, rarity: 'epic' },
  { id: 'comp_magolor', name: '魔法洛亚（星之同盟）', desc: '猫耳兜帽星空披风的神秘魔法师！', emoji: '🎩', cost: 450, rarity: 'epic' },
  { id: 'comp_marx', name: '魔噜酷（星之同盟）', desc: '戴彩色小丑帽爱恶作剧的星际同盟！', emoji: '🃏', cost: 500, rarity: 'legendary' },
  { id: 'comp_swan', name: '皇家金冠白天鹅', desc: '羽翼如雪戴着皇冠的优雅天鹅', emoji: '🦢', cost: 540, rarity: 'legendary' },
  { id: 'comp_metaknight', name: '魅塔骑士（星之同盟）', desc: '戴银色面具与披风翼的超酷骑士！', emoji: '⚔️', cost: 620, rarity: 'legendary' },
  { id: 'comp_unicorn', name: '彩虹独角兽宝宝', desc: '七彩鬃毛与闪亮金角的梦幻萌宠', emoji: '🦄', cost: 680, rarity: 'legendary' },
  { id: 'comp_francisca', name: '三魔官·冰霜弗兰（星之同盟）', desc: '冰晶贝雷帽与雪花法阵的优雅魔官！', emoji: '❄️', cost: 740, rarity: 'legendary' },
  { id: 'comp_pegasus', name: '至尊圣光星翼天马', desc: '传说中最华丽的带光环羽翼小天马！', emoji: '🌟', cost: 860, rarity: 'legendary' },
];

// ==================== 4. 梦幻坐骑与交通工具 (12款 · 越拉风豪华越贵) ====================
export const VEHICLES: VehicleItem[] = [
  { id: 'veh_none', name: '快乐漫步', desc: '轻轻松松蹦蹦跳跳向前走', emoji: '👣', cost: 0, rarity: 'common', starter: true },
  { id: 'veh_cloud', name: '棉花糖彩虹云', desc: '软绵绵会微笑的七彩小云朵', emoji: '☁️', cost: 85, rarity: 'common' },
  { id: 'veh_bike', name: '蕾丝花篮小单车', desc: '前筐插满鲜花的粉嫩童话单车', emoji: '🚲', cost: 140, rarity: 'rare' },
  { id: 'veh_moonboat', name: '星河弯月小帆船', desc: '挂满星星灯在银河航行的月亮船', emoji: '🌙', cost: 210, rarity: 'rare' },
  { id: 'veh_minecart', name: '方块世界钻石矿车', desc: '我的世界像素风镶钻石彩虹矿车！', emoji: '🧱', cost: 280, rarity: 'epic' },
  { id: 'veh_warpstar', name: '卡比黄金传送之星', desc: '闪耀尾迹、飞跃梦之泉的传说大星！', emoji: '🌟', cost: 340, rarity: 'epic' },
  { id: 'veh_kart', name: '碧琪皇家粉色卡丁车', desc: '马里奥风格皇冠尾翼梦幻赛车！', emoji: '🏎️', cost: 420, rarity: 'epic' },
  { id: 'veh_balloon', name: '马卡龙彩虹热气球', desc: '系着蝴蝶结的童话观光大热气球', emoji: '🎈', cost: 490, rarity: 'epic' },
  { id: 'veh_train', name: '草莓糖果蒸汽列车', desc: '冒着星星泡泡的公主专属小火车', emoji: '🚂', cost: 580, rarity: 'legendary' },
  { id: 'veh_rocket', name: '星梦草莓宇宙火箭', desc: '带观星舷窗的银河探险号大火箭', emoji: '🚀', cost: 690, rarity: 'legendary' },
  { id: 'veh_carriage', name: '至尊水晶南瓜马车', desc: '镂空金雕配蓝钻的灰姑娘皇家马车！', emoji: '🎃', cost: 840, rarity: 'legendary' },
  { id: 'veh_castle_ship', name: '传说浮空水晶城堡船', desc: '最顶级的浮空童话城堡飞艇，绝美无比！', emoji: '🏰', cost: 980, rarity: 'legendary' },
];

// ==================== 5. 形象馆拍照奇幻背景 (10款 · 含马里奥/我的世界等) ====================
export const SCENES: SceneItem[] = [
  { id: 'bg_dreamland', name: '星之卡比·梦之泉绿野', desc: '微笑大树、柔和彩虹与青青草地', emoji: '🌿', cost: 0, rarity: 'common', starter: true },
  { id: 'bg_mario_kingdom', name: '马里奥·蘑菇王国城堡', desc: '经典问号砖块、绿色水管与远方碧琪城堡！', emoji: '🍄', cost: 0, rarity: 'common', starter: true },
  { id: 'bg_minecraft', name: '我的世界·像素方块草地', desc: '方块太阳、方块云朵、像素树与粉色小羊！', emoji: '🧱', cost: 110, rarity: 'rare' },
  { id: 'bg_candy_castle', name: '草莓蛋糕甜品王国', desc: '奶油雪山、马卡龙拱门与巨型棒棒糖森林', emoji: '🍰', cost: 160, rarity: 'rare' },
  { id: 'bg_cherry_garden', name: '樱花漫舞童话花园', desc: '粉色樱花树、小木桥与飘落花瓣雨', emoji: '🌸', cost: 200, rarity: 'rare' },
  { id: 'bg_underwater', name: '珍珠美人鱼海底宫殿', desc: '珊瑚礁、海星贝壳与阳光折射泡泡海', emoji: '🐠', cost: 250, rarity: 'epic' },
  { id: 'bg_mario_rainbow', name: '马里奥·彩虹星光赛道', desc: '盘旋在璀璨星空中的七彩透明赛道！', emoji: '🌈', cost: 310, rarity: 'epic' },
  { id: 'bg_space_galaxy', name: '太阳系星河宇宙站', desc: '呼啦圈土星、星云与闪亮流星雨', emoji: '🪐', cost: 370, rarity: 'epic' },
  { id: 'bg_snow_palace', name: '冰雪极光水晶宫殿', desc: '温柔极光、梦幻冰晶城堡与漫天雪花', emoji: '❄️', cost: 450, rarity: 'legendary' },
  { id: 'bg_minecraft_castle', name: '我的世界·钻石梦幻城堡', desc: '方块水晶粉钻大城堡与像素晚霞！', emoji: '💎', cost: 560, rarity: 'legendary' },
];

// ==================== 6. 全站护眼配色主题（已移至「荣耀设置」中免费自由切换） ====================
export const UI_THEMES: ThemeItem[] = [
  {
    id: 'theme_kirby_pink',
    name: '柔光淡粉（护眼默认）',
    desc: '低饱和度暖纸底色 + 奶草莓淡粉，久看也不累眼',
    cost: 0,
    rarity: 'common',
    starter: true,
    colors: {
      primary: '#d88ca3',
      primaryDark: '#ba6f86',
      secondary: '#dfc07c',
      secondaryDark: '#c09c55',
      accent: '#7ab0c9',
      accentDark: '#578ea8',
      bg: '#f4f1e8',
      card: '#fbf9f4',
      border: '#e4d9cf',
      ink: '#433a42',
      inkSoft: '#756b73',
    },
  },
  {
    id: 'theme_mint_candy',
    name: '豆沙护眼绿',
    desc: '经典护眼柔和嫩绿，像在森林草地读书',
    cost: 0,
    rarity: 'common',
    starter: true,
    colors: {
      primary: '#6da884',
      primaryDark: '#528a68',
      secondary: '#d9b974',
      secondaryDark: '#b8964f',
      accent: '#d695a6',
      accentDark: '#b87688',
      bg: '#edf3ea',
      card: '#f8faf5',
      border: '#d3e0cf',
      ink: '#2f4036',
      inkSoft: '#617368',
    },
  },
  {
    id: 'theme_peach_royal',
    name: '暖杏羊皮纸',
    desc: '温暖绘本米黄色与柔杏花色，温柔防蓝光',
    cost: 0,
    rarity: 'common',
    starter: true,
    colors: {
      primary: '#d68c85',
      primaryDark: '#b86e67',
      secondary: '#d9b56c',
      secondaryDark: '#b69049',
      accent: '#82ab92',
      accentDark: '#628a72',
      bg: '#f6efe3',
      card: '#fdfaf3',
      border: '#e6d8c5',
      ink: '#473934',
      inkSoft: '#7d6c65',
    },
  },
  {
    id: 'theme_sky_cloud',
    name: '雾蓝云朵天',
    desc: '温柔莫兰迪雾蓝与暖云底色，安静清爽',
    cost: 0,
    rarity: 'common',
    starter: true,
    colors: {
      primary: '#6ea3be',
      primaryDark: '#5185a0',
      secondary: '#ddc07b',
      secondaryDark: '#bc9d58',
      accent: '#d495a8',
      accentDark: '#b6778a',
      bg: '#eef3f5',
      card: '#f9fbfb',
      border: '#d3dfe4',
      ink: '#2f3f4a',
      inkSoft: '#627380',
    },
  },
  {
    id: 'theme_lavender_magic',
    name: '暮色薰衣草',
    desc: '柔和灰调紫丁香，像睡前童话故事书',
    cost: 0,
    rarity: 'common',
    starter: true,
    colors: {
      primary: '#9e82ba',
      primaryDark: '#80649c',
      secondary: '#d9bc7a',
      secondaryDark: '#b89a57',
      accent: '#d492a6',
      accentDark: '#b57488',
      bg: '#f2eff6',
      card: '#faf8fc',
      border: '#ded6e6',
      ink: '#3c3247',
      inkSoft: '#6f647a',
    },
  },
];

export const STICKERS: StickerItem[] = [
  { id: 'st_warpstar', name: '传送之星', emoji: '🌟', series: 'dreamland', rarity: 'rare', funFact: '坐上它就能飞过整个梦幻星河！' },
  { id: 'st_maxim', name: '元气大番茄', emoji: '🍅', series: 'dreamland', rarity: 'common', funFact: '吃一口就能瞬间恢复满满能量！' },
  { id: 'st_cake', name: '草莓奶油蛋糕', emoji: '🍰', series: 'dreamland', rarity: 'common', funFact: '卡比最爱的下午茶点心！' },
  { id: 'st_parasol', name: '公主彩虹伞', emoji: '☂️', series: 'mushroom', rarity: 'rare', funFact: '撑开小伞就能在空中优雅飘浮！' },
  { id: 'st_crown', name: '碧琪皇冠', emoji: '👑', series: 'mushroom', rarity: 'epic', funFact: '闪耀着勇敢与智慧的公主皇冠！' },
  { id: 'st_mushroom', name: '超级蘑菇', emoji: '🍄', series: 'mushroom', rarity: 'common', funFact: '蘑菇王国的神奇能量果！' },
  { id: 'st_superstar', name: '无敌彩虹星', emoji: '🌠', series: 'mushroom', rarity: 'legendary', funFact: '传说中的七彩无敌星，答对连击就会亮起！' },
  { id: 'st_butterfly', name: '凤蝶宝宝', emoji: '🦋', series: 'nature', rarity: 'common', funFact: '它小时候是爱吃树叶的毛毛虫哦！' },
  { id: 'st_dolphin', name: '微笑海豚', emoji: '🐬', series: 'nature', rarity: 'rare', funFact: '海豚睡觉时只让一半大脑休息！' },
  { id: 'st_panda', name: '竹林小熊猫', emoji: '🐼', series: 'nature', rarity: 'rare', funFact: '大熊猫每天要花十几个小时吃竹子！' },
  { id: 'st_sunflower', name: '微笑向日葵', emoji: '🌻', series: 'nature', rarity: 'common', funFact: '小向日葵会跟着太阳公公慢慢转头！' },
  { id: 'st_rainbow', name: '七色彩虹桥', emoji: '🌈', series: 'nature', rarity: 'epic', funFact: '阳光穿过小水滴就会变出七种颜色！' },
  { id: 'st_rocket', name: '糖果号火箭', emoji: '🚀', series: 'space', rarity: 'rare', funFact: '乘着火箭去拜访太阳系八大行星！' },
  { id: 'st_saturn', name: '呼啦圈土星', emoji: '🪐', series: 'space', rarity: 'epic', funFact: '土星漂亮的环其实是无数冰块和小石头！' },
  { id: 'st_unicorn', name: '星梦独角兽', emoji: '🦄', series: 'space', rarity: 'legendary', funFact: '最珍稀的贴纸！只有爱学习的宝贝才能遇见它！' },
  { id: 'st_fairy', name: '魔法小仙女', emoji: '🧚‍♀️', series: 'dreamland', rarity: 'epic', funFact: '挥挥魔法棒，所有难题都变简单！' },
];

export const RARITY_META: Record<CosmeticRarity, { label: string; color: string; bg: string }> = {
  common: { label: '可爱', color: '#696863', bg: '#efede7' },
  rare: { label: '闪亮', color: '#4c7e99', bg: '#e5eff4' },
  epic: { label: '梦幻', color: '#83639e', bg: '#efeaf4' },
  legendary: { label: '至尊传说', color: '#a87828', bg: '#f6edd9' },
};

export function rollGachaSticker(owned: Record<string, number>): {
  sticker: StickerItem;
  isNew: boolean;
  duplicateRefund: number;
} {
  const r = Math.random();
  let pool: StickerItem[];
  if (r < 0.08) {
    pool = STICKERS.filter((s) => s.rarity === 'legendary');
  } else if (r < 0.28) {
    pool = STICKERS.filter((s) => s.rarity === 'epic');
  } else if (r < 0.62) {
    pool = STICKERS.filter((s) => s.rarity === 'rare');
  } else {
    pool = STICKERS.filter((s) => s.rarity === 'common');
  }
  const unowned = pool.filter((s) => !owned[s.id]);
  const pickFrom = unowned.length > 0 && Math.random() < 0.78 ? unowned : pool;
  const sticker = pickFrom[Math.floor(Math.random() * pickFrom.length)];
  const isNew = !owned[sticker.id];
  return {
    sticker,
    isNew,
    duplicateRefund: isNew ? 0 : 15,
  };
}
