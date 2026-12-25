import React from 'react';

/**
 * Renders handheld toys & magic gestures in Hero's SVG coordinate space (120×120),
 * or standalone inside a 72×72 preview box for the Wardrobe Shop!
 */
export function HeldToyLayer({ id }: { id?: string }) {
  if (!id || id === 'held_none') return null;

  switch (id) {
    case 'held_heart':
      return (
        <g transform="translate(95, 58) rotate(10)">
          <path
            d="M0 10 C-14 0, -14 -12, -5 -12 C-1 -12, 0 -8, 0 -8 C0 -8, 1 -12, 5 -12 C14 -12, 14 0, 0 10 Z"
            fill="#e58ca5"
            stroke="#b55d77"
            strokeWidth="2.2"
          />
          <circle cx="-5" cy="-6" r="2.2" fill="#fff" opacity="0.7" />
          <text x="-18" y="-12" fontSize="10">✨</text>
        </g>
      );

    case 'held_lollipop':
      return (
        <g transform="translate(100, 52) rotate(18)">
          <rect x="-2" y="8" width="4" height="24" rx="2" fill="#f7f2ea" stroke="#c8beb0" strokeWidth="1.4" />
          <circle cx="0" cy="-2" r="13" fill="#f4bfd0" stroke="#c27a92" strokeWidth="2" />
          <path
            d="M0 -2 m-9 0 a9 9 0 1 1 18 0 a6 6 0 1 1 -12 0 a3 3 0 1 1 6 0"
            fill="none"
            stroke="#f7e29c"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="-4" cy="-6" r="2" fill="#fff" opacity="0.75" />
        </g>
      );

    case 'held_balloon':
      return (
        <g transform="translate(102, 56)">
          <path d="M0 12 Q-4 -4 -8 -18" fill="none" stroke="#b8aea2" strokeWidth="1.6" />
          <path d="M0 12 Q2 -6 4 -24" fill="none" stroke="#b8aea2" strokeWidth="1.6" />
          <path d="M0 12 Q8 -2 12 -14" fill="none" stroke="#b8aea2" strokeWidth="1.6" />
          <ellipse cx="-8" cy="-26" rx="9" ry="11" fill="#eab3c5" stroke="#be7a90" strokeWidth="1.8" />
          <ellipse cx="4" cy="-34" rx="9" ry="11" fill="#9bc7df" stroke="#6293ae" strokeWidth="1.8" />
          <ellipse cx="13" cy="-22" rx="8.5" ry="10.5" fill="#f0d98c" stroke="#bfa249" strokeWidth="1.8" />
        </g>
      );

    case 'held_icecream':
      return (
        <g transform="translate(99, 56) rotate(12)">
          <path d="M-9 2 L9 2 L0 22 Z" fill="#e5bf82" stroke="#b58d4d" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="-4" cy="-2" r="7.5" fill="#f5c6d6" stroke="#c78399" strokeWidth="1.6" />
          <circle cx="5" cy="-2" r="7.5" fill="#fbf3df" stroke="#ccbda2" strokeWidth="1.6" />
          <circle cx="0" cy="-9" r="6.5" fill="#c7e2cf" stroke="#80ad8e" strokeWidth="1.6" />
          <circle cx="0" cy="-16" r="3" fill="#d97182" />
        </g>
      );

    case 'held_teddy':
      return (
        <g transform="translate(99, 64) rotate(8)">
          <circle cx="-7" cy="-10" r="4.5" fill="#cfa47a" stroke="#996d45" strokeWidth="1.6" />
          <circle cx="7" cy="-10" r="4.5" fill="#cfa47a" stroke="#996d45" strokeWidth="1.6" />
          <ellipse cx="0" cy="7" rx="10" ry="11" fill="#cfa47a" stroke="#996d45" strokeWidth="1.8" />
          <circle cx="0" cy="-4" r="9.5" fill="#cfa47a" stroke="#996d45" strokeWidth="1.8" />
          <ellipse cx="0" cy="-2" rx="4.5" ry="3.5" fill="#f5e3cc" />
          <circle cx="-3.5" cy="-5.5" r="1.4" fill="#3d2c20" />
          <circle cx="3.5" cy="-5.5" r="1.4" fill="#3d2c20" />
          <circle cx="0" cy="-3" r="1.4" fill="#593c28" />
          <path d="M-4 4 L0 6 L4 4 L4 8 L0 6 L-4 8 Z" fill="#df91a8" />
        </g>
      );

    case 'held_bouquet':
      return (
        <g transform="translate(99, 58) rotate(14)">
          <path d="M-11 0 L11 0 L0 20 Z" fill="#f2e6d8" stroke="#c5b49f" strokeWidth="1.8" />
          <circle cx="-6" cy="-4" r="6" fill="#e89fb4" stroke="#b86b82" strokeWidth="1.5" />
          <circle cx="6" cy="-4" r="6" fill="#f3d68a" stroke="#c29f48" strokeWidth="1.5" />
          <circle cx="0" cy="-10" r="6.5" fill="#f0b6c7" stroke="#c27a90" strokeWidth="1.5" />
          <ellipse cx="-10" cy="-8" rx="4" ry="2.2" transform="rotate(-35 -10 -8)" fill="#85b892" />
          <ellipse cx="10" cy="-8" rx="4" ry="2.2" transform="rotate(35 10 -8)" fill="#85b892" />
        </g>
      );

    case 'held_bubble':
      return (
        <g transform="translate(100, 56) rotate(12)">
          <rect x="-2.2" y="2" width="4.4" height="22" rx="2.2" fill="#89bdd6" stroke="#538ba6" strokeWidth="1.5" />
          <circle cx="0" cy="-5" r="8" fill="none" stroke="#df9bb1" strokeWidth="3" />
          <circle cx="-12" cy="-22" r="7" fill="rgba(164, 214, 236, 0.35)" stroke="#88bdd6" strokeWidth="1.6" />
          <circle cx="6" cy="-28" r="5" fill="rgba(235, 184, 206, 0.38)" stroke="#d994ac" strokeWidth="1.4" />
          <circle cx="-14" cy="-24" r="1.8" fill="#fff" />
        </g>
      );

    case 'held_ukulele':
      return (
        <g transform="translate(96, 66) rotate(-25)">
          <rect x="-2.5" y="-22" width="5" height="20" rx="2" fill="#d4a66a" stroke="#966c36" strokeWidth="1.6" />
          <ellipse cx="0" cy="4" rx="10" ry="8" fill="#ebd09a" stroke="#a67c44" strokeWidth="1.8" />
          <ellipse cx="0" cy="12" rx="12.5" ry="10" fill="#ebd09a" stroke="#a67c44" strokeWidth="1.8" />
          <circle cx="0" cy="7" r="4" fill="#7a5735" />
          <line x1="-1" y1="-20" x2="-1" y2="14" stroke="#fff8e8" strokeWidth="0.9" />
          <line x1="1" y1="-20" x2="1" y2="14" stroke="#fff8e8" strokeWidth="0.9" />
        </g>
      );

    case 'held_parasol':
      return (
        <g transform="translate(101, 46) rotate(14)">
          <path d="M0 -18 L0 26 Q0 31 -5 30" fill="none" stroke="#c89e50" strokeWidth="3" strokeLinecap="round" />
          {/* Peach's ruffled pastel parasol */}
          <path
            d="M-24 -6 Q-12 -26 0 -26 Q12 -26 24 -6 Q16 -10 12 -6 Q6 -10 0 -6 Q-6 -10 -12 -6 Q-16 -10 -24 -6 Z"
            fill="#f2bfd0"
            stroke="#c27a92"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M-8 -6 Q0 -25 8 -6" fill="#fae5ec" opacity="0.7" />
          <circle cx="0" cy="-27" r="2.8" fill="#ebd081" stroke="#b58d38" strokeWidth="1.4" />
        </g>
      );

    case 'held_starrod':
      return (
        <g transform="translate(102, 50) rotate(18)">
          {/* Kirby's legendary Star Rod */}
          <rect x="-3" y="-6" width="6" height="32" rx="3" fill="#e894a8" stroke="#b55d73" strokeWidth="1.8" />
          <line x1="-3" y1="2" x2="3" y2="-2" stroke="#f7e4a6" strokeWidth="2.2" />
          <line x1="-3" y1="10" x2="3" y2="6" stroke="#f7e4a6" strokeWidth="2.2" />
          <line x1="-3" y1="18" x2="3" y2="14" stroke="#f7e4a6" strokeWidth="2.2" />
          <path
            d="M0 -24 L4 -14 L15 -13 L6 -6 L9 4 L0 -2 L-9 4 L-6 -6 L-15 -13 L-4 -14 Z"
            fill="#f4d87c"
            stroke="#c4983a"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'held_butterfly_wand':
      return (
        <g transform="translate(102, 50) rotate(16)">
          <rect x="-2.4" y="-4" width="4.8" height="32" rx="2.4" fill="#ebd38a" stroke="#b89440" strokeWidth="1.6" />
          <ellipse cx="-8" cy="-14" rx="9" ry="7" transform="rotate(-20 -8 -14)" fill="#c9b1e0" stroke="#8b6ca8" strokeWidth="1.8" />
          <ellipse cx="8" cy="-14" rx="9" ry="7" transform="rotate(20 8 -14)" fill="#c9b1e0" stroke="#8b6ca8" strokeWidth="1.8" />
          <ellipse cx="-6" cy="-5" rx="6" ry="5" fill="#f0bfd1" stroke="#bf7d95" strokeWidth="1.6" />
          <ellipse cx="6" cy="-5" rx="6" ry="5" fill="#f0bfd1" stroke="#bf7d95" strokeWidth="1.6" />
          <circle cx="0" cy="-10" r="4" fill="#9bc7df" stroke="#f7e4a6" strokeWidth="1.8" />
        </g>
      );

    case 'held_kirby_sword':
      return (
        <g transform="translate(103, 52) rotate(22)">
          {/* Classic Kirby Sword */}
          <path d="M-4 4 L-4 -26 L0 -34 L4 -26 L4 4 Z" fill="#a7d4eb" stroke="#4d82a3" strokeWidth="1.9" strokeLinejoin="round" />
          <line x1="0" y1="-28" x2="0" y2="2" stroke="#eef9fc" strokeWidth="1.6" />
          <rect x="-11" y="2" width="22" height="6" rx="3" fill="#ebd07d" stroke="#b58d38" strokeWidth="1.8" />
          <rect x="-2.8" y="8" width="5.6" height="14" rx="2" fill="#709eb8" stroke="#466e85" strokeWidth="1.6" />
          <circle cx="0" cy="23" r="4" fill="#ebd07d" stroke="#b58d38" strokeWidth="1.5" />
        </g>
      );

    case 'held_dedede_hammer':
      return (
        <g transform="translate(102, 54) rotate(18)">
          {/* King Dedede's iconic Star Wooden Hammer */}
          <rect x="-3" y="-4" width="6" height="28" rx="2.5" fill="#d4aa78" stroke="#966c3e" strokeWidth="1.8" />
          <rect x="-16" y="-22" width="32" height="20" rx="5" fill="#c79563" stroke="#8a5e33" strokeWidth="2.2" />
          <rect x="-16" y="-22" width="6" height="20" rx="2" fill="#d9757f" stroke="#9e4852" strokeWidth="1.6" />
          <rect x="10" y="-22" width="6" height="20" rx="2" fill="#d9757f" stroke="#9e4852" strokeWidth="1.6" />
          <polygon points="0,-18 2,-13 7,-13 3,-10 5,-5 0,-8 -5,-5 -3,-10 -7,-13 -2,-13" fill="#f4d87c" stroke="#b88e36" strokeWidth="1.1" />
        </g>
      );

    case 'held_fire_rod':
      return (
        <g transform="translate(102, 52) rotate(18)">
          {/* Kirby Fire Flame Rod */}
          <rect x="-2.6" y="-2" width="5.2" height="28" rx="2.6" fill="#c77b68" stroke="#8f4c3c" strokeWidth="1.7" />
          <path d="M0 -30 C11 -20, 12 -4, 0 -2 C-12 -4, -11 -20, 0 -30 Z" fill="#e57c6a" stroke="#b34d3e" strokeWidth="1.8" />
          <path d="M0 -22 C6 -15, 6 -6, 0 -4 C-6 -6, -6 -15, 0 -22 Z" fill="#f5d57a" />
          <circle cx="0" cy="-2" r="4.5" fill="#ebd07d" stroke="#b58d38" strokeWidth="1.5" />
        </g>
      );

    case 'held_ice_wand':
      return (
        <g transform="translate(102, 52) rotate(18)">
          {/* Kirby Ice Crystal Snowflake Wand */}
          <rect x="-2.4" y="-2" width="4.8" height="28" rx="2.4" fill="#8dc4de" stroke="#538ba6" strokeWidth="1.6" />
          <g transform="translate(0, -14)" stroke="#5ca1cc" strokeWidth="2.4" strokeLinecap="round">
            <line x1="0" y1="-12" x2="0" y2="12" />
            <line x1="-10" y1="-6" x2="10" y2="6" />
            <line x1="-10" y1="6" x2="10" y2="-6" />
          </g>
          <polygon points="0,-20 5,-14 0,-8 -5,-14" fill="#d9f3fc" stroke="#5ca1cc" strokeWidth="1.5" />
        </g>
      );

    case 'held_beam_wand':
      return (
        <g transform="translate(102, 52) rotate(20)">
          {/* Classic Kirby Beam Ability Wand */}
          <rect x="-2.5" y="-6" width="5" height="32" rx="2.5" fill="#e38282" stroke="#a64b4b" strokeWidth="1.8" />
          <circle cx="0" cy="-12" r="9" fill="#f4d87c" stroke="#c4943a" strokeWidth="2" />
          <circle cx="-2.5" cy="-14.5" r="3" fill="#fffdf8" opacity="0.85" />
          <text x="8" y="-16" fontSize="11" fill="#e5b83b">⚡</text>
        </g>
      );

    case 'held_friend_heart':
      return (
        <g transform="translate(100, 52) rotate(10)">
          {/* Kirby Star Allies Iconic Friend Heart */}
          <circle cx="0" cy="-2" r="18" fill="#f5d2df" opacity="0.45" />
          <path
            d="M0 12 C-17 0, -17 -15, -6 -15 C-1.5 -15, 0 -10, 0 -10 C0 -10, 1.5 -15, 6 -15 C17 -15, 17 0, 0 12 Z"
            fill="#e889a6"
            stroke="#b55573"
            strokeWidth="2.2"
          />
          <path d="M-8 -8 Q-6 -12 -2 -10" fill="none" stroke="#fffdf9" strokeWidth="2.4" strokeLinecap="round" />
          <text x="-16" y="-14" fontSize="10" fill="#e5b83b">✦</text>
          <text x="10" y="-12" fontSize="10" fill="#e5b83b">✦</text>
        </g>
      );

    case 'held_galaxia':
      return (
        <g transform="translate(104, 52) rotate(22)">
          {/* Meta Knight's Legendary Golden Galaxia Sword */}
          <path
            d="M0 -38 L6 -26 L3 -21 L7 -14 L3 -9 L6 2 L-6 2 L-3 -9 L-7 -14 L-3 -21 L-6 -26 Z"
            fill="#f5da7d"
            stroke="#b58628"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="0" y1="-32" x2="0" y2="0" stroke="#fff9de" strokeWidth="1.6" />
          {/* Winged Crossguard with Red Gem */}
          <path d="M-15 2 Q-8 -5 0 2 Q8 -5 15 2 L11 8 L-11 8 Z" fill="#ebd074" stroke="#a67920" strokeWidth="1.8" />
          <circle cx="0" cy="4" r="3.4" fill="#d9646b" stroke="#8f363c" strokeWidth="1.3" />
          <rect x="-2.6" y="8" width="5.2" height="14" rx="2" fill="#4f5878" stroke="#2d344d" strokeWidth="1.5" />
        </g>
      );

    case 'held_ultra_sword':
      return (
        <g transform="translate(104, 50) rotate(20)">
          {/* Star Allies Rainbow Ultra Giant Sword */}
          <path d="M-7 4 L-7 -32 L0 -42 L7 -32 L7 4 Z" fill="url(#unicornGrad)" stroke="#9e74a8" strokeWidth="2" strokeLinejoin="round" />
          <line x1="0" y1="-36" x2="0" y2="2" stroke="#ffffff" strokeWidth="2" opacity="0.85" />
          <path d="M-16 3 L16 3 L12 10 L-12 10 Z" fill="#f4d87c" stroke="#b58628" strokeWidth="1.9" />
          <polygon points="0,0 2.5,5 8,5 3.5,8 5,13 0,10 -5,13 -3.5,8 -8,5 -2.5,5" fill="#66b5e3" stroke="#2d74a3" strokeWidth="1.2" />
          <rect x="-3" y="10" width="6" height="14" rx="2" fill="#d88ca3" stroke="#9e546b" strokeWidth="1.6" />
        </g>
      );

    case 'held_harp':
      return (
        <g transform="translate(100, 56) rotate(8)">
          {/* Golden Starlight Magic Harp */}
          <path
            d="M-10 18 L-10 -14 C-10 -24, 14 -22, 12 -4 C10 8, 2 16, -10 18 Z"
            fill="none"
            stroke="#e0b85c"
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <line x1="-5" y1="-15" x2="-5" y2="15" stroke="#fff9e6" strokeWidth="1.3" />
          <line x1="0" y1="-16" x2="0" y2="12" stroke="#fff9e6" strokeWidth="1.3" />
          <line x1="5" y1="-14" x2="5" y2="8" stroke="#fff9e6" strokeWidth="1.3" />
          <circle cx="-10" cy="-16" r="4" fill="#f2c4d4" stroke="#c4943a" strokeWidth="1.5" />
          <text x="10" y="-14" fontSize="11" fill="#d98ea4">♪</text>
          <text x="-20" y="-18" fontSize="10" fill="#7bb2cc">♫</text>
        </g>
      );

    default:
      return null;
  }
}

export const HeldToyPreview: React.FC<{ id: string; size?: number }> = ({ id, size = 112 }) => {
  if (id === 'held_none') {
    return (
      <div style={{ width: size, height: size }} className="flex items-center justify-center text-5xl">
        🙌
      </div>
    );
  }
  return (
    <svg viewBox="76 14 50 66" width={size} height={size} className="overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="unicornGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f4dc92" />
          <stop offset="50%" stopColor="#eab0c4" />
          <stop offset="100%" stopColor="#88c5e8" />
        </linearGradient>
      </defs>
      <HeldToyLayer id={id} />
    </svg>
  );
};
