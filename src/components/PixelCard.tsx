import React from 'react';
import { PixelText } from './PixelText';

interface PixelCardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  headerColor?: 'pink' | 'magenta' | 'gold' | 'dark';
  bgColor?: string;
  borderColor?: string;
  shadowColor?: string;
  showControls?: boolean;
  className?: string;
  contentClassName?: string;
}

export const PixelCard: React.FC<PixelCardProps> = ({
  children,
  title,
  subtitle,
  icon,
  headerColor = 'pink',
  bgColor = 'bg-[#FFF8FC]',
  borderColor = 'border-[#8E174D]',
  shadowColor = 'shadow-[7px_7px_0px_#8E174D]',
  showControls = true,
  className = '',
  contentClassName = '',
}) => {
  const headerBgMap = {
    pink: 'bg-[#EE8FBE]',
    magenta: 'bg-[#D4146E]',
    gold: 'bg-[#FFD700]',
    dark: 'bg-[#8E174D]',
  };

  return (
    <div
      className={`
        relative border-4 ${borderColor} ${bgColor} ${shadowColor}
        flex flex-col overflow-hidden transition-all duration-200
        ${className}
      `}
    >
      {/* Optional Pixel Window Title Header Bar */}
      {title && (
        <div
          className={`
            px-4 py-2 border-b-4 ${borderColor} ${headerBgMap[headerColor]}
            flex items-center justify-between select-none
          `}
        >
          <div className="flex items-center gap-2 overflow-hidden">
            {icon && <span className="text-lg">{icon}</span>}
            <div className="flex flex-col">
              <PixelText variant="pixelify" size="md" color={headerColor === 'dark' || headerColor === 'magenta' ? 'white' : 'dark'}>
                {title}
              </PixelText>
              {subtitle && (
                <span className={`text-xs ${headerColor === 'dark' || headerColor === 'magenta' ? 'text-[#FFF8FC]/80' : 'text-[#8E174D]/80'} font-vt323 tracking-wider`}>
                  {subtitle}
                </span>
              )}
            </div>
          </div>

          {showControls && (
            <div className="flex items-center gap-1.5 ml-3">
              <div className="w-3 h-3 bg-[#FF5F56] border-2 border-[#8E174D] shadow-[1px_1px_0px_#8E174D]"></div>
              <div className="w-3 h-3 bg-[#FFBD2E] border-2 border-[#8E174D] shadow-[1px_1px_0px_#8E174D]"></div>
              <div className="w-3 h-3 bg-[#27C93F] border-2 border-[#8E174D] shadow-[1px_1px_0px_#8E174D]"></div>
            </div>
          )}
        </div>
      )}

      {/* Decorative Corner Pixel Squares */}
      <div className="absolute top-0 left-0 w-2 h-2 bg-[#8E174D] z-10"></div>
      <div className="absolute top-0 right-0 w-2 h-2 bg-[#8E174D] z-10"></div>
      <div className="absolute bottom-0 left-0 w-2 h-2 bg-[#8E174D] z-10"></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 bg-[#8E174D] z-10"></div>

      {/* Card Content Area */}
      <div className={`p-4 md:p-6 flex-1 ${contentClassName}`}>
        {children}
      </div>
    </div>
  );
};
