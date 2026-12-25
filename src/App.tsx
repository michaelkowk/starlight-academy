import React, { useState } from 'react';
import {
  Map as MapIcon,
  RotateCcw,
  Gift,
  Shirt,
  Trophy,
  Volume2,
  VolumeX,
  Eye,
  Camera,
  Users,
} from 'lucide-react';
import { BlueDiamond, GoldLightning, RedFlame } from './components/StatIcons';
import { AccountSwitcherModal } from './components/AccountSwitcherModal';
import type { Lesson } from './types/game';
import { useGameStore } from './store/useGameStore';
import { Onboarding } from './components/Onboarding';
import { AdventureMap } from './components/AdventureMap';
import { LessonRunner } from './components/LessonRunner';
import { ReviewCenter } from './components/ReviewCenter';
import { GachaRoom } from './components/GachaRoom';
import { WardrobeShop } from './components/WardrobeShop';
import { HeroStudio } from './components/HeroStudio';
import { ProfileAndQuests } from './components/ProfileAndQuests';
import { HeroAvatar } from './components/HeroAvatar';
import { getDueMistakes } from './core/srs';
import { GACHA_COST } from './core/economy';
import { playSfx, speakText } from './lib/audio';

type TabId = 'map' | 'studio' | 'wardrobe' | 'gacha' | 'review' | 'profile';

