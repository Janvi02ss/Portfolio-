import React from 'react';

interface PhoneMockupProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectClass?: string;
  loading?: 'eager' | 'lazy';
  className?: string;
  fitMode?: 'contain' | 'cover';
  screenBgClass?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

/**
 * Slim, realistic smartphone bezel that frames a full screenshot
 * without stretching or blocking the app status bar.
 */
export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  src,
  alt,
  width,
  height,
  aspectClass = 'aspect-[1608/3540]',
  loading = 'lazy',
  className = '',
  fitMode = 'contain',
  screenBgClass = 'bg-white',
  onClick,
  ariaLabel,
}) => {
  const frameContent = (
    <div
      className={`relative rounded-[2.2rem] sm:rounded-[2.45rem] p-[7px] sm:p-[8px] bg-gradient-to-b from-[#2A2C31] via-[#17181C] to-[#23252A] shadow-[0_28px_56px_-18px_rgba(12,16,28,0.48),0_0_0_1px_rgba(255,255,255,0.14)_inset] ${className}`}
    >
      {/* Subtle side hardware buttons */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2.5px] top-[20%] w-[2.5px] h-7 rounded-l-sm bg-[#34373E]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2.5px] top-[31%] w-[2.5px] h-10 rounded-l-sm bg-[#34373E]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[2.5px] top-[26%] w-[2.5px] h-12 rounded-r-sm bg-[#34373E]"
      />

      {/* Inner screen housing */}
      <div className={`relative rounded-[1.8rem] sm:rounded-[2rem] overflow-hidden ${screenBgClass}`}>
        <div className={`w-full ${aspectClass} ${screenBgClass} flex items-center justify-center overflow-hidden`}>
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={loading}
            decoding="async"
            className={`w-full h-full ${
              fitMode === 'cover' ? 'object-cover object-center' : 'object-contain'
            } block select-none`}
          />
        </div>
      </div>

      {/* Subtle speaker hairline centered inside top bezel */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[2.5px] left-1/2 -translate-x-1/2 w-12 h-[2.5px] rounded-full bg-white/15"
      />
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel || `Enlarge ${alt}`}
        className="group block w-full cursor-zoom-in transition-transform duration-300 ease-out hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A4A99] focus-visible:ring-offset-4 rounded-[2.45rem]"
      >
        {frameContent}
      </button>
    );
  }

  return frameContent;
};

export default PhoneMockup;
