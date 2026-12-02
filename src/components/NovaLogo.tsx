import React from 'react';

interface NovaLogoProps {
  variant?: 'navy' | 'white';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const NovaLogo: React.FC<NovaLogoProps> = ({
  variant = 'navy',
  className = '',
  size = 'md',
}) => {
  const isWhiteVariant = variant === 'white';

  const heights = {
    sm: 'h-11',
    md: 'h-14 sm:h-16',
    lg: 'h-16 sm:h-20',
    xl: 'h-24',
  };

  return (
    <div
      className={`inline-flex items-center select-none ${
        isWhiteVariant
          ? 'bg-white px-3.5 py-1.5 rounded-lg shadow-sm border border-white/10'
          : ''
      } ${className}`}
    >
      <img
        src="/assets/aistudio/image_31560a53.png"
        alt="NOVA Facility Solutions Logo"
        className={`${heights[size]} w-auto max-w-full object-contain`}
        referrerPolicy="no-referrer"
      />
    </div>
  );
};
