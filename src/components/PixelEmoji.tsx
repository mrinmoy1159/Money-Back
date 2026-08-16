import React from 'react';
import { getTwemojiUrl } from '../utils/emojiMap';

interface PixelEmojiProps {
  emoji: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'custom';
  alt?: string;
  onClick?: (e: React.MouseEvent) => void;
}

const SIZE_MAP = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
  xl: 'w-10 h-10',
  '2xl': 'w-12 h-12',
  custom: '',
};

export const PixelEmoji: React.FC<PixelEmojiProps> = ({
  emoji,
  className = '',
  size = 'md',
  alt,
  onClick,
}) => {
  const twemojiUrl = getTwemojiUrl(emoji);
  const sizeClass = SIZE_MAP[size];

  return (
    <img
      src={twemojiUrl}
      alt={alt || emoji}
      aria-label={alt || emoji}
      draggable={false}
      onClick={onClick}
      className={`
        inline-block align-middle select-none pointer-events-auto
        image-pixelated drop-shadow-[2px_2px_0px_#8E174D]
        ${sizeClass} ${className}
      `}
      onError={(e) => {
        // Fallback to text node if image fails loading
        const target = e.currentTarget;
        target.style.display = 'none';
      }}
    />
  );
};
