import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PixelText } from './PixelText';
import { PixelButton } from './PixelButton';
import { PixelCard } from './PixelCard';
import { PixelFrame } from './PixelFrame';
import { PixelEmoji } from './PixelEmoji';
import { APP_CONFIG } from '../config';
import { sound } from '../utils/sound';

interface ConfirmationScreenProps {
  amount: number;
  date: Date;
  method: string;
  onStartOver: () => void;
}

const MONTH_NAMES = [
  'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
  'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
];

export const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({
  amount,
  date,
  method,
  onStartOver,
}) => {
  const [isHandPopping, setIsHandPopping] = useState<boolean>(false);

  useEffect(() => {
    // 1. Play Peaceful 8-Bit Completion Fanfare Audio
    sound.playVictorySound();

    // 2. Trigger Celebration Particle Burst (Hearts, Gold Coins, Sparkles)
    confetti({
      particleCount: 110,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#FFD700', '#E94C91', '#FFF8FC', '#2ECC71', '#D4146E'],
    });

    const timer = setTimeout(() => {
      sound.playHeartSound();
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  const formatDateStr = (d: Date): string => {
    return `${d.getDate()} ${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
  };

  const handleStartOverClick = () => {
    sound.playPixelClick();
    onStartOver();
  };

  const handleHandClick = (e: React.MouseEvent) => {
    sound.playHeartSound();
    setIsHandPopping(true);

    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 35,
      spread: 65,
      origin: { x: (rect.left + rect.width / 2) / window.innerWidth, y: rect.top / window.innerHeight },
      colors: ['#FFD700', '#E94C91', '#FFF8FC', '#2ECC71'],
    });

    setTimeout(() => setIsHandPopping(false), 400);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.35 }}
      className="w-full max-w-2xl mx-auto px-2 sm:px-4 py-4 flex flex-col items-center gap-6 relative select-none"
    >
      {/* INFINITELY FLOATING JOYFUL EMOJIS LAYER */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-30">
        {/* Floating Heart 1 */}
        <motion.div
          animate={{ y: [0, -12, 0, 8, 0], x: [0, 4, 0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
          className="absolute top-4 left-4 text-2xl"
        >
          <PixelEmoji emoji="❤️" size="lg" alt="heart" />
        </motion.div>

        {/* Floating Celebration 1 */}
        <motion.div
          animate={{ y: [0, -10, 0, 10, 0], x: [0, -5, 0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 4.1, delay: 0.3, ease: 'easeInOut' }}
          className="absolute top-12 right-6 text-2xl"
        >
          <PixelEmoji emoji="🎉" size="lg" alt="party" />
        </motion.div>

        {/* Floating Coin 1 */}
        <motion.div
          animate={{ y: [0, -14, 0, 6, 0], x: [0, 6, 0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 3.6, delay: 0.8, ease: 'easeInOut' }}
          className="absolute bottom-20 left-6 text-2xl"
        >
          <PixelEmoji emoji="🪙" size="lg" alt="coin" />
        </motion.div>

        {/* Floating Sparkle 1 */}
        <motion.div
          animate={{ y: [0, -8, 0, 12, 0], x: [0, -4, 0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 2.8, delay: 0.5, ease: 'easeInOut' }}
          className="absolute bottom-16 right-8 text-2xl"
        >
          <PixelEmoji emoji="✨" size="lg" alt="sparkle" />
        </motion.div>
      </div>

      <PixelCard
        title="PAYMENT.COMPLETE"
        subtitle="MISSION ACCOMPLISHED"
        headerColor="gold"
        bgColor="bg-[#FFF8FC]"
        className="w-full relative z-10"
      >
        <div className="flex flex-col items-center text-center gap-5 py-3">
          
          {/* 1. STAGED HEADINGS REVEAL */}
          <div className="flex flex-col items-center gap-1.5">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <PixelText
                variant="press-start"
                size="xl"
                color="magenta"
                shadow
                as="h1"
                className="leading-tight drop-shadow-[4px_4px_0px_#8E174D] flex items-center justify-center gap-2 flex-wrap text-lg sm:text-2xl"
              >
                <span>SUCCESSFUL!</span>
                <PixelEmoji emoji="🎉" size="lg" alt="party popper" />
              </PixelText>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
            >
              <PixelText variant="pixelify" size="lg" color="dark" className="flex items-center gap-1 text-base sm:text-xl text-[#D4146E] font-bold">
                <span>THANK YOU</span>
                <PixelEmoji emoji="❤️" size="sm" alt="heart" />
              </PixelText>
            </motion.div>
          </div>

          {/* 2. HERO NOSTALGIAMOBILE HAND-MEETING-HAND 🤝 ANIMATION */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="my-1 relative flex items-center justify-center"
          >
            <div className="relative">
              {/* Soft Pink Aura Glow */}
              <div className="absolute -inset-3 bg-gradient-to-r from-[#FFD700] via-[#E94C91] to-[#6FCF97] rounded-full opacity-45 blur-md animate-pulse"></div>

              <PixelFrame variant="gold" className="p-4 shadow-[6px_6px_0px_#8E174D]">
                <motion.div
                  animate={
                    isHandPopping
                      ? { scale: [1, 1.35, 0.95, 1], rotate: [0, 12, -12, 0] }
                      : { y: [0, -6, 0, 6, 0] }
                  }
                  transition={
                    isHandPopping
                      ? { duration: 0.4 }
                      : { repeat: Infinity, duration: 3, ease: 'easeInOut' }
                  }
                  onClick={handleHandClick}
                  className="w-36 h-36 sm:w-48 sm:h-48 relative flex items-center justify-center cursor-pointer"
                  title="Click to celebrate handshake!"
                >
                  <PixelEmoji emoji="🤝" size="custom" className="w-full h-full object-contain drop-shadow-[4px_4px_0px_#8E174D]" alt="handshake" />
                </motion.div>
              </PixelFrame>
            </div>
          </motion.div>

          {/* 3. HEARTFELT THANK-YOU EMOTIONAL MESSAGE */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="w-full max-w-md bg-[#FFF8FC] border-4 border-[#8E174D] shadow-[6px_6px_0px_#8E174D] p-4 text-left font-pixelify text-sm sm:text-base leading-relaxed text-[#8E174D] flex flex-col gap-3"
          >
            <p className="font-bold text-base sm:text-lg text-[#D4146E] flex items-center gap-1">
              Thank you. <PixelEmoji emoji="❤️" size="sm" />
            </p>

            <p>
              For trusting me.<br />
              For remembering me.<br />
              And for making this little journey finally come to an end.
            </p>

            <p className="italic text-[#D4146E]">
              It wasn't only about the money.
            </p>

            <p>
              It was about trust,<br />
              about helping each other,<br />
              and about keeping your word.
            </p>

            <p className="font-semibold text-[#8E174D]">
              I genuinely appreciate it.
            </p>

            <p className="flex items-center gap-1">
              You made my day a little lighter, my mind a little calmer, and my wallet very, VERY happy. <PixelEmoji emoji="😭" size="sm" /><PixelEmoji emoji="😂" size="sm" />
            </p>

            <p className="font-bold text-[#D4146E]">
              Thank you for settling it properly.
            </p>

            <p className="text-xs sm:text-sm">
              Take care.<br />
              Stay happy.<br />
              And remember...
            </p>

            <div className="border-t-2 border-[#8E174D]/20 pt-2 font-press-start text-xs text-[#D4146E]">
              Good people always remember good people. ❤️
            </div>

            <div className="text-right text-xs font-press-start text-[#8E174D] italic pt-1">
              — From Mrinmoy, with gratitude ❤️
            </div>
          </motion.div>

          {/* 4. CONFIRMATION SUMMARY CARD (YOUR CONFIRMATION) */}
          <PixelFrame variant="pink" className="p-4 w-full max-w-md shadow-[6px_6px_0px_#8E174D]">
            <div className="flex flex-col gap-2.5 text-left">
              
              <div className="font-press-start text-xs text-[#D4146E] border-b-2 border-[#8E174D] pb-1.5 font-bold">
                YOUR CONFIRMATION
              </div>

              {/* AMOUNT RETURNED */}
              <div className="flex justify-between items-center border-b border-[#8E174D]/20 pb-1.5">
                <PixelText variant="press-start" size="xs" color="dark">
                  AMOUNT RETURNED:
                </PixelText>

                <span className="font-press-start text-sm sm:text-base text-[#D4146E] font-bold">
                  {APP_CONFIG.currencySymbol}{amount > 0 ? amount.toLocaleString('en-IN') : '0'}
                </span>
              </div>

              {/* PAYMENT METHOD */}
              <div className="flex justify-between items-center border-b border-[#8E174D]/20 pb-1.5">
                <PixelText variant="press-start" size="xs" color="dark">
                  PAYMENT METHOD:
                </PixelText>

                <span className="font-press-start text-xs text-[#8E174D] font-bold bg-[#FFD700] px-2 py-0.5 border border-[#8E174D]">
                  {method || 'UPI'}
                </span>
              </div>

              {/* DATE */}
              <div className="flex justify-between items-center border-b border-[#8E174D]/20 pb-1.5">
                <PixelText variant="press-start" size="xs" color="dark">
                  DATE:
                </PixelText>

                <span className="font-press-start text-xs text-[#8E174D] font-bold">
                  {formatDateStr(date)}
                </span>
              </div>

              {/* STATUS */}
              <div className="flex justify-between items-center pt-1">
                <PixelText variant="press-start" size="xs" color="dark">
                  STATUS:
                </PixelText>

                <span className="font-press-start text-[10px] bg-[#6FCF97] text-[#FFF8FC] px-2.5 py-0.5 border border-[#8E174D] shadow-[1.5px_1.5px_0px_#8E174D] flex items-center gap-1">
                  <span>PAYMENT COMPLETE</span>
                  <PixelEmoji emoji="✨" size="sm" alt="sparkle" />
                </span>
              </div>

            </div>
          </PixelFrame>

          {/* 5. BACK TO START OPTIONAL RESET BUTTON */}
          <div className="w-full max-w-md flex justify-center mt-2 pt-3 border-t-2 border-[#8E174D]/20">
            <PixelButton
              variant="secondary"
              size="md"
              fontVariant="press-start"
              soundType="coin"
              onClick={handleStartOverClick}
              className="shadow-[4px_4px_0px_#8E174D]"
            >
              🔄 BACK TO START
            </PixelButton>
          </div>

        </div>
      </PixelCard>
    </motion.div>
  );
};
