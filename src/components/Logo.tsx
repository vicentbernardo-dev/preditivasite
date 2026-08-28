import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
}) => {
  // Proportions exactly matching LOGO.png
  const sizeMap = {
    sm: { starSize: 18, text: 'text-xl', dotSize: 5, gap: 'gap-2' },
    md: { starSize: 22, text: 'text-2xl', dotSize: 6.5, gap: 'gap-2.5' },
    lg: { starSize: 30, text: 'text-3xl sm:text-[34px]', dotSize: 8.5, gap: 'gap-3' },
    xl: { starSize: 38, text: 'text-4xl sm:text-[44px]', dotSize: 11, gap: 'gap-3.5' },
  };

  const current = sizeMap[size];

  return (
    <div className={`inline-flex items-center ${current.gap} select-none group cursor-pointer ${className}`}>
      {/* PREDITIVA 4-POINTED NEON STAR (from LOGO.png) */}
      <div className="relative flex items-center justify-center shrink-0">
        <svg
          width={current.starSize}
          height={current.starSize}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-300 group-hover:scale-110 filter drop-shadow-[0_0_8px_rgba(13,242,5,0.7)]"
        >
          {/* Smooth 4-pointed concave star */}
          <path
            d="M24 2C24 14.15 14.15 24 2 24C14.15 24 24 33.85 24 46C24 33.85 33.85 24 46 24C33.85 24 24 14.15 24 2Z"
            fill="#0DF205"
          />
        </svg>
      </div>

      {/* TYPOGRAPHY: "preditiva" in white + neon green dot at end */}
      {showText && (
        <div className="flex items-center font-familjen font-bold tracking-tight leading-none">
          <span className={`text-white transition-colors group-hover:text-[#F3F3F3] ${current.text} lowercase font-bold tracking-[-0.03em]`}>
            preditiva
          </span>
          <span
            className="rounded-full bg-[#0DF205] inline-block ml-1.5 shadow-[0_0_8px_#0DF205] shrink-0"
            style={{ width: `${current.dotSize}px`, height: `${current.dotSize}px` }}
          />
        </div>
      )}
    </div>
  );
};

