import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { PixelButton } from '../PixelButton';
import { sound } from '../../utils/sound';

interface CopyButtonProps {
  textToCopy: string;
  label?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const CopyButton: React.FC<CopyButtonProps> = ({
  textToCopy,
  label = 'COPY',
  className = '',
  size = 'sm',
}) => {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!textToCopy || textToCopy === 'Not configured') {
      sound.playErrorSound();
      return;
    }

    try {
      await navigator.clipboard.writeText(textToCopy);
      sound.playSparkleSound();
      setCopied(true);

      // Micro confetti burst on copy
      const rect = e.currentTarget.getBoundingClientRect();
      confetti({
        particleCount: 15,
        spread: 40,
        origin: { x: (rect.left + rect.width / 2) / window.innerWidth, y: rect.top / window.innerHeight },
        colors: ['#FFD700', '#E94C91', '#FFF8FC'],
        scalar: 0.6,
      });

      setTimeout(() => setCopied(false), 2000);
    } catch {
      sound.playErrorSound();
    }
  };

  return (
    <PixelButton
      variant={copied ? 'mint' : 'secondary'}
      size={size}
      fontVariant="press-start"
      onClick={handleCopy}
      className={className}
    >
      <span>{copied ? 'COPIED! ✓' : label}</span>
    </PixelButton>
  );
};
