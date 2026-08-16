import React from 'react';
import type { FontVariant } from '../types';

interface PixelTextProps {
  children: React.ReactNode;
  variant?: FontVariant;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
  color?: 'pink' | 'white' | 'gold' | 'magenta' | 'dark' | 'mint' | 'cyan';
  shadow?: boolean;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
}

export const PixelText: React.FC<PixelTextProps> = ({
  children,
  variant = 'pixelify',
  size = 'md',
  color = 'dark',
  shadow = false,
  className = '',
  as: Component = 'span',
}) => {
  const fontClasses: Record<FontVariant, string> = {
    'press-start': 'font-press-start tracking-wider',
    'pixelify': 'font-pixelify tracking-normal font-bold',
    'vt323': 'font-vt323 tracking-widest',
  };

  const sizeClasses: Record<string, string> = {
    xs: 'text-xs md:text-sm',
    sm: 'text-sm md:text-base',
    md: 'text-base md:text-lg',
    lg: 'text-lg md:text-xl',
    xl: 'text-xl md:text-2xl',
    '2xl': 'text-2xl md:text-3xl',
    '3xl': 'text-3xl md:text-4xl',
    '4xl': 'text-4xl md:text-5xl lg:text-6xl',
  };

  const colorClasses: Record<string, string> = {
    pink: 'text-[#E94C91]',
    white: 'text-[#FFF8FC]',
    gold: 'text-[#FFD700]',
    magenta: 'text-[#D4146E]',
    dark: 'text-[#8E174D]',
    mint: 'text-[#2ECC71]',
    cyan: 'text-[#70A1FF]',
  };

  const shadowClass = shadow ? 'drop-shadow-[3px_3px_0px_#8E174D]' : '';

  return (
    <Component className={`${fontClasses[variant]} ${sizeClasses[size]} ${colorClasses[color]} ${shadowClass} ${className}`}>
      {children}
    </Component>
  );
};
