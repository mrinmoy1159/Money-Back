import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PixelText } from './PixelText';
import { PixelButton } from './PixelButton';
import { PixelCard } from './PixelCard';
import { PixelCharacter } from './PixelCharacter';
import type { CharacterEmotion } from './PixelCharacter';
import { sound } from '../utils/sound';

interface MoneyRequestScreenProps {
  onPaySuccess?: () => void;
}

const FUNNY_MESSAGES = [
  "Choose wisely...",
  "Bro...",
  "Are you sure?",
  "Seriously? 😭",
  "My wallet is crying...",
  "Please bro 😭",
  "YOU KNOW YOU OWE ME 😭",
  "I'm begging on my knees 🧎‍♂️😭",
  "The YES button is growing for a reason! 📈",
  "Just click YES already! 💖",
  "Resistance is futile! 🪙✨",
];

// Progressive button scaling mapping
const getButtonScales = (count: number) => {
  const yesScales = [1.0, 1.10, 1.20, 1.30, 1.45, 1.60, 1.75, 1.85, 1.95];
  const noScales  = [1.0, 0.90, 0.80, 0.70, 0.60, 0.50, 0.44, 0.40, 0.36];

  const yesScale = count < yesScales.length ? yesScales[count] : 2.0;
  const noScale  = count < noScales.length  ? noScales[count]  : 0.35;

  return { yesScale, noScale };
};

