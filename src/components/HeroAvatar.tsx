import React from 'react';
import type { HeroId, HeroMood } from '../types/game';
import { PetSvg } from './art/PetSvg';
import { HeldToyLayer } from './art/HeldToySvg';
import { VehicleBackLayer, VehicleFrontLayer } from './art/VehicleSvg';

interface HeroAvatarProps {
  hero: HeroId;
  mood?: HeroMood;
  accessoryId?: string;
  heldId?: string;
  vehicleId?: string;
  companionId?: string;
  size?: number;
  floating?: boolean;
  className?: string;
}

/** Back layer for capes & wings behind the character */
function OutfitBackLayer({ accessoryId }: { accessoryId?: string }) {
  switch (accessoryId) {
    case 'acc_wizard':
      return (
        <g>
          {/* Starry wizard cloak */}
          <path
            d="M32 62 Q14 96 22 108 L98 108 Q106 96 88 62 Z"
            fill="#9b83bd"
            stroke="#6e5791"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <text x="26" y="96" fontSize="11" fill="#f7e4a6">★</text>
          <text x="84" y="94" fontSize="10" fill="#f7e4a6">✦</text>
        </g>
      );
    case 'acc_fairy':
      return (
        <g>
          {/* Pastel gossamer butterfly wings */}
          <ellipse cx="22" cy="54" rx="22" ry="16" transform="rotate(-24 22 54)" fill="rgba(164, 212, 232, 0.72)" stroke="#6fa6bf" strokeWidth="2.2" />
          <ellipse cx="98" cy="54" rx="22" ry="16" transform="rotate(24 98 54)" fill="rgba(164, 212, 232, 0.72)" stroke="#6fa6bf" strokeWidth="2.2" />
          <ellipse cx="26" cy="76" rx="15" ry="11" transform="rotate(18 26 76)" fill="rgba(227, 190, 224, 0.72)" stroke="#a37ea6" strokeWidth="2" />
          <ellipse cx="94" cy="76" rx="15" ry="11" transform="rotate(-18 94 76)" fill="rgba(227, 190, 224, 0.72)" stroke="#a37ea6" strokeWidth="2" />
          <circle cx="19" cy="51" r="4" fill="#fffdf8" opacity="0.7" />
          <circle cx="101" cy="51" r="4" fill="#fffdf8" opacity="0.7" />
        </g>
      );
    case 'acc_angel':
      return (
        <g>
          {/* Soft double feathered angel wings */}
          <path
            d="M30 62 C4 36, 2 62, 16 74 C6 78, 12 92, 32 84 Z"
            fill="#fffdf8"
            stroke="#d4c9be"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M90 62 C116 36, 118 62, 104 74 C114 78, 108 92, 88 84 Z"
            fill="#fffdf8"
            stroke="#d4c9be"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>
      );
    case 'acc_mermaid':
      return (
        <g>
          {/* Shimmering pastel mermaid tailfin aura behind hero */}
          <path
            d="M36 92 C22 110, 44 122, 60 112 C76 122, 98 110, 84 92 Z"
            fill="url(#mermaidGrad)"
            stroke="#6499a8"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="46" r="4" fill="#d9f0f7" stroke="#8abed0" strokeWidth="1.3" />
          <circle cx="96" cy="52" r="3.2" fill="#d9f0f7" stroke="#8abed0" strokeWidth="1.3" />
        </g>
      );
    case 'acc_queen_gown':
      return (
        <g>
          {/* Radiant golden stardust halo + multi-tier regal train behind hero */}
          <circle cx="60" cy="60" r="52" fill="url(#queenGlow)" opacity="0.55" />
          <path
            d="M24 68 C8 98, 12 116, 26 118 L94 118 C108 116, 112 98, 96 68 Z"
            fill="#fbf3f6"
            stroke="#cfa655"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M26 112 Q60 120 94 112" fill="none" stroke="#ebd081" strokeWidth="3.5" strokeDasharray="4 4" />
          <text x="10" y="34" fontSize="13" fill="#e5be67">✦</text>
          <text x="100" y="34" fontSize="13" fill="#e5be67">✦</text>
        </g>
      );
    case 'acc_unicorn':
      return (
        <g>
          {/* Pastel rainbow star cloak */}
          <path
            d="M30 64 Q12 96 20 110 L100 110 Q108 96 90 64 Z"
            fill="url(#rainbowCloak)"
            stroke="#c494a8"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>
      );
    default:
      return null;
  }
}

