import React, { useId } from 'react';

/**
 * Richly shaded burgundy-crimson peony blossom with cascading delicate twigs,
 * rosebuds, tiny berries, and muted rose-bronze leaves (inspired by Reference 3).
 * Default orientation: top-left corner; mirror via CSS for bottom-right.
 */
export function PeonyCornerBranch({ className = '' }) {
  const uid = useId().replace(/:/g, '');
  const pOuter = `${uid}-po`;
  const pMid = `${uid}-pm`;
  const pCore = `${uid}-pc`;
  const leafG = `${uid}-lf`;

  return (
    <svg
      className={`peony-corner ${className}`}
      viewBox="0 0 260 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={pOuter} cx="46%" cy="44%" r="60%">
          <stop offset="0%" stopColor="#9E3148" />
          <stop offset="68%" stopColor="#6D1428" />
          <stop offset="100%" stopColor="#3E0815" />
        </radialGradient>
        <radialGradient id={pMid} cx="42%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#BA5367" />
          <stop offset="55%" stopColor="#7C1B31" />
          <stop offset="100%" stopColor="#460A19" />
        </radialGradient>
        <radialGradient id={pCore} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#3B0612" />
          <stop offset="75%" stopColor="#5E1123" />
          <stop offset="100%" stopColor="#8A2A40" />
        </radialGradient>
        <linearGradient id={leafG} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A67E71" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#84534D" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#5F2E2F" stopOpacity="0.78" />
        </linearGradient>
      </defs>

      {/* Main cascading fine twigs */}
      <path
        d="M52 44 C104 30, 158 18, 232 14"
        stroke="#7D4942"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M44 58 C32 114, 24 166, 38 256"
        stroke="#7D4942"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.74"
      />
      {/* Secondary delicate branchlets */}
      <path
        d="M36 122 C54 148, 60 176, 56 210"
        stroke="#926058"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.62"
      />
      <path
        d="M108 32 C134 46, 160 44, 184 30"
        stroke="#926058"
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.58"
      />
      <path
        d="M30 168 C16 184, 12 204, 16 226"
        stroke="#8C5951"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Warm bronze-rose translucent leaves */}
      <g>
        <path
          d="M54 96 C70 100, 86 112, 92 132 C74 134, 58 122, 54 96Z"
          fill={`url(#${leafG})`}
          opacity="0.88"
        />
        <path d="M56 98 C70 108, 82 120, 90 130" stroke="#F4DDD6" strokeWidth="0.6" opacity="0.45" />

        <path
          d="M32 108 C14 106, 4 118, 6 134 C20 134, 32 124, 32 108Z"
          fill="#8E635A"
          opacity="0.72"
        />
        <path
          d="M36 150 C52 152, 62 162, 64 176 C49 178, 38 168, 36 150Z"
          fill="#A98278"
          opacity="0.65"
        />
        <path
          d="M120 26 C128 12, 144 8, 158 14 C148 26, 134 32, 120 26Z"
          fill={`url(#${leafG})`}
          opacity="0.76"
        />
        <path
          d="M150 28 C162 34, 174 34, 184 26 C172 20, 160 20, 150 28Z"
          fill="#A7837A"
          opacity="0.6"
        />
        <path
          d="M92 48 C100 56, 114 60, 124 54 C116 44, 102 42, 92 48Z"
          fill="#8A5752"
          opacity="0.75"
        />
        <path
          d="M28 192 C14 196, 8 208, 12 222 C24 218, 32 206, 28 192Z"
          fill="#9A7068"
          opacity="0.6"
        />
        <path
          d="M42 208 C54 214, 58 226, 52 238 C42 232, 38 220, 42 208Z"
          fill="#B28F87"
          opacity="0.54"
        />
      </g>

      {/* Hero Deep-Burgundy Peony Blossom (layered shaded petals) */}
      <g transform="translate(56, 56)">
        {/* Back outer sculpted petals */}
        <path
          d="M-6 -46 C14 -52, 36 -38, 34 -14 C54 -8, 56 20, 36 32 C34 52, 8 58, -8 40 C-26 56, -50 42, -46 18 C-62 6, -54 -24, -30 -30 C-28 -46, -16 -50, -6 -46Z"
          fill={`url(#${pOuter})`}
        />
        {/* Mid swirling velvet petals */}
        <path
          d="M0 -36 C20 -38, 36 -22, 30 -4 C46 8, 34 32, 12 30 C2 46, -24 38, -26 16 C-44 10, -40 -18, -18 -24 C-14 -34, -8 -36, 0 -36Z"
          fill={`url(#${pMid})`}
          opacity="0.96"
        />
        {/* Individual highlight petal edges */}
        <path
          d="M-24 -22 C-10 -38, 18 -36, 28 -18"
          stroke="#E5BFC2"
          strokeWidth="1.05"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M-38 8 C-34 28, -14 38, 6 32"
          stroke="#DDAFB3"
          strokeWidth="0.95"
          strokeLinecap="round"
          opacity="0.52"
        />
        <path
          d="M16 28 C34 22, 42 2, 32 -14"
          stroke="#E2B9BC"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.48"
        />
        {/* Deep cup inner petals */}
        <path
          d="M-18 -6 C-16 -24, 6 -28, 18 -14 C28 -2, 20 18, 4 20 C-14 22, -22 8, -18 -6Z"
          fill={`url(#${pCore})`}
        />
        {/* Petal vein linework */}
        <path d="M-2 -4 L-26 -28" stroke="#D9A7AC" strokeWidth="0.5" opacity="0.32" />
        <path d="M2 -4 L26 -24" stroke="#D9A7AC" strokeWidth="0.5" opacity="0.32" />
        <path d="M0 4 L-28 24" stroke="#D9A7AC" strokeWidth="0.5" opacity="0.28" />
        <path d="M4 4 L30 18" stroke="#D9A7AC" strokeWidth="0.5" opacity="0.28" />

        {/* Luminous champagne-gold stamen fan */}
        <g stroke="#E3C78C" strokeWidth="0.7" strokeLinecap="round" opacity="0.9">
          <line x1="0" y1="0" x2="-9" y2="-11" />
          <line x1="0" y1="0" x2="-3" y2="-14" />
          <line x1="0" y1="0" x2="4" y2="-13" />
          <line x1="0" y1="0" x2="10" y2="-9" />
          <line x1="0" y1="0" x2="13" y2="-2" />
          <line x1="0" y1="0" x2="11" y2="6" />
          <line x1="0" y1="0" x2="5" y2="11" />
          <line x1="0" y1="0" x2="-4" y2="11" />
          <line x1="0" y1="0" x2="-11" y2="6" />
          <line x1="0" y1="0" x2="-12" y2="-3" />
        </g>
        <g fill="#F4DFB0">
          <circle cx="-9" cy="-11" r="1.4" />
          <circle cx="-3" cy="-14" r="1.3" />
          <circle cx="4" cy="-13" r="1.4" />
          <circle cx="10" cy="-9" r="1.25" />
          <circle cx="13" cy="-2" r="1.3" />
          <circle cx="11" cy="6" r="1.2" />
          <circle cx="5" cy="11" r="1.3" />
          <circle cx="-4" cy="11" r="1.25" />
          <circle cx="-11" cy="6" r="1.2" />
          <circle cx="-12" cy="-3" r="1.3" />
          <circle cx="0" cy="0" r="3.2" fill="#C79F56" />
        </g>
      </g>

      {/* Closed burgundy rosebuds along branches */}
      <g transform="translate(114, 34) rotate(52)">
        <path d="M0 -11 C7 -7, 8 4, 0 10 C-8 4, -7 -7, 0 -11Z" fill={`url(#${pOuter})`} />
        <path d="M0 9 C-4 3, -4 -3, -1 -7" stroke="#E8C6C8" strokeWidth="0.7" opacity="0.6" />
        <path d="M-3 8 L0 13 L3 8" fill="#6F413D" />
      </g>
      <g transform="translate(30, 146) rotate(-14)">
        <path d="M0 -9 C6 -5, 6 4, 0 9 C-6 4, -6 -5, 0 -9Z" fill={`url(#${pMid})`} />
        <path d="M-2.5 7.5 L0 12 L2.5 7.5" fill="#6F413D" />
      </g>
      <g transform="translate(166, 22) rotate(72)">
        <path d="M0 -7 C4.5 -4, 5 3, 0 7 C-5 3, -4.5 -4, 0 -7Z" fill="#9E3B50" opacity="0.9" />
        <path d="M-2 6 L0 9.5 L2 6" fill="#6F413D" />
      </g>

      {/* Delicate cascading berry buds (burgundy & muted blush) */}
      <g>
        <circle cx="196" cy="18" r="2.8" fill="#7D2236" opacity="0.88" />
        <circle cx="206" cy="15" r="2" fill="#C89396" opacity="0.82" />
        <circle cx="218" cy="17" r="1.5" fill="#C29D59" opacity="0.85" />
        <circle cx="180" cy="36" r="2.2" fill="#B97B84" opacity="0.8" />
        <circle cx="190" cy="40" r="1.6" fill="#7D2236" opacity="0.78" />
        <circle cx="88" cy="82" r="2.5" fill="#C89396" opacity="0.8" />
        <circle cx="96" cy="76" r="1.8" fill="#7D2236" opacity="0.82" />
        <circle cx="102" cy="86" r="1.4" fill="#C29D59" opacity="0.85" />
        <circle cx="52" cy="188" r="2.6" fill="#8C283E" opacity="0.85" />
        <circle cx="58" cy="199" r="2" fill="#CFA0A3" opacity="0.82" />
        <circle cx="48" cy="214" r="1.7" fill="#7D2236" opacity="0.75" />
        <circle cx="22" cy="222" r="2.5" fill="#9B394E" opacity="0.82" />
        <circle cx="30" cy="236" r="2" fill="#C89396" opacity="0.78" />
        <circle cx="38" cy="249" r="1.5" fill="#7D2236" opacity="0.75" />
        <circle cx="14" cy="206" r="1.5" fill="#C29D59" opacity="0.7" />
      </g>
    </svg>
  );
}