export const MoneyRequestScreen: React.FC<MoneyRequestScreenProps> = ({ onPaySuccess }) => {
  const [noClickCount, setNoClickCount] = useState<number>(0);
  const [characterEmotion, setCharacterEmotion] = useState<CharacterEmotion>('nervous');
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const [isYesPulsing, setIsYesPulsing] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const { yesScale, noScale } = getButtonScales(noClickCount);

  // Handle "NO 😶" Click
  const handleNoClick = () => {
    sound.playErrorSound();
    const nextCount = noClickCount + 1;
    setNoClickCount(nextCount);

    // Update character emotion progressively
    if (nextCount >= 4) {
      setCharacterEmotion('crying');
    } else {
      setCharacterEmotion('sweating');
    }

    // Trigger NO button shake & YES button pulse
    setIsShaking(true);
    setIsYesPulsing(true);
    setTimeout(() => setIsShaking(false), 350);
    setTimeout(() => setIsYesPulsing(false), 350);

    // Micro pixel coin/sparkle particle effect on NO click
    confetti({
      particleCount: 18,
      spread: 45,
      origin: { y: 0.65 },
      colors: ['#FFD700', '#E94C91', '#FFF8FC'],
      scalar: 0.7,
    });
  };

  // Handle "YES, I'LL PAY 🪙" Click
  const handleYesClick = () => {
    sound.playCoinSound();
    setIsSuccess(true);
    setCharacterEmotion('happy');

    // Reset no-click counter before continuing
    setNoClickCount(0);

    // Trigger 8-Bit Golden Confetti & Coin Burst Effect
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#FFD700', '#E94C91', '#FFF8FC', '#2ECC71', '#D4146E'],
    });

    // Play victory chime sound
    setTimeout(() => {
      sound.playHeartSound();
    }, 250);

    // Transition callback
    if (onPaySuccess) {
      setTimeout(() => {
        onPaySuccess();
      }, 1400);
    }
  };

  // Determine current funny message based on noClickCount
  const currentMessageIndex = Math.min(noClickCount, FUNNY_MESSAGES.length - 1);
  const currentMessage = FUNNY_MESSAGES[currentMessageIndex];

  return (
    <div className="w-full max-w-xl mx-auto px-2 sm:px-3 py-1 flex flex-col items-center">
      
      {/* Outer Pixel Card Container with Compact Internal Padding */}
      <PixelCard
        title="TRANSMISSION • STAGE 1"
        subtitle="SELECT INTENT"
        headerColor="magenta"
        bgColor="bg-[#FFF8FC]"
        className="w-full"
        contentClassName="p-3 sm:p-4"
      >
        <div className="flex flex-col items-center text-center gap-2.5 sm:gap-3 py-0.5">
          
          {/* Main Headline: GIVE MY MONEY BACK 😭 */}
          <div className="flex flex-col items-center gap-1">
            <PixelText
              variant="press-start"
              size="xl"
              color="magenta"
              shadow
              as="h1"
              className="leading-snug drop-shadow-[3px_3px_0px_#8E174D] text-base sm:text-xl md:text-2xl"
            >
              GIVE MY MONEY BACK 😭
            </PixelText>

            {/* Supporting Text Lines */}
            <div className="flex flex-col gap-0.5 mt-0.5">
              <PixelText variant="pixelify" size="md" color="dark" className="text-xs sm:text-sm">
                Remember that money you borrowed from me?
              </PixelText>
              <PixelText variant="press-start" size="xs" color="pink" className="tracking-wider text-[10px] sm:text-xs">
                PLEASE RETURN IT.
              </PixelText>
            </div>
          </div>

          {/* Center Pixel-Art Character Illustration */}
          <div className="my-0.5 sm:my-1">
            <PixelCharacter emotion={characterEmotion} />
          </div>

          {/* Interactive Button Section */}
          <div className="w-full max-w-md flex flex-col items-center gap-2">
            
            {/* Primary & Secondary Buttons Container */}
            <div className="min-h-[58px] sm:min-h-[64px] flex items-center justify-center gap-2 sm:gap-4 w-full px-1 py-1 overflow-visible relative">
              
              {/* Primary YES, I'LL PAY Button (Grows progressively on NO clicks) */}
              <motion.div
                animate={{
                  scale: isYesPulsing ? yesScale * 1.08 : yesScale,
                }}
                transition={{ type: 'spring', stiffness: 350, damping: 22 }}
                className="z-20 origin-center"
              >
                <PixelButton
                  variant="primary"
                  size="md"
                  fontVariant="press-start"
                  soundType="coin"
                  onClick={handleYesClick}
                  disabled={isSuccess}
                  className="min-w-[140px] sm:min-w-[150px] border-4 border-[#8E174D] shadow-[4px_4px_0px_#8E174D]"
                >
                  {isSuccess ? 'THANK YOU! 🎉' : "YES, I'LL PAY 🪙"}
                </PixelButton>
              </motion.div>

              {/* Secondary NO 😶 Button (Shrinks progressively and shakes on NO click) */}
              <motion.div
                animate={{
                  scale: noScale,
                  rotate: isShaking ? [-8, 8, -6, 6, 0] : 0,
                  x: isShaking ? [-4, 4, -4, 4, 0] : 0,
                }}
                transition={{ type: 'spring', stiffness: 350, damping: 22 }}
                className="z-10 origin-center"
              >
                <PixelButton
                  variant="secondary"
                  size="md"
                  fontVariant="pixelify"
                  soundType="error"
                  onClick={handleNoClick}
                  disabled={isSuccess}
                  className="min-w-[76px]"
                >
                  NO 😶
                </PixelButton>
              </motion.div>

            </div>

            {/* Humorous Dynamic Subtext Under Buttons */}
            <div className="min-h-[26px] flex items-center justify-center px-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={noClickCount}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#F7B6D2]/40 border-2 border-[#8E174D] shadow-[2px_2px_0px_#8E174D]"
                >
                  <span className="text-xs">💬</span>
                  <PixelText variant="press-start" size="xs" color="dark" className="text-[9px] sm:text-xs">
                    {currentMessage}
                  </PixelText>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Success Celebration Banner */}
            {isSuccess && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-full bg-[#2ECC71] border-4 border-[#8E174D] p-2 shadow-[3px_3px_0px_#8E174D] flex flex-col items-center gap-0.5 text-center mt-1"
              >
                <PixelText variant="press-start" size="xs" color="white">
                  BEST FRIEND EVER! 💖
                </PixelText>
                <span className="text-xs text-[#FFF8FC] font-vt323 tracking-wider">
                  Transitioning to Step 2 • Amount Setup...
                </span>
              </motion.div>
            )}

          </div>

        </div>
      </PixelCard>
      
    </div>
  );
};
