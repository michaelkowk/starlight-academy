import React, { useState } from 'react';
import { Check, Sparkles, Eye, RotateCcw, Camera } from 'lucide-react';
import type { HeroId, PlayerProgress } from '../types/game';
import {
  ACCESSORIES,
  COMPANIONS,
  HELD_ITEMS,
  RARITY_META,
  VEHICLES,
  type WardrobeCategory,
} from '../core/cosmetics';
import { HeroAvatar } from './HeroAvatar';
import { AccessoryPreviewSvg } from './art/AccessoryPreviewSvg';
import { PetSvg } from './art/PetSvg';
import { HeldToyPreview } from './art/HeldToySvg';
import { VehiclePreview } from './art/VehicleSvg';
import { BlueDiamond } from './StatIcons';
import { ConfettiBurst } from './ConfettiBurst';
import { playSfx, speakText } from '../lib/audio';

interface WardrobeShopProps {
  progress: PlayerProgress;
  onChangeHero: (h: HeroId) => void;
  onBuyOrEquip: (category: WardrobeCategory, id: string, cost: number) => boolean;
  onOpenStudio?: () => void;
}

export const WardrobeShop: React.FC<WardrobeShopProps> = ({
  progress,
  onChangeHero,
  onBuyOrEquip,
  onOpenStudio,
}) => {
  const [tab, setTab] = useState<'accessory' | 'held' | 'companion' | 'vehicle'>('accessory');
  const [tryOn, setTryOn] = useState<{
    accessory?: string;
    held?: string;
    companion?: string;
    vehicle?: string;
    label?: string;
  }>({});
  const [confettiKey, setConfettiKey] = useState(0);

  const isTryingOn = Boolean(tryOn.accessory || tryOn.held || tryOn.companion || tryOn.vehicle);

  const handleAction = (category: WardrobeCategory, id: string, cost: number, name: string) => {
    const owned = progress.ownedCosmetics.includes(id);
    const ok = onBuyOrEquip(category, id, cost);
    if (!ok) {
      playSfx('wrong');
      setTryOn((prev) => ({ ...prev, [category]: id, label: name }));
      speakText(`先在魔镜里试穿看看${name}吧！再多闯几关挣够 ${cost} 颗蓝钻石就能带回家啦！`, 'zh-CN');
      return;
    }
    setTryOn({});
    if (!owned) {
      playSfx('unlock');
      setConfettiKey((k) => k + 1);
      if (progress.autoReadTts) speakText(`太棒啦！解锁了${name}！`, 'zh-CN');
    } else {
      playSfx('star');
    }
  };

  const totalShopItems =
    ACCESSORIES.length + HELD_ITEMS.length + COMPANIONS.length + VEHICLES.length;
  const dressUpOwnedCount = [
    ...ACCESSORIES,
    ...HELD_ITEMS,
    ...COMPANIONS,
    ...VEHICLES,
  ].filter((item) => progress.ownedCosmetics.includes(item.id) || item.cost === 0).length;

  const tabs: { id: 'accessory' | 'held' | 'companion' | 'vehicle'; label: string; count: number }[] = [
    { id: 'accessory', label: '👗 服装头饰', count: ACCESSORIES.length },
    { id: 'held', label: '⚔️ 武器玩具', count: HELD_ITEMS.length },
    { id: 'companion', label: '🐾 萌宠同盟', count: COMPANIONS.length },
    { id: 'vehicle', label: '🚗 梦幻坐骑', count: VEHICLES.length },
  ];

  return (
    <div className="space-y-5">
      <ConfettiBurst triggerKey={confettiKey} intensity="epic" />

      {/* Live Enchanted Dress-Up Stage Mirror */}
      <div className="duo-card p-5 sm:p-6 bg-gradient-to-br from-[#f6f1eb] via-[#fbf9f4] to-[#eef5f9] flex flex-col md:flex-row items-center gap-6">
        <div className="relative p-5 rounded-[2rem] bg-[#fbf9f4] border-2 border-[var(--theme-border)] shadow-inner flex flex-col items-center justify-center min-w-[236px] min-h-[236px]">
          {isTryingOn && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-0.5 rounded-full bg-[#e8f3fa] border border-[#bdd8eb] text-[#2d74a3] text-xs font-black shadow-sm flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              <span>正在试穿：{tryOn.label}</span>
            </div>
          )}

          <HeroAvatar
            hero={progress.hero}
            mood="proud"
            accessoryId={tryOn.accessory ?? progress.equippedAccessory}
            heldId={tryOn.held ?? progress.equippedHeld}
            vehicleId={tryOn.vehicle ?? progress.equippedVehicle}
            companionId={tryOn.companion ?? progress.equippedCompanion}
            size={192}
          />

          {isTryingOn && (
            <button
              type="button"
              onClick={() => setTryOn({})}
              className="mt-2 text-xs font-bold text-[var(--theme-ink-soft)] underline inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> 恢复当前穿搭
            </button>
          )}
        </div>

        <div className="flex-1 text-center md:text-left space-y-3">
          <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-[#e8f3fa] border border-[#bdd8eb] text-[#2d74a3] text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>已收藏 {dressUpOwnedCount} / {totalShopItems} 件 · 现有</span>
            <span className="inline-flex items-center gap-1 font-black">
              <BlueDiamond size={14} /> {progress.gems}
            </span>
          </div>
          <h2 className="text-2xl font-black text-[var(--theme-ink)]">👗 公主与卡比梦幻装扮屋</h2>
          <p className="text-sm text-[var(--theme-ink-soft)]">
            收集卡比圣剑、魅塔骑士、帝帝帝大王、魔法洛亚、水晶南瓜马车与至尊花嫁礼服！点击「试穿」可在魔镜里叠加搭配 ✨
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                playSfx('star');
                onChangeHero('kirby');
              }}
              className={`duo-btn px-4 py-2.5 text-sm ${
                progress.hero === 'kirby' ? 'duo-btn-primary' : 'duo-btn-soft'
              }`}
            >
              <span>⭐</span>
              <span>扮演星之卡比</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playSfx('star');
                onChangeHero('peach');
              }}
              className={`duo-btn px-4 py-2.5 text-sm ${
                progress.hero === 'peach' ? 'duo-btn-gold' : 'duo-btn-soft'
              }`}
            >
              <span>👑</span>
              <span>扮演碧琪公主</span>
            </button>
            {onOpenStudio && (
              <button
                type="button"
                onClick={() => {
                  playSfx('star');
                  onOpenStudio();
                }}
                className="duo-btn duo-btn-diamond px-4 py-2.5 text-sm"
              >
                <Camera className="w-4 h-4" />
                <span>去形象馆拍照 ➜</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 4 Uniformly Centered Category Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              playSfx('tap');
              setTab(t.id);
            }}
            className={`duo-btn py-2.5 px-3 text-sm flex-col !gap-0.5 ${
              tab === t.id ? 'duo-btn-primary' : 'duo-btn-soft'
            }`}
          >
            <span>{t.label}</span>
            <span className={`text-[11px] font-bold ${tab === t.id ? 'text-white/90' : 'text-[var(--theme-ink-soft)]'}`}>
              共 {t.count} 款
            </span>
          </button>
        ))}
      </div>

      {/* 1) Outfits & Headwear Grid — ITEM ONLY (NO character head!), BIGGER previews */}
      {tab === 'accessory' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {ACCESSORIES.map((item) => {
            const owned = progress.ownedCosmetics.includes(item.id);
            const equipped = progress.equippedAccessory === item.id;
            const meta = RARITY_META[item.rarity];
            return (
              <div
                key={item.id}
                className={`duo-card p-4 flex flex-col items-center text-center gap-2 ${
                  equipped ? '!border-[var(--theme-primary)] ring-2 ring-[#e7d4db]' : ''
                }`}
              >
                <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full" style={{ color: meta.color, background: meta.bg }}>
                  {meta.label}
                </span>
                <div className="h-[126px] w-full flex items-center justify-center">
                  <AccessoryPreviewSvg id={item.id} size={114} />
                </div>
                <div className="font-extrabold text-base text-[var(--theme-ink)] leading-snug">{item.name}</div>
                <p className="text-xs text-[var(--theme-ink-soft)] line-clamp-2 flex-1">{item.desc}</p>
                <div className="flex items-center gap-2 w-full pt-1">
                  {!owned && (
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('tap');
                        setTryOn((prev) => ({ ...prev, accessory: item.id, label: item.name }));
                      }}
                      className="duo-btn duo-btn-soft !min-w-[54px] px-3 py-2.5 text-xs"
                    >
                      试穿
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleAction('accessory', item.id, item.cost, item.name)}
                    className={`duo-btn flex-1 py-2.5 text-sm tabular-nums ${
                      equipped ? 'duo-btn-mint' : owned ? 'duo-btn-soft' : 'duo-btn-diamond'
                    }`}
                  >
                    {equipped ? (
                      <>
                        <Check className="w-4 h-4" /> 已穿戴
                      </>
                    ) : owned ? (
                      '换上它'
                    ) : (
                      <>
                        <BlueDiamond size={15} />
                        <span>{item.cost}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 2) Kirby Weapons, Gestures & Toys Grid — BIGGER previews */}
      {tab === 'held' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {HELD_ITEMS.map((item) => {
            const owned = progress.ownedCosmetics.includes(item.id);
            const equipped = progress.equippedHeld === item.id;
            const meta = RARITY_META[item.rarity];
            return (
              <div
                key={item.id}
                className={`duo-card p-4 flex flex-col items-center text-center gap-2 ${
                  equipped ? '!border-[var(--theme-primary)] ring-2 ring-[#e7d4db]' : ''
                }`}
              >
                <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full" style={{ color: meta.color, background: meta.bg }}>
                  {meta.label}
                </span>
                <div className="h-[126px] w-full flex items-center justify-center">
                  <HeldToyPreview id={item.id} size={112} />
                </div>
                <div className="font-extrabold text-base text-[var(--theme-ink)] leading-snug">{item.name}</div>
                <p className="text-xs text-[var(--theme-ink-soft)] line-clamp-2 flex-1">{item.desc}</p>
                <div className="flex items-center gap-2 w-full pt-1">
                  {!owned && (
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('tap');
                        setTryOn((prev) => ({ ...prev, held: item.id, label: item.name }));
                      }}
                      className="duo-btn duo-btn-soft !min-w-[54px] px-3 py-2.5 text-xs"
                    >
                      试拿
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleAction('held', item.id, item.cost, item.name)}
                    className={`duo-btn flex-1 py-2.5 text-sm tabular-nums ${
                      equipped ? 'duo-btn-mint' : owned ? 'duo-btn-soft' : 'duo-btn-diamond'
                    }`}
                  >
                    {equipped ? (
                      <>
                        <Check className="w-4 h-4" /> 已装备
                      </>
                    ) : owned ? (
                      '拿上它'
                    ) : (
                      <>
                        <BlueDiamond size={15} />
                        <span>{item.cost}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 3) Pets & Kirby Star Allies Characters Grid — BIGGER previews */}
      {tab === 'companion' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {COMPANIONS.map((item) => {
            const owned = progress.ownedCosmetics.includes(item.id);
            const equipped = progress.equippedCompanion === item.id;
            const meta = RARITY_META[item.rarity];
            return (
              <div
                key={item.id}
                className={`duo-card p-4 flex flex-col items-center text-center gap-2 ${
                  equipped ? '!border-[var(--theme-primary)] ring-2 ring-[#e7d4db]' : ''
                }`}
              >
                <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full" style={{ color: meta.color, background: meta.bg }}>
                  {meta.label}
                </span>
                <div className="h-[126px] w-full flex items-center justify-center">
                  <PetSvg id={item.id} size={114} />
                </div>
                <div className="font-extrabold text-base text-[var(--theme-ink)] leading-snug">{item.name}</div>
                <p className="text-xs text-[var(--theme-ink-soft)] line-clamp-2 flex-1">{item.desc}</p>
                <div className="flex items-center gap-2 w-full pt-1">
                  {!owned && (
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('tap');
                        setTryOn((prev) => ({ ...prev, companion: item.id, label: item.name }));
                      }}
                      className="duo-btn duo-btn-soft !min-w-[54px] px-3 py-2.5 text-xs"
                    >
                      看看
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleAction('companion', item.id, item.cost, item.name)}
                    className={`duo-btn flex-1 py-2.5 text-sm tabular-nums ${
                      equipped ? 'duo-btn-mint' : owned ? 'duo-btn-soft' : 'duo-btn-diamond'
                    }`}
                  >
                    {equipped ? (
                      <>
                        <Check className="w-4 h-4" /> 同行中
                      </>
                    ) : owned ? (
                      '一起玩'
                    ) : (
                      <>
                        <BlueDiamond size={15} />
                        <span>{item.cost}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 4) Dreamy Vehicles & Mounts Grid — BIGGER previews */}
      {tab === 'vehicle' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {VEHICLES.map((item) => {
            const owned = progress.ownedCosmetics.includes(item.id);
            const equipped = progress.equippedVehicle === item.id;
            const meta = RARITY_META[item.rarity];
            return (
              <div
                key={item.id}
                className={`duo-card p-4 flex flex-col items-center text-center gap-2 ${
                  equipped ? '!border-[var(--theme-primary)] ring-2 ring-[#e7d4db]' : ''
                }`}
              >
                <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full" style={{ color: meta.color, background: meta.bg }}>
                  {meta.label}
                </span>
                <div className="h-[126px] w-full flex items-center justify-center">
                  <VehiclePreview id={item.id} size={118} />
                </div>
                <div className="font-extrabold text-base text-[var(--theme-ink)] leading-snug">{item.name}</div>
                <p className="text-xs text-[var(--theme-ink-soft)] line-clamp-2 flex-1">{item.desc}</p>
                <div className="flex items-center gap-2 w-full pt-1">
                  {!owned && (
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('tap');
                        setTryOn((prev) => ({ ...prev, vehicle: item.id, label: item.name }));
                      }}
                      className="duo-btn duo-btn-soft !min-w-[54px] px-3 py-2.5 text-xs"
                    >
                      试坐
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleAction('vehicle', item.id, item.cost, item.name)}
                    className={`duo-btn flex-1 py-2.5 text-sm tabular-nums ${
                      equipped ? 'duo-btn-mint' : owned ? 'duo-btn-soft' : 'duo-btn-diamond'
                    }`}
                  >
                    {equipped ? (
                      <>
                        <Check className="w-4 h-4" /> 驾驶中
                      </>
                    ) : owned ? (
                      '坐上去'
                    ) : (
                      <>
                        <BlueDiamond size={15} />
                        <span>{item.cost}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
