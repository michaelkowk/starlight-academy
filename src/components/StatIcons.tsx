import React from 'react';
import { Flame, Zap } from 'lucide-react';

interface IconProps {
  className?: string;
  size?: number;
}

/** Unified Blue Diamond icon (eye-care sapphire blue everywhere) */
export const BlueDiamond: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    className={`inline-block shrink-0 align-middle ${className}`}
    aria-hidden="true"
  >
    <polygon
      points="6,3 18,3 22,9 12,21 2,9"
      fill="#66b5e3"
      stroke="#2d74a3"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <polygon points="6,3 12,9 2,9" fill="#9cd4f5" opacity="0.85" />
    <polygon points="18,3 22,9 12,9" fill="#4b99c9" opacity="0.8" />
    <polygon points="6,3 18,3 12,9" fill="#c7ebff" opacity="0.9" />
    <polygon points="12,9 17,9 12,21" fill="#3a85b5" opacity="0.65" />
  </svg>
);

/** Unified Gold Lightning icon (warm radiant gold everywhere) */
export const GoldLightning: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <Zap
    size={size}
    className={`inline-block shrink-0 align-middle text-[#c9921c] fill-[#efc548] ${className}`}
    aria-hidden="true"
  />
);

/** Unified Red Flame icon (warm vibrant coral-red everywhere) */
export const RedFlame: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <Flame
    size={size}
    className={`inline-block shrink-0 align-middle text-[#c74646] fill-[#e56565] ${className}`}
    aria-hidden="true"
  />
);