/** Front outfit accents worn on the character's torso (tutu, sailor collar, apron) */
function OutfitFrontLayer({ accessoryId, isPeach }: { accessoryId?: string; isPeach: boolean }) {
  const yBase = isPeach ? 84 : 82;
  switch (accessoryId) {
    case 'acc_ballet':
      return (
        <g transform={`translate(60, ${yBase})`}>
          {/* Ruffled tulle ballet tutu skirt */}
          <path
            d="M-32 4 Q-20 -6 0 -4 Q20 -6 32 4 Q24 14 14 10 Q6 16 0 11 Q-6 16 -14 10 Q-24 14 -32 4 Z"
            fill="#f7dce8"
            stroke="#cf8ca5"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M-24 4 Q0 0 24 4" fill="none" stroke="#fffdf9" strokeWidth="2.5" opacity="0.7" />
          <circle cx="0" cy="-1" r="3.2" fill="#ebd081" stroke="#b89038" strokeWidth="1.2" />
        </g>
      );
    case 'acc_sailor':
      return (
        <g transform={`translate(60, ${yBase - 2})`}>
          <path
            d="M-22 -2 L0 10 L22 -2 L18 12 L0 16 L-18 12 Z"
            fill="#7ba8c7"
            stroke="#4c7a99"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="-17" y1="3" x2="-3" y2="11" stroke="#fffdf9" strokeWidth="1.8" />
          <line x1="17" y1="3" x2="3" y2="11" stroke="#fffdf9" strokeWidth="1.8" />
          <path d="M-7 8 L0 11 L7 8 L6 15 L0 12 L-6 15 Z" fill="#d97b8b" stroke="#a64c5c" strokeWidth="1.4" />
        </g>
      );
    case 'acc_mermaid':
      return (
        <g transform={`translate(60, ${yBase + 2})`}>
          <path
            d="M-24 -2 Q0 8 24 -2 L20 14 Q0 24 -20 14 Z"
            fill="url(#mermaidGrad)"
            stroke="#5d94a6"
            strokeWidth="2"
          />
          <path d="M-12 6 Q-6 11 0 6 Q6 11 12 6" fill="none" stroke="#fffdf9" strokeWidth="1.8" opacity="0.8" />
          <circle cx="0" cy="1" r="3.5" fill="#fffdf9" stroke="#d4c6b8" strokeWidth="1.4" />
        </g>
      );
    case 'acc_queen_gown':
      return (
        <g transform={`translate(60, ${yBase})`}>
          {/* Multi-layered luxury lace bridal/queen overskirt with pearl garland */}
          <path
            d="M-34 2 Q-18 -8 0 -4 Q18 -8 34 2 Q30 18 16 14 Q8 22 0 16 Q-8 22 -16 14 Q-30 18 -34 2 Z"
            fill="#fffdf9"
            stroke="#cfa655"
            strokeWidth="2.2"
          />
          <path d="M-26 6 Q-13 13 0 6 Q13 13 26 6" fill="none" stroke="#e8a4b8" strokeWidth="2.2" />
          <circle cx="0" cy="2" r="4" fill="#9bc7df" stroke="#ebd081" strokeWidth="2" />
        </g>
      );
    case 'acc_chef':
      return (
        <g transform={`translate(60, ${yBase + 2})`}>
          <path d="M-18 -2 L18 -2 L21 16 Q0 20 -21 16 Z" fill="#fffdf9" stroke="#cfc6bc" strokeWidth="2" />
          <path d="M-19 2 L19 2" stroke="#df91a8" strokeWidth="2.6" />
          <circle cx="0" cy="9" r="3" fill="#df91a8" />
        </g>
      );
    default:
      return null;
  }
}