/**
 * Striped ivory-and-burgundy botanical tulips with slender olive leaves
 * (inspired by Reference 1 for the deep oxblood-burgundy hero & envelope).
 */
export function TulipCornerSpray({ className = '' }) {
  const uid = useId().replace(/:/g, '');
  const tGrad = `${uid}-tg`;
  const lGrad = `${uid}-lg`;

  return (
    <svg
      className={`tulip-corner ${className}`}
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={tGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5EAE2" />
          <stop offset="48%" stopColor="#C99CA0" />
          <stop offset="100%" stopColor="#5C1324" />
        </linearGradient>
        <linearGradient id={lGrad} x1="0%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#6B7E5E" />
          <stop offset="100%" stopColor="#35442D" />
        </linearGradient>
      </defs>

      {/* Slender arched stems & sage leaves */}
      <path d="M18 214 C28 168, 46 124, 68 92" stroke="#4D6142" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M40 218 C64 176, 94 148, 126 126" stroke="#46583C" strokeWidth="2.1" strokeLinecap="round" />
      <path
        d="M28 212 C12 162, 14 114, 34 78 C36 120, 38 166, 44 214Z"
        fill={`url(#${lGrad})`}
        opacity="0.88"
      />
      <path
        d="M44 216 C78 190, 108 168, 138 148 C108 180, 76 202, 52 218Z"
        fill="#516346"
        opacity="0.78"
      />

      {/* Primary striped tulip blossom */}
      <g transform="translate(82, 86) rotate(-32)">
        {/* Back burgundy petal */}
        <path d="M0 14 C-18 4, -22 -24, 0 -46 C22 -24, 18 4, 0 14Z" fill="#5B1222" />
        {/* Left ivory-striped petal */}
        <path d="M-2 16 C-28 8, -32 -20, -14 -42 C-8 -24, -4 -6, -2 16Z" fill={`url(#${tGrad})`} />
        <path d="M-12 -32 C-16 -18, -14 -4, -6 10" stroke="#530E1F" strokeWidth="2.2" opacity="0.68" />
        <path d="M-20 -18 C-21 -6, -16 4, -8 12" stroke="#F8F0E8" strokeWidth="1.4" opacity="0.75" />
        {/* Right striped petal */}
        <path d="M2 16 C28 8, 32 -20, 14 -42 C8 -24, 4 -6, 2 16Z" fill={`url(#${tGrad})`} />
        <path d="M12 -32 C16 -18, 14 -4, 6 10" stroke="#530E1F" strokeWidth="2.2" opacity="0.68" />
        <path d="M20 -18 C21 -6, 16 4, 8 12" stroke="#F8F0E8" strokeWidth="1.4" opacity="0.75" />
        {/* Center cream cup petal */}
        <path d="M0 18 C-14 6, -14 -16, 0 -36 C14 -16, 14 6, 0 18Z" fill="#EFE0D4" opacity="0.92" />
        <path d="M0 -34 C-4 -18, -4 0, 0 14" stroke="#6E182B" strokeWidth="2" opacity="0.62" />
        <path d="M5 -22 C6 -10, 4 2, 1 12" stroke="#7A2237" strokeWidth="1.3" opacity="0.55" />
      </g>

      {/* Secondary angled tulip bud */}
      <g transform="translate(132, 128) rotate(18)">
        <path d="M0 10 C-15 2, -16 -20, -2 -34 C12 -20, 15 2, 0 10Z" fill="#681628" />
        <path d="M0 10 C-10 0, -10 -16, 0 -28 C6 -16, 8 0, 0 10Z" fill={`url(#${tGrad})`} opacity="0.92" />
        <path d="M-2 -24 C-4 -12, -3 -2, 0 8" stroke="#4D0C1B" strokeWidth="1.6" opacity="0.65" />
      </g>
    </svg>
  );
}

/**
 * Ornate tonal wine-lace oval pattern framing the dark oxblood hero & envelope
 * (pure inline SVG — directly inspired by Reference 1).
 */
export function LaceOvalBackdrop({ className = '' }) {
  const uid = useId().replace(/:/g, '');
  const dots = Array.from({ length: 32 }, (_, i) => {
    const angle = (i / 32) * Math.PI * 2;
    const x = 220 + Math.cos(angle) * 184;
    const y = 300 + Math.sin(angle) * 260;
    const deg = (angle * 180) / Math.PI;
    return { i, x, y, deg };
  });

  const innerDots = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * Math.PI * 2;
    const x = 220 + Math.cos(angle) * 156;
    const y = 300 + Math.sin(angle) * 224;
    return { i, x, y };
  });

  return (
    <svg
      className={`lace-oval ${className}`}
      viewBox="0 0 440 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse cx="220" cy="300" rx="194" ry="274" stroke="#8C394B" strokeWidth="0.8" strokeDasharray="3 4" opacity="0.42" />
      <ellipse cx="220" cy="300" rx="176" ry="250" stroke="#A65566" strokeWidth="0.7" opacity="0.32" />
      <ellipse cx="220" cy="300" rx="156" ry="224" stroke="#8C394B" strokeWidth="0.75" opacity="0.36" />
      <ellipse cx="220" cy="300" rx="148" ry="214" stroke="#C29D59" strokeWidth="0.55" opacity="0.24" />

      {/* Delicate lace rosette ring */}
      <g opacity="0.34" stroke="#A95869" strokeWidth="0.7">
        {dots.map((d) => (
          <g key={`${uid}-o-${d.i}`} transform={`translate(${d.x.toFixed(1)}, ${d.y.toFixed(1)}) rotate(${d.deg.toFixed(1)})`}>
            <ellipse cx="0" cy="0" rx="10" ry="6" fill="none" />
            <circle cx="0" cy="0" r="2.2" fill="#8C394B" opacity="0.55" />
            <line x1="-10" y1="0" x2="10" y2="0" opacity="0.45" />
          </g>
        ))}
      </g>

      {/* Inner scalloped beaded ring */}
      <g fill="#B36574" opacity="0.32">
        {innerDots.map((d) => (
          <circle key={`${uid}-i-${d.i}`} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r="2" />
        ))}
      </g>
    </svg>
  );
}

