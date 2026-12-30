import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  code: string;
  heading: string;
  subtitle?: string;
}

export const SectionHeader = ({ code, heading, subtitle }: SectionHeaderProps) => {
  return (
    <div className="mb-7 sm:mb-10 md:mb-14">
      <div className="flex items-center gap-3 mb-2 sm:mb-3">
        <span className="font-mono text-xs md:text-sm uppercase tracking-widest text-primary font-semibold">
          {code}
        </span>
        <span className="h-[1.5px] flex-1 bg-border/25" />
      </div>
      <div className="flex items-end gap-3 sm:gap-4 flex-wrap">
        <h2 className="font-display-swiss text-3xl sm:text-5xl md:text-6xl text-foreground">
          {heading}
        </h2>
        <span
          className="inline-block w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 bg-signal-red mb-1 sm:mb-1.5 flex-shrink-0"
          aria-hidden="true"
        />
      </div>
      {subtitle && (
        <p className="mt-2.5 sm:mt-4 text-sm sm:text-base md:text-lg text-muted max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export const AsteriskDecor = ({ className = 'w-8 h-8' }: { className?: string }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 2V30M2 16H30M6.1 6.1L25.9 25.9M25.9 6.1L6.1 25.9"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="square"
    />
  </svg>
);

export const BarcodeDecor = ({
  className = '',
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) => {
  const [flipped, setFlipped] = useState(false);
  const bars = [3, 1, 2, 4, 1, 2, 3, 1, 1, 4, 2, 1, 3, 2, 1, 4, 1, 2];

  const handleClick = () => {
    setFlipped((prev) => !prev);
    onClick?.();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      title="Click to inspect barcode"
      className={`group inline-flex flex-col items-end gap-1 text-left cursor-pointer ${className}`}
      aria-label="Decorative Swiss barcode"
    >
      <div className="flex items-stretch h-7 gap-[2px]">
        {bars.map((width, idx) => (
          <span
            key={idx}
            className="bg-foreground transition-transform duration-150 group-hover:scale-y-110"
            style={{ width: `${width}px` }}
          />
        ))}
      </div>
      <span className="font-mono text-[10px] tracking-widest text-muted uppercase">
        {flipped ? '01001001 01010010' : 'IR-2026-SYS01'}
      </span>
    </button>
  );
};

export const TuxPenguinSvg = ({ className = 'w-12 h-12' }: { className?: string }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Body */}
    <ellipse cx="32" cy="37" rx="17" ry="20" fill="#111111" />
    {/* Head */}
    <circle cx="32" cy="18" r="12" fill="#111111" />
    {/* Belly */}
    <ellipse cx="32" cy="39" rx="11.5" ry="15" fill="#F4F2ED" />
    {/* Left & Right Wings */}
    <path d="M15 28C10 34 10 43 16 47C18 43 18 35 17 29Z" fill="#111111" />
    <path d="M49 28C54 34 54 43 48 47C46 43 46 35 47 29Z" fill="#111111" />
    {/* Eyes */}
    <ellipse cx="27.5" cy="16" rx="3" ry="3.8" fill="#FFFFFF" />
    <ellipse cx="36.5" cy="16" rx="3" ry="3.8" fill="#FFFFFF" />
    <circle cx="28.3" cy="16.5" r="1.4" fill="#111111" />
    <circle cx="35.7" cy="16.5" r="1.4" fill="#111111" />
    {/* Beak */}
    <path d="M27 20.5L32 25.5L37 20.5C34 19 30 19 27 20.5Z" fill="#FFB000" stroke="#111111" strokeWidth="1.2" />
    {/* Feet */}
    <ellipse cx="23" cy="56.5" rx="6.5" ry="3.2" fill="#FFB000" stroke="#111111" strokeWidth="1.2" />
    <ellipse cx="41" cy="56.5" rx="6.5" ry="3.2" fill="#FFB000" stroke="#111111" strokeWidth="1.2" />
  </svg>
);

export const GridCrosshair = ({ className = '' }: { className?: string }) => (
  <motion.span
    className={`font-mono text-xs text-muted/60 select-none pointer-events-none ${className}`}
    aria-hidden="true"
  >
    +
  </motion.span>
);