/** Headwear & face accessories */
function HeadAccessoryLayer({ accessoryId, isPeach }: { accessoryId?: string; isPeach: boolean }) {
  const yShift = isPeach ? -11 : 0;
  switch (accessoryId) {
    case 'acc_bow':
      return (
        <g transform={`translate(78, ${31 + yShift}) rotate(15)`}>
          <ellipse cx="-12" cy="0" rx="12" ry="8.5" fill="#e58ca6" stroke="#b05c76" strokeWidth="2" />
          <ellipse cx="12" cy="0" rx="12" ry="8.5" fill="#e58ca6" stroke="#b05c76" strokeWidth="2" />
          <ellipse cx="-11" cy="0" rx="6" ry="3.5" fill="#fae5ec" opacity="0.6" />
          <ellipse cx="11" cy="0" rx="6" ry="3.5" fill="#fae5ec" opacity="0.6" />
          <circle cx="0" cy="0" r="5" fill="#f2d683" stroke="#b05c76" strokeWidth="2" />
        </g>
      );
    case 'acc_bunny_ears':
      return (
        <g transform={`translate(60, ${26 + yShift})`}>
          <ellipse cx="-16" cy="-16" rx="8" ry="20" transform="rotate(-14 -16 -16)" fill="#fffdf9" stroke="#cbbeb3" strokeWidth="2.2" />
          <ellipse cx="-16" cy="-15" rx="4" ry="12" transform="rotate(-14 -16 -15)" fill="#f2c4d4" />
          <ellipse cx="16" cy="-16" rx="8" ry="20" transform="rotate(14 16 -16)" fill="#fffdf9" stroke="#cbbeb3" strokeWidth="2.2" />
          <ellipse cx="16" cy="-15" rx="4" ry="12" transform="rotate(14 16 -15)" fill="#f2c4d4" />
          <path d="M-24 5 Q0 -3 24 5" fill="none" stroke="#e59cb2" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case 'acc_beret':
      return (
        <g transform={`translate(62, ${24 + yShift}) rotate(-8)`}>
          <ellipse cx="0" cy="2" rx="28" ry="12" fill="#e8a4b8" stroke="#b56b82" strokeWidth="2.2" />
          <path d="M-24 8 Q0 13 24 8" fill="none" stroke="#b56b82" strokeWidth="2.4" />
          <circle cx="0" cy="-10" r="3" fill="#b56b82" />
          {/* Little strawberry badge */}
          <circle cx="14" cy="2" r="4.5" fill="#d97585" />
          <path d="M12 -2 L14 0 L16 -2" stroke="#6da884" strokeWidth="2" fill="none" />
        </g>
      );
    case 'acc_sailor':
      return (
        <g transform={`translate(60, ${24 + yShift})`}>
          <ellipse cx="0" cy="4" rx="24" ry="9" fill="#fffdf9" stroke="#6591b0" strokeWidth="2.2" />
          <path d="M-19 2 Q0 -14 19 2 Z" fill="#fffdf9" stroke="#6591b0" strokeWidth="2.2" />
          <path d="M-18 2 Q0 7 18 2" fill="none" stroke="#73a4c4" strokeWidth="4" />
        </g>
      );
    case 'acc_crown':
      return (
        <g transform={`translate(60, ${21 + yShift})`}>
          <path
            d="M-21 9 L-25 -10 L-10 -1 L0 -17 L10 -1 L25 -10 L21 9 Z"
            fill="#f2d683"
            stroke="#b88e36"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="-3" r="3.8" fill="#e08ca6" />
          <circle cx="-13" cy="2" r="2.8" fill="#7bb2cc" />
          <circle cx="13" cy="2" r="2.8" fill="#7bb2cc" />
        </g>
      );
    case 'acc_ballet':
      return (
        <g transform={`translate(60, ${24 + yShift})`}>
          <path d="M-18 4 Q0 -12 18 4" fill="none" stroke="#ebd081" strokeWidth="3" strokeLinecap="round" />
          <circle cx="0" cy="-6" r="3.5" fill="#fffdf9" stroke="#d4c6b8" strokeWidth="1.4" />
          <circle cx="-9" cy="-2" r="2.6" fill="#fffdf9" stroke="#d4c6b8" strokeWidth="1.2" />
          <circle cx="9" cy="-2" r="2.6" fill="#fffdf9" stroke="#d4c6b8" strokeWidth="1.2" />
        </g>
      );
    case 'acc_wizard':
      return (
        <g transform={`translate(60, ${23 + yShift})`}>
          <ellipse cx="0" cy="6" rx="34" ry="8" fill="#8f78b0" stroke="#5f4a7d" strokeWidth="2.3" />
          <path
            d="M-22 4 Q-6 -32 9 -34 Q15 -16 22 4 Z"
            fill="#a38cc4"
            stroke="#5f4a7d"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M-19 2 Q0 7 19 2" fill="none" stroke="#f0d686" strokeWidth="4" />
          <text x="-5" y="-10" fontSize="12" fill="#f7e4a6">★</text>
        </g>
      );
    case 'acc_flowers':
      return (
        <g transform={`translate(60, ${28 + yShift})`}>
          <path d="M-26 4 Q0 -8 26 4" fill="none" stroke="#76ae86" strokeWidth="4" strokeLinecap="round" />
          {[
            { x: -18, y: 1, c: '#ebafc1' },
            { x: -6, y: -3, c: '#f2dc94' },
            { x: 7, y: -3, c: '#9bc7df' },
            { x: 18, y: 1, c: '#e5a39e' },
          ].map((f, i) => (
            <g key={i} transform={`translate(${f.x}, ${f.y})`}>
              <circle r="6" fill={f.c} />
              <circle r="2.3" fill="#fffdf8" />
            </g>
          ))}
        </g>
      );
    case 'acc_fairy':
      return (
        <g transform={`translate(60, ${24 + yShift})`}>
          <path d="M-18 4 Q0 -8 18 4" fill="none" stroke="#7eb390" strokeWidth="2.6" />
          <circle cx="0" cy="-4" r="4" fill="#9cc7de" stroke="#fffdf8" strokeWidth="1.6" />
          <circle cx="-11" cy="0" r="2.5" fill="#f2c4d4" />
          <circle cx="11" cy="0" r="2.5" fill="#f2c4d4" />
        </g>
      );
    case 'acc_glasses':
      return (
        <g transform={`translate(60, ${isPeach ? 54 : 58})`}>
          <rect x="-24" y="-7" width="20" height="14" rx="6" fill="#4f4866" stroke="#e5c573" strokeWidth="2.4" />
          <rect x="4" y="-7" width="20" height="14" rx="6" fill="#4f4866" stroke="#e5c573" strokeWidth="2.4" />
          <line x1="-4" y1="0" x2="4" y2="0" stroke="#e5c573" strokeWidth="3" />
          <line x1="-20" y1="-3" x2="-13" y2="3" stroke="#ffffff" strokeWidth="2" opacity="0.55" />
          <line x1="8" y1="-3" x2="15" y2="3" stroke="#ffffff" strokeWidth="2" opacity="0.55" />
        </g>
      );
    case 'acc_angel':
      return (
        <g transform={`translate(60, ${9 + yShift})`}>
          <ellipse cx="0" cy="0" rx="24" ry="7" fill="none" stroke="#f0d57d" strokeWidth="4.5" />
        </g>
      );
    case 'acc_chef':
      return (
        <g transform={`translate(60, ${22 + yShift})`}>
          <circle cx="-13" cy="-8" r="11" fill="#fffdf9" stroke="#cfc6bc" strokeWidth="2" />
          <circle cx="0" cy="-14" r="13" fill="#fffdf9" stroke="#cfc6bc" strokeWidth="2" />
          <circle cx="13" cy="-8" r="11" fill="#fffdf9" stroke="#cfc6bc" strokeWidth="2" />
          <rect x="-18" y="-3" width="36" height="11" rx="3" fill="#fffdf9" stroke="#cfc6bc" strokeWidth="2" />
          <line x1="-16" y1="4" x2="16" y2="4" stroke="#df91a8" strokeWidth="2.5" />
        </g>
      );
    case 'acc_mermaid':
      return (
        <g transform={`translate(60, ${22 + yShift})`}>
          {/* Iridescent seashell & pearl tiara */}
          <path d="M-14 6 Q-18 -8 -6 -6 Q0 -16 6 -6 Q18 -8 14 6 Z" fill="#a7d4de" stroke="#5d94a6" strokeWidth="2" />
          <circle cx="0" cy="0" r="4" fill="#fffdf9" stroke="#d4c6b8" strokeWidth="1.5" />
          <circle cx="-11" cy="4" r="2.4" fill="#f2c4d4" />
          <circle cx="11" cy="4" r="2.4" fill="#f2c4d4" />
        </g>
      );
    case 'acc_queen_gown':
      return (
        <g transform={`translate(60, ${18 + yShift})`}>
          {/* Intricate Diamond Queen Tiara */}
          <path
            d="M-24 10 L-28 -8 L-14 0 L-8 -14 L0 -6 L8 -14 L14 0 L28 -8 L24 10 Z"
            fill="#f5dc8c"
            stroke="#b88c32"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <polygon points="0,-16 5,-9 0,-2 -5,-9" fill="#9cc7de" stroke="#fffdf9" strokeWidth="1.4" />
          <circle cx="-14" cy="3" r="3" fill="#e89cb2" />
          <circle cx="14" cy="3" r="3" fill="#e89cb2" />
          <circle cx="0" cy="4" r="2.5" fill="#fffdf9" />
        </g>
      );
    case 'acc_unicorn':
      return (
        <g transform={`translate(60, ${24 + yShift})`}>
          <path d="M-9 5 L0 -26 L9 5 Z" fill="url(#unicornGrad)" stroke="#c49a3c" strokeWidth="2" strokeLinejoin="round" />
          <line x1="-6" y1="-2" x2="6" y2="-5" stroke="#ffffff" strokeWidth="2" opacity="0.8" />
          <line x1="-4" y1="-11" x2="4" y2="-13" stroke="#ffffff" strokeWidth="2" opacity="0.8" />
          <circle cx="-14" cy="4" r="6" fill="#ebafc1" />
          <circle cx="14" cy="4" r="6" fill="#9bc7df" />
        </g>
      );
    default:
      return null;
  }
}

function KirbyInner({ mood, accessoryId, heldId }: { mood: HeroMood; accessoryId?: string; heldId?: string }) {
  const isHappy = mood === 'happy' || mood === 'cheer' || mood === 'proud' || mood === 'wave';
  const isSad = mood === 'sad';
  const isThink = mood === 'think';
  const isSurprise = mood === 'surprise';

  return (
    <g>
      <OutfitBackLayer accessoryId={accessoryId} />

      {(mood === 'cheer' || mood === 'proud') && (
        <g opacity="0.9">
          <text x="4" y="28" fontSize="15">✨</text>
          <text x="98" y="30" fontSize="15">⭐</text>
        </g>
      )}

      {/* Kirby's soft berry feet */}
      <ellipse cx="40" cy="100" rx="18" ry="11" transform="rotate(-12 40 100)" fill="#ce6e82" stroke="#9e4c5e" strokeWidth="2.4" />
      <ellipse cx="82" cy="100" rx="18" ry="11" transform="rotate(14 82 100)" fill="#ce6e82" stroke="#9e4c5e" strokeWidth="2.4" />

      {/* Kirby's arms */}
      <ellipse
        cx="20"
        cy={isHappy ? 56 : 68}
        rx="13"
        ry="10"
        transform={isHappy ? 'rotate(-35 20 56)' : 'rotate(18 20 68)'}
        fill="#f2c4d4"
        stroke="#c58298"
        strokeWidth="2.4"
      />
      <ellipse
        cx="100"
        cy={mood === 'wave' || isHappy || (heldId && heldId !== 'held_none') ? 54 : 68}
        rx="13"
        ry="10"
        transform={mood === 'wave' || isHappy ? 'rotate(36 100 54)' : 'rotate(-16 100 68)'}
        fill="#f2c4d4"
        stroke="#c58298"
        strokeWidth="2.4"
      />

      {/* Kirby's round squishy body */}
      <circle cx="60" cy="64" r="38" fill="url(#kirbyBody)" stroke="#c58298" strokeWidth="2.5" />
      <ellipse cx="44" cy="42" rx="11" ry="6" transform="rotate(-24 44 42)" fill="#ffffff" opacity="0.55" />

      {/* Rosy cheeks */}
      <ellipse cx="36" cy="66" rx="7.5" ry="4.5" fill="#e58ca0" opacity="0.72" />
      <ellipse cx="84" cy="66" rx="7.5" ry="4.5" fill="#e58ca0" opacity="0.72" />

      {/* Kirby eyes */}
      {mood === 'cheer' || mood === 'proud' ? (
        <g stroke="#362c3f" strokeWidth="3.3" fill="none" strokeLinecap="round">
          <path d="M43 57 Q49 48 55 57" />
          <path d="M65 57 Q71 48 77 57" />
        </g>
      ) : (
        <g>
          <ellipse cx="49" cy="56" rx="5.5" ry="10.2" fill="#2c263d" />
          <ellipse cx="49" cy="61" rx="3.8" ry="4.3" fill="#4f7fb8" />
          <ellipse cx="49" cy="51.5" rx="2.7" ry="4.1" fill="#ffffff" />
          <ellipse cx="71" cy="56" rx="5.5" ry="10.2" fill="#2c263d" />
          <ellipse cx="71" cy="61" rx="3.8" ry="4.3" fill="#4f7fb8" />
          <ellipse cx="71" cy="51.5" rx="2.7" ry="4.1" fill="#ffffff" />
        </g>
      )}

      {/* Mouth */}
      {isSurprise ? (
        <circle cx="60" cy="72" r="5.8" fill="#b5596c" stroke="#853c4c" strokeWidth="2" />
      ) : isSad ? (
        <path d="M53 76 Q60 70 67 76" fill="none" stroke="#853c4c" strokeWidth="2.6" strokeLinecap="round" />
      ) : isThink ? (
        <ellipse cx="62" cy="74" rx="4.2" ry="2.8" fill="#b5596c" />
      ) : (
        <path d="M53 69 Q60 79 67 69 Z" fill="#b5596c" stroke="#853c4c" strokeWidth="1.9" strokeLinejoin="round" />
      )}
      {!isSad && !isThink && !isSurprise && <ellipse cx="60" cy="73.5" rx="3.6" ry="2.1" fill="#e894a6" />}

      <OutfitFrontLayer accessoryId={accessoryId} isPeach={false} />
      <HeadAccessoryLayer accessoryId={accessoryId} isPeach={false} />
      <HeldToyLayer id={heldId} />
    </g>
  );
}

function PeachInner({ mood, accessoryId, heldId }: { mood: HeroMood; accessoryId?: string; heldId?: string }) {
  const isHappy = mood === 'happy' || mood === 'cheer' || mood === 'proud' || mood === 'wave';
  const isSad = mood === 'sad';
  const isThink = mood === 'think';

  return (
    <g>
      <OutfitBackLayer accessoryId={accessoryId} />

      {(mood === 'cheer' || mood === 'proud') && (
        <g>
          <text x="5" y="28" fontSize="14">💖</text>
          <text x="98" y="30" fontSize="14">✨</text>
        </g>
      )}

      {/* Flowing golden hair */}
      <path
        d="M28 48 C18 76, 22 102, 34 108 L86 108 C98 102, 102 76, 92 48 C90 22, 30 22, 28 48 Z"
        fill="url(#peachHair)"
        stroke="#bf9a3c"
        strokeWidth="2.4"
      />

      {/* Soft pastel princess gown */}
      <path
        d="M36 82 L84 82 L94 114 L26 114 Z"
        fill="url(#peachDress)"
        stroke="#b57189"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="34" cy="87" r="10" fill="#f7dce6" stroke="#b57189" strokeWidth="2.1" />
      <circle cx="86" cy="87" r="10" fill="#f7dce6" stroke="#b57189" strokeWidth="2.1" />
      <ellipse cx="60" cy="89" rx="6" ry="7.5" fill="#7bb2cc" stroke="#f0d57d" strokeWidth="2.4" />

      {/* Face */}
      <circle cx="60" cy="54" r="26" fill="#fce8d2" stroke="#cca172" strokeWidth="2" />

      {/* Sapphire earrings */}
      <circle cx="33" cy="60" r="4" fill="#7bb2cc" stroke="#538ba6" strokeWidth="1.5" />
      <circle cx="87" cy="60" r="4" fill="#7bb2cc" stroke="#538ba6" strokeWidth="1.5" />

      {/* Blonde bangs */}
      <path
        d="M33 49 C36 26, 84 26, 87 49 C78 40, 70 43, 60 36 C50 43, 42 40, 33 49 Z"
        fill="url(#peachHair)"
        stroke="#bf9a3c"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Default miniature crown if not wearing another hat */}
      {(!accessoryId || accessoryId === 'acc_none' || accessoryId === 'acc_glasses') && (
        <g transform="translate(60, 22)">
          <path
            d="M-14 7 L-17 -6 L-6 0 L0 -11 L6 0 L17 -6 L14 7 Z"
            fill="#f2d683"
            stroke="#b88e36"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="-1" r="2.6" fill="#d98099" />
          <circle cx="-8" cy="2" r="2" fill="#7bb2cc" />
          <circle cx="8" cy="2" r="2" fill="#7bb2cc" />
        </g>
      )}

      {/* Rosy cheeks */}
      <ellipse cx="43" cy="60" rx="5.5" ry="3.2" fill="#e58ca0" opacity="0.6" />
      <ellipse cx="77" cy="60" rx="5.5" ry="3.2" fill="#e58ca0" opacity="0.6" />

      {/* Sparkly sapphire eyes */}
      {mood === 'cheer' || mood === 'proud' ? (
        <g stroke="#344e7a" strokeWidth="2.8" fill="none" strokeLinecap="round">
          <path d="M44 54 Q49 47 54 54" />
          <path d="M66 54 Q71 47 76 54" />
        </g>
      ) : (
        <g>
          <ellipse cx="49" cy="54" rx="4.7" ry="6" fill="#5e98bd" stroke="#345675" strokeWidth="1.5" />
          <circle cx="49" cy="55" r="2.5" fill="#2c2940" />
          <circle cx="47.5" cy="51.8" r="1.9" fill="#ffffff" />
          <ellipse cx="71" cy="54" rx="4.7" ry="6" fill="#5e98bd" stroke="#345675" strokeWidth="1.5" />
          <circle cx="71" cy="55" r="2.5" fill="#2c2940" />
          <circle cx="69.5" cy="51.8" r="1.9" fill="#ffffff" />
          <path d="M43 50 L40 47" stroke="#2c2940" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M77 50 L80 47" stroke="#2c2940" strokeWidth="1.7" strokeLinecap="round" />
        </g>
      )}

      {/* Mouth */}
      {isSad ? (
        <path d="M54 68 Q60 63 66 68" fill="none" stroke="#a65265" strokeWidth="2.3" strokeLinecap="round" />
      ) : isThink ? (
        <circle cx="61" cy="67" r="2.8" fill="#cf7689" />
      ) : isHappy ? (
        <path d="M53 64 Q60 72 67 64 Z" fill="#d47b8e" stroke="#a65265" strokeWidth="1.6" />
      ) : (
        <path d="M54 65 Q60 70 66 65" fill="none" stroke="#a65265" strokeWidth="2.1" strokeLinecap="round" />
      )}

      <OutfitFrontLayer accessoryId={accessoryId} isPeach={true} />
      <HeadAccessoryLayer accessoryId={accessoryId} isPeach={true} />
      <HeldToyLayer id={heldId} />
    </g>
  );
}

