import React from 'react';

/**
 * Layered Vehicle / Ride SVGs in a shared 140×140 coordinate space
 * where the Hero sits centered around (70, 62).
 */
export function VehicleBackLayer({ id }: { id?: string }) {
  if (!id || id === 'veh_none') return null;

  switch (id) {
    case 'veh_balloon':
      return (
        <g>
          {/* Pastel striped hot air balloon canopy above hero */}
          <line x1="48" y1="30" x2="52" y2="86" stroke="#b89f82" strokeWidth="2.2" />
          <line x1="92" y1="30" x2="88" y2="86" stroke="#b89f82" strokeWidth="2.2" />
          <path
            d="M32 10 C28 -26, 112 -26, 108 10 C104 28, 90 36, 70 36 C50 36, 36 28, 32 10 Z"
            fill="#f2c4d4"
            stroke="#c27f95"
            strokeWidth="2.4"
          />
          <path d="M52 -16 C48 4, 52 24, 58 35 L82 35 C88 24, 92 4, 88 -16 Z" fill="#f7e5a8" opacity="0.85" />
          <path d="M64 -18 C62 4, 64 24, 66 36 L74 36 C76 24, 78 4, 76 -18 Z" fill="#9fcce2" opacity="0.85" />
        </g>
      );

    case 'veh_castle_ship':
      return (
        <g>
          {/* Floating Pastel Crystal Castle Airship towers in back */}
          <rect x="26" y="34" width="16" height="48" fill="#fbf5f7" stroke="#c594a6" strokeWidth="2" />
          <polygon points="23,34 34,14 45,34" fill="#9bc7df" stroke="#5d8ea8" strokeWidth="2" />
          <rect x="98" y="34" width="16" height="48" fill="#fbf5f7" stroke="#c594a6" strokeWidth="2" />
          <polygon points="95,34 106,14 117,34" fill="#9bc7df" stroke="#5d8ea8" strokeWidth="2" />
          <path d="M34 14 L34 6 L43 9 L34 12" fill="#f2d683" stroke="#b88e36" strokeWidth="1.2" />
          <path d="M106 14 L106 6 L115 9 L106 12" fill="#f2d683" stroke="#b88e36" strokeWidth="1.2" />
        </g>
      );

    case 'veh_carriage':
      return (
        <g>
          {/* Cinderella crystal pumpkin carriage back arch */}
          <ellipse cx="70" cy="72" rx="54" ry="44" fill="#f7eed9" stroke="#cfa655" strokeWidth="3.5" />
          <path d="M22 66 Q70 22 118 66" fill="#fcf8ee" stroke="#cfa655" strokeWidth="2.5" />
          <path d="M58 28 L70 16 L82 28" fill="#ebd081" stroke="#b88f3b" strokeWidth="2.2" strokeLinejoin="round" />
        </g>
      );

    case 'veh_rocket':
      return (
        <g>
          {/* Rocket fins & flame */}
          <path d="M40 94 L20 116 L46 112 Z" fill="#df93a8" stroke="#b06077" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M100 94 L120 116 L94 112 Z" fill="#df93a8" stroke="#b06077" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M56 114 Q70 138 84 114 Z" fill="#f2ca79" stroke="#d49342" strokeWidth="2" />
          <ellipse cx="70" cy="76" rx="34" ry="46" fill="#fbf6ef" stroke="#c9bfb4" strokeWidth="2.6" />
          <path d="M44 40 Q70 14 96 40 Z" fill="#e094aa" stroke="#b5677d" strokeWidth="2.2" />
        </g>
      );

    case 'veh_warpstar':
      return (
        <g transform="translate(70, 96)">
          {/* Kirby's iconic glowing golden Warp Star */}
          <ellipse cx="0" cy="6" rx="56" ry="20" fill="#f5e3a3" opacity="0.45" />
          <path
            d="M0 -24 L16 -6 L54 -4 L24 10 L36 32 L0 18 L-36 32 L-24 10 L-54 -4 L-16 -6 Z"
            fill="#f3d67d"
            stroke="#c4983a"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M-24 -2 L0 -14 L24 -2" fill="none" stroke="#fffbeb" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        </g>
      );

    case 'veh_cloud':
      return (
        <g transform="translate(0, 6)">
          {/* Rainbow arc behind cloud */}
          <path d="M22 92 A48 42 0 0 1 118 92" fill="none" stroke="#eab6c6" strokeWidth="6" opacity="0.65" />
          <path d="M28 92 A42 36 0 0 1 112 92" fill="none" stroke="#f2dc94" strokeWidth="6" opacity="0.65" />
          <path d="M34 92 A36 30 0 0 1 106 92" fill="none" stroke="#9ecae0" strokeWidth="6" opacity="0.65" />
        </g>
      );

    default:
      return null;
  }
}

