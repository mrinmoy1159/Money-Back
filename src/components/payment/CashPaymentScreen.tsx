import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PixelText } from '../PixelText';
import { PixelButton } from '../PixelButton';
import { PixelFrame } from '../PixelFrame';
import { PixelEmoji } from '../PixelEmoji';
import { sound } from '../../utils/sound';

interface CashPaymentScreenProps {
  amount: number;
  onBack: () => void;
  onDone?: () => void;
}

export const CashPaymentScreen: React.FC<CashPaymentScreenProps> = ({ amount, onBack, onDone }) => {
  const [isPopping, setIsPopping] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleHandClick = (e: React.MouseEvent) => {
    sound.playHeartSound();
    setIsPopping(true);

    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { x: (rect.left + rect.width / 2) / window.innerWidth, y: rect.top / window.innerHeight },
      colors: ['#FFD700', '#E94C91', '#FFF8FC', '#2ECC71'],
    });

    setTimeout(() => setIsPopping(false), 400);
  };

  const handleDoneClick = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    sound.playHeartSound();
    confetti({
      particleCount: 75,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#FFD700', '#E94C91', '#FFF8FC', '#2ECC71'],
    });

    if (onDone) {
      onDone();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col items-center text-center gap-5 py-2 w-full"
    >
      {/* Header */}
      <div className="flex flex-col items-center gap-2">
        <PixelText variant="press-start" size="xl" color="magenta" shadow as="h2" className="drop-shadow-[3px_3px_0px_#8E174D]">
          HAND TO HAND
        </PixelText>
        <PixelText variant="pixelify" size="lg" color="dark">
          Some things are better settled face to face 🤝
        </PixelText>
      </div>

      {/* Large Interactive Floating Handshake Illustration */}
      <PixelFrame variant="gold" className="p-6 w-full max-w-md shadow-[6px_6px_0px_#8E174D] flex flex-col items-center gap-4">
        
        <div className="text-[10px] font-press-start text-[#8E174D] uppercase tracking-wider">
          CASH SETTLEMENT AMOUNT: <span className="text-[#D4146E] font-bold text-xs">₹{amount.toLocaleString('en-IN')}</span>
        </div>

        <motion.div
          animate={
            isPopping
              ? { scale: [1, 1.4, 0.9, 1], rotate: [0, 15, -15, 0] }
              : { y: [0, -10, 0, 8, 0], x: [0, 4, 0, -4, 0] }
          }
          transition={
            isPopping
              ? { duration: 0.4, ease: 'easeOut' }
              : { repeat: Infinity, duration: 3.2, ease: 'easeInOut' }
          }
          onClick={handleHandClick}
          className="cursor-pointer select-none py-2 hover:scale-110 transition-transform"
          title="Click to shake hands!"
        >
          <div className="w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center drop-shadow-[4px_4px_0px_#8E174D]">
            <PixelEmoji emoji="🤝" size="custom" className="w-full h-full object-contain" alt="handshake" />
          </div>
        </motion.div>

        <div className="px-3 py-1.5 bg-[#FFF8FC] border-2 border-[#8E174D] shadow-[2px_2px_0px_#8E174D]">
          <PixelText variant="press-start" size="xs" color="magenta">
            WE'LL MEET AND SETTLE IT 🤝
          </PixelText>
        </div>

      </PixelFrame>

      {/* Action Buttons */}
      <div className="w-full max-w-md flex items-center justify-between gap-3 pt-3 border-t-2 border-[#8E174D]/20">
        <PixelButton variant="secondary" size="md" fontVariant="press-start" onClick={onBack}>
          ← BACK
        </PixelButton>

        {onDone && (
          <PixelButton
            variant="primary"
            size="md"
            fontVariant="press-start"
            soundType="coin"
            disabled={isSubmitting}
            onClick={handleDoneClick}
            className={`shadow-[4px_4px_0px_#8E174D] ml-auto ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'animate-bounce'}`}
          >
            {isSubmitting ? 'SAVING...' : 'DONE ✓'}
          </PixelButton>
        )}
      </div>
    </motion.div>
  );
};
