import React from 'react';

interface SceneBackdropSvgProps {
  sceneId: string;
  className?: string;
}

/**
 * 10 Exquisite Soft Eye-Care Illustrated Worlds (600×400 SVG coordinate space)
 * Including Kirby Dreamland, Mario Mushroom Kingdom, Mario Rainbow Road,
 * Minecraft Voxel Grasslands, Minecraft Diamond Castle, Candy Kingdom, Sakura, Underwater, Space, Snow Palace!
 */
export const SceneBackdropSvg: React.FC<SceneBackdropSvgProps> = ({ sceneId, className = '' }) => {
  return (
    <svg
      viewBox="0 0 600 400"
      preserveAspectRatio="xMidYMid slice"
      className={`w-full h-full block select-none ${className}`}
      aria-hidden="true"
    >
      {/* 1. 星之卡比 · 梦之泉绿野 */}
      {sceneId === 'bg_dreamland' && (
        <g>
          <defs>
            <linearGradient id="dlSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d7ebf4" />
              <stop offset="65%" stopColor="#f4f2e8" />
              <stop offset="100%" stopColor="#e3eedd" />
            </linearGradient>
          </defs>
          <rect width="600" height="400" fill="url(#dlSky)" />
          {/* Soft pastel rainbow */}
          <path d="M70 300 A230 200 0 0 1 530 300" fill="none" stroke="#ebc0ce" strokeWidth="16" opacity="0.55" />
          <path d="M86 300 A214 184 0 0 1 514 300" fill="none" stroke="#f2dfa2" strokeWidth="16" opacity="0.55" />
          <path d="M102 300 A198 168 0 0 1 498 300" fill="none" stroke="#b6d8c0" strokeWidth="16" opacity="0.55" />
          <path d="M118 300 A182 152 0 0 1 482 300" fill="none" stroke="#b2d3e6" strokeWidth="16" opacity="0.55" />
          {/* Clouds */}
          <g fill="#fffdf8" opacity="0.92">
            <circle cx="110" cy="86" r="24" /><circle cx="136" cy="80" r="30" /><circle cx="164" cy="88" r="22" />
            <circle cx="448" cy="74" r="22" /><circle cx="474" cy="68" r="28" /><circle cx="502" cy="76" r="20" />
          </g>
          {/* Rolling Dreamland hills */}
          <ellipse cx="160" cy="360" rx="260" ry="110" fill="#c7dfc2" />
          <ellipse cx="470" cy="370" rx="250" ry="120" fill="#b4d3b0" />
          <rect x="0" y="315" width="600" height="85" fill="#bdd8b7" />
          {/* Cute Whispy-style smiling apple tree */}
          <rect x="66" y="218" width="46" height="106" rx="14" fill="#c79e79" stroke="#9e7654" strokeWidth="2.5" />
          <circle cx="89" cy="186" r="56" fill="#9bc49a" stroke="#739c73" strokeWidth="2.5" />
          <circle cx="56" cy="202" r="34" fill="#a8cfa6" />
          <circle cx="124" cy="200" r="34" fill="#a8cfa6" />
          <circle cx="80" cy="258" r="3.5" fill="#4f3d33" /><circle cx="98" cy="258" r="3.5" fill="#4f3d33" />
          <path d="M84 268 Q89 274 94 268" fill="none" stroke="#6e4b3c" strokeWidth="2.5" strokeLinecap="round" />
          {/* Apples */}
          <circle cx="62" cy="180" r="8" fill="#df8896" /><circle cx="114" cy="176" r="8" fill="#df8896" />
          {/* Little meadow flowers */}
          {[180, 260, 420, 510].map((x, i) => (
            <g key={i} transform={`translate(${x}, ${340 + (i % 2) * 18})`}>
              <circle r="6" fill={i % 2 === 0 ? '#f0c0ce' : '#f4e09e'} />
              <circle r="2.5" fill="#fffdf8" />
            </g>
          ))}
        </g>
      )}

      {/* 2. 马里奥 · 蘑菇王国城堡 */}
      {sceneId === 'bg_mario_kingdom' && (
        <g>
          <defs>
            <linearGradient id="marioSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#bddced" />
              <stop offset="70%" stopColor="#e5f0f2" />
              <stop offset="100%" stopColor="#d8e8d3" />
            </linearGradient>
          </defs>
          <rect width="600" height="400" fill="url(#marioSky)" />
          {/* Cute Mario Clouds with eyes */}
          {[
            { x: 110, y: 74 },
            { x: 470, y: 66 },
          ].map((c, i) => (
            <g key={i} transform={`translate(${c.x}, ${c.y})`}>
              <circle cx="-24" cy="4" r="18" fill="#fffdf9" stroke="#cbd8df" strokeWidth="2" />
              <circle cx="0" cy="-4" r="24" fill="#fffdf9" stroke="#cbd8df" strokeWidth="2" />
              <circle cx="24" cy="4" r="18" fill="#fffdf9" stroke="#cbd8df" strokeWidth="2" />
              <rect x="-24" y="4" width="48" height="18" fill="#fffdf9" />
              <ellipse cx="-6" cy="2" rx="2.2" ry="4.5" fill="#465561" />
              <ellipse cx="6" cy="2" rx="2.2" ry="4.5" fill="#465561" />
            </g>
          ))}
          {/* Princess Peach Castle silhouette in soft background */}
          <g transform="translate(385, 118)" opacity="0.95">
            <rect x="18" y="88" width="124" height="122" fill="#fbf5ed" stroke="#cbbba8" strokeWidth="2.5" />
            <rect x="52" y="42" width="56" height="168" fill="#fdf9f2" stroke="#cbbba8" strokeWidth="2.5" />
            <polygon points="46,42 80,-10 114,42" fill="#df93a8" stroke="#b3687e" strokeWidth="2.5" />
            <polygon points="10,88 30,48 50,88" fill="#df93a8" stroke="#b3687e" strokeWidth="2.2" />
            <polygon points="110,88 130,48 150,88" fill="#df93a8" stroke="#b3687e" strokeWidth="2.2" />
            {/* Stained glass rose window */}
            <circle cx="80" cy="88" r="16" fill="#f7e4a6" stroke="#c89e48" strokeWidth="2.5" />
            <path d="M62 210 L62 158 A18 18 0 0 1 98 158 L98 210 Z" fill="#c79e79" />
          </g>
          {/* Floating Brick & Golden '?' Blocks! */}
          <g transform="translate(88, 134)">
            <rect x="0" y="0" width="38" height="38" rx="5" fill="#cfa078" stroke="#966c48" strokeWidth="2.5" />
            <line x1="0" y1="19" x2="38" y2="19" stroke="#966c48" strokeWidth="2" />
            <line x1="19" y1="0" x2="19" y2="19" stroke="#966c48" strokeWidth="2" />
            <rect x="42" y="0" width="38" height="38" rx="5" fill="#f0d37c" stroke="#b89038" strokeWidth="2.5" />
            <text x="53" y="28" fontSize="24" fontWeight="900" fill="#8f661a">?</text>
            <rect x="84" y="0" width="38" height="38" rx="5" fill="#cfa078" stroke="#966c48" strokeWidth="2.5" />
            <line x1="84" y1="19" x2="122" y2="19" stroke="#966c48" strokeWidth="2" />
            <line x1="103" y1="19" x2="103" y2="38" stroke="#966c48" strokeWidth="2" />
          </g>
          {/* Smiling Mario Hills */}
          <path d="M-20 330 Q65 190 150 330 Z" fill="#9bc79d" stroke="#73a175" strokeWidth="2.5" />
          <ellipse cx="55" cy="276" rx="3" ry="7" fill="#3f5941" />
          <ellipse cx="75" cy="276" rx="3" ry="7" fill="#3f5941" />
          {/* Classic Green Warp Pipe */}
          <g transform="translate(490, 242)">
            <rect x="6" y="22" width="54" height="70" fill="#7eb886" stroke="#53855a" strokeWidth="2.5" />
            <rect x="14" y="22" width="12" height="70" fill="#9fd1a6" opacity="0.7" />
            <rect x="0" y="0" width="66" height="24" rx="4" fill="#8ac492" stroke="#53855a" strokeWidth="2.5" />
          </g>
          {/* Brick ground floor */}
          <rect x="0" y="324" width="600" height="16" fill="#92c295" stroke="#68946b" strokeWidth="2" />
          <rect x="0" y="340" width="600" height="60" fill="#d9b28c" />
          {[0, 60, 120, 180, 240, 300, 360, 420, 480, 540].map((x) => (
            <rect key={x} x={x} y="340" width="60" height="30" fill="none" stroke="#b88e68" strokeWidth="2" />
          ))}
        </g>
      )}

      {/* 3. 我的世界 · 像素方块草地 (Minecraft Pastel Voxel!) */}
      {sceneId === 'bg_minecraft' && (
        <g>
          <rect width="600" height="400" fill="#d4eaf2" />
          {/* Blocky Square Sun */}
          <rect x="470" y="32" width="56" height="56" fill="#f5e298" stroke="#d4b85e" strokeWidth="3" />
          <rect x="480" y="42" width="36" height="36" fill="#fbf0c4" />
          {/* Blocky Voxel Clouds */}
          <g fill="#fffdf9" opacity="0.92">
            <rect x="60" y="54" width="110" height="24" />
            <rect x="84" y="38" width="60" height="18" />
            <rect x="260" y="72" width="130" height="22" />
            <rect x="290" y="56" width="64" height="18" />
          </g>
          {/* Voxel Oak Tree Left */}
          <g transform="translate(52, 130)">
            <rect x="34" y="88" width="28" height="96" fill="#b38c69" stroke="#856244" strokeWidth="2" />
            <rect x="0" y="30" width="96" height="62" fill="#8ebf8c" stroke="#659463" strokeWidth="2.5" />
            <rect x="18" y="0" width="60" height="34" fill="#9ecc9c" stroke="#659463" strokeWidth="2.5" />
            {/* Leaf pixel details */}
            <rect x="12" y="44" width="14" height="14" fill="#a8d6a6" />
            <rect x="64" y="58" width="14" height="14" fill="#7cad7a" />
          </g>
          {/* Voxel Pink Blossom Tree Right */}
          <g transform="translate(462, 150)">
            <rect x="32" y="78" width="24" height="86" fill="#b38c69" stroke="#856244" strokeWidth="2" />
            <rect x="0" y="24" width="88" height="56" fill="#eab8c8" stroke="#be8396" strokeWidth="2.5" />
            <rect x="16" y="0" width="56" height="28" fill="#f4ccd9" stroke="#be8396" strokeWidth="2.5" />
          </g>
          {/* Cute Blocky Pink Minecraft Sheep */}
          <g transform="translate(404, 272)">
            <rect x="0" y="14" width="44" height="26" fill="#f5ccd8" stroke="#c28fa0" strokeWidth="2" />
            <rect x="-14" y="8" width="20" height="20" fill="#fce7d4" stroke="#c7a588" strokeWidth="2" />
            <rect x="-11" y="14" width="5" height="5" fill="#463a42" />
            <rect x="-2" y="14" width="5" height="5" fill="#463a42" />
            <rect x="4" y="40" width="8" height="12" fill="#d9b296" />
            <rect x="30" y="40" width="8" height="12" fill="#d9b296" />
          </g>
          {/* Grass-top & Dirt-bottom Voxel Ground Grid + Diamond Ore Block! */}
          {Array.from({ length: 15 }, (_, col) => (
            <g key={col} transform={`translate(${col * 40}, 312)`}>
              <rect width="40" height="16" fill={col % 2 === 0 ? '#92c48c' : '#86ba80'} stroke="#6c9c66" strokeWidth="1.5" />
              <rect y="16" width="40" height="36" fill={col % 2 === 0 ? '#c49d7a' : '#ba926e'} stroke="#967252" strokeWidth="1.5" />
              <rect y="52" width="40" height="36" fill="#a8a6a4" stroke="#82807e" strokeWidth="1.5" />
              {(col === 3 || col === 11) && (
                <>
                  <rect x="8" y="60" width="8" height="8" fill="#8ad4dc" />
                  <rect x="22" y="70" width="9" height="9" fill="#8ad4dc" />
                </>
              )}
            </g>
          ))}
        </g>
      )}

      {/* 4. 草莓蛋糕甜品王国 */}
      {sceneId === 'bg_candy_castle' && (
        <g>
          <rect width="600" height="400" fill="#f7eee8" />
          <ellipse cx="300" cy="360" rx="340" ry="110" fill="#f5dde4" />
          {/* Whipped cream hills */}
          <circle cx="100" cy="325" r="72" fill="#fffdf8" stroke="#e5d7cf" strokeWidth="2.5" />
          <circle cx="500" cy="325" r="78" fill="#fffdf8" stroke="#e5d7cf" strokeWidth="2.5" />
          {/* Giant Macaron Arch */}
          <path d="M180 310 A120 120 0 0 1 420 310" fill="none" stroke="#f0c0ce" strokeWidth="26" />
          <path d="M180 310 A120 120 0 0 1 420 310" fill="none" stroke="#fffdf8" strokeWidth="6" strokeDasharray="10 10" />
          {/* Swirl Lollipop Trees */}
          {[95, 505].map((x, i) => (
            <g key={i} transform={`translate(${x}, 215)`}>
              <rect x="-5" y="20" width="10" height="92" fill="#fbf8f3" stroke="#d5cabd" strokeWidth="2" />
              <circle cx="0" cy="0" r="34" fill={i === 0 ? '#eab4c6' : '#a8d1e3'} stroke="#bf8499" strokeWidth="2.5" />
              <path d="M0 0 m-22 0 a22 22 0 1 1 44 0 a14 14 0 1 1 -28 0" fill="none" stroke="#fffdf8" strokeWidth="5" strokeLinecap="round" />
            </g>
          ))}
          <rect x="0" y="330" width="600" height="70" fill="#f4dce3" />
        </g>
      )}

      {/* 5. 樱花漫舞童话花园 */}
      {sceneId === 'bg_cherry_garden' && (
        <g>
          <defs>
            <linearGradient id="sakuraSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f5e9ec" />
              <stop offset="65%" stopColor="#f8f2eb" />
              <stop offset="100%" stopColor="#e5efe0" />
            </linearGradient>
          </defs>
          <rect width="600" height="400" fill="url(#sakuraSky)" />
          {/* Sakura canopy left & right */}
          <path d="M0 240 Q45 200 72 340 L0 340 Z" fill="#a88473" />
          <circle cx="64" cy="120" r="78" fill="#f2cbd6" />
          <circle cx="144" cy="96" r="56" fill="#f6d9e2" />
          <circle cx="536" cy="116" r="76" fill="#f2cbd6" />
          <circle cx="460" cy="94" r="52" fill="#f6d9e2" />
          {/* Soft Pond & Wooden Bridge */}
          <rect x="0" y="310" width="600" height="90" fill="#d3e6cf" />
          <ellipse cx="300" cy="368" rx="220" ry="38" fill="#b7d8e6" />
          <path d="M180 338 Q300 288 420 338" fill="none" stroke="#c99f7a" strokeWidth="14" strokeLinecap="round" />
          {/* Floating petals */}
          {[140, 210, 290, 360, 430, 500].map((x, i) => (
            <ellipse
              key={i}
              cx={x}
              cy={140 + (i % 3) * 45}
              rx="7"
              ry="4"
              transform={`rotate(${i * 35} ${x} ${140 + (i % 3) * 45})`}
              fill="#eab3c4"
            />
          ))}
        </g>
      )}

      {/* 6. 珍珠美人鱼海底宫殿 */}
      {sceneId === 'bg_underwater' && (
        <g>
          <defs>
            <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b8dce8" />
              <stop offset="60%" stopColor="#9ec8db" />
              <stop offset="100%" stopColor="#85b5cc" />
            </linearGradient>
          </defs>
          <rect width="600" height="400" fill="url(#seaGrad)" />
          {/* Sunlight shafts */}
          <polygon points="120,0 190,0 110,400 40,400" fill="#fffdf8" opacity="0.16" />
          <polygon points="330,0 410,0 320,400 250,400" fill="#fffdf8" opacity="0.14" />
          {/* Sand seabed */}
          <path d="M0 324 Q160 295 300 324 Q450 350 600 318 L600 400 L0 400 Z" fill="#efe2c4" />
          {/* Coral & Seaweed */}
          <path d="M64 335 Q50 280 70 250 M70 295 Q92 275 88 255" fill="none" stroke="#e39aa8" strokeWidth="12" strokeLinecap="round" />
          <path d="M520 330 Q540 275 516 242 M522 292 Q495 274 500 252" fill="none" stroke="#93c4a4" strokeWidth="12" strokeLinecap="round" />
          {/* Bubbles */}
          {[90, 150, 440, 510, 260].map((x, i) => (
            <circle key={i} cx={x} cy={90 + i * 36} r={6 + (i % 3) * 4} fill="rgba(255,255,255,0.3)" stroke="#eef9fc" strokeWidth="1.8" />
          ))}
        </g>
      )}

      {/* 7. 马里奥 · 彩虹星光赛道 */}
      {sceneId === 'bg_mario_rainbow' && (
        <g>
          <defs>
            <linearGradient id="rrSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3c3a5e" />
              <stop offset="65%" stopColor="#58527d" />
              <stop offset="100%" stopColor="#756894" />
            </linearGradient>
          </defs>
          <rect width="600" height="400" fill="url(#rrSky)" />
          {/* Soft twinkling stars */}
          {[45, 110, 190, 270, 350, 430, 520, 560].map((x, i) => (
            <circle key={i} cx={x} cy={38 + (i % 4) * 40} r={2.5 + (i % 2) * 1.5} fill="#f7e6a6" opacity="0.85" />
          ))}
          {/* Curving Translucent Pastel Rainbow Road */}
          <path d="M-20 380 Q150 260 300 310 T620 260" fill="none" stroke="#e8a4b8" strokeWidth="68" opacity="0.85" />
          <path d="M-20 380 Q150 260 300 310 T620 260" fill="none" stroke="#f2dc94" strokeWidth="48" opacity="0.88" />
          <path d="M-20 380 Q150 260 300 310 T620 260" fill="none" stroke="#9ec9a6" strokeWidth="30" opacity="0.88" />
          <path d="M-20 380 Q150 260 300 310 T620 260" fill="none" stroke="#9bc7df" strokeWidth="14" opacity="0.92" />
          {/* Golden Mario Star Arch */}
          <ellipse cx="300" cy="145" rx="150" ry="70" fill="none" stroke="#f2d683" strokeWidth="5" strokeDasharray="10 8" opacity="0.7" />
          <text x="152" y="102" fontSize="22">⭐</text>
          <text x="430" y="102" fontSize="22">⭐</text>
        </g>
      )}

      {/* 8. 太阳系星河宇宙站 */}
      {sceneId === 'bg_space_galaxy' && (
        <g>
          <rect width="600" height="400" fill="#3b3d59" />
          <ellipse cx="160" cy="120" rx="140" ry="70" fill="#6f5c87" opacity="0.35" />
          <ellipse cx="450" cy="250" rx="160" ry="80" fill="#4f748f" opacity="0.32" />
          {/* Ringed Saturn */}
          <g transform="translate(475, 108) rotate(-18)">
            <ellipse cx="0" cy="0" rx="66" ry="18" fill="none" stroke="#f0d999" strokeWidth="8" opacity="0.8" />
            <circle cx="0" cy="0" r="32" fill="#e8be8c" />
            <path d="M-66 0 A66 18 0 0 0 66 0" fill="none" stroke="#f0d999" strokeWidth="8" opacity="0.9" />
          </g>
          {/* Pastel Crescent Moon */}
          <path d="M110 64 A38 38 0 1 0 144 122 A30 30 0 1 1 110 64 Z" fill="#f5e3a3" />
          {/* Moon surface floor */}
          <ellipse cx="300" cy="390" rx="360" ry="74" fill="#c9c5d4" />
          <ellipse cx="160" cy="364" rx="32" ry="10" fill="#b4b0c2" />
          <ellipse cx="450" cy="370" rx="40" ry="12" fill="#b4b0c2" />
          {[70, 210, 310, 380, 540].map((x, i) => (
            <circle key={i} cx={x} cy={45 + i * 32} r="3" fill="#fffbeb" opacity="0.8" />
          ))}
        </g>
      )}

      {/* 9. 冰雪极光水晶宫殿 */}
      {sceneId === 'bg_snow_palace' && (
        <g>
          <defs>
            <linearGradient id="iceSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6c8ca3" />
              <stop offset="55%" stopColor="#b9d6e0" />
              <stop offset="100%" stopColor="#eef5f7" />
            </linearGradient>
          </defs>
          <rect width="600" height="400" fill="url(#iceSky)" />
          {/* Gentle Pastel Aurora Ribbon */}
          <path d="M0 95 Q150 40 300 90 T600 70 L600 130 Q450 150 300 130 T0 145 Z" fill="#a8e0cc" opacity="0.32" />
          {/* Ice Palace Spires */}
          <g fill="#e6f4f8" stroke="#9ec3d4" strokeWidth="2">
            <polygon points="85,320 110,160 135,320" />
            <polygon points="465,320 490,150 515,320" />
            <polygon points="260,320 300,115 340,320" opacity="0.85" />
          </g>
          <ellipse cx="300" cy="376" rx="360" ry="72" fill="#f7fbfc" />
          {[60, 160, 240, 370, 460, 550].map((x, i) => (
            <text key={i} x={x} y={70 + (i % 3) * 55} fontSize="16" fill="#fff" opacity="0.8">❄</text>
          ))}
        </g>
      )}

      {/* 10. 我的世界 · 钻石梦幻城堡 (Minecraft Diamond Castle!) */}
      {sceneId === 'bg_minecraft_castle' && (
        <g>
          <defs>
            <linearGradient id="mcSunset" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b8a8cf" />
              <stop offset="55%" stopColor="#ebd0d6" />
              <stop offset="100%" stopColor="#f5e3c6" />
            </linearGradient>
          </defs>
          <rect width="600" height="400" fill="url(#mcSunset)" />
          {/* Blocky Sunset Sun */}
          <rect x="264" y="34" width="72" height="72" fill="#f7e3a1" stroke="#e5c573" strokeWidth="3" />
          {/* Giant Voxel Rose-Quartz & Diamond Castle */}
          <g stroke="#96859e" strokeWidth="2">
            {/* Left Tower */}
            <rect x="70" y="130" width="70" height="190" fill="#f2dce4" />
            <rect x="62" y="110" width="22" height="22" fill="#9bc7df" />
            <rect x="94" y="110" width="22" height="22" fill="#9bc7df" />
            <rect x="126" y="110" width="22" height="22" fill="#9bc7df" />
            {/* Right Tower */}
            <rect x="460" y="130" width="70" height="190" fill="#f2dce4" />
            <rect x="452" y="110" width="22" height="22" fill="#9bc7df" />
            <rect x="484" y="110" width="22" height="22" fill="#9bc7df" />
            <rect x="516" y="110" width="22" height="22" fill="#9bc7df" />
            {/* Central Castle Wall */}
            <rect x="140" y="190" width="320" height="130" fill="#f9eef2" />
            <rect x="260" y="236" width="80" height="84" fill="#c9a582" />
            {/* Diamond blocks inlaid */}
            <rect x="176" y="220" width="28" height="28" fill="#8ad4dc" />
            <rect x="396" y="220" width="28" height="28" fill="#8ad4dc" />
          </g>
          {/* Voxel Courtyard Floor */}
          {Array.from({ length: 15 }, (_, col) => (
            <rect
              key={col}
              x={col * 40}
              y="320"
              width="40"
              height="80"
              fill={col % 2 === 0 ? '#e8dfe6' : '#ddd2db'}
              stroke="#c4b5c2"
              strokeWidth="1.5"
            />
          ))}
        </g>
      )}
    </svg>
  );
};
