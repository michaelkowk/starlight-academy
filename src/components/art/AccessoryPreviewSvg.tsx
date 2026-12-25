import React from 'react';

interface AccessoryPreviewSvgProps {
  id: string;
  size?: number;
}

/**
 * Standalone, large, item-ONLY SVG illustrations for all 16 Outfits & Headwear!
 * Zero character/avatar inside — only the exquisite bow, tiara, dress, cape, or wings itself!
 */
export const AccessoryPreviewSvg: React.FC<AccessoryPreviewSvgProps> = ({ id, size = 114 }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className="overflow-visible select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="prevUnicorn" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f4dc92" />
          <stop offset="50%" stopColor="#eab0c4" />
          <stop offset="100%" stopColor="#88c5e8" />
        </linearGradient>
        <linearGradient id="prevRainbowCloak" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f2c4d4" />
          <stop offset="50%" stopColor="#f4e0a4" />
          <stop offset="100%" stopColor="#9bc7df" />
        </linearGradient>
        <linearGradient id="prevMermaid" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a5d8d0" />
          <stop offset="55%" stopColor="#9cc7de" />
          <stop offset="100%" stopColor="#d8b8e0" />
        </linearGradient>
      </defs>

      {id === 'acc_none' && (
        <g>
          <circle cx="50" cy="50" r="32" fill="#f5efe6" stroke="#d8cec2" strokeWidth="2.5" strokeDasharray="6 5" />
          <path d="M50 26 L54 44 L72 48 L54 52 L50 70 L46 52 L28 48 L46 44 Z" fill="#ebd07d" stroke="#c0983b" strokeWidth="2" strokeLinejoin="round" />
        </g>
      )}

      {id === 'acc_bow' && (
        <g transform="translate(50, 52)">
          {/* Double-layer lace strawberry bow */}
          <path d="M-8 10 L-22 32 L-8 26 L0 12 Z" fill="#df88a2" stroke="#ad5a74" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M8 10 L22 32 L8 26 L0 12 Z" fill="#df88a2" stroke="#ad5a74" strokeWidth="2.2" strokeLinejoin="round" />
          <ellipse cx="-24" cy="-4" rx="23" ry="17" fill="#eab0c3" stroke="#ad5a74" strokeWidth="2.4" />
          <ellipse cx="24" cy="-4" rx="23" ry="17" fill="#eab0c3" stroke="#ad5a74" strokeWidth="2.4" />
          <ellipse cx="-22" cy="-4" rx="13" ry="8" fill="#fae6ed" opacity="0.7" />
          <ellipse cx="22" cy="-4" rx="13" ry="8" fill="#fae6ed" opacity="0.7" />
          <circle cx="0" cy="-3" r="10" fill="#f4d883" stroke="#b58d38" strokeWidth="2.4" />
          <circle cx="-2" cy="-6" r="3" fill="#fffdf9" opacity="0.75" />
        </g>
      )}

      {id === 'acc_bunny_ears' && (
        <g transform="translate(50, 56)">
          <ellipse cx="-20" cy="-18" rx="12" ry="30" transform="rotate(-14 -20 -18)" fill="#fffdf9" stroke="#c8bbb0" strokeWidth="2.6" />
          <ellipse cx="-20" cy="-16" rx="6" ry="19" transform="rotate(-14 -20 -16)" fill="#f2c4d4" />
          <ellipse cx="20" cy="-18" rx="12" ry="30" transform="rotate(14 20 -18)" fill="#fffdf9" stroke="#c8bbb0" strokeWidth="2.6" />
          <ellipse cx="20" cy="-16" rx="6" ry="19" transform="rotate(14 20 -16)" fill="#f2c4d4" />
          <path d="M-34 20 A36 32 0 0 1 34 20" fill="none" stroke="#e59cb2" strokeWidth="7" strokeLinecap="round" />
          {/* Tiny center bow */}
          <ellipse cx="-7" cy="-10" rx="7" ry="4.5" fill="#e58ca6" stroke="#b05c76" strokeWidth="1.6" />
          <ellipse cx="7" cy="-10" rx="7" ry="4.5" fill="#e58ca6" stroke="#b05c76" strokeWidth="1.6" />
          <circle cx="0" cy="-10" r="3.2" fill="#f2d683" />
        </g>
      )}

      {id === 'acc_flowers' && (
        <g transform="translate(50, 54)">
          <ellipse cx="0" cy="4" rx="38" ry="18" fill="none" stroke="#76ae86" strokeWidth="7" />
          {[
            { x: -30, y: 0, c: '#ebafc1', r: 10 },
            { x: -12, y: -11, c: '#f2dc94', r: 10 },
            { x: 12, y: -11, c: '#9bc7df', r: 10 },
            { x: 30, y: 0, c: '#e5a39e', r: 10 },
            { x: 0, y: 18, c: '#f0bfd1', r: 9 },
          ].map((f, i) => (
            <g key={i} transform={`translate(${f.x}, ${f.y})`}>
              <circle r={f.r} fill={f.c} stroke="#b8989e" strokeWidth="1.4" />
              <circle r="3.6" fill="#fffdf8" />
            </g>
          ))}
        </g>
      )}

      {id === 'acc_beret' && (
        <g transform="translate(50, 56) rotate(-6)">
          <ellipse cx="0" cy="-4" rx="40" ry="20" fill="#e8a4b8" stroke="#b56b82" strokeWidth="2.6" />
          <path d="M-34 10 Q0 20 34 10" fill="none" stroke="#b56b82" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="0" cy="-26" r="5" fill="#b56b82" />
          {/* Cute strawberry pin */}
          <circle cx="18" cy="-2" r="8.5" fill="#d97585" stroke="#a64b5a" strokeWidth="1.8" />
          <path d="M13 -9 L18 -6 L23 -9" stroke="#6da884" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <circle cx="16" cy="-1" r="1.3" fill="#fffdf9" />
          <circle cx="20" cy="1" r="1.3" fill="#fffdf9" />
        </g>
      )}

      {id === 'acc_glasses' && (
        <g transform="translate(50, 52)">
          <rect x="-42" y="-15" width="36" height="28" rx="11" fill="#4f4866" stroke="#e5c573" strokeWidth="3.8" />
          <rect x="6" y="-15" width="36" height="28" rx="11" fill="#4f4866" stroke="#e5c573" strokeWidth="3.8" />
          <line x1="-6" y1="-2" x2="6" y2="-2" stroke="#e5c573" strokeWidth="4.5" />
          <line x1="-34" y1="-8" x2="-22" y2="5" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
          <line x1="14" y1="-8" x2="26" y2="5" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
          <text x="26" y="-18" fontSize="14" fill="#e5b83b">✦</text>
        </g>
      )}

      {id === 'acc_chef' && (
        <g transform="translate(50, 52)">
          {/* Fluffy Chef Hat + Lace Apron */}
          <circle cx="-18" cy="-18" r="14" fill="#fffdf9" stroke="#c8bfb4" strokeWidth="2.2" />
          <circle cx="0" cy="-25" r="17" fill="#fffdf9" stroke="#c8bfb4" strokeWidth="2.2" />
          <circle cx="18" cy="-18" r="14" fill="#fffdf9" stroke="#c8bfb4" strokeWidth="2.2" />
          <rect x="-24" y="-11" width="48" height="15" rx="4" fill="#fffdf9" stroke="#c8bfb4" strokeWidth="2.2" />
          <line x1="-22" y1="-1" x2="22" y2="-1" stroke="#df91a8" strokeWidth="3.2" />
          {/* Matching Apron below */}
          <path d="M-24 12 L24 12 L28 36 Q0 42 -28 36 Z" fill="#fffdf9" stroke="#c8bfb4" strokeWidth="2.2" />
          <line x1="-25" y1="18" x2="25" y2="18" stroke="#df91a8" strokeWidth="3.2" />
          <circle cx="0" cy="27" r="4.5" fill="#df91a8" />
        </g>
      )}

      {id === 'acc_sailor' && (
        <g transform="translate(50, 50)">
          {/* Sailor Cap + Collar with Red Bow */}
          <ellipse cx="0" cy="-16" rx="28" ry="11" fill="#fffdf9" stroke="#5d8ba8" strokeWidth="2.4" />
          <path d="M-22 -18 Q0 -36 22 -18 Z" fill="#fffdf9" stroke="#5d8ba8" strokeWidth="2.4" />
          <path d="M-21 -18 Q0 -12 21 -18" fill="none" stroke="#6ea3c4" strokeWidth="4.5" />
          {/* Sailor Collar */}
          <path d="M-32 4 L0 22 L32 4 L26 28 L0 36 L-26 28 Z" fill="#73a4c4" stroke="#467294" strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="-25" y1="12" x2="-4" y2="24" stroke="#fffdf9" strokeWidth="2.5" />
          <line x1="25" y1="12" x2="4" y2="24" stroke="#fffdf9" strokeWidth="2.5" />
          <path d="M-11 20 L0 25 L11 20 L9 32 L0 27 L-9 32 Z" fill="#d9757f" stroke="#9e434d" strokeWidth="1.8" />
        </g>
      )}

      {id === 'acc_crown' && (
        <g transform="translate(50, 56)">
          <path
            d="M-36 20 L-42 -14 L-18 2 L0 -28 L18 2 L42 -14 L36 20 Z"
            fill="#f4d883"
            stroke="#b88c32"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="-36" y="14" width="72" height="9" rx="4" fill="#ebd074" stroke="#b88c32" strokeWidth="2.2" />
          <circle cx="0" cy="-4" r="7" fill="#e08ca6" stroke="#fffdf9" strokeWidth="1.8" />
          <circle cx="-21" cy="4" r="5.5" fill="#66b5e3" stroke="#fffdf9" strokeWidth="1.5" />
          <circle cx="21" cy="4" r="5.5" fill="#66b5e3" stroke="#fffdf9" strokeWidth="1.5" />
          <circle cx="0" cy="-30" r="4" fill="#fffdf9" stroke="#b88c32" strokeWidth="1.6" />
        </g>
      )}

      {id === 'acc_ballet' && (
        <g transform="translate(50, 50)">
          {/* Pearl Tiara */}
          <path d="M-24 -22 Q0 -40 24 -22" fill="none" stroke="#ebd081" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="0" cy="-31" r="4.5" fill="#fffdf9" stroke="#d4c6b8" strokeWidth="1.5" />
          <circle cx="-12" cy="-26" r="3.4" fill="#fffdf9" stroke="#d4c6b8" strokeWidth="1.4" />
          <circle cx="12" cy="-26" r="3.4" fill="#fffdf9" stroke="#d4c6b8" strokeWidth="1.4" />
          {/* Ruffled Ballet Dress & Tutu */}
          <path d="M-16 -10 L16 -10 L14 8 L-14 8 Z" fill="#f2c4d4" stroke="#c27a92" strokeWidth="2.2" />
          <path
            d="M-40 16 Q-22 2 0 6 Q22 2 40 16 Q32 32 18 26 Q8 36 0 28 Q-8 36 -18 26 Q-32 32 -40 16 Z"
            fill="#f7dce8"
            stroke="#c27a92"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="10" r="4.5" fill="#f2d683" stroke="#b58d38" strokeWidth="1.5" />
        </g>
      )}

      {id === 'acc_wizard' && (
        <g transform="translate(50, 56)">
          {/* Starry Wizard Cloak + Pointed Hat */}
          <path d="M-28 12 L28 12 L38 36 Q0 42 -38 36 Z" fill="#9b83bd" stroke="#68528a" strokeWidth="2.4" />
          <ellipse cx="0" cy="4" rx="40" ry="10" fill="#8f78b0" stroke="#5f4a7d" strokeWidth="2.5" />
          <path d="M-26 2 Q-6 -42 12 -44 Q18 -20 26 2 Z" fill="#a38cc4" stroke="#5f4a7d" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M-22 0 Q0 7 22 0" fill="none" stroke="#f2d683" strokeWidth="5" />
          <text x="-7" y="-14" fontSize="16" fill="#f7e4a6">★</text>
          <text x="-22" y="30" fontSize="12" fill="#f7e4a6">✦</text>
          <text x="14" y="30" fontSize="12" fill="#f7e4a6">✦</text>
        </g>
      )}

      {id === 'acc_fairy' && (
        <g transform="translate(50, 52)">
          {/* Translucent Butterfly Fairy Wings + Crystal Flower Crown */}
          <ellipse cx="-24" cy="-6" rx="24" ry="18" transform="rotate(-24 -24 -6)" fill="rgba(164, 212, 232, 0.85)" stroke="#5d94b2" strokeWidth="2.4" />
          <ellipse cx="24" cy="-6" rx="24" ry="18" transform="rotate(24 24 -6)" fill="rgba(164, 212, 232, 0.85)" stroke="#5d94b2" strokeWidth="2.4" />
          <ellipse cx="-20" cy="18" rx="17" ry="12" transform="rotate(18 -20 18)" fill="rgba(227, 190, 224, 0.85)" stroke="#966e99" strokeWidth="2.2" />
          <ellipse cx="20" cy="18" rx="17" ry="12" transform="rotate(-18 20 18)" fill="rgba(227, 190, 224, 0.85)" stroke="#966e99" strokeWidth="2.2" />
          <circle cx="-26" cy="-8" r="5" fill="#fffdf8" opacity="0.75" />
          <circle cx="26" cy="-8" r="5" fill="#fffdf8" opacity="0.75" />
          <circle cx="0" cy="4" r="6" fill="#66b5e3" stroke="#fffdf8" strokeWidth="2" />
        </g>
      )}

      {id === 'acc_mermaid' && (
        <g transform="translate(50, 50)">
          {/* Seashell Tiara + Shimmering Mermaid Gown */}
          <path d="M-18 -22 Q-22 -38 -8 -34 Q0 -44 8 -34 Q22 -38 18 -22 Z" fill="#a7d4de" stroke="#538ba6" strokeWidth="2.2" />
          <circle cx="0" cy="-28" r="4.8" fill="#fffdf9" stroke="#cfc6bc" strokeWidth="1.5" />
          <path d="M-20 -10 L20 -10 L24 20 C36 32, 16 42, 0 32 C-16 42, -36 32, -24 20 Z" fill="url(#prevMermaid)" stroke="#538ba6" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M-12 6 Q-6 12 0 6 Q6 12 12 6" fill="none" stroke="#fffdf9" strokeWidth="2.2" opacity="0.85" />
          <path d="M-10 16 Q-5 22 0 16 Q5 22 10 16" fill="none" stroke="#fffdf9" strokeWidth="2" opacity="0.75" />
        </g>
      )}

      {id === 'acc_angel' && (
        <g transform="translate(50, 54)">
          {/* Radiant Golden Halo + Soft Double Angel Wings */}
          <ellipse cx="0" cy="-34" rx="28" ry="8" fill="none" stroke="#f0d57d" strokeWidth="5.5" />
          <path
            d="M-6 0 C-42 -26, -46 6, -26 20 C-40 26, -30 42, -4 30 Z"
            fill="#fffdf8"
            stroke="#cfc4b8"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M6 0 C42 -26, 46 6, 26 20 C40 26, 30 42, 4 30 Z"
            fill="#fffdf8"
            stroke="#cfc4b8"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="12" r="6" fill="#f4d883" stroke="#c0983b" strokeWidth="1.8" />
        </g>
      )}

      {id === 'acc_unicorn' && (
        <g transform="translate(50, 52)">
          {/* Rainbow Unicorn Horn + Starry Rainbow Cape */}
          <path d="M-28 8 L28 8 L38 38 Q0 44 -38 38 Z" fill="url(#prevRainbowCloak)" stroke="#b8849a" strokeWidth="2.4" />
          <path d="M-12 2 L0 -38 L12 2 Z" fill="url(#prevUnicorn)" stroke="#b88e36" strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="-8" y1="-8" x2="8" y2="-12" stroke="#ffffff" strokeWidth="2.4" opacity="0.85" />
          <line x1="-5" y1="-20" x2="5" y2="-23" stroke="#ffffff" strokeWidth="2.4" opacity="0.85" />
          <circle cx="-18" cy="2" r="8" fill="#ebafc1" stroke="#b87688" strokeWidth="1.8" />
          <circle cx="18" cy="2" r="8" fill="#9bc7df" stroke="#5c8ea8" strokeWidth="1.8" />
        </g>
      )}

      {id === 'acc_queen_gown' && (
        <g transform="translate(50, 50)">
          {/* Diamond Queen Tiara */}
          <path
            d="M-24 -24 L-28 -39 L-14 -32 L-7 -44 L0 -36 L7 -44 L14 -32 L28 -39 L24 -24 Z"
            fill="#f5dc8c"
            stroke="#b88c32"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <polygon points="0,-46 5,-38 0,-31 -5,-38" fill="#66b5e3" stroke="#fffdf9" strokeWidth="1.4" />
          {/* Grand Multi-tier Lace Wedding / Queen Gown */}
          <path d="M-16 -14 L16 -14 L14 2 L-14 2 Z" fill="#fbf3f6" stroke="#cfa655" strokeWidth="2.2" />
          <path
            d="M-16 2 L16 2 L42 38 Q0 48 -42 38 Z"
            fill="#fffdf9"
            stroke="#cfa655"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M-30 18 Q-15 26 0 18 Q15 26 30 18" fill="none" stroke="#e8a4b8" strokeWidth="2.6" />
          <path d="M-36 32 Q0 42 36 32" fill="none" stroke="#ebd081" strokeWidth="3.5" strokeDasharray="5 4" />
          <circle cx="0" cy="-4" r="5" fill="#66b5e3" stroke="#ebd081" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
};