/**
 * Single champagne-gold frame with subtle arched top corners, delicate notches,
 * and tiny 4-point star sparkles (inspired by Reference 3).
 */
export function NotchedArchFrame({ className = '' }) {
  return (
    <svg
      className={`notched-frame ${className}`}
      viewBox="0 0 600 860"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M110 24 L490 24 A66 66 0 0 1 556 90 L576 90 L576 770 L556 770 A66 66 0 0 1 490 836 L110 836 A66 66 0 0 1 44 770 L24 770 L24 90 L44 90 A66 66 0 0 1 110 24 Z"
        stroke="#C29D59"
        strokeWidth="1.25"
        opacity="0.78"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M116 32 L484 32 A58 58 0 0 1 542 90 L542 96 L568 96 L568 764 L542 764 L542 770 A58 58 0 0 1 484 828 L116 828 A58 58 0 0 1 58 770 L58 764 L32 764 L32 96 L58 96 L58 90 A58 58 0 0 1 116 32 Z"
        stroke="#C29D59"
        strokeWidth="0.6"
        opacity="0.32"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/**
 * Tiny 4-point champagne-gold star sparkle used on Reference 3's dividers & corners.
 */
export function FourPointStar({ className = '', color = '#C29D59', size = 14 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 1 L14.4 9.6 L23 12 L14.4 14.4 L12 23 L9.6 14.4 L1 12 L9.6 9.6 Z" />
    </svg>
  );
}

/**
 * Minimal horizontal rule centered around a champagne-gold 4-point star.
 */
export function StarDivider({ className = '', tone = 'light', compact = false }) {
  const color = tone === 'dark' ? '#DEC38A' : '#C29D59';
  return (
    <div
      className={`star-divider ${compact ? 'star-divider--compact' : ''} ${className}`}
      aria-hidden="true"
    >
      <span className="star-divider__line" style={{ backgroundColor: color }} />
      <FourPointStar color={color} size={compact ? 11 : 13} />
      <span className="star-divider__line" style={{ backgroundColor: color }} />
    </div>
  );
}

/**
 * Subtle horizontal floral divider for editorial date/section transitions.
 */
export function FloralDivider({ className = '', tone = 'light', compact = false }) {
  const lineColor = tone === 'dark' ? '#DEC38A' : '#C29D59';
  const leafColor = tone === 'dark' ? '#A7B4A2' : '#7E8E7C';
  const bloomMain = tone === 'dark' ? '#E8CECE' : '#5C1226';
  const bloomMid = tone === 'dark' ? '#C29D59' : '#7A233A';
  const bloomLight = tone === 'dark' ? '#FFFDF8' : '#E4C3C4';

  return (
    <div className={`floral-divider ${compact ? 'floral-divider--compact' : ''} ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 280 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="floral-divider__svg"
      >
        <line x1="8" y1="17" x2="104" y2="17" stroke={lineColor} strokeWidth="0.75" opacity="0.68" />
        <circle cx="108" cy="17" r="1.3" fill={lineColor} opacity="0.85" />
        <path d="M112 17 C118 11, 125 11, 130 17 C125 23, 118 23, 112 17Z" fill={leafColor} opacity="0.72" />
        <g transform="translate(140, 17)">
          <ellipse cx="0" cy="-6.8" rx="3.3" ry="5" fill={bloomLight} opacity="0.84" />
          <ellipse cx="6.4" cy="-2" rx="3.3" ry="5" transform="rotate(72 6.4 -2)" fill={bloomLight} opacity="0.84" />
          <ellipse cx="4" cy="5.4" rx="3.1" ry="4.7" transform="rotate(144 4 5.4)" fill={bloomLight} opacity="0.8" />
          <ellipse cx="-4" cy="5.4" rx="3.1" ry="4.7" transform="rotate(216 -4 5.4)" fill={bloomLight} opacity="0.8" />
          <ellipse cx="-6.4" cy="-2" rx="3.3" ry="5" transform="rotate(288 -6.4 -2)" fill={bloomLight} opacity="0.8" />
          <circle cx="0" cy="0" r="3.3" fill={bloomMid} />
          <circle cx="0" cy="0" r="1.8" fill={bloomMain} />
          <circle cx="0" cy="0" r="0.85" fill={lineColor} />
        </g>
        <path d="M168 17 C162 11, 155 11, 150 17 C155 23, 162 23, 168 17Z" fill={leafColor} opacity="0.72" />
        <circle cx="172" cy="17" r="1.3" fill={lineColor} opacity="0.85" />
        <line x1="176" y1="17" x2="272" y2="17" stroke={lineColor} strokeWidth="0.75" opacity="0.68" />
        <polygon points="8,17 4,14.5 0,17 4,19.5" fill={lineColor} opacity="0.58" />
        <polygon points="272,17 276,14.5 280,17 276,19.5" fill={lineColor} opacity="0.58" />
      </svg>
    </div>
  );
}

/**
 * Whisper-soft pressed-botanical inline SVG watermark texture layered behind
 * open editorial typography (zero raster images, delicate blind-embossed feel).
 */
export function BotanicalWatermarkTexture({ className = '' }) {
  return (
    <svg
      className={`botanical-watermark ${className}`}
      viewBox="0 0 640 760"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Top-right drifting delicate peony & stem */}
      <g transform="translate(495, 165) rotate(16)" opacity="0.16">
        <path d="M0 190 C-10 120, -24 58, 0 0" stroke="#7A233A" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M-12 132 C-42 126, -62 104, -56 86 C-34 94, -18 112, -12 132Z" fill="#7E8E7C" opacity="0.55" />
        <path d="M-8 94 C18 82, 34 62, 30 44 C12 52, -2 72, -8 94Z" fill="#7E8E7C" opacity="0.5" />
        <path d="M0 -34 C16 -36, 30 -20, 24 -4 C38 6, 30 28, 12 26 C4 42, -20 38, -22 18 C-38 12, -36 -14, -18 -20 C-14 -30, -8 -34, 0 -34Z" fill="#E4C3C4" opacity="0.7" />
        <path d="M0 -24 C14 -24, 22 -12, 18 0 C28 8, 22 22, 8 20 C0 32, -16 28, -16 14 C-28 8, -24 -12, -12 -16Z" stroke="#7A233A" strokeWidth="1.05" fill="none" />
        <path d="M-9 -6 C-8 -16, 4 -18, 10 -10 C15 -2, 10 10, 0 11 C-9 11, -11 2, -9 -6Z" stroke="#7A233A" strokeWidth="0.9" fill="none" />
        <circle cx="0" cy="-2" r="2.2" fill="#C29D59" />
      </g>

      {/* Center airy eucalyptus & botanical silhouette */}
      <g transform="translate(320, 385)" opacity="0.11">
        <path d="M-190 95 C-90 40, -20 -40, 24 -150" stroke="#7E8E7C" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M195 -88 C95 -36, 22 44, -22 152" stroke="#7E8E7C" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M-112 46 C-122 18, -104 -8, -80 -10 C-82 18, -94 38, -112 46Z" fill="#7E8E7C" />
        <path d="M-54 -14 C-80 -18, -98 -38, -92 -60 C-68 -52, -54 -34, -54 -14Z" fill="#7E8E7C" />
        <path d="M-24 -68 C-2 -74, 18 -92, 16 -112 C-8 -106, -22 -88, -24 -68Z" fill="#7E8E7C" />
        <path d="M112 -42 C122 -14, 104 12, 80 14 C82 -14, 94 -34, 112 -42Z" fill="#7E8E7C" />
        <path d="M54 18 C80 22, 98 42, 92 64 C68 56, 54 38, 54 18Z" fill="#7E8E7C" />
        <path d="M22 72 C0 78, -20 96, -18 116 C6 110, 20 92, 22 72Z" fill="#7E8E7C" />
        <circle cx="-132" cy="60" r="3" fill="#C29D59" />
        <circle cx="136" cy="-56" r="3" fill="#C29D59" />
      </g>

      {/* Bottom-left soft pressed blossom cluster */}
      <g transform="translate(132, 595) rotate(-18)" opacity="0.16">
        <path d="M0 -185 C10 -116, 22 -56, 0 0" stroke="#7A233A" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M10 -122 C38 -116, 58 -94, 52 -78 C30 -86, 16 -104, 10 -122Z" fill="#7E8E7C" opacity="0.55" />
        <path d="M8 -84 C-18 -72, -34 -52, -30 -34 C-12 -42, 2 -62, 8 -84Z" fill="#7E8E7C" opacity="0.5" />
        <ellipse cx="0" cy="-24" rx="13" ry="22" fill="#E4C3C4" opacity="0.62" />
        <ellipse cx="22" cy="-7" rx="13" ry="22" transform="rotate(72 22 -7)" fill="#E4C3C4" opacity="0.58" />
        <ellipse cx="14" cy="19" rx="13" ry="22" transform="rotate(144 14 19)" fill="#E4C3C4" opacity="0.6" />
        <ellipse cx="-14" cy="19" rx="13" ry="22" transform="rotate(216 -14 19)" fill="#E4C3C4" opacity="0.58" />
        <ellipse cx="-22" cy="-7" rx="13" ry="22" transform="rotate(288 -22 -7)" fill="#E4C3C4" opacity="0.6" />
        <circle cx="0" cy="0" r="9.5" stroke="#7A233A" strokeWidth="1.05" fill="none" />
        <circle cx="0" cy="0" r="3" fill="#C29D59" />
      </g>

      {/* Delicate floating blush petals */}
      <g fill="#E4C3C4" opacity="0.32">
        <path d="M170 210 C182 198, 200 202, 198 216 C188 224, 174 222, 170 210Z" />
        <path d="M468 532 C482 518, 502 524, 498 540 C486 548, 472 544, 468 532Z" />
        <path d="M312 132 C320 124, 332 128, 330 138 C322 144, 314 142, 312 132Z" />
        <path d="M294 630 C304 622, 318 626, 314 638 C306 644, 296 640, 294 630Z" />
      </g>
    </svg>
  );
}

/**
 * Small graceful botanical sprig used above headings.
 */
export function FloralSprig({ className = '', tone = 'light' }) {
  const stem = tone === 'dark' ? '#DEC38A' : '#C29D59';
  const leaf = tone === 'dark' ? '#A7B4A2' : '#7E8E7C';
  const bud = tone === 'dark' ? '#E8CECE' : '#7A233A';

  return (
    <svg
      className={`floral-sprig ${className}`}
      viewBox="0 0 120 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 22 C34 10, 56 10, 60 22" stroke={stem} strokeWidth="0.85" strokeLinecap="round" opacity="0.75" />
      <path d="M108 22 C86 10, 64 10, 60 22" stroke={stem} strokeWidth="0.85" strokeLinecap="round" opacity="0.75" />
      <path d="M36 14 C34 6, 41 2, 46 6 C46 11, 41 14, 36 14Z" fill={leaf} opacity="0.78" />
      <path d="M24 18 C20 12, 24 6, 30 9 C31 14, 28 18, 24 18Z" fill={leaf} opacity="0.62" />
      <path d="M84 14 C86 6, 79 2, 74 6 C74 11, 79 14, 84 14Z" fill={leaf} opacity="0.78" />
      <path d="M96 18 C100 12, 96 6, 90 9 C89 14, 92 18, 96 18Z" fill={leaf} opacity="0.62" />
      <path d="M60 4 C64 8, 64 15, 60 19 C56 15, 56 8, 60 4Z" fill={bud} opacity="0.92" />
      <circle cx="48" cy="11" r="1.4" fill={stem} opacity="0.85" />
      <circle cx="72" cy="11" r="1.4" fill={stem} opacity="0.85" />
    </svg>
  );
}

/**
 * Tiny vertical ornamental knot used between Groom and Bride family columns on desktop.
 */
export function VerticalFloralSeparator({ className = '' }) {
  return (
    <div className={`vertical-floral-sep ${className}`} aria-hidden="true">
      <svg viewBox="0 0 28 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="14" y1="0" x2="14" y2="96" stroke="#C29D59" strokeWidth="0.75" opacity="0.62" />
        <path d="M14 100 C9 105, 9 112, 14 116 C19 112, 19 105, 14 100Z" fill="#7E8E7C" opacity="0.68" />
        <g transform="translate(14, 120)">
          <rect x="-5" y="-5" width="10" height="10" transform="rotate(45)" stroke="#C29D59" strokeWidth="0.85" fill="#FAF2EA" />
          <circle cx="0" cy="0" r="2.2" fill="#5C1226" />
        </g>
        <path d="M14 140 C9 135, 9 128, 14 124 C19 128, 19 135, 14 140Z" fill="#7E8E7C" opacity="0.68" />
        <line x1="14" y1="144" x2="14" y2="240" stroke="#C29D59" strokeWidth="0.75" opacity="0.62" />
      </svg>
    </div>
  );
}
