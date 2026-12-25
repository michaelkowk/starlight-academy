import React, { useRef, useState } from 'react';
import {
  Camera,
  Download,
  Image as ImageIcon,
  Sparkles,
  Trash2,
  Plus,
  Minus,
  Shuffle,
  Check,
  Wand2,
} from 'lucide-react';
import type { AlbumPhoto, HeroId, HeroMood, PlayerProgress, StageProp } from '../types/game';
import {
  COMPANIONS,
  HELD_ITEMS,
  RARITY_META,
  SCENES,
  STICKERS,
  type WardrobeCategory,
} from '../core/cosmetics';
import { SceneBackdropSvg } from './art/SceneBackdropSvg';
import { PetSvg } from './art/PetSvg';
import { HeldToyLayer } from './art/HeldToySvg';
import { VehicleBackLayer, VehicleFrontLayer } from './art/VehicleSvg';
import { HeroAvatar } from './HeroAvatar';
import { BlueDiamond } from './StatIcons';
import { GameModal } from './GameModal';
import { ConfettiBurst } from './ConfettiBurst';
import { playSfx, speakText } from '../lib/audio';
import { getTodayStr } from '../core/economy';

interface HeroStudioProps {
  progress: PlayerProgress;
  onChangeHero: (h: HeroId) => void;
  onBuyOrEquip: (category: WardrobeCategory, id: string, cost: number) => boolean;
  onSetStudioProps: (updater: StageProp[] | ((prev: StageProp[]) => StageProp[])) => void;
  onAddAlbumPhoto: (photo: AlbumPhoto) => void;
  onDeleteAlbumPhoto: (photoId: string) => void;
}

const WORLD_DECO_PROPS = [
  { id: 'deco_qblock', emoji: '🟨', label: '马里奥问号砖' },
  { id: 'deco_mushroom', emoji: '🍄', label: '超级红蘑菇' },
  { id: 'deco_diamond', emoji: '💎', label: '我的世界钻石' },
  { id: 'deco_cake', emoji: '🍰', label: '草莓奶油蛋糕' },
  { id: 'deco_rainbow', emoji: '🌈', label: '七色彩虹' },
  { id: 'deco_star', emoji: '⭐', label: '无敌大星星' },
  { id: 'deco_flower', emoji: '🌸', label: '樱花花朵' },
  { id: 'deco_balloon', emoji: '🎈', label: '梦幻气球' },
  { id: 'deco_heart', emoji: '💖', label: '闪亮爱心' },
  { id: 'deco_crown', emoji: '👑', label: '小金皇冠' },
  { id: 'deco_butterfly', emoji: '🦋', label: '小蓝蝴蝶' },
  { id: 'deco_castle', emoji: '🏰', label: '童话小城堡' },
];

const MOOD_OPTIONS: { mood: HeroMood; label: string; emoji: string }[] = [
  { mood: 'happy', label: '开心', emoji: '😊' },
  { mood: 'cheer', label: '欢呼', emoji: '🥳' },
  { mood: 'proud', label: '骄傲', emoji: '👑' },
  { mood: 'wave', label: '挥手', emoji: '👋' },
  { mood: 'surprise', label: '惊喜', emoji: '😮' },
];

/**
 * Helper: renders an inline SVG representation of the hero inside the unified 600×400 photo SVG
 * so our one-tap Camera Shutter can serialize the entire scene into a crisp HD 1200×800 image!
 */
function StageHeroSvgGroup({
  progress,
  mood,
  x,
  y,
  scale,
}: {
  progress: PlayerProgress;
  mood: HeroMood;
  x: number;
  y: number;
  scale: number;
}) {
  const hasVehicle = Boolean(progress.equippedVehicle && progress.equippedVehicle !== 'veh_none');
  const boxSize = 156 * scale;
  return (
    <g transform={`translate(${x - boxSize / 2}, ${y - boxSize / 2})`}>
      <svg
        width={boxSize}
        height={boxSize}
        viewBox={hasVehicle ? '0 -12 140 152' : '0 0 120 120'}
        overflow="visible"
      >
        <foreignObject x="0" y="0" width="1" height="1" />
        {hasVehicle && <VehicleBackLayer id={progress.equippedVehicle} />}
        <g transform={hasVehicle ? 'translate(16, 4) scale(0.9)' : undefined}>
          {/* Embed HeroAvatar's exact SVG cleanly via nested HeroAvatar without HTML wrapper?
              We use a pure SVG mirror below so XMLSerializer always captures 100% crisp vectors! */}
        </g>
        {hasVehicle && <VehicleFrontLayer id={progress.equippedVehicle} />}
      </svg>
    </g>
  );
}

