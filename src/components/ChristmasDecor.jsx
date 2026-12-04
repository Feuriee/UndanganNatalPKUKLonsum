import React from 'react';

export function HangingOrnaments({ compact = false }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none flex w-full shrink-0 justify-center gap-6 overflow-visible"
    >
      {/* Left Snowflake */}
      <svg
        viewBox="0 0 60 110"
        className={`animate-sway ${compact ? 'h-16 w-10' : 'h-24 w-14'} opacity-90`}
      >
        <line x1="30" y1="0" x2="30" y2="56" stroke="#ebd08a" strokeWidth="1.5" />
        <g transform="translate(30, 74)" stroke="#ebd08a" strokeWidth="1.8" strokeLinecap="round">
          <line x1="0" y1="-16" x2="0" y2="16" />
          <line x1="-14" y1="-8" x2="14" y2="8" />
          <line x1="-14" y1="8" x2="14" y2="-8" />
          <circle cx="0" cy="0" r="3" fill="#ebd08a" />
        </g>
      </svg>

      {/* Center Gold Bauble */}
      <svg
        viewBox="0 0 80 140"
        className={`animate-sway ${compact ? 'h-24 w-14' : 'h-32 w-20'}`}
        style={{ animationDelay: '0.6s' }}
      >
        <defs>
          <radialGradient id="goldBall" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#fff3c4" />
            <stop offset="45%" stopColor="#dfb85c" />
            <stop offset="100%" stopColor="#8a6116" />
          </radialGradient>
        </defs>
        <line x1="40" y1="0" x2="40" y2="54" stroke="#ebd08a" strokeWidth="1.6" />
        <rect x="33" y="52" width="14" height="8" rx="2" fill="#ebd08a" />
        <circle cx="40" cy="92" r="31" fill="url(#goldBall)" stroke="#fff3c4" strokeOpacity="0.4" />
        <path
          d="M17 85 Q40 100 63 85"
          fill="none"
          stroke="#fff9eb"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
      </svg>

      {/* Right Snowflake */}
      <svg
        viewBox="0 0 60 110"
        className={`animate-sway ${compact ? 'h-16 w-10' : 'h-24 w-14'} opacity-90`}
        style={{ animationDelay: '1.1s' }}
      >
        <line x1="30" y1="0" x2="30" y2="48" stroke="#ebd08a" strokeWidth="1.5" />
        <g transform="translate(30, 66)" stroke="#ebd08a" strokeWidth="1.8" strokeLinecap="round">
          <line x1="0" y1="-14" x2="0" y2="14" />
          <line x1="-12" y1="-7" x2="12" y2="7" />
          <line x1="-12" y1="7" x2="12" y2="-7" />
          <circle cx="0" cy="0" r="2.5" fill="#ebd08a" />
        </g>
      </svg>
    </div>
  );
}

export function PineCornerSprig({ position = 'bottom-left' }) {
  const posClass =
    position === 'bottom-right'
      ? 'bottom-0 right-0 scale-x-[-1]'
      : position === 'top-left'
      ? 'top-0 left-0 scale-y-[-1]'
      : position === 'top-right'
      ? 'top-0 right-0 scale-[-1]'
      : 'bottom-0 left-0';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 140"
      className={`pointer-events-none absolute h-28 w-28 opacity-90 ${posClass}`}
    >
      {/* Pine needles */}
      <path d="M5 135 Q45 105 90 120" stroke="#1b5e3a" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M5 135 Q25 85 65 75" stroke="#247348" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M5 135 Q12 70 30 35" stroke="#1b5e3a" strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* Gold leaves */}
      <path d="M18 128 Q50 112 72 128" stroke="#dfb85c" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.85" />
      <path d="M14 118 Q30 85 48 70" stroke="#dfb85c" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.85" />
      {/* Red holly berries */}
      <circle cx="32" cy="112" r="5" fill="#e11d48" />
      <circle cx="42" cy="118" r="4.5" fill="#be123c" />
      <circle cx="24" cy="102" r="4" fill="#fb7185" />
      <circle cx="58" cy="108" r="4" fill="#ebd08a" />
    </svg>
  );
}

export function GoldenLineArtBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.14]"
    >
      <svg
        viewBox="0 0 430 900"
        preserveAspectRatio="xMidYMid slice"
        className="mx-auto h-full w-full max-w-md"
      >
        {/* Subtle golden reindeer silhouette line-art inspired by reference */}
        <g stroke="#ebd08a" strokeWidth="1.4" fill="none" strokeLinecap="round">
          {/* Upper left antlers & deer */}
          <path d="M-10 175 C35 160, 70 190, 95 225 C115 250, 145 245, 165 225" />
          <path d="M85 185 C80 155, 95 135, 110 120 M95 155 L118 148 M88 168 L68 158" />
          {/* Mid right reindeer */}
          <path d="M440 430 C380 410, 340 445, 315 485 C295 515, 255 510, 235 485" />
          <path d="M325 445 C330 410, 310 385, 295 370 M315 415 L292 405 M322 428 L345 418" />
          {/* Lower left pine tree outline */}
          <path d="M65 650 L105 725 H25 Z" />
          <path d="M65 685 L115 765 H15 Z" />
          {/* Decorative stars */}
          <circle cx="340" cy="160" r="2.5" fill="#ebd08a" />
          <circle cx="80" cy="430" r="2" fill="#ebd08a" />
          <circle cx="360" cy="740" r="2.5" fill="#ebd08a" />
        </g>
      </svg>
    </div>
  );
}
