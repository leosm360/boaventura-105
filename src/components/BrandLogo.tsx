import React from 'react';

interface BrandLogoProps {
  tone?: 'dark' | 'light';
  showTagline?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  tone = 'dark',
  showTagline = false,
  className = '',
}) => {
  const isLight = tone === 'light';
  const strokePrimary = isLight ? '#F6F7F9' : '#090B10';
  const strokeAccent = '#F59E0B';

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-9 h-9 flex-shrink-0"
      >
        <rect
          x="0.75"
          y="0.75"
          width="38.5"
          height="38.5"
          rx="10"
          fill={isLight ? 'rgba(255,255,255,0.05)' : 'rgba(9,11,16,0.03)'}
          stroke={isLight ? 'rgba(255,255,255,0.16)' : 'rgba(9,11,16,0.14)'}
          strokeWidth="1.2"
        />
        <path
          d="M11 10.5H22.5C26 10.5 28.5 13 28.5 16.2C28.5 18.6 27 20.5 24.8 21.3"
          stroke={strokePrimary}
          strokeWidth="2.2"
          strokeLinecap="square"
        />
        <path
          d="M11 10.5V29.5H24C27.6 29.5 30.2 26.9 30.2 23.5C30.2 20.1 27.6 17.5 24 17.5H16.5"
          stroke={strokeAccent}
          strokeWidth="2.2"
          strokeLinecap="square"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-2">
          <span
            className={`font-display font-bold tracking-[0.08em] uppercase text-[14px] sm:text-[15px] ${
              isLight ? 'text-white' : 'text-carbon-950'
            }`}
          >
            Boaventura
          </span>
          <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded-md bg-solar-400 text-carbon-950">
            105
          </span>
        </div>
        {showTagline && (
          <span
            className={`mt-1 font-mono text-[9.5px] uppercase tracking-[0.2em] ${
              isLight ? 'text-zinc-400' : 'text-slate-500'
            }`}
          >
            Engenharia de Solo &amp; Águas
          </span>
        )}
      </div>
    </div>
  );
};