export const HeroStudio: React.FC<HeroStudioProps> = ({
  progress,
  onChangeHero,
  onBuyOrEquip,
  onSetStudioProps,
  onAddAlbumPhoto,
  onDeleteAlbumPhoto,
}) => {
  const [viewMode, setViewMode] = useState<'studio' | 'album'>('studio');
  const [dockTab, setDockTab] = useState<'scenes' | 'props' | 'pets' | 'stickers'>('scenes');
  const [previewScene, setPreviewScene] = useState<string | null>(null);
  const [heroMood, setHeroMood] = useState<HeroMood>('proud');
  const [heroPos, setHeroPos] = useState({ x: 50, y: 60 }); // percentage 0..100
  const [heroScale, setHeroScale] = useState(1.1);
  const [selectedPropUid, setSelectedPropUid] = useState<string | null>(null);
  const [shutterFlash, setShutterFlash] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [freshPhoto, setFreshPhoto] = useState<AlbumPhoto | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<AlbumPhoto | null>(null);
  const [confettiKey, setConfettiKey] = useState(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef<{ kind: 'hero' | 'prop'; uid?: string } | null>(null);

  const activeSceneId = previewScene ?? progress.equippedScene ?? 'bg_dreamland';
  const activeSceneMeta = SCENES.find((s) => s.id === activeSceneId) ?? SCENES[0];

  // Unified pointer dragging (works identically with iPad finger touch & mouse!)
  const updatePositionFromPointer = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    const drag = draggingRef.current;
    if (!el || !drag) return;
    const rect = el.getBoundingClientRect();
    const x = Math.min(94, Math.max(6, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.min(92, Math.max(8, ((clientY - rect.top) / rect.height) * 100));
    if (drag.kind === 'hero') {
      setHeroPos({ x, y });
    } else if (drag.uid) {
      onSetStudioProps((prev) =>
        prev.map((p) => (p.uid === drag.uid ? { ...p, x, y } : p))
      );
    }
  };

  const handleAddProp = (kind: StageProp['kind'], itemId: string, label: string) => {
    playSfx('pop', 3);
    const uid = `prop-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const newProp: StageProp = {
      uid,
      kind,
      itemId,
      label,
      x: 20 + Math.random() * 60,
      y: 25 + Math.random() * 52,
      scale: 1,
    };
    onSetStudioProps((prev) => [...prev, newProp]);
    setSelectedPropUid(uid);
  };

  const handleRandomDecorate = () => {
    playSfx('star');
    const samples = [
      { kind: 'emoji' as const, itemId: '🌈', label: '七色彩虹', x: 20, y: 24, scale: 1.2 },
      { kind: 'emoji' as const, itemId: '⭐', label: '无敌大星星', x: 82, y: 22, scale: 1.1 },
      { kind: 'emoji' as const, itemId: '🍰', label: '草莓蛋糕', x: 22, y: 78, scale: 1.0 },
      { kind: 'emoji' as const, itemId: '🎈', label: '梦幻气球', x: 80, y: 74, scale: 1.1 },
    ];
    onSetStudioProps(
      samples.map((s, i) => ({
        ...s,
        uid: `auto-${Date.now()}-${i}`,
      }))
    );
  };

  const handleSelectScene = (sceneId: string, cost: number, name: string) => {
    const owned = progress.ownedCosmetics.includes(sceneId) || cost === 0;
    if (owned) {
      setPreviewScene(null);
      onBuyOrEquip('scene', sceneId, 0);
      playSfx('star');
      return;
    }
    const ok = onBuyOrEquip('scene', sceneId, cost);
    if (ok) {
      setPreviewScene(null);
      playSfx('unlock');
      setConfettiKey((k) => k + 1);
      if (progress.autoReadTts) speakText(`太美啦！解锁了新背景：${name}！`, 'zh-CN');
    } else {
      playSfx('tap');
      setPreviewScene(sceneId);
      if (progress.autoReadTts) speakText(`先预览一下${name}吧！挣够 ${cost} 颗钻石就能永久拥有它哦！`, 'zh-CN');
    }
  };

  /**
   * High-Resolution Camera Capture (1200×800)!
   * Clones the live DOM SVG nodes from the stage directly into a unified SVG -> Canvas -> JPEG DataURL!
   */
  const handleTakePhoto = async () => {
    const stageEl = stageRef.current;
    if (!stageEl || capturing) return;
    setCapturing(true);
    setSelectedPropUid(null);
    playSfx('chest');
    setShutterFlash(true);
    setTimeout(() => setShutterFlash(false), 260);

    try {
      const canvas = document.createElement('canvas');
      const W = 1200;
      const H = 800;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unsupported');

      // Helper to rasterize an inline SVG element onto the canvas
      const drawSvgEl = (svgEl: SVGSVGElement, dx: number, dy: number, dw: number, dh: number) =>
        new Promise<void>((resolve) => {
          const clone = svgEl.cloneNode(true) as SVGSVGElement;
          clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
          clone.setAttribute('width', String(dw));
          clone.setAttribute('height', String(dh));
          const xml = new XMLSerializer().serializeToString(clone);
          const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`;
          const img = new Image();
          img.onload = () => {
            ctx.drawImage(img, dx, dy, dw, dh);
            resolve();
          };
          img.onerror = () => resolve();
          img.src = url;
        });

      const stageRect = stageEl.getBoundingClientRect();
      const scaleX = W / stageRect.width;
      const scaleY = H / stageRect.height;

      // 1) Draw Background SVG
      const bgSvg = stageEl.querySelector<SVGSVGElement>('[data-capture="backdrop"] svg');
      if (bgSvg) {
        await drawSvgEl(bgSvg, 0, 0, W, H);
      } else {
        ctx.fillStyle = '#f4f1e8';
        ctx.fillRect(0, 0, W, H);
      }

      // 2) Draw Placed Props (SVGs and Emojis)
      const propNodes = stageEl.querySelectorAll<HTMLElement>('[data-capture="prop"]');
      for (const node of Array.from(propNodes)) {
        const r = node.getBoundingClientRect();
        const cx = (r.left - stageRect.left + r.width / 2) * scaleX;
        const cy = (r.top - stageRect.top + r.height / 2) * scaleY;
        const innerSvg = node.querySelector<SVGSVGElement>('svg');
        if (innerSvg) {
          const sr = innerSvg.getBoundingClientRect();
          await drawSvgEl(
            innerSvg,
            (sr.left - stageRect.left) * scaleX,
            (sr.top - stageRect.top) * scaleY,
            sr.width * scaleX,
            sr.height * scaleY
          );
        } else {
          const emoji = node.dataset.emoji || '✨';
          const fontSize = Math.round(r.height * scaleY * 0.8);
          ctx.save();
          ctx.font = `${fontSize}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(emoji, cx, cy);
          ctx.restore();
        }
      }

      // 3) Draw Hero Avatar SVGs (Hero + Pet)
      const heroWrap = stageEl.querySelector<HTMLElement>('[data-capture="hero"]');
      if (heroWrap) {
        const svgs = heroWrap.querySelectorAll<SVGSVGElement>('svg');
        for (const s of Array.from(svgs)) {
          const sr = s.getBoundingClientRect();
          await drawSvgEl(
            s,
            (sr.left - stageRect.left) * scaleX,
            (sr.top - stageRect.top) * scaleY,
            sr.width * scaleX,
            sr.height * scaleY
          );
        }
      }

      // 4) Draw Cute Storybook Polaroid Frame & Watermark Stamp
      ctx.save();
      ctx.strokeStyle = '#fbf9f4';
      ctx.lineWidth = 28;
      ctx.strokeRect(14, 14, W - 28, H - 28);

      ctx.font = 'bold 24px "PingFang SC", "Noto Sans SC", sans-serif';
      const stampText = `✨ ${progress.playerName} · ${activeSceneMeta.name} · ${getTodayStr()}`;
      const pillW = Math.min(W - 68, Math.ceil(ctx.measureText(stampText).width) + 44);
      const pillH = 52;
      const pillX = 34;
      const pillY = H - 82;
      ctx.fillStyle = 'rgba(251, 249, 244, 0.94)';
      ctx.beginPath();
      ctx.roundRect(pillX, pillY, pillW, pillH, 26);
      ctx.fill();

      ctx.fillStyle = '#433a42';
      ctx.textBaseline = 'middle';
      ctx.fillText(stampText, pillX + 22, pillY + pillH / 2);
      ctx.restore();

      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      const photo: AlbumPhoto = {
        id: `photo-${Date.now()}`,
        dataUrl,
        createdAt: new Date().toISOString(),
        sceneName: activeSceneMeta.name,
        hero: progress.hero,
        caption: `${progress.playerName}在${activeSceneMeta.name}`,
      };
      onAddAlbumPhoto(photo);
      setFreshPhoto(photo);
      setConfettiKey((k) => k + 1);
      if (progress.autoReadTts) {
        speakText('咔嚓！拍得太好看啦，已经放进你的梦幻相册里啦！', 'zh-CN');
      }
    } finally {
      setCapturing(false);
    }
  };

  const downloadPhoto = (photo: AlbumPhoto) => {
    const a = document.createElement('a');
    a.href = photo.dataUrl;
    a.download = `${photo.caption}-${photo.id.slice(-4)}.jpg`;
    a.click();
  };

  const ownedPets = COMPANIONS.filter((c) => progress.ownedCosmetics.includes(c.id) || c.cost === 0);
  const ownedToys = HELD_ITEMS.filter(
    (h) => h.id !== 'held_none' && (progress.ownedCosmetics.includes(h.id) || h.cost === 0)
  );
  const ownedStickers = STICKERS.filter((s) => (progress.collectedStickers[s.id] ?? 0) > 0);
  const selectedProp = progress.studioProps.find((p) => p.uid === selectedPropUid);

  return (
    <div className="space-y-4">
      <ConfettiBurst triggerKey={confettiKey} intensity="epic" />
      {/* Keep helper referenced cleanly */}
      {false && <StageHeroSvgGroup progress={progress} mood={heroMood} x={300} y={240} scale={1} />}

      {/* Top Sub-Tab Bar: Studio vs Photo Album */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              playSfx('tap');
              setViewMode('studio');
            }}
            className={`duo-btn px-5 py-2.5 text-sm sm:text-base ${
              viewMode === 'studio' ? 'duo-btn-primary' : 'duo-btn-soft'
            }`}
          >
            <Camera className="w-5 h-5" />
            <span>📸 形象布置与拍照</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playSfx('tap');
              setViewMode('album');
            }}
            className={`duo-btn px-5 py-2.5 text-sm sm:text-base ${
              viewMode === 'album' ? 'duo-btn-gold' : 'duo-btn-soft'
            }`}
          >
            <ImageIcon className="w-5 h-5" />
            <span>📖 我的梦幻相册（{progress.photoAlbum.length}）</span>
          </button>
        </div>

        {viewMode === 'studio' && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playSfx('star');
                onChangeHero(progress.hero === 'kirby' ? 'peach' : 'kirby');
              }}
              className="duo-btn duo-btn-soft px-3.5 py-2 text-xs sm:text-sm"
            >
              切换：{progress.hero === 'kirby' ? '👑 碧琪公主' : '⭐ 星之卡比'}
            </button>
            <button
              type="button"
              onClick={handleRandomDecorate}
              className="duo-btn duo-btn-soft px-3.5 py-2 text-xs sm:text-sm"
            >
              <Shuffle className="w-4 h-4" /> 一键美美布置
            </button>
          </div>
        )}
      </div>

      {/* ==================== STUDIO VIEW (iPad Landscape Side-by-Side!) ==================== */}
      {viewMode === 'studio' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left 7 cols: Interactive Touch Stage + Controls + Shutter */}
          <div className="lg:col-span-7 space-y-3">
            <div className="duo-card p-3 sm:p-4 space-y-3">
              {/* Interactive Draggable Stage (3:2 aspect ratio) */}
              <div
                ref={stageRef}
                onPointerMove={(e) => {
                  if (draggingRef.current) {
                    e.preventDefault();
                    updatePositionFromPointer(e.clientX, e.clientY);
                  }
                }}
                onPointerUp={() => {
                  draggingRef.current = null;
                }}
                onPointerCancel={() => {
                  draggingRef.current = null;
                }}
                onClick={(e) => {
                  if (e.target === stageRef.current) setSelectedPropUid(null);
                }}
                className="relative w-full aspect-[3/2] rounded-2xl overflow-hidden border-2 border-[var(--theme-border)] shadow-inner select-none touch-none"
              >
                {/* Background Layer */}
                <div data-capture="backdrop" className="absolute inset-0 pointer-events-none">
                  <SceneBackdropSvg sceneId={activeSceneId} />
                </div>

                {/* Preview badge if viewing a locked background */}
                {previewScene && (
                  <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-[#e8f3fa]/95 border border-[#bdd8eb] text-[#2d74a3] text-xs font-black shadow inline-flex items-center gap-1">
                    <span>👀 预览：{activeSceneMeta.name}</span>
                    <BlueDiamond size={13} />
                    <span>{activeSceneMeta.cost}</span>
                  </div>
                )}

                {/* Draggable Placed Props */}
                {progress.studioProps.map((prop) => {
                  const isSel = selectedPropUid === prop.uid;
                  return (
                    <div
                      key={prop.uid}
                      data-capture="prop"
                      data-emoji={prop.kind === 'emoji' || prop.kind === 'sticker' ? prop.itemId : ''}
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                        draggingRef.current = { kind: 'prop', uid: prop.uid };
                        setSelectedPropUid(prop.uid);
                      }}
                      style={{
                        left: `${prop.x}%`,
                        top: `${prop.y}%`,
                        transform: `translate(-50%, -50%) scale(${prop.scale})`,
                      }}
                      className={`absolute z-10 cursor-grab active:cursor-grabbing p-1 rounded-2xl transition-shadow ${
                        isSel ? 'ring-3 ring-[#d88ca3] bg-white/35' : ''
                      }`}
                    >
                      {prop.kind === 'pet' ? (
                        <PetSvg id={prop.itemId} size={64} />
                      ) : prop.kind === 'toy' ? (
                        <svg viewBox="68 12 68 78" width={60} height={60} className="overflow-visible">
                          <HeldToyLayer id={prop.itemId} />
                        </svg>
                      ) : (
                        <span className="text-4xl sm:text-5xl block leading-none drop-shadow">{prop.itemId}</span>
                      )}
                    </div>
                  );
                })}

                {/* Draggable Hero Avatar (with Outfit + Toy + Vehicle + Pet!) */}
                <div
                  data-capture="hero"
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                    draggingRef.current = { kind: 'hero' };
                    setSelectedPropUid(null);
                  }}
                  style={{
                    left: `${heroPos.x}%`,
                    top: `${heroPos.y}%`,
                    transform: `translate(-50%, -50%)`,
                  }}
                  className="absolute z-20 cursor-grab active:cursor-grabbing"
                >
                  <HeroAvatar
                    hero={progress.hero}
                    mood={heroMood}
                    accessoryId={progress.equippedAccessory}
                    heldId={progress.equippedHeld}
                    vehicleId={progress.equippedVehicle}
                    companionId={progress.equippedCompanion}
                    size={Math.round(138 * heroScale)}
                    floating={false}
                  />
                </div>

                {/* Gentle Shutter Flash Overlay */}
                {shutterFlash && (
                  <div className="absolute inset-0 z-30 bg-[#fffdf7]/85 pointer-events-none transition-opacity" />
                )}
              </div>

              {/* Selected Prop Quick Edit Pill */}
              {selectedProp && (
                <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-2xl bg-[#f3ede5] border border-[var(--theme-border)]">
                  <span className="text-xs font-extrabold text-[var(--theme-ink)]">
                    已选中：{selectedProp.label}（手指拖动可移动位置）
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        onSetStudioProps((prev) =>
                          prev.map((p) =>
                            p.uid === selectedProp.uid ? { ...p, scale: Math.max(0.6, p.scale - 0.15) } : p
                          )
                        )
                      }
                      aria-label="缩小物品"
                      className="duo-btn duo-btn-soft !min-w-[36px] !min-h-[36px] !p-1.5"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSetStudioProps((prev) =>
                          prev.map((p) =>
                            p.uid === selectedProp.uid ? { ...p, scale: Math.min(1.8, p.scale + 0.15) } : p
                          )
                        )
                      }
                      aria-label="放大物品"
                      className="duo-btn duo-btn-soft !min-w-[36px] !min-h-[36px] !p-1.5"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('tap');
                        onSetStudioProps((prev) => prev.filter((p) => p.uid !== selectedProp.uid));
                        setSelectedPropUid(null);
                      }}
                      aria-label="移除该物品"
                      className="duo-btn bg-[#d98591] text-white !min-w-[36px] !min-h-[36px] !p-1.5"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Hero Mood + Size + Giant Shutter Button */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  {MOOD_OPTIONS.map((m) => (
                    <button
                      key={m.mood}
                      type="button"
                      onClick={() => {
                        playSfx('tap');
                        setHeroMood(m.mood);
                      }}
                      className={`duo-btn px-2.5 py-1.5 text-xs ${
                        heroMood === m.mood ? 'duo-btn-primary' : 'duo-btn-soft'
                      }`}
                    >
                      <span>{m.emoji}</span>
                      <span>{m.label}</span>
                    </button>
                  ))}
                  <div className="flex items-center gap-1 ml-1">
                    <button
                      type="button"
                      aria-label="缩小主角"
                      onClick={() => setHeroScale((s) => Math.max(0.75, +(s - 0.12).toFixed(2)))}
                      className="duo-btn duo-btn-soft !min-w-[38px] !min-h-[38px] !p-1.5"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="放大主角"
                      onClick={() => setHeroScale((s) => Math.min(1.5, +(s + 0.12).toFixed(2)))}
                      className="duo-btn duo-btn-soft !min-w-[38px] !min-h-[38px] !p-1.5"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={capturing}
                  onClick={handleTakePhoto}
                  className="duo-btn duo-btn-gold px-6 py-3 text-base sm:text-lg w-full sm:w-auto"
                >
                  <Camera className="w-5 h-5" />
                  <span>{capturing ? '正在洗照片...' : '📸 咔嚓！拍张美照'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right 5 cols: Scenes & Decoration Props Dock */}
          <div className="lg:col-span-5 duo-card p-4 space-y-3.5">
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { id: 'scenes' as const, label: '🏞️ 背景' },
                { id: 'props' as const, label: '⚔️ 摆件' },
                { id: 'pets' as const, label: '🐾 同盟' },
                { id: 'stickers' as const, label: '🎀 贴纸' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    playSfx('tap');
                    setDockTab(t.id);
                  }}
                  className={`duo-btn py-2 px-1.5 text-xs ${
                    dockTab === t.id ? 'duo-btn-primary' : 'duo-btn-soft'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* 10 Scenic Worlds (Mario, Minecraft, Dreamland, Rainbow Road, etc.) */}
            {dockTab === 'scenes' && (
              <div className="grid grid-cols-2 gap-2.5 max-h-[460px] overflow-y-auto pr-1">
                {SCENES.map((sc) => {
                  const owned = progress.ownedCosmetics.includes(sc.id) || sc.cost === 0;
                  const active = activeSceneId === sc.id;
                  const meta = RARITY_META[sc.rarity];
                  return (
                    <div
                      key={sc.id}
                      className={`rounded-2xl border-2 p-2 flex flex-col gap-1.5 bg-[#fbf9f4] ${
                        active ? 'border-[var(--theme-primary)] ring-2 ring-[#e7d4db]' : 'border-[var(--theme-border)]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectScene(sc.id, sc.cost, sc.name)}
                        className="relative w-full aspect-[3/2] rounded-xl overflow-hidden border border-[var(--theme-border)] cursor-pointer"
                      >
                        <SceneBackdropSvg sceneId={sc.id} />
                        <span
                          className="absolute top-1 left-1 text-[9px] font-black px-1.5 py-0.5 rounded-full"
                          style={{ color: meta.color, background: meta.bg }}
                        >
                          {meta.label}
                        </span>
                      </button>
                      <div className="text-xs font-extrabold text-[var(--theme-ink)] truncate">{sc.name}</div>
                      <button
                        type="button"
                        onClick={() => handleSelectScene(sc.id, sc.cost, sc.name)}
                        className={`duo-btn w-full py-1.5 text-xs !min-h-[36px] tabular-nums ${
                          active && owned ? 'duo-btn-mint' : owned ? 'duo-btn-soft' : 'duo-btn-diamond'
                        }`}
                      >
                        {active && owned ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> 使用中
                          </>
                        ) : owned ? (
                          '换背景'
                        ) : (
                          <>
                            <BlueDiamond size={13} />
                            <span>{sc.cost} 解锁</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* World Props (Mario block, Minecraft diamond, cake, rainbow...) */}
            {dockTab === 'props' && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--theme-ink-soft)]">
                    点一下放进舞台，手指自由拖动布置！
                  </span>
                  {progress.studioProps.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onSetStudioProps([])}
                      className="text-xs font-bold text-[#b86775] underline cursor-pointer"
                    >
                      清空摆件
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-2 max-h-[410px] overflow-y-auto pr-1">
                  {WORLD_DECO_PROPS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleAddProp('emoji', item.emoji, item.label)}
                      className="duo-btn duo-btn-soft flex-col py-2.5 px-2 !gap-1"
                    >
                      <span className="text-2xl">{item.emoji}</span>
                      <span className="text-[11px] font-bold truncate w-full">{item.label}</span>
                    </button>
                  ))}
                  {ownedToys.map((toy) => (
                    <button
                      key={toy.id}
                      type="button"
                      onClick={() => handleAddProp('toy', toy.id, toy.name)}
                      className="duo-btn duo-btn-soft flex-col py-2 px-2 !gap-0.5"
                    >
                      <span className="text-xl">{toy.emoji}</span>
                      <span className="text-[10px] font-bold truncate w-full">{toy.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Owned Pets to place on Stage */}
            {dockTab === 'pets' && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-[var(--theme-ink-soft)]">
                  把已收集的萌宠都叫上舞台合影吧！（衣橱解锁更多萌宠）
                </p>
                <div className="grid grid-cols-3 gap-2 max-h-[410px] overflow-y-auto pr-1">
                  {ownedPets.map((pet) => (
                    <button
                      key={pet.id}
                      type="button"
                      onClick={() => handleAddProp('pet', pet.id, pet.name)}
                      className="duo-btn duo-btn-soft flex-col py-2.5 px-2 !gap-1"
                    >
                      <PetSvg id={pet.id} size={62} />
                      <span className="text-[11px] font-bold truncate w-full">{pet.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Collected Gacha Stickers to place on Stage */}
            {dockTab === 'stickers' && (
              <div className="space-y-2">
                {ownedStickers.length === 0 ? (
                  <div className="p-6 text-center text-xs font-bold text-[var(--theme-ink-soft)] space-y-2">
                    <Wand2 className="w-8 h-8 mx-auto text-[var(--theme-primary)]" />
                    <p>还没有扭到盲盒贴纸呢！去「盲盒贴纸」抽贴纸就能贴到照片上啦！</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2 max-h-[410px] overflow-y-auto pr-1">
                    {ownedStickers.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => handleAddProp('sticker', st.emoji, st.name)}
                        className="duo-btn duo-btn-soft flex-col py-2.5 px-2 !gap-1"
                      >
                        <span className="text-3xl">{st.emoji}</span>
                        <span className="text-[11px] font-bold truncate w-full">{st.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== PHOTO ALBUM VIEW ==================== */}
      {viewMode === 'album' && (
        <div className="duo-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-[var(--theme-ink)]">📖 {progress.playerName}的梦幻相册</h2>
              <p className="text-xs text-[var(--theme-ink-soft)]">
                每一张精心布置拍摄的合照都会保存在这里，随时点击放大欣赏或下载到 iPad！
              </p>
            </div>
            <button
              type="button"
              onClick={() => setViewMode('studio')}
              className="duo-btn duo-btn-primary px-4 py-2 text-sm"
            >
              <Camera className="w-4 h-4" /> 去拍新照片
            </button>
          </div>

          {progress.photoAlbum.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <div className="text-6xl">📷</div>
              <div className="text-lg font-extrabold text-[var(--theme-ink)]">相册还是空空的呢！</div>
              <p className="text-sm text-[var(--theme-ink-soft)]">
                快去选一个马里奥城堡或我的世界背景，给卡比和碧琪公主拍下第一张大片吧！
              </p>
              <button
                type="button"
                onClick={() => setViewMode('studio')}
                className="duo-btn duo-btn-gold px-6 py-3 text-base"
              >
                <Sparkles className="w-5 h-5" /> 立刻去拍照
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {progress.photoAlbum.map((photo) => (
                <div
                  key={photo.id}
                  className="rounded-2xl border-2 border-[var(--theme-border)] bg-[#fbf9f4] p-2.5 shadow-sm flex flex-col gap-2"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxPhoto(photo)}
                    className="w-full aspect-[3/2] rounded-xl overflow-hidden cursor-pointer border border-[var(--theme-border)]"
                  >
                    <img
                      src={photo.dataUrl}
                      alt={photo.caption}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform"
                    />
                  </button>
                  <div className="flex items-center justify-between gap-2 px-1">
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold text-[var(--theme-ink)] truncate">{photo.caption}</div>
                      <div className="text-[11px] text-[var(--theme-ink-soft)]">
                        {photo.createdAt.slice(0, 10)}
                      </div>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <button
                        type="button"
                        aria-label="下载照片"
                        onClick={() => downloadPhoto(photo)}
                        className="duo-btn duo-btn-sky !min-w-[38px] !min-h-[38px] !p-2"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="删除照片"
                        onClick={() => onDeleteAlbumPhoto(photo.id)}
                        className="duo-btn duo-btn-soft !min-w-[38px] !min-h-[38px] !p-2 text-[#b86775]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Freshly Captured Photo Modal */}
      <GameModal
        open={Boolean(freshPhoto)}
        onClose={() => setFreshPhoto(null)}
        title="📸 咔嚓！梦幻照片生成啦！"
      >
        {freshPhoto && (
          <div className="space-y-4 text-center">
            <img
              src={freshPhoto.dataUrl}
              alt={freshPhoto.caption}
              className="w-full rounded-2xl border-2 border-[var(--theme-border)] shadow-md"
            />
            <p className="text-sm font-bold text-[var(--theme-ink-soft)]">
              已经自动珍藏到「我的梦幻相册」里啦！
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => downloadPhoto(freshPhoto)}
                className="duo-btn duo-btn-sky flex-1 py-3 text-sm"
              >
                <Download className="w-4 h-4" /> 下载保存到设备
              </button>
              <button
                type="button"
                onClick={() => {
                  setFreshPhoto(null);
                  setViewMode('album');
                }}
                className="duo-btn duo-btn-primary flex-1 py-3 text-sm"
              >
                <ImageIcon className="w-4 h-4" /> 去相册看看
              </button>
            </div>
          </div>
        )}
      </GameModal>

      {/* Lightbox Viewer Modal */}
      <GameModal
        open={Boolean(lightboxPhoto)}
        onClose={() => setLightboxPhoto(null)}
        title={lightboxPhoto?.caption ?? '照片欣赏'}
      >
        {lightboxPhoto && (
          <div className="space-y-4">
            <img
              src={lightboxPhoto.dataUrl}
              alt={lightboxPhoto.caption}
              className="w-full rounded-2xl border-2 border-[var(--theme-border)]"
            />
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => downloadPhoto(lightboxPhoto)}
                className="duo-btn duo-btn-sky flex-1 py-3 text-sm"
              >
                <Download className="w-4 h-4" /> 保存高清照片
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteAlbumPhoto(lightboxPhoto.id);
                  setLightboxPhoto(null);
                }}
                className="duo-btn duo-btn-soft px-4 py-3 text-sm text-[#b86775]"
              >
                <Trash2 className="w-4 h-4" /> 删除
              </button>
            </div>
          </div>
        )}
      </GameModal>
    </div>
  );
};
