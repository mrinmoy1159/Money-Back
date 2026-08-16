import React from 'react';
import type { ButtonVariant, ButtonSize, FontVariant } from '../types';
import { sound } from '../utils/sound';

interface PixelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fontVariant?: FontVariant;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  soundType?: 'click' | 'coin' | 'heart' | 'error' | 'sparkle';
  className?: string;
}

export const PixelButton: React.FC<PixelButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fontVariant = 'press-start',
  fullWidth = false,
  icon,
  soundType = 'click',
  onClick,
  disabled = false,
  className = '',
  ...props
}) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    
    // Play sound based on soundType
    if (soundType === 'coin') sound.playCoinSound();
    else if (soundType === 'heart') sound.playHeartSound();
    else if (soundType === 'error') sound.playErrorSound();
    else if (soundType === 'sparkle') sound.playSparkleSound();
    else sound.playPixelClick();

    if (onClick) onClick(e);
  };

  const handleMouseEnter = () => {
    if (!disabled) {
      sound.playPixelClick();
    }
  };

  // Color theme classes
  const variantClasses: Record<ButtonVariant, string> = {
    primary: 'bg-[#E94C91] text-[#FFF8FC] hover:bg-[#EE8FBE] border-[#8E174D]',
    secondary: 'bg-[#FFF8FC] text-[#8E174D] hover:bg-[#F7B6D2] border-[#8E174D]',
    gold: 'bg-[#FFD700] text-[#8E174D] hover:bg-[#FFE55C] border-[#8E174D]',
    mint: 'bg-[#2ECC71] text-[#FFF8FC] hover:bg-[#58D68D] border-[#8E174D]',
    cyan: 'bg-[#70A1FF] text-[#FFF8FC] hover:bg-[#82AEFF] border-[#8E174D]',
    dark: 'bg-[#8E174D] text-[#FFF8FC] hover:bg-[#D4146E] border-[#FFF8FC]',
    danger: 'bg-[#D4146E] text-[#FFF8FC] hover:bg-[#E94C91] border-[#8E174D]',
  };

  // Size classes
  const sizeClasses: Record<ButtonSize, string> = {
    sm: 'px-2.5 py-1.5 text-[10px] sm:text-xs border-2 shadow-[3px_3px_0px_#8E174D] active:shadow-[1px_1px_0px_#8E174D]',
    md: 'px-4 py-2 text-xs sm:text-sm border-4 shadow-[5px_5px_0px_#8E174D] active:shadow-[2px_2px_0px_#8E174D]',
    lg: 'px-6 py-3 text-sm sm:text-base border-4 shadow-[6px_6px_0px_#8E174D] active:shadow-[2px_2px_0px_#8E174D]',
  };

  // Font classes
  const fontClasses: Record<FontVariant, string> = {
    'press-start': 'font-press-start tracking-wider',
    'pixelify': 'font-pixelify font-bold tracking-normal',
    'vt323': 'font-vt323 text-lg sm:text-xl tracking-widest',
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2
        cursor-pointer transition-all duration-75 select-none
        hover:-translate-y-0.5 hover:brightness-105
        active:translate-x-1 active:translate-y-1
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none disabled:brightness-100
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${fontClasses[fontVariant]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {icon && <span className="inline-block transform group-hover:scale-110">{icon}</span>}
      <span className="whitespace-nowrap">{children}</span>
    </button>
  );
};
