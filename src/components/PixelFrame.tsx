import React from 'react';

interface PixelFrameProps {
  children: React.ReactNode;
  variant?: 'pink' | 'white' | 'gold' | 'magenta' | 'dark';
  shadow?: boolean;
  className?: string;
}

export const PixelFrame: React.FC<PixelFrameProps> = ({
  children,
  variant = 'white',
  shadow = true,
  className = '',
}) => {
  const bgMap = {
    white: 'bg-[#FFF8FC]',
    pink: 'bg-[#F7B6D2]',
    gold: 'bg-[#FFD700]',
    magenta: 'bg-[#E94C91]',
    dark: 'bg-[#8E174D]',
  };

  return (
    <div className={`relative inline-block border-4 border-[#8E174D] ${bgMap[variant]} ${shadow ? 'shadow-[5px_5px_0px_#8E174D]' : ''} ${className}`}>
      {/* Top Left Corner Bracket */}
      <span className="absolute -top-1 -left-1 w-2 h-2 bg-[#FFF8FC] border border-[#8E174D]"></span>
      {/* Top Right Corner Bracket */}
      <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#FFF8FC] border border-[#8E174D]"></span>
      {/* Bottom Left Corner Bracket */}
      <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#FFF8FC] border border-[#8E174D]"></span>
      {/* Bottom Right Corner Bracket */}
      <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#FFF8FC] border border-[#8E174D]"></span>

      {children}
    </div>
  );
};
