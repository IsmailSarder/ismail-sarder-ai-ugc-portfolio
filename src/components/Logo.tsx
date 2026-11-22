import React from 'react';
import { navigateToPath } from '../lib/seo.ts';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
  studioMode?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showSubtitle = true,
  className = '',
  studioMode = false,
}) => {
  const dimensions = {
    sm: { symbol: 32, title: 'text-sm', sub: 'text-[9px]' },
    md: { symbol: 40, title: 'text-base', sub: 'text-[10px]' },
    lg: { symbol: 52, title: 'text-xl', sub: 'text-xs' },
  }[size];

  const ringClass = studioMode
    ? 'focus-visible:ring-[#38BDF8]'
    : 'focus-visible:ring-[#C7F36B]';
  const titleHoverClass = studioMode
    ? 'text-[#F8FAFC] group-hover:text-[#38BDF8]'
    : 'text-[#F5F5F0] group-hover:text-[#C7F36B]';
  const subtitleColorClass = studioMode ? 'text-[#94A3B8]' : 'text-[#A0A89F]';

  return (
    <a
      href="/"
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        navigateToPath('/');
      }}
      className={`inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-2 ${ringClass} rounded-lg transition-transform duration-200 active:scale-[0.98] ${className}`}
      aria-label="Ismail Sarder - AI UGC Creative Studio Homepage"
    >
      {/* Unique Geometric IS Monogram SVG */}
      <div className="relative shrink-0 flex items-center justify-center">
        <svg
          width={dimensions.symbol}
          height={dimensions.symbol}
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-300 group-hover:scale-105"
        >
          {studioMode && (
            <defs>
              <linearGradient id="studio-is-grad" x1="21" y1="11" x2="34" y2="33" gradientUnits="userSpaceOnUse">
                <stop stopColor="#8B5CF6" />
                <stop offset="1" stopColor="#38BDF8" />
              </linearGradient>
            </defs>
          )}
          {/* Studio Dark Backplate */}
          <rect
            width="44"
            height="44"
            rx="10"
            fill={studioMode ? '#0B0C16' : '#111514'}
            stroke={studioMode ? 'rgba(255,255,255,0.16)' : '#2A332B'}
            strokeWidth="1.5"
          />

          {/* Subtle Ambient Radial Highlight */}
          <circle
            cx="22"
            cy="22"
            r="14"
            fill={studioMode ? '#8B5CF6' : '#C7F36B'}
            fillOpacity={studioMode ? '0.16' : '0.08'}
          />

          {/* 'I' Component */}
          <path
            d="M13 11.5H18.5V32.5H13V11.5Z"
            fill={studioMode ? '#F8FAFC' : '#F5F5F0'}
          />

          {/* 'S' Component */}
          <path
            d="M22 15C22 13.067 23.567 11.5 25.5 11.5H32.5V16.5H26.5V20H29.5C31.709 20 33.5 21.791 33.5 24V28C33.5 30.485 31.485 32.5 29 32.5H21.5V27.5H28.5V24.5H25C23.343 24.5 22 23.157 22 21.5V15Z"
            fill={studioMode ? 'url(#studio-is-grad)' : '#C7F36B'}
          />

          {/* Focal Precision Aperture Dot */}
          <rect
            x="30"
            y="11.5"
            width="2.5"
            height="2.5"
            rx="0.5"
            fill={studioMode ? '#38BDF8' : '#C7F36B'}
          />
        </svg>
      </div>

      {/* Brand Typography Lockup */}
      <div className="flex flex-col justify-center leading-tight">
        <span
          className={`font-heading font-extrabold tracking-wider transition-colors duration-200 whitespace-nowrap ${titleHoverClass} ${dimensions.title}`}
        >
          ISMAIL SARDER
        </span>
        {showSubtitle && (
          <span
            className={`font-sans font-semibold tracking-widest uppercase ${subtitleColorClass} ${dimensions.sub} mt-0.5 whitespace-nowrap`}
          >
            AI UGC CREATIVE STUDIO
          </span>
        )}
      </div>
    </a>
  );
};
