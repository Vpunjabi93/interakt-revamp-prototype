import React from 'react';

interface InteraktLogoProps {
  /** 'light' = Jet Black wordmark on light bg; 'dark' = Pure White wordmark on Brunswick/Black bg */
  variant?: 'light' | 'dark';
  showSubtext?: boolean;
  className?: string;
}

/**
 * Official Interakt Brand Logo (Brand Book p.3):
 * - Deep Teal (#05A68B) shopping-bag / chat-bubble smile icon
 * - Lowercase geometric "interakt" wordmark (#000000 or #FFFFFF)
 * - Minimum width honored (>= 128px)
 */
export const InteraktLogo: React.FC<InteraktLogoProps> = ({
  variant = 'light',
  showSubtext = false,
  className = '',
}) => {
  const wordColor = variant === 'dark' ? '#FFFFFF' : '#000000';

  return (
    <div className={`inline-flex items-center gap-2.5 min-w-[132px] select-none ${className}`}>
      {/* Iconic Deep Teal Shopping-Bag / Chat-Bubble Smile Mark */}
      <svg
        width="34"
        height="36"
        viewBox="0 0 38 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Top Shopping Bag Handle */}
        <path
          d="M12.5 12V9.5C12.5 5.91 15.41 3 19 3C22.59 3 25.5 5.91 25.5 9.5V12"
          stroke="#05A68B"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Chat-Bubble / Bag Body (sharp bottom-left corner, rounded other 3 corners) */}
        <path
          d="M3 19.5C3 14.2533 7.25329 10 12.5 10H25.5C30.7467 10 35 14.2533 35 19.5V27.5C35 32.7467 30.7467 37 25.5 37H5.5C4.11929 37 3 35.8807 3 34.5V19.5Z"
          fill="#05A68B"
        />
        {/* Pure White Smile Cutout */}
        <path
          d="M11.5 24.5H26.5C26.5 28.6421 23.1421 32 19 32C14.8579 32 11.5 28.6421 11.5 24.5Z"
          fill="#FFFFFF"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className="font-display font-bold tracking-[-0.03em] text-[23px]"
          style={{ color: wordColor }}
        >
          interakt
        </span>
        {showSubtext && (
          <span
            className={`text-[10px] font-medium mt-0.5 ${
              variant === 'dark' ? 'text-[#DCFFD3]/80' : 'text-neutral-500'
            }`}
          >
            by Jio Haptik
          </span>
        )}
      </div>
    </div>
  );
};