export const HeroAvatar: React.FC<HeroAvatarProps> = ({
  hero,
  mood = 'happy',
  accessoryId = 'acc_none',
  heldId = 'held_none',
  vehicleId = 'veh_none',
  companionId,
  size = 104,
  floating = true,
  className = '',
}) => {
  const hasVehicle = Boolean(vehicleId && vehicleId !== 'veh_none');
  const petSize = Math.max(30, Math.round(size * 0.42));

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${floating ? 'anim-float' : ''} ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox={hasVehicle ? '0 -12 140 152' : '0 0 120 120'}
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="kirbyBody" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#fbe3eb" />
            <stop offset="65%" stopColor="#f2c4d4" />
            <stop offset="100%" stopColor="#e2a5ba" />
          </radialGradient>
          <linearGradient id="peachHair" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#faf0b8" />
            <stop offset="60%" stopColor="#efd784" />
            <stop offset="100%" stopColor="#dcb95a" />
          </linearGradient>
          <linearGradient id="peachDress" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f7dce6" />
            <stop offset="55%" stopColor="#e8b4c7" />
            <stop offset="100%" stopColor="#d994ad" />
          </linearGradient>
          <linearGradient id="unicornGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f4dc92" />
            <stop offset="50%" stopColor="#eab0c4" />
            <stop offset="100%" stopColor="#9bc7df" />
          </linearGradient>
          <linearGradient id="rainbowCloak" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f2c4d4" />
            <stop offset="50%" stopColor="#f4e0a4" />
            <stop offset="100%" stopColor="#a7d2e6" />
          </linearGradient>
          <linearGradient id="mermaidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a5d8d0" />
            <stop offset="55%" stopColor="#9cc7de" />
            <stop offset="100%" stopColor="#d8b8e0" />
          </linearGradient>
          <radialGradient id="queenGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f7e8b5" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#f7e8b5" stopOpacity="0" />
          </radialGradient>
        </defs>

        {hasVehicle && <VehicleBackLayer id={vehicleId} />}

        <g transform={hasVehicle ? 'translate(16, 4) scale(0.9)' : undefined}>
          {hero === 'kirby' ? (
            <KirbyInner mood={mood} accessoryId={accessoryId} heldId={heldId} />
          ) : (
            <PeachInner mood={mood} accessoryId={accessoryId} heldId={heldId} />
          )}
        </g>

        {hasVehicle && <VehicleFrontLayer id={vehicleId} />}
      </svg>

      {/* Custom Illustrated SVG Pet Companion */}
      {companionId && (
        <div
          className="absolute -right-3 -bottom-2 pointer-events-none drop-shadow-sm"
          style={{ width: petSize, height: petSize }}
        >
          <PetSvg id={companionId} size={petSize} />
        </div>
      )}
    </div>
  );
};
