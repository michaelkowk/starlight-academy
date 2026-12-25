import React from 'react';

interface PetSvgProps {
  id: string;
  size?: number;
  className?: string;
}

export const PetSvg: React.FC<PetSvgProps> = ({ id, size = 56, className = '' }) => {
  return (
    <svg
      viewBox="4 4 72 72"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      aria-hidden="true"
    >
      {id === 'comp_star' && (
        <g>
          <path
            d="M40 8 L48 28 L70 30 L53 44 L58 66 L40 54 L22 66 L27 44 L10 30 L32 28 Z"
            fill="#f4d888"
            stroke="#c69c43"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="33" cy="39" r="3" fill="#463947" />
          <circle cx="47" cy="39" r="3" fill="#463947" />
          <circle cx="32" cy="38" r="1.1" fill="#fff" />
          <circle cx="46" cy="38" r="1.1" fill="#fff" />
          <ellipse cx="27" cy="44" rx="3.5" ry="2" fill="#e59aaa" opacity="0.75" />
          <ellipse cx="53" cy="44" rx="3.5" ry="2" fill="#e59aaa" opacity="0.75" />
          <path d="M36 45 Q40 49 44 45" fill="none" stroke="#8a5a3a" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {id === 'comp_waddle' && (
        <g>
          <ellipse cx="28" cy="65" rx="10" ry="6" fill="#d9a14a" stroke="#a6722a" strokeWidth="2" />
          <ellipse cx="52" cy="65" rx="10" ry="6" fill="#d9a14a" stroke="#a6722a" strokeWidth="2" />
          <circle cx="40" cy="43" r="24" fill="#e59d6d" stroke="#b87042" strokeWidth="2.4" />
          <ellipse cx="40" cy="46" rx="17" ry="13" fill="#f9e3c6" />
          <ellipse cx="33" cy="41" rx="2.8" ry="5" fill="#3c2f36" />
          <ellipse cx="47" cy="41" rx="2.8" ry="5" fill="#3c2f36" />
          <circle cx="33" cy="39" r="1.4" fill="#fff" />
          <circle cx="47" cy="39" r="1.4" fill="#fff" />
          <ellipse cx="26" cy="47" rx="3.5" ry="2" fill="#e38d93" opacity="0.75" />
          <ellipse cx="54" cy="47" rx="3.5" ry="2" fill="#e38d93" opacity="0.75" />
        </g>
      )}

      {id === 'comp_toad' && (
        <g>
          <ellipse cx="40" cy="32" rx="27" ry="20" fill="#fbf7f0" stroke="#c8bdb0" strokeWidth="2.4" />
          <circle cx="40" cy="24" r="9" fill="#d9808a" />
          <circle cx="19" cy="34" r="7" fill="#d9808a" />
          <circle cx="61" cy="34" r="7" fill="#d9808a" />
          <rect x="26" y="45" width="28" height="22" rx="11" fill="#fae5cd" stroke="#c7a582" strokeWidth="2.2" />
          <ellipse cx="34" cy="54" rx="2.4" ry="4" fill="#3c2f36" />
          <ellipse cx="46" cy="54" rx="2.4" ry="4" fill="#3c2f36" />
          <path d="M36 61 Q40 64 44 61" fill="none" stroke="#9e5c5c" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {id === 'comp_bunny' && (
        <g>
          {/* Cute floppy lop ears */}
          <ellipse cx="18" cy="44" rx="8" ry="18" transform="rotate(18 18 44)" fill="#fbf8f3" stroke="#cbbeb3" strokeWidth="2.2" />
          <ellipse cx="18" cy="45" rx="4" ry="11" transform="rotate(18 18 45)" fill="#f2cbd4" />
          <ellipse cx="62" cy="44" rx="8" ry="18" transform="rotate(-18 62 44)" fill="#fbf8f3" stroke="#cbbeb3" strokeWidth="2.2" />
          <ellipse cx="62" cy="45" rx="4" ry="11" transform="rotate(-18 62 45)" fill="#f2cbd4" />
          <circle cx="40" cy="46" r="22" fill="#fffdf9" stroke="#cbbeb3" strokeWidth="2.2" />
          <circle cx="32" cy="44" r="3" fill="#463947" />
          <circle cx="48" cy="44" r="3" fill="#463947" />
          <circle cx="31" cy="43" r="1.2" fill="#fff" />
          <circle cx="47" cy="43" r="1.2" fill="#fff" />
          <ellipse cx="26" cy="50" rx="4" ry="2.2" fill="#f0b6c4" />
          <ellipse cx="54" cy="50" rx="4" ry="2.2" fill="#f0b6c4" />
          <path d="M37 49 L40 52 L43 49" fill="none" stroke="#c27a8b" strokeWidth="2" strokeLinecap="round" />
          {/* Tiny ribbon */}
          <path d="M33 25 L40 28 L47 25 L45 21 L40 25 L35 21 Z" fill="#df9bb1" stroke="#b86f86" strokeWidth="1.5" />
        </g>
      )}

      {id === 'comp_kitty' && (
        <g>
          <path d="M20 34 L18 14 L34 25 Z" fill="#f9f3ea" stroke="#c5b4a4" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M60 34 L62 14 L46 25 Z" fill="#f9f3ea" stroke="#c5b4a4" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M22 30 L21 19 L30 26 Z" fill="#f0c4cf" />
          <path d="M58 30 L59 19 L50 26 Z" fill="#f0c4cf" />
          <ellipse cx="40" cy="46" rx="23" ry="20" fill="#fbf8f2" stroke="#c5b4a4" strokeWidth="2.2" />
          {/* Ragdoll soft caramel mask */}
          <ellipse cx="31" cy="45" rx="7" ry="6" fill="#e6d4c3" opacity="0.7" />
          <ellipse cx="49" cy="45" rx="7" ry="6" fill="#e6d4c3" opacity="0.7" />
          {/* Blue eyes */}
          <circle cx="31" cy="45" r="3.6" fill="#6da4c4" stroke="#3c5e75" strokeWidth="1.4" />
          <circle cx="49" cy="45" r="3.6" fill="#6da4c4" stroke="#3c5e75" strokeWidth="1.4" />
          <circle cx="30" cy="43.8" r="1.4" fill="#fff" />
          <circle cx="48" cy="43.8" r="1.4" fill="#fff" />
          <path d="M37 51 Q40 54 43 51" fill="none" stroke="#9e6d73" strokeWidth="1.8" strokeLinecap="round" />
          {/* Bell collar */}
          <path d="M26 63 Q40 69 54 63" fill="none" stroke="#d98ea4" strokeWidth="4" strokeLinecap="round" />
          <circle cx="40" cy="67" r="4" fill="#ebd081" stroke="#b8943c" strokeWidth="1.5" />
        </g>
      )}

      {id === 'comp_shiba' && (
        <g>
          <path d="M18 35 L16 15 L33 24 Z" fill="#e2b47c" stroke="#b0824a" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M62 35 L64 15 L47 24 Z" fill="#e2b47c" stroke="#b0824a" strokeWidth="2.2" strokeLinejoin="round" />
          <ellipse cx="40" cy="47" rx="24" ry="20" fill="#e2b47c" stroke="#b0824a" strokeWidth="2.2" />
          <path d="M20 50 Q40 38 60 50 Q58 66 40 66 Q22 66 20 50 Z" fill="#fbf6ec" />
          {/* Cute shiba eyebrows */}
          <ellipse cx="32" cy="37" rx="3" ry="1.8" fill="#fbf6ec" />
          <ellipse cx="48" cy="37" rx="3" ry="1.8" fill="#fbf6ec" />
          <circle cx="32" cy="45" r="2.8" fill="#3f332c" />
          <circle cx="48" cy="45" r="2.8" fill="#3f332c" />
          <ellipse cx="40" cy="50" rx="3.2" ry="2.2" fill="#3f332c" />
          <path d="M36 55 Q40 59 44 55" fill="none" stroke="#b86b78" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {id === 'comp_chick' && (
        <g>
          <circle cx="40" cy="48" r="22" fill="#f7e39c" stroke="#cca952" strokeWidth="2.3" />
          <ellipse cx="18" cy="49" rx="7" ry="5" transform="rotate(-18 18 49)" fill="#f4d87c" stroke="#cca952" strokeWidth="2" />
          <ellipse cx="62" cy="49" rx="7" ry="5" transform="rotate(18 62 49)" fill="#f4d87c" stroke="#cca952" strokeWidth="2" />
          {/* Tiny crown */}
          <path d="M31 27 L29 17 L36 22 L40 14 L44 22 L51 17 L49 27 Z" fill="#ebd07d" stroke="#b58d38" strokeWidth="1.8" />
          <circle cx="32" cy="46" r="2.8" fill="#433834" />
          <circle cx="48" cy="46" r="2.8" fill="#433834" />
          <path d="M36 50 L44 50 L40 56 Z" fill="#e5975c" stroke="#b86f38" strokeWidth="1.6" strokeLinejoin="round" />
          <ellipse cx="26" cy="51" rx="3.5" ry="2" fill="#eb9fa8" opacity="0.75" />
          <ellipse cx="54" cy="51" rx="3.5" ry="2" fill="#eb9fa8" opacity="0.75" />
        </g>
      )}

      {id === 'comp_butterfly' && (
        <g>
          <ellipse cx="24" cy="34" rx="16" ry="13" transform="rotate(-24 24 34)" fill="#9acbe3" stroke="#5d94b2" strokeWidth="2.2" />
          <ellipse cx="56" cy="34" rx="16" ry="13" transform="rotate(24 56 34)" fill="#9acbe3" stroke="#5d94b2" strokeWidth="2.2" />
          <ellipse cx="27" cy="52" rx="12" ry="10" transform="rotate(18 27 52)" fill="#b9dcf0" stroke="#5d94b2" strokeWidth="2" />
          <ellipse cx="53" cy="52" rx="12" ry="10" transform="rotate(-18 53 52)" fill="#b9dcf0" stroke="#5d94b2" strokeWidth="2" />
          <circle cx="22" cy="33" r="4" fill="#fffdf7" opacity="0.75" />
          <circle cx="58" cy="33" r="4" fill="#fffdf7" opacity="0.75" />
          <rect x="36" y="26" width="8" height="32" rx="4" fill="#6b5c78" />
          <path d="M37 26 Q32 16 28 18" fill="none" stroke="#6b5c78" strokeWidth="2" strokeLinecap="round" />
          <path d="M43 26 Q48 16 52 18" fill="none" stroke="#6b5c78" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {id === 'comp_fox' && (
        <g>
          {/* Giant fennec pastel ears */}
          <path d="M22 36 L6 10 L35 24 Z" fill="#f0b6a8" stroke="#bf7e70" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M58 36 L74 10 L45 24 Z" fill="#f0b6a8" stroke="#bf7e70" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M21 31 L12 16 L30 25 Z" fill="#fae5dc" />
          <path d="M59 31 L68 16 L50 25 Z" fill="#fae5dc" />
          <ellipse cx="40" cy="48" rx="22" ry="18" fill="#f0b6a8" stroke="#bf7e70" strokeWidth="2.2" />
          <path d="M22 50 Q40 42 58 50 Q52 65 40 65 Q28 65 22 50 Z" fill="#fdf7f0" />
          <circle cx="32" cy="47" r="2.8" fill="#46373c" />
          <circle cx="48" cy="47" r="2.8" fill="#46373c" />
          <circle cx="40" cy="52" r="2.5" fill="#594246" />
        </g>
      )}

      {id === 'comp_dolphin' && (
        <g>
          <path
            d="M16 52 Q20 22 46 24 Q64 26 68 44 Q58 56 42 54 Q28 54 18 64 Q12 58 16 52 Z"
            fill="#9cc7de"
            stroke="#5c8ea8"
            strokeWidth="2.3"
          />
          <path d="M24 52 Q38 46 58 46" fill="none" stroke="#eef7fb" strokeWidth="5" strokeLinecap="round" />
          <circle cx="52" cy="37" r="2.8" fill="#2c3e4f" />
          <circle cx="51" cy="36" r="1.1" fill="#fff" />
          <ellipse cx="47" cy="42" rx="3.2" ry="1.8" fill="#eba5b3" opacity="0.8" />
          {/* Floating pearl bubble */}
          <circle cx="64" cy="20" r="6" fill="#e6f4fa" stroke="#85b9d4" strokeWidth="1.8" />
          <circle cx="62" cy="18" r="1.8" fill="#fff" />
        </g>
      )}

      {id === 'comp_swan' && (
        <g>
          <ellipse cx="44" cy="54" rx="22" ry="13" fill="#fffdf9" stroke="#cfc6bc" strokeWidth="2.2" />
          <path d="M26 52 Q20 26 32 22 Q40 20 38 30" fill="none" stroke="#fffdf9" strokeWidth="10" strokeLinecap="round" />
          <path d="M26 52 Q20 26 32 22 Q40 20 38 30" fill="none" stroke="#cfc6bc" strokeWidth="2" strokeLinecap="round" />
          <circle cx="34" cy="26" r="7" fill="#fffdf9" stroke="#cfc6bc" strokeWidth="2" />
          <path d="M27 26 L21 28 L27 30 Z" fill="#e5a66c" />
          <circle cx="32" cy="25" r="1.8" fill="#3c3438" />
          {/* Tiny golden crown */}
          <path d="M29 19 L28 13 L33 16 L36 12 L38 19 Z" fill="#ebd07d" stroke="#b58d38" strokeWidth="1.4" />
          {/* Soft wing */}
          <path d="M36 48 Q50 40 60 50 Q52 58 38 56 Z" fill="#f5efe6" stroke="#d5cbc0" strokeWidth="1.8" />
        </g>
      )}

      {id === 'comp_unicorn' && (
        <g>
          {/* Rainbow mane */}
          <path d="M28 24 Q14 32 18 46 Q24 44 28 38" fill="#e7a5b8" stroke="#c27a90" strokeWidth="1.6" />
          <path d="M24 34 Q12 44 18 56 Q26 52 28 46" fill="#9bc7df" stroke="#689bb8" strokeWidth="1.6" />
          <path d="M24 46 Q16 56 24 62 Q30 58 32 52" fill="#f0d98c" stroke="#c4a64d" strokeWidth="1.6" />
          {/* Baby wings */}
          <path d="M54 44 Q72 32 68 50 Q62 56 52 52 Z" fill="#fdfaf5" stroke="#d5cad8" strokeWidth="2" />
          {/* Body & head */}
          <circle cx="43" cy="46" r="20" fill="#fffdf9" stroke="#d2c4d4" strokeWidth="2.3" />
          {/* Golden unicorn horn */}
          <path d="M38 26 L44 7 L49 26 Z" fill="#ebd082" stroke="#bd9640" strokeWidth="2" strokeLinejoin="round" />
          {/* Cute ears */}
          <path d="M29 32 L26 20 L36 27 Z" fill="#fffdf9" stroke="#d2c4d4" strokeWidth="2" />
          <path d="M51 28 L57 18 L57 32 Z" fill="#fffdf9" stroke="#d2c4d4" strokeWidth="2" />
          {/* Sparkly eyes */}
          <circle cx="37" cy="45" r="3.2" fill="#5e4b73" />
          <circle cx="51" cy="45" r="3.2" fill="#5e4b73" />
          <circle cx="36" cy="43.8" r="1.3" fill="#fff" />
          <circle cx="50" cy="43.8" r="1.3" fill="#fff" />
          <ellipse cx="32" cy="51" rx="3.5" ry="2" fill="#efb8c8" />
          <ellipse cx="56" cy="51" rx="3.5" ry="2" fill="#efb8c8" />
          <path d="M41 51 Q44 54 47 51" fill="none" stroke="#b8768b" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {id === 'comp_bandana_dee' && (
        <g>
          {/* Bandana Waddle Dee with iconic blue bandana & spear */}
          <line x1="65" y1="12" x2="58" y2="68" stroke="#b88c5a" strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="65,6 60,18 70,18" fill="#a7cde0" stroke="#538ba6" strokeWidth="1.6" />
          <ellipse cx="26" cy="64" rx="10" ry="6" fill="#d9a14a" stroke="#a6722a" strokeWidth="2" />
          <ellipse cx="48" cy="64" rx="10" ry="6" fill="#d9a14a" stroke="#a6722a" strokeWidth="2" />
          <circle cx="37" cy="44" r="22" fill="#e59d6d" stroke="#b87042" strokeWidth="2.3" />
          <ellipse cx="37" cy="48" rx="16" ry="12" fill="#f9e3c6" />
          {/* Blue Bandana Headband + Knot */}
          <path d="M17 34 Q37 26 57 34 L55 41 Q37 33 19 41 Z" fill="#68a7cf" stroke="#3c7396" strokeWidth="2" />
          <path d="M55 36 L65 30 L63 40 Z" fill="#68a7cf" stroke="#3c7396" strokeWidth="1.6" />
          <ellipse cx="31" cy="45" rx="2.6" ry="4.5" fill="#3c2f36" />
          <ellipse cx="43" cy="45" rx="2.6" ry="4.5" fill="#3c2f36" />
          <circle cx="31" cy="43.5" r="1.3" fill="#fff" />
          <circle cx="43" cy="43.5" r="1.3" fill="#fff" />
          <ellipse cx="24" cy="50" rx="3.2" ry="1.8" fill="#e38d93" opacity="0.75" />
          <ellipse cx="50" cy="50" rx="3.2" ry="1.8" fill="#e38d93" opacity="0.75" />
        </g>
      )}

      {id === 'comp_ribbon' && (
        <g>
          {/* Fairy Ribbon from Kirby 64 & Star Allies */}
          <ellipse cx="16" cy="46" rx="11" ry="7" transform="rotate(-20 16 46)" fill="#fbf7f0" stroke="#cfc6bc" strokeWidth="1.8" />
          <ellipse cx="64" cy="46" rx="11" ry="7" transform="rotate(20 64 46)" fill="#fbf7f0" stroke="#cfc6bc" strokeWidth="1.8" />
          <path d="M26 54 L54 54 L58 70 L22 70 Z" fill="#82b3cc" stroke="#4d7d96" strokeWidth="2" />
          <circle cx="40" cy="38" r="17" fill="#fce8d4" stroke="#cca178" strokeWidth="2" />
          <path d="M23 36 C24 18, 56 18, 57 36 C49 30, 31 30, 23 36 Z" fill="#e597ab" stroke="#b35d73" strokeWidth="2" />
          {/* Big Red Bow */}
          <ellipse cx="32" cy="18" rx="9" ry="6" fill="#db727c" stroke="#a3434d" strokeWidth="1.8" />
          <ellipse cx="48" cy="18" rx="9" ry="6" fill="#db727c" stroke="#a3434d" strokeWidth="1.8" />
          <circle cx="40" cy="18" r="4" fill="#e8949d" stroke="#a3434d" strokeWidth="1.5" />
          <circle cx="34" cy="40" r="2.8" fill="#3a4c6e" />
          <circle cx="46" cy="40" r="2.8" fill="#3a4c6e" />
          <circle cx="33" cy="39" r="1.1" fill="#fff" />
          <circle cx="45" cy="39" r="1.1" fill="#fff" />
          <path d="M37 46 Q40 49 43 46" fill="none" stroke="#b55d6e" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}

      {id === 'comp_dedede' && (
        <g>
          {/* King Dedede */}
          <path d="M18 46 Q14 70 26 70 L54 70 Q66 70 62 46 Z" fill="#d9757f" stroke="#9e4852" strokeWidth="2.3" />
          <rect x="34" y="48" width="12" height="22" fill="#f7e4a6" />
          <path d="M18 48 Q40 54 62 48" fill="none" stroke="#fffdf9" strokeWidth="5" strokeLinecap="round" />
          {/* Penguin Head */}
          <circle cx="40" cy="36" r="18" fill="#7aa6c4" stroke="#4d7896" strokeWidth="2.2" />
          {/* Red Royal Hat with White Trim & Gold Pom */}
          <path d="M22 28 C24 12, 56 12, 58 28 Z" fill="#d9757f" stroke="#9e4852" strokeWidth="2" />
          <rect x="20" y="25" width="40" height="6" rx="3" fill="#fffdf9" stroke="#cfc6bc" strokeWidth="1.6" />
          <circle cx="40" cy="12" r="5" fill="#f2d683" stroke="#b88e36" strokeWidth="1.6" />
          <circle cx="33" cy="35" r="2.8" fill="#2e3440" />
          <circle cx="47" cy="35" r="2.8" fill="#2e3440" />
          <ellipse cx="40" cy="42" rx="9" ry="5" fill="#f0c869" stroke="#b88e32" strokeWidth="1.8" />
        </g>
      )}

      {id === 'comp_susie' && (
        <g>
          {/* Secretary Susie from Planet Robobot & Star Allies */}
          <path d="M24 54 L56 54 L62 70 L18 70 Z" fill="#fbf7f9" stroke="#c9b4c2" strokeWidth="2" />
          <path d="M24 54 Q40 62 56 54" fill="none" stroke="#e597b4" strokeWidth="4" />
          <circle cx="40" cy="36" r="19" fill="#f5c6d8" stroke="#c2839b" strokeWidth="2.2" />
          <circle cx="40" cy="38" r="14" fill="#fffdf9" />
          {/* Sleek Visor */}
          <rect x="25" y="29" width="30" height="10" rx="5" fill="#a7d4eb" stroke="#5c94b2" strokeWidth="1.8" opacity="0.85" />
          <circle cx="34" cy="36" r="2.5" fill="#3a6885" />
          <circle cx="46" cy="36" r="2.5" fill="#3a6885" />
          <path d="M36 45 Q40 48 44 45" fill="none" stroke="#b86b82" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}

      {id === 'comp_magolor' && (
        <g>
          {/* Magolor from Return to Dream Land & Star Allies */}
          <path d="M22 52 L58 52 L64 72 L16 72 Z" fill="#6b93bd" stroke="#42678f" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M35 52 L45 52 L43 72 L37 72 Z" fill="#f2d683" />
          {/* Cat-ear Wizard Hood */}
          <path d="M22 30 L18 10 L35 22 Z" fill="#6b93bd" stroke="#42678f" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M58 30 L62 10 L45 22 Z" fill="#6b93bd" stroke="#42678f" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="40" cy="36" r="19" fill="#6b93bd" stroke="#42678f" strokeWidth="2.2" />
          <ellipse cx="40" cy="38" rx="14" ry="12" fill="#4f4354" />
          {/* Glowing Golden Eyes */}
          <ellipse cx="34" cy="37" rx="3" ry="5" fill="#f5d873" />
          <ellipse cx="46" cy="37" rx="3" ry="5" fill="#f5d873" />
          {/* Golden Scarf */}
          <path d="M22 50 Q40 58 58 50" fill="none" stroke="#f2d683" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}

      {id === 'comp_marx' && (
        <g>
          {/* Marx the Jester from Kirby Super Star & Star Allies */}
          <ellipse cx="28" cy="64" rx="9" ry="5.5" fill="#b88062" stroke="#855238" strokeWidth="2" />
          <ellipse cx="52" cy="64" rx="9" ry="5.5" fill="#b88062" stroke="#855238" strokeWidth="2" />
          <circle cx="40" cy="44" r="20" fill="#c4a2cf" stroke="#896596" strokeWidth="2.3" />
          {/* Split Jester Hat */}
          <path d="M20 34 Q10 12 34 22 L40 30 Z" fill="#db7b87" stroke="#9e4852" strokeWidth="2" />
          <path d="M60 34 Q70 12 46 22 L40 30 Z" fill="#73a4c9" stroke="#467294" strokeWidth="2" />
          <circle cx="15" cy="18" r="4.5" fill="#f2d683" stroke="#b58d38" strokeWidth="1.5" />
          <circle cx="65" cy="18" r="4.5" fill="#f2d683" stroke="#b58d38" strokeWidth="1.5" />
          {/* Red Bowtie */}
          <path d="M30 60 L40 64 L50 60 L50 68 L40 64 L30 68 Z" fill="#db727c" stroke="#9e434c" strokeWidth="1.6" />
          <ellipse cx="33" cy="43" rx="3" ry="5.5" fill="#2e293d" />
          <ellipse cx="47" cy="43" rx="3" ry="5.5" fill="#2e293d" />
          <circle cx="33" cy="41" r="1.4" fill="#fff" />
          <circle cx="47" cy="41" r="1.4" fill="#fff" />
          <path d="M35 51 Q40 56 45 51" fill="none" stroke="#853c4c" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {id === 'comp_metaknight' && (
        <g>
          {/* Meta Knight — Iconic Star Allies Cool Masked Knight! */}
          {/* Bat-like Royal Cape Wings */}
          <path
            d="M22 40 C4 20, 4 50, 14 60 L26 54 Z"
            fill="#565e85"
            stroke="#363c5c"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M58 40 C76 20, 76 50, 66 60 L54 54 Z"
            fill="#565e85"
            stroke="#363c5c"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Deep Indigo Boots */}
          <ellipse cx="29" cy="65" rx="9" ry="5.5" fill="#706299" stroke="#483d6b" strokeWidth="2" />
          <ellipse cx="51" cy="65" rx="9" ry="5.5" fill="#706299" stroke="#483d6b" strokeWidth="2" />
          {/* Navy Round Body */}
          <circle cx="40" cy="44" r="21" fill="#4f608f" stroke="#2d385c" strokeWidth="2.4" />
          {/* Shoulder Pauldrons with Gold Trim */}
          <ellipse cx="19" cy="46" rx="8" ry="6" fill="#dfe4eb" stroke="#8994a6" strokeWidth="2" />
          <ellipse cx="61" cy="46" rx="8" ry="6" fill="#dfe4eb" stroke="#8994a6" strokeWidth="2" />
          {/* Iconic Silver Knight Mask with V-Slit & Glowing Golden Eyes */}
          <path
            d="M22 36 C24 22, 56 22, 58 36 C58 50, 48 56, 40 58 C32 56, 22 50, 22 36 Z"
            fill="#e6ebf0"
            stroke="#7d899c"
            strokeWidth="2.2"
          />
          <path d="M24 39 L40 44 L56 39 L53 47 L40 51 L27 47 Z" fill="#2c3145" />
          <ellipse cx="33" cy="44" rx="3.4" ry="2.2" fill="#f5d873" />
          <ellipse cx="47" cy="44" rx="3.4" ry="2.2" fill="#f5d873" />
        </g>
      )}

      {id === 'comp_francisca' && (
        <g>
          {/* Three Mage-Sisters: Francisca (Ice) from Star Allies */}
          <path d="M24 52 L56 52 L60 70 L20 70 Z" fill="#89bdd6" stroke="#4f829c" strokeWidth="2.2" />
          <circle cx="40" cy="37" r="17" fill="#fcebe0" stroke="#cca892" strokeWidth="2" />
          <path d="M22 36 C22 18, 58 18, 58 36 C50 28, 30 28, 22 36 Z" fill="#c7e4f2" stroke="#7aaec7" strokeWidth="2" />
          {/* Snowy Beret */}
          <ellipse cx="40" cy="20" rx="18" ry="8" fill="#7ab2cf" stroke="#497b96" strokeWidth="2" />
          <circle cx="40" cy="12" r="3.5" fill="#fffdf9" />
          <circle cx="34" cy="39" r="2.8" fill="#467294" />
          <circle cx="46" cy="39" r="2.8" fill="#467294" />
          <circle cx="33" cy="38" r="1.1" fill="#fff" />
          <circle cx="45" cy="38" r="1.1" fill="#fff" />
          <text x="58" y="26" fontSize="11" fill="#66b5e3">❄</text>
        </g>
      )}

      {id === 'comp_pegasus' && (
        <g>
          {/* Radiant Starlight Baby Pegasus with golden halo & layered feathered wings */}
          <ellipse cx="42" cy="10" rx="16" ry="4.5" fill="none" stroke="#ebd07d" strokeWidth="3" />
          <path d="M18 38 C2 22, 4 46, 18 52 C8 56, 14 66, 26 56 Z" fill="#fffdf9" stroke="#cfc6dc" strokeWidth="2" />
          <path d="M62 38 C78 22, 76 46, 62 52 C72 56, 66 66, 54 56 Z" fill="#fffdf9" stroke="#cfc6dc" strokeWidth="2" />
          <circle cx="40" cy="46" r="20" fill="#fbf7fc" stroke="#c8b8d6" strokeWidth="2.3" />
          {/* Pastel star mane */}
          <path d="M26 30 Q36 18 46 28 Q54 22 56 32" fill="#e8b4d0" stroke="#b882a0" strokeWidth="1.8" />
          <polygon points="40,17 43,27 37,27" fill="#f2d683" stroke="#b88e36" strokeWidth="1.5" />
          <circle cx="33" cy="46" r="3.4" fill="#5d4d78" />
          <circle cx="47" cy="46" r="3.4" fill="#5d4d78" />
          <circle cx="32" cy="44.8" r="1.4" fill="#fff" />
          <circle cx="46" cy="44.8" r="1.4" fill="#fff" />
          <ellipse cx="27" cy="52" rx="3.5" ry="2" fill="#efb8c8" />
          <ellipse cx="53" cy="52" rx="3.5" ry="2" fill="#efb8c8" />
          <path d="M37 53 Q40 56 43 53" fill="none" stroke="#a66f87" strokeWidth="2" strokeLinecap="round" />
          <text x="60" y="20" fontSize="11" fill="#e5be67">✦</text>
        </g>
      )}
    </svg>
  );
};
