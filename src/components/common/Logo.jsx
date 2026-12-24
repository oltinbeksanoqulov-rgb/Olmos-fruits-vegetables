import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ size = 'default', showText = true, inverted = false, className = '' }) {
  const iconSize = size === 'small' ? 'w-8 h-8' : size === 'large' ? 'w-12 h-12' : 'w-10 h-10';
  const textSize = size === 'small' ? 'text-lg' : size === 'large' ? 'text-2xl' : 'text-xl';
  const subtextSize = size === 'small' ? 'text-[9px]' : size === 'large' ? 'text-xs' : 'text-[10px]';

  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 group select-none ${className}`}>
      {/* Emblem */}
      <div className={`${iconSize} relative shrink-0 transition-transform duration-300 group-hover:scale-105`}>
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full drop-shadow-sm">
          {/* Rotated diamond square */}
          <rect
            x="50"
            y="10"
            width="56"
            height="56"
            rx="14"
            transform="rotate(45 50 10)"
            className={inverted ? 'fill-white dark:fill-[#35A853] transition-colors' : 'fill-[#075B2A] dark:fill-[#35A853] transition-colors'}
          />
          {/* Inner soft leaf */}
          <path
            d="M50 25C50 25 63 36 63 50C63 63 50 74 50 74C50 74 37 63 37 50C37 36 50 25 50 25Z"
            className={inverted ? 'fill-[#075B2A] dark:fill-white transition-colors' : 'fill-white'}
          />
          {/* Leaf vein lines */}
          <path
            d="M50 30V68M50 43L59 38M50 54L59 49M50 43L41 38M50 54L41 49"
            className={inverted ? 'stroke-[#E8F5E0] dark:stroke-[#075B2A]' : 'stroke-[#075B2A]'}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="76" cy="24" r="5" fill="#35A853" />
        </svg>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`font-black tracking-tight ${inverted ? 'text-white dark:text-[#35A853]' : 'text-[#075B2A] dark:text-[#35A853]'} ${textSize}`}>
            OLMOS
          </span>
          <span className={`font-bold tracking-widest uppercase ${inverted ? 'text-emerald-100/90 dark:text-emerald-400/90' : 'text-[#075B2A]/80 dark:text-emerald-400/90'} ${subtextSize}`}>
            FRUIT & VEG
          </span>
        </div>
      )}
    </Link>
  );
}