export function VehicleFrontLayer({ id }: { id?: string }) {
  if (!id || id === 'veh_none') return null;

  switch (id) {
    case 'veh_cloud':
      return (
        <g transform="translate(0, 4)">
          <circle cx="34" cy="106" r="18" fill="#fffdf9" stroke="#d5cec6" strokeWidth="2.4" />
          <circle cx="56" cy="104" r="22" fill="#fffdf9" stroke="#d5cec6" strokeWidth="2.4" />
          <circle cx="84" cy="104" r="22" fill="#fffdf9" stroke="#d5cec6" strokeWidth="2.4" />
          <circle cx="106" cy="106" r="18" fill="#fffdf9" stroke="#d5cec6" strokeWidth="2.4" />
          <rect x="34" y="102" width="72" height="22" fill="#fffdf9" />
          <line x1="30" y1="124" x2="110" y2="124" stroke="#d5cec6" strokeWidth="2.4" strokeLinecap="round" />
          {/* Smiling cloud face */}
          <circle cx="62" cy="110" r="2.2" fill="#6d646b" />
          <circle cx="78" cy="110" r="2.2" fill="#6d646b" />
          <path d="M66 114 Q70 118 74 114" fill="none" stroke="#b87688" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'veh_bike':
      return (
        <g>
          {/* Wheels */}
          <circle cx="34" cy="114" r="16" fill="#fbf9f4" stroke="#c58298" strokeWidth="4" />
          <circle cx="34" cy="114" r="5" fill="#ebd081" />
          <circle cx="106" cy="114" r="16" fill="#fbf9f4" stroke="#c58298" strokeWidth="4" />
          <circle cx="106" cy="114" r="5" fill="#ebd081" />
          {/* Frame */}
          <path d="M34 114 L64 96 L96 96 L106 114 M64 96 L72 114 L34 114" fill="none" stroke="#d98ea4" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Flower basket */}
          <rect x="96" y="78" width="22" height="16" rx="4" fill="#e6c48c" stroke="#b58d4c" strokeWidth="2" />
          <circle cx="102" cy="76" r="5" fill="#f0b5c7" />
          <circle cx="111" cy="75" r="5" fill="#f4dc8c" />
        </g>
      );

    case 'veh_moonboat':
      return (
        <g>
          <path
            d="M16 90 C28 124, 112 124, 124 90 C104 104, 36 104, 16 90 Z"
            fill="#f2d683"
            stroke="#c49a3c"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="48" cy="108" r="3" fill="#fffbeb" />
          <circle cx="70" cy="112" r="3.5" fill="#fffbeb" />
          <circle cx="92" cy="108" r="3" fill="#fffbeb" />
        </g>
      );

    case 'veh_kart':
      return (
        <g>
          {/* Princess Peach Mario-style Kart chassis */}
          <path
            d="M18 102 Q24 84 48 86 L92 86 Q116 84 124 102 L120 116 L20 116 Z"
            fill="#eab0c4"
            stroke="#b86b84"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <rect x="44" y="92" width="52" height="14" rx="7" fill="#fbf5f7" stroke="#d495a8" strokeWidth="2" />
          {/* Crown emblem */}
          <path d="M62 102 L60 95 L66 98 L70 93 L74 98 L80 95 L78 102 Z" fill="#ebd07d" stroke="#b88e36" strokeWidth="1.5" />
          {/* Chunky racing wheels */}
          <circle cx="34" cy="116" r="13" fill="#4f464e" stroke="#2d262c" strokeWidth="2.5" />
          <circle cx="34" cy="116" r="5.5" fill="#ebd081" />
          <circle cx="106" cy="116" r="13" fill="#4f464e" stroke="#2d262c" strokeWidth="2.5" />
          <circle cx="106" cy="116" r="5.5" fill="#ebd081" />
        </g>
      );

    case 'veh_balloon':
      return (
        <g>
          {/* Woven wicker basket in front of lower hero */}
          <rect x="44" y="88" width="52" height="32" rx="10" fill="#dfc08c" stroke="#ab854a" strokeWidth="2.6" />
          <line x1="44" y1="98" x2="96" y2="98" stroke="#b89258" strokeWidth="2" />
          <line x1="44" y1="108" x2="96" y2="108" stroke="#b89258" strokeWidth="2" />
          <line x1="60" y1="88" x2="60" y2="120" stroke="#b89258" strokeWidth="2" />
          <line x1="80" y1="88" x2="80" y2="120" stroke="#b89258" strokeWidth="2" />
        </g>
      );

    case 'veh_train':
      return (
        <g>
          {/* Candy Steam Train front */}
          <rect x="20" y="86" width="100" height="30" rx="10" fill="#9bc7df" stroke="#5c8ea8" strokeWidth="2.6" />
          <rect x="98" y="68" width="14" height="20" rx="4" fill="#e8a4b8" stroke="#b86b82" strokeWidth="2.2" />
          <circle cx="105" cy="58" r="6" fill="#fffdf9" opacity="0.85" />
          <circle cx="113" cy="48" r="8" fill="#fffdf9" opacity="0.7" />
          <rect x="28" y="94" width="84" height="8" rx="4" fill="#f4dc92" />
          <circle cx="38" cy="118" r="11" fill="#e597ab" stroke="#b05e75" strokeWidth="2.5" />
          <circle cx="70" cy="118" r="11" fill="#e597ab" stroke="#b05e75" strokeWidth="2.5" />
          <circle cx="102" cy="118" r="11" fill="#e597ab" stroke="#b05e75" strokeWidth="2.5" />
        </g>
      );

    case 'veh_rocket':
      return (
        <g>
          <path d="M40 88 Q70 98 100 88 L96 112 L44 112 Z" fill="#e8a4b8" stroke="#b86b82" strokeWidth="2.4" />
          <circle cx="70" cy="100" r="7" fill="#a7d4eb" stroke="#f7e4a6" strokeWidth="2.2" />
        </g>
      );

    case 'veh_minecart':
      return (
        <g>
          {/* Minecraft pastel voxel diamond minecart */}
          <rect x="22" y="84" width="96" height="30" fill="#a8b5bd" stroke="#687680" strokeWidth="2.8" />
          <rect x="26" y="88" width="88" height="8" fill="#d3dde3" />
          <rect x="64" y="96" width="12" height="12" fill="#8ad4dc" stroke="#4c9aa3" strokeWidth="2" />
          <rect x="67" y="99" width="4" height="4" fill="#e6f9fb" />
          <rect x="30" y="110" width="16" height="16" fill="#5e6870" stroke="#394147" strokeWidth="2.2" />
          <rect x="94" y="110" width="16" height="16" fill="#5e6870" stroke="#394147" strokeWidth="2.2" />
        </g>
      );

    case 'veh_castle_ship':
      return (
        <g>
          {/* Floating Crystal Castle Ship Hull + Rainbow Cloud Cushion */}
          <path
            d="M16 86 L124 86 L110 112 Q70 124 30 112 Z"
            fill="#f5d9e3"
            stroke="#c49a3c"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M26 96 Q70 108 114 96" fill="none" stroke="#f2d683" strokeWidth="3.5" />
          <circle cx="50" cy="100" r="4" fill="#9bc7df" stroke="#fffdf9" strokeWidth="1.5" />
          <circle cx="70" cy="104" r="5" fill="#9bc7df" stroke="#fffdf9" strokeWidth="1.5" />
          <circle cx="90" cy="100" r="4" fill="#9bc7df" stroke="#fffdf9" strokeWidth="1.5" />
          <ellipse cx="48" cy="122" rx="18" ry="8" fill="#fffdf9" opacity="0.9" />
          <ellipse cx="70" cy="124" rx="22" ry="9" fill="#fffdf9" opacity="0.95" />
          <ellipse cx="92" cy="122" rx="18" ry="8" fill="#fffdf9" opacity="0.9" />
        </g>
      );

    case 'veh_carriage':
      return (
        <g>
          <path
            d="M24 90 Q70 104 116 90 L110 112 Q70 122 30 112 Z"
            fill="#f2c4d4"
            stroke="#c49a3c"
            strokeWidth="2.8"
          />
          <circle cx="36" cy="116" r="14" fill="none" stroke="#cfa655" strokeWidth="4" />
          <circle cx="36" cy="116" r="4" fill="#ebd081" />
          <circle cx="104" cy="116" r="14" fill="none" stroke="#cfa655" strokeWidth="4" />
          <circle cx="104" cy="116" r="4" fill="#ebd081" />
          <path d="M62 106 L70 98 L78 106 L70 112 Z" fill="#9bc7df" stroke="#f7e4a6" strokeWidth="1.8" />
        </g>
      );

    default:
      return null;
  }
}

export const VehiclePreview: React.FC<{ id: string; size?: number }> = ({ id, size = 116 }) => {
  if (id === 'veh_none') {
    return (
      <div style={{ width: size, height: size }} className="flex items-center justify-center text-5xl">
        👣
      </div>
    );
  }
  const viewBoxes: Record<string, string> = {
    veh_balloon: '24 -22 92 148',
    veh_carriage: '10 12 120 124',
    veh_rocket: '16 14 108 124',
    veh_castle_ship: '10 4 120 130',
    veh_warpstar: '10 66 120 70',
    veh_cloud: '12 46 116 86',
    veh_bike: '12 68 116 68',
    veh_moonboat: '10 78 120 52',
    veh_kart: '12 78 116 58',
    veh_minecart: '16 78 108 56',
    veh_train: '14 40 112 94',
  };
  return (
    <svg
      viewBox={viewBoxes[id] ?? '10 10 120 124'}
      width={size}
      height={size}
      className="overflow-visible"
      aria-hidden="true"
    >
      <VehicleBackLayer id={id} />
      <VehicleFrontLayer id={id} />
    </svg>
  );
};