export default function App() {
  const {
    progress,
    accounts,
    activeAccountId,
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
  } = useGameStore();

  const [activeTab, setActiveTab] = useState<TabId>('map');
  const [activeLesson, setActiveLesson] = useState<{ lesson: Lesson; isReview: boolean } | null>(null);
  const [accountModalOpen, setAccountModalOpen] = useState(false);

  const switchTab = (next: TabId) => {
    playSfx('tap');
    setActiveTab(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  if (!progress.onboarded) {
    return (
      <>
        <Onboarding
          initialName={progress.playerName}
          hasOtherAccounts={accounts.length > 1}
          onOpenAccountSwitcher={() => setAccountModalOpen(true)}
          onComplete={completeOnboarding}
        />
        <AccountSwitcherModal
          open={accountModalOpen}
          onClose={() => setAccountModalOpen(false)}
          accounts={accounts}
          activeAccountId={activeAccountId}
          onSwitch={switchAccount}
          onCreate={(name) => createAccount(name, true)}
          onDelete={deleteAccount}
        />
      </>
    );
  }

  // Fullscreen immersive quiz arena (iPad landscape two-column optimized!)
  if (activeLesson) {
    return (
      <LessonRunner
        lesson={activeLesson.lesson}
        progress={progress}
        isReviewMode={activeLesson.isReview}
        onExit={() => setActiveLesson(null)}
        onFinishLesson={(res) => {
          if (activeLesson.isReview) {
            const rev = recordMistakeReviewResult(res.reviewResults);
            return {
              stars: 3,
              xp: rev.xpGain,
              gems: rev.gemGain,
            };
          }
          return recordLessonResult({
            lessonId: activeLesson.lesson.id,
            lessonTitle: activeLesson.lesson.title,
            subject: activeLesson.lesson.subject,
            grade: activeLesson.lesson.grade,
            correctFirstTry: res.correctFirstTry,
            totalCount: res.totalCount,
            maxCombo: res.maxCombo,
            isBoss: activeLesson.lesson.isBoss,
            wrongQuestions: res.wrongQuestions,
          });
        }}
      />
    );
  }

  const dueCount = getDueMistakes(progress.mistakes).length;
  const canPullGacha = progress.gems >= GACHA_COST;

  const navItems: { id: TabId; label: string; icon: React.ReactNode; badge?: number | string }[] = [
    { id: 'map', label: '闯关地图', icon: <MapIcon className="w-5 h-5" /> },
    {
      id: 'studio',
      label: '形象拍照',
      icon: <Camera className="w-5 h-5" />,
      badge: progress.photoAlbum.length > 0 ? progress.photoAlbum.length : undefined,
    },
    { id: 'wardrobe', label: '梦幻衣橱', icon: <Shirt className="w-5 h-5" /> },
    { id: 'gacha', label: '盲盒贴纸', icon: <Gift className="w-5 h-5" />, badge: canPullGacha ? '!' : undefined },
    { id: 'review', label: '魔法复习', icon: <RotateCcw className="w-5 h-5" />, badge: dueCount > 0 ? dueCount : undefined },
    { id: 'profile', label: '荣耀设置', icon: <Trophy className="w-5 h-5" /> },
  ];

  const handleQuickSwapHero = () => {
    const next = progress.hero === 'kirby' ? 'peach' : 'kirby';
    setHero(next);
    playSfx('star');
    if (progress.autoReadTts) {
      speakText(next === 'kirby' ? '星之卡比来啦！Poyo！' : '碧琪公主登场啦！', 'zh-CN');
    }
  };

  return (
    <div className="min-h-dvh dreamy-bg flex flex-col md:flex-row">
      {/* iPad Landscape & Desktop Ergonomic Touch Left Rail */}
      <aside
        aria-label="侧边主导航"
        className="hidden md:flex flex-col justify-between w-24 xl:w-52 shrink-0 sticky top-0 h-dvh bg-[#fbf9f4]/95 border-r-2 border-[var(--theme-border)] p-2.5 xl:p-4 z-30"
        style={{ paddingLeft: 'max(0.65rem, env(safe-area-inset-left, 0px))' }}
      >
        <div className="space-y-4">
          {/* Quick Hero Switcher */}
          <button
            type="button"
            onClick={handleQuickSwapHero}
            title="点我快速切换星之卡比 / 碧琪公主"
            className="w-full flex flex-col xl:flex-row items-center gap-2 rounded-2xl p-2 hover:bg-[#f2ece4] transition cursor-pointer text-center xl:text-left"
          >
            <HeroAvatar
              hero={progress.hero}
              mood="happy"
              accessoryId={progress.equippedAccessory}
              heldId={progress.equippedHeld}
              size={50}
              floating={false}
            />
            <div className="min-w-0">
              <div className="text-xs xl:text-sm font-black text-[var(--theme-ink)] leading-tight truncate">
                {progress.playerName}
              </div>
              <div className="hidden xl:block text-[11px] font-bold text-[var(--theme-primary-dark)]">
                点头像换主角 ✨
              </div>
            </div>
          </button>

          {/* Giant Touch-Friendly Nav Tiles for iPad Landscape — uniform alignment */}
          <nav className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  className={`relative w-full h-14 xl:h-12 flex flex-col xl:flex-row items-center justify-center xl:justify-start gap-1 xl:gap-3 px-2 xl:px-3.5 rounded-2xl font-extrabold text-[11px] xl:text-sm leading-none transition cursor-pointer ${
                    active
                      ? 'bg-[var(--theme-primary)] text-[#fffdf9] shadow-sm'
                      : 'text-[var(--theme-ink-soft)] hover:bg-[#f2ece4]'
                  }`}
                >
                  <span className="w-6 h-6 flex items-center justify-center shrink-0">{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="xl:ml-auto absolute top-1.5 right-1.5 xl:static min-w-[20px] h-5 px-1.5 inline-flex items-center justify-center text-[10px] font-black rounded-full bg-[#e5c97b] text-[#523d10]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom quick eye-shield & sound controls on left rail */}
        <div className="flex flex-col xl:flex-row items-center justify-center gap-2 pt-2 border-t border-[var(--theme-border)]">
          <button
            type="button"
            onClick={() => {
              playSfx('tap');
              updateSettings({ eyeShieldMode: !progress.eyeShieldMode });
            }}
            aria-label={progress.eyeShieldMode ? '关闭暖光护眼滤镜' : '开启暖光护眼滤镜'}
            title={progress.eyeShieldMode ? '暖光护眼已开启' : '开启暖光护眼'}
            className={`w-full xl:flex-1 py-2 px-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 cursor-pointer ${
              progress.eyeShieldMode
                ? 'bg-[#e9f2e8] border-[#c5dcc3] text-[#4c7d57]'
                : 'bg-[#f4f1ea] border-[#e0d8ce] text-[#78706a]'
            }`}
          >
            <Eye className="w-4 h-4 shrink-0" />
            <span className="hidden xl:inline">护眼</span>
          </button>
          <button
            type="button"
            onClick={() => updateSettings({ soundMuted: !progress.soundMuted })}
            aria-label={progress.soundMuted ? '开启声音' : '静音'}
            className="w-full xl:w-auto p-2 rounded-xl bg-[#f4f1ea] border border-[#e0d8ce] text-[#6d6560] hover:bg-[#ebe6dc] flex items-center justify-center cursor-pointer"
          >
            {progress.soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[var(--theme-primary-dark)]" />}
          </button>
        </div>
      </aside>

      {/* Right Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Compact Sticky Top Economy Bar */}
        <header className="sticky top-0 z-20 bg-[#fbf9f4]/92 backdrop-blur-md border-b-2 border-[var(--theme-border)]">
          <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2">
            {/* Mobile Brand + Quick Hero Switcher */}
            <button
              type="button"
              onClick={handleQuickSwapHero}
              title="点我快速切换星之卡比 / 碧琪公主"
              className="flex md:hidden items-center gap-2 rounded-2xl px-1.5 py-1 hover:bg-[#f2ece4] transition cursor-pointer text-left"
            >
              <HeroAvatar
                hero={progress.hero}
                mood="happy"
                accessoryId={progress.equippedAccessory}
                heldId={progress.equippedHeld}
                size={44}
                floating={false}
              />
              <div>
                <div className="text-sm font-black text-[var(--theme-ink)] leading-tight">星梦学园</div>
                <div className="text-[10px] font-bold text-[var(--theme-primary-dark)]">{progress.playerName} ✨</div>
              </div>
            </button>

            <div className="hidden md:flex items-center gap-2">
              <span className="text-base font-black text-[var(--theme-ink)]">✨ 星梦公主与卡比学园</span>
              <button
                type="button"
                onClick={() => {
                  playSfx('tap');
                  setAccountModalOpen(true);
                }}
                className="h-8 !min-h-[32px] inline-flex items-center justify-center gap-1.5 px-3 rounded-full bg-[#f4efe7] border border-[var(--theme-border)] text-xs font-extrabold text-[var(--theme-ink)] hover:bg-[#ebe4d9] transition cursor-pointer"
              >
                <Users className="w-3.5 h-3.5 text-[var(--theme-primary-dark)]" />
                <span>当前：{progress.playerName}（切账号）</span>
              </button>
            </div>

            {/* Unified Economy & Streak Stats: Red Flame, Gold Lightning, Blue Diamond */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div
                title="连续学习天数"
                className="h-9 inline-flex items-center justify-center gap-1.5 px-3 rounded-full bg-[#faebeb] border border-[#ecc5c5] text-[#b84444] font-black text-xs sm:text-sm tabular-nums"
              >
                <RedFlame size={16} />
                <span>{progress.streak} 天</span>
              </div>
              <div
                title="闪亮经验值"
                className="hidden sm:inline-flex h-9 items-center justify-center gap-1.5 px-3 rounded-full bg-[#faf3df] border border-[#e8d6a4] text-[#9b7518] font-black text-xs sm:text-sm tabular-nums"
              >
                <GoldLightning size={16} />
                <span>{progress.xp} XP</span>
              </div>
              <button
                type="button"
                onClick={() => switchTab('wardrobe')}
                title="闪亮蓝钻石（点我去梦幻衣橱买装扮与卡比武器）"
                className="h-9 !min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 rounded-full bg-[#e8f3fa] border border-[#bdd8eb] text-[#2d74a3] font-black text-xs sm:text-sm tabular-nums cursor-pointer hover:bg-[#dcecf7] transition"
              >
                <BlueDiamond size={17} />
                <span>{progress.gems} 钻石</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playSfx('tap');
                  updateSettings({ eyeShieldMode: !progress.eyeShieldMode });
                }}
                aria-label={progress.eyeShieldMode ? '关闭暖光护眼滤镜' : '开启暖光护眼滤镜'}
                className={`md:hidden w-9 h-9 !min-w-[36px] !min-h-[36px] inline-flex items-center justify-center rounded-full border cursor-pointer ${
                  progress.eyeShieldMode
                    ? 'bg-[#e9f2e8] border-[#c5dcc3] text-[#4c7d57]'
                    : 'bg-[#f4f1ea] border-[#e0d8ce] text-[#78706a]'
                }`}
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => updateSettings({ soundMuted: !progress.soundMuted })}
                aria-label={progress.soundMuted ? '开启声音' : '静音'}
                className="md:hidden w-9 h-9 !min-w-[36px] !min-h-[36px] inline-flex items-center justify-center rounded-full bg-[#f4f1ea] border border-[#e0d8ce] text-[#6d6560] cursor-pointer"
              >
                {progress.soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[var(--theme-primary-dark)]" />}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-5 py-4 sm:py-5 pb-24 md:pb-8">
          {activeTab === 'map' && (
            <AdventureMap
              progress={progress}
              onSelectSubject={setSelectedSubject}
              onSelectGrade={setSelectedGrade}
              onStartLesson={(lesson) => setActiveLesson({ lesson, isReview: false })}
              onClaimChest={claimChest}
              onClaimDailyQuest={claimDailyQuest}
              onClaimDailyLogin={claimDailyLogin}
            />
          )}
          {activeTab === 'studio' && (
            <HeroStudio
              progress={progress}
              onChangeHero={setHero}
              onBuyOrEquip={buyOrEquipCosmetic}
              onSetStudioProps={setStudioProps}
              onAddAlbumPhoto={addAlbumPhoto}
              onDeleteAlbumPhoto={deleteAlbumPhoto}
            />
          )}
          {activeTab === 'wardrobe' && (
            <WardrobeShop
              progress={progress}
              onChangeHero={setHero}
              onBuyOrEquip={buyOrEquipCosmetic}
              onOpenStudio={() => setActiveTab('studio')}
            />
          )}
          {activeTab === 'gacha' && <GachaRoom progress={progress} onPullGacha={pullGacha} />}
          {activeTab === 'review' && (
            <ReviewCenter
              progress={progress}
              onStartReviewSession={(syntheticLesson) => setActiveLesson({ lesson: syntheticLesson, isReview: true })}
            />
          )}
          {activeTab === 'profile' && (
            <ProfileAndQuests
              progress={progress}
              accountCount={accounts.length}
              onOpenAccounts={() => setAccountModalOpen(true)}
              onUpdateSettings={updateSettings}
              onSelectTheme={(themeId) => buyOrEquipCosmetic('theme', themeId, 0)}
              onResetProgress={resetProgress}
            />
          )}
        </main>
      </div>

      <AccountSwitcherModal
        open={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        accounts={accounts}
        activeAccountId={activeAccountId}
        onSwitch={(id) => {
          switchAccount(id);
          setActiveTab('map');
        }}
        onCreate={(name) => {
          createAccount(name, true);
          setActiveTab('map');
        }}
        onDelete={deleteAccount}
      />

      {/* Portrait Mobile Bottom Navigation Bar */}
      <nav
        aria-label="底部导航"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#fbf9f4]/95 backdrop-blur-md border-t-2 border-[var(--theme-border)] px-1 pt-1.5"
        style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom, 0px))' }}
      >
        <div className="grid grid-cols-6 gap-0.5">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playSfx('tap');
                  setActiveTab(item.id);
                }}
                className={`relative flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-extrabold transition ${
                  active ? 'bg-[#efe6e3] text-[var(--theme-primary-dark)]' : 'text-[var(--theme-ink-soft)]'
                }`}
              >
                {item.icon}
                <span className="mt-0.5 truncate max-w-full">{item.label}</span>
                {item.badge !== undefined && (
                  <span className="absolute top-0.5 right-1 px-1 text-[9px] font-black rounded-full bg-[#e5c97b] text-[#523d10]">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
