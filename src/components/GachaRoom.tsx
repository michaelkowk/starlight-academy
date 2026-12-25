import React, { useState } from 'react';
import { Sparkles, Volume2 } from 'lucide-react';
import type { PlayerProgress } from '../types/game';
import { RARITY_META, STICKERS, type StickerItem } from '../core/cosmetics';
import { GACHA_COST } from '../core/economy';
import { ConfettiBurst } from './ConfettiBurst';
import { BlueDiamond } from './StatIcons';
import { GameModal } from './GameModal';
import { playSfx, speakText } from '../lib/audio';

interface GachaRoomProps {
  progress: PlayerProgress;
  onPullGacha: () => { sticker: StickerItem; isNew: boolean; duplicateRefund: number } | null;
}

export const GachaRoom: React.FC<GachaRoomProps> = ({ progress, onPullGacha }) => {
  const [shaking, setShaking] = useState(false);
  const [reveal, setReveal] = useState<{ sticker: StickerItem; isNew: boolean; duplicateRefund: number } | null>(null);
  const [confettiKey, setConfettiKey] = useState(0);

  const ownedCount = Object.keys(progress.collectedStickers).length;

  const handlePull = () => {
    if (progress.gems < GACHA_COST || shaking) return;
    playSfx('gacha');
    setShaking(true);
    setTimeout(() => {
      const res = onPullGacha();
      setShaking(false);
      if (res) {
        setReveal(res);
        setConfettiKey((k) => k + 1);
        playSfx(res.sticker.rarity === 'legendary' || res.sticker.rarity === 'epic' ? 'complete' : 'chest');
        if (progress.autoReadTts) {
          speakText(`哇！扭到了${res.sticker.name}！${res.sticker.funFact}`, 'zh-CN');
        }
      }
    }, 850);
  };

  return (
    <div className="space-y-6">
      <ConfettiBurst triggerKey={confettiKey} intensity="epic" />

      {/* Magical Gacha Machine */}
      <div className="duo-card p-6 sm:p-8 bg-gradient-to-br from-[#f6f1eb] via-[#f5f2e8] to-[#f1eef4] text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#fbf9f4] border border-[var(--theme-border)] text-[var(--theme-primary-dark)] font-extrabold text-sm shadow-sm">
          <Sparkles className="w-4 h-4" />
          <span>梦幻星星扭蛋机 · 已收集 {ownedCount} / {STICKERS.length} 张贴纸</span>
        </div>

        <div className="flex flex-col items-center">
          <div
            className={`relative w-44 h-44 rounded-[2.5rem] bg-gradient-to-b from-[#efe0e5] via-[#fbf9f4] to-[#f3ead8] border-4 border-[#d6a9b8] shadow-md flex flex-col items-center justify-center ${
              shaking ? 'anim-gacha-wobble' : 'anim-float'
            }`}
          >
            <div className="text-6xl select-none">🔮</div>
            <div className="flex gap-1.5 mt-1 text-2xl">
              <span>🌟</span>
              <span>🦄</span>
              <span>👑</span>
            </div>
          </div>

          <p className="text-sm sm:text-base font-bold text-[var(--theme-ink-soft)] mt-4 max-w-md">
            每次闯关都能赚宝石！用宝石扭开闪亮星星盲盒，收集 16 张可爱贴纸和有趣小百科！
          </p>

          <button
            type="button"
            disabled={progress.gems < GACHA_COST || shaking}
            onClick={handlePull}
            className="duo-btn duo-btn-diamond mt-4 px-8 py-4 text-xl"
          >
            <BlueDiamond size={22} />
            <span>
              {shaking
                ? '扭蛋机转转转...'
                : progress.gems >= GACHA_COST
                ? `扭一次梦幻盲盒（${GACHA_COST} 蓝钻）`
                : `蓝钻还差 ${GACHA_COST - progress.gems} 颗，去闯关挣蓝钻吧！`}
            </span>
          </button>
        </div>
      </div>

      {/* Sticker Album Grid */}
      <div className="duo-card p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-[var(--theme-ink)]">📖 我的梦幻贴纸收集册</h2>
          <span className="text-xs font-bold text-pink-600">点击已收集的贴纸听小百科哦！</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {STICKERS.map((st) => {
            const count = progress.collectedStickers[st.id] ?? 0;
            const owned = count > 0;
            const meta = RARITY_META[st.rarity];
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  if (!owned) {
                    playSfx('tap');
                    return;
                  }
                  playSfx('pop', 2);
                  speakText(`${st.name}！${st.funFact}`, 'zh-CN');
                }}
                className={`rounded-2xl border-2 p-3.5 text-center transition-all flex flex-col items-center gap-1.5 ${
                  owned
                    ? 'bg-[#fbf9f4] border-[var(--theme-border)] hover:scale-[1.03] shadow-sm cursor-pointer'
                    : 'bg-[#f2eee7] border-dashed border-[#dcd5cb] opacity-65'
                }`}
              >
                <span
                  className="text-[10px] font-black px-2 py-0.5 rounded-full"
                  style={{ color: meta.color, background: meta.bg }}
                >
                  {meta.label}
                </span>
                <div className={`text-5xl my-1 ${owned ? '' : 'grayscale blur-[2px] opacity-40'}`}>
                  {owned ? st.emoji : '❓'}
                </div>
                <div className="text-sm font-extrabold text-[var(--theme-ink)]">
                  {owned ? st.name : '神秘未解锁'}
                </div>
                {owned && (
                  <div className="text-[11px] text-[var(--theme-ink-soft)] line-clamp-2">{st.funFact}</div>
                )}
                {count > 1 && (
                  <span className="text-[10px] font-bold text-amber-600">已收集 ×{count}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Reveal Modal */}
      <GameModal
        open={Boolean(reveal)}
        onClose={() => setReveal(null)}
        title={reveal?.isNew ? '🎉 恭喜获得全新贴纸！' : '✨ 扭到闪亮贴纸啦！'}
      >
        {reveal && (
          <div className="text-center space-y-4 py-2">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-black"
              style={{
                color: RARITY_META[reveal.sticker.rarity].color,
                background: RARITY_META[reveal.sticker.rarity].bg,
              }}
            >
              {RARITY_META[reveal.sticker.rarity].label}贴纸
            </span>
            <div className="text-8xl anim-float">{reveal.sticker.emoji}</div>
            <h2 className="text-2xl font-black text-[var(--theme-ink)]">{reveal.sticker.name}</h2>
            <p className="text-base font-bold text-[var(--theme-ink-soft)] bg-pink-50 rounded-2xl p-3.5">
              💡 {reveal.sticker.funFact}
            </p>
            {!reveal.isNew && (
              <div className="text-sm font-extrabold text-[#2d74a3] inline-flex items-center justify-center gap-1">
                <span>已有这张贴纸啦，返还 +{reveal.duplicateRefund}</span>
                <BlueDiamond size={15} />
                <span>闪亮蓝钻！</span>
              </div>
            )}
            <div className="flex gap-3">
              <button
                type="button"
                aria-label="朗读贴纸小百科"
                onClick={() => speakText(`${reveal.sticker.name}！${reveal.sticker.funFact}`, 'zh-CN')}
                className="duo-btn duo-btn-soft px-4 py-3"
              >
                <Volume2 className="w-5 h-5 text-pink-500" />
              </button>
              <button
                type="button"
                onClick={() => setReveal(null)}
                className="duo-btn duo-btn-primary flex-1 py-3.5 text-lg"
              >
                放进贴纸册 ✨
              </button>
            </div>
          </div>
        )}
      </GameModal>
    </div>
  );
};
