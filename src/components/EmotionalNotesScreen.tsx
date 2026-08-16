import React from 'react';
import { motion } from 'framer-motion';
import { PixelText } from './PixelText';
import { PixelButton } from './PixelButton';
import { PixelEmoji } from './PixelEmoji';
import { sound } from '../utils/sound';

interface EmotionalNotesScreenProps {
  onBack: () => void;
}

export const EmotionalNotesScreen: React.FC<EmotionalNotesScreenProps> = ({ onBack }) => {
  const handleBackClick = () => {
    sound.playPixelClick();
    onBack();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="w-[94vw] sm:w-[90vw] max-w-4xl mx-auto px-1 sm:px-3 py-2 flex flex-col items-center gap-3 text-center relative z-20 select-none"
    >
      {/* 1. STAGED HEADING REVEAL */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col items-center gap-1"
      >
        <PixelText
          variant="press-start"
          size="xl"
          color="magenta"
          shadow
          as="h1"
          className="leading-snug drop-shadow-[3px_3px_0px_#8E174D] text-xl sm:text-3xl"
        >
          ONE LAST THING...
        </PixelText>

        <PixelText variant="pixelify" size="lg" color="dark" className="text-base sm:text-lg text-[#8E174D]/90 font-semibold">
          Please read this before you go ✨
        </PixelText>
      </motion.div>

      {/* 2. LARGE & TALL EMOTIONAL MESSAGE WINDOW (MESSAGE.EXE) */}
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="w-full relative"
      >
        {/* Soft Pulsing Magical Aura Behind Window */}
        <div className="absolute -inset-2 bg-gradient-to-r from-[#F7B6D2] via-[#E94C91] to-[#FFD700] rounded-sm opacity-55 blur-lg animate-pulse"></div>

        {/* Retro Window Container */}
        <div className="relative w-full bg-[#FFF8FC] border-4 border-[#8E174D] shadow-[6px_6px_0px_#8E174D] overflow-hidden text-left flex flex-col">
          
          {/* Retro Window Title Bar */}
          <div className="bg-[#D4146E] border-b-4 border-[#8E174D] px-4 py-2 flex items-center justify-between text-[#FFF8FC] select-none shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-sm">📜</span>
              <span className="font-press-start text-xs sm:text-base tracking-wider">
                MESSAGE.EXE
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="w-3.5 h-3.5 bg-[#FFD700] border border-[#8E174D] inline-block"></span>
              <span className="w-3.5 h-3.5 bg-[#EE8FBE] border border-[#8E174D] inline-block"></span>
              <span className="w-3.5 h-3.5 bg-[#8E174D] border border-[#FFF8FC] inline-block"></span>
            </div>
          </div>

          {/* Emotional Message Body (Spacious & Tall Vertical Viewport) */}
          <div className="p-5 sm:p-8 text-[#8E174D] font-pixelify text-base sm:text-lg leading-relaxed flex flex-col gap-4 max-h-[72vh] min-h-[50vh] overflow-y-auto custom-scrollbar">
            
            <p className="font-bold text-lg sm:text-2xl text-[#D4146E]">
              I know it's just money...
            </p>

            <p className="italic text-base sm:text-xl">
              but sometimes money means much more than money.
            </p>

            <div className="border-l-4 border-[#E94C91] pl-4 py-2 bg-[#F7B6D2]/25 my-1 text-base sm:text-lg">
              <p>I gave it to you because I trusted you.</p>
              <p>When you needed help, I didn't think twice.</p>
            </div>

            <p className="text-base sm:text-lg">
              I didn't ask for a contract.<br />
              I didn't ask for a guarantee.<br />
              I simply believed that when the time came,<br />
              <span className="font-bold text-[#D4146E]">you would remember me too.</span>
            </p>

            <p className="bg-[#FFF8FC] border-2 border-[#8E174D] p-3 sm:p-4 shadow-[3px_3px_0px_#8E174D] text-xs sm:text-sm font-press-start text-[#D4146E] leading-loose">
              I have waited.<br />
              I've checked my phone.<br />
              I've checked my account.<br />
              I've thought, <span className="text-[#8E174D]">'Maybe today.'</span>
            </p>

            <p className="flex items-center gap-2 font-bold text-lg text-[#D4146E]">
              And sometimes... nothing happened. <PixelEmoji emoji="😭" size="md" />
            </p>

            <p className="text-base sm:text-lg">
              I'm not asking for my money back because I want to make things difficult.
            </p>

            <p className="font-bold text-base sm:text-xl text-[#D4146E]">
              I'm asking because it is mine, and because I trusted you enough to lend it.
            </p>

            <p className="text-base sm:text-lg">
              I still remember the moment I helped you. At that time, I didn't think about when or how I would get it back.
            </p>

            <p className="italic text-base sm:text-lg text-[#E94C91]">
              I just wanted to help.
            </p>

            <div className="bg-[#F7B6D2]/35 border-2 border-[#E94C91] p-4 text-center my-2 flex flex-col items-center gap-2 shadow-[3px_3px_0px_#8E174D]">
              <span className="font-press-start text-xs sm:text-sm text-[#8E174D]">
                So now, inside this ridiculous little pixel world, I'm standing here asking for one simple thing:
              </span>
              <span className="font-press-start text-sm sm:text-lg text-[#D4146E] flex items-center justify-center gap-2 mt-1 font-bold">
                Please give my money back. <PixelEmoji emoji="❤️" size="md" />
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-press-start text-[#8E174D] py-1">
              <span>NO ANGER.</span>
              <span>•</span>
              <span>NO FIGHTING.</span>
              <span>•</span>
              <span>NO DRAMA.</span>
            </div>

            <p className="text-center font-bold text-lg sm:text-xl text-[#D4146E]">
              Just honesty.
            </p>

            <p className="text-base sm:text-lg">
              You borrowed it when you needed it.<br />
              Now I'm asking you to remember me when you have it.
            </p>

            <p className="flex items-center gap-2 text-base sm:text-lg font-pixelify italic text-[#8E174D]">
              Please don't make me send a detective squad, a satellite, and 47 angry emojis to find it. <PixelEmoji emoji="😂" size="md" />
            </p>

            <div className="border-t-2 border-[#8E174D]/20 pt-4 flex flex-col gap-2 font-press-start text-xs sm:text-sm text-[#D4146E]">
              <p>Let's settle this properly.</p>
              <p>Let's finish this mission.</p>
              <p className="flex items-center gap-2">
                Let's make my wallet happy again. <PixelEmoji emoji="💰" size="md" />
              </p>
            </div>

            <div className="text-center pt-3 pb-2">
              <span className="font-press-start text-xs sm:text-base text-[#8E174D] bg-[#FFD700] px-4 py-2 border-2 border-[#8E174D] shadow-[3px_3px_0px_#8E174D] inline-block font-bold">
                AND MOST IMPORTANTLY... PLEASE DON'T FORGET.
              </span>
            </div>

          </div>
        </div>
      </motion.div>

      {/* 3. ONLY BACK BUTTON AT THE BOTTOM */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.2 }}
        className="w-full max-w-xs flex justify-center pt-2"
      >
        <PixelButton
          variant="secondary"
          size="lg"
          fontVariant="press-start"
          onClick={handleBackClick}
          className="shadow-[4px_4px_0px_#8E174D]"
        >
          ← BACK
        </PixelButton>
      </motion.div>
    </motion.div>
  );
};
