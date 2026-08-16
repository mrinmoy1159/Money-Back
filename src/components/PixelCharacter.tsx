import React from 'react';
import { motion } from 'framer-motion';

export type CharacterEmotion = 'nervous' | 'sweating' | 'happy' | 'crying';

interface PixelCharacterProps {
  emotion?: CharacterEmotion;
  className?: string;
}

export const PixelCharacter: React.FC<PixelCharacterProps> = ({
  emotion = 'nervous',
  className = '',
}) => {
  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      {/* 8-Bit Frame Container for the Character */}
      <div className="relative p-4 md:p-6 bg-[#FFF8FC] border-4 border-[#8E174D] shadow-[6px_6px_0px_#8E174D] flex flex-col items-center justify-center min-w-[200px] min-h-[200px] md:min-w-[240px] md:min-h-[240px]">
        
        {/* Top Decorative Window Bar */}
        <div className="absolute top-0 left-0 right-0 h-6 bg-[#EE8FBE] border-b-4 border-[#8E174D] flex items-center justify-between px-2">
          <div className="flex gap-1">
            <span className="w-2.5 h-2.5 bg-[#8E174D] rounded-xs"></span>
            <span className="w-2.5 h-2.5 bg-[#E94C91] rounded-xs"></span>
          </div>
          <span className="font-press-start text-[9px] text-[#8E174D]">BORROWER.EXE</span>
        </div>

        {/* Character Graphics Area */}
        <div className="mt-4 relative flex items-center justify-center">
          
          {/* Animated Pixel Sweat Drop (Visible when nervous/sweating) */}
          {(emotion === 'nervous' || emotion === 'sweating' || emotion === 'crying') && (
            <motion.div
              initial={{ y: -5, opacity: 0 }}
              animate={{ y: [0, 10, 0], opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute -top-3 -right-2 text-xl z-20"
            >
              💧
            </motion.div>
          )}

          {/* Happy Sparkles (Visible when happy) */}
          {emotion === 'happy' && (
            <>
              <motion.span
                animate={{ scale: [0.8, 1.3, 0.8], rotate: [0, 15, -15, 0] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="absolute -top-4 -left-4 text-2xl z-20"
              >
                ✨
              </motion.span>
              <motion.span
                animate={{ scale: [1, 1.4, 1], rotate: [0, -20, 20, 0] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
                className="absolute -top-4 -right-4 text-2xl z-20"
              >
                🪙
              </motion.span>
            </>
          )}

          {/* Pure Pixel SVG Character Graphic */}
          <motion.div
            key={emotion}
            initial={{ scale: 0.9, opacity: 0.8 }}
            animate={
              emotion === 'happy'
                ? { y: [0, -10, 0], scale: [1, 1.08, 1] }
                : emotion === 'sweating' || emotion === 'crying'
                ? { x: [-3, 3, -3, 3, 0] }
                : { y: [0, -3, 0] }
            }
            transition={
              emotion === 'happy'
                ? { repeat: Infinity, duration: 0.8 }
                : emotion === 'sweating'
                ? { repeat: Infinity, duration: 0.3 }
                : { repeat: Infinity, duration: 2 }
            }
            className="w-32 h-32 md:w-40 md:h-40 relative flex items-center justify-center"
          >
            {/* 8-Bit Pixel Character (Cute Guilty Borrower Mascot) */}
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[3px_3px_0px_#8E174D]">
              
              {/* Body / Head Base */}
              <rect x="25" y="20" width="50" height="50" fill="#FFD700" stroke="#8E174D" strokeWidth="4" rx="4" />
              
              {/* Cute Piggy/Bear Ears */}
              <rect x="18" y="12" width="16" height="16" fill="#FFD700" stroke="#8E174D" strokeWidth="4" />
              <rect x="22" y="16" width="8" height="8" fill="#E94C91" />
              <rect x="66" y="12" width="16" height="16" fill="#FFD700" stroke="#8E174D" strokeWidth="4" />
              <rect x="70" y="16" width="8" height="8" fill="#E94C91" />

              {/* Cheeks */}
              <rect x="28" y="48" width="10" height="6" fill="#EE8FBE" />
              <rect x="62" y="48" width="10" height="6" fill="#EE8FBE" />

              {/* Eyes Based on Emotion */}
              {emotion === 'happy' && (
                <>
                  {/* Happy ^ ^ eyes */}
                  <path d="M 32 38 L 40 32 L 44 38" stroke="#8E174D" strokeWidth="4" fill="none" strokeLinecap="square" />
                  <path d="M 56 38 L 64 32 L 68 38" stroke="#8E174D" strokeWidth="4" fill="none" strokeLinecap="square" />
                </>
              )}

              {emotion === 'nervous' && (
                <>
                  {/* Nervous Sideways Glance Eyes */}
                  <rect x="33" y="34" width="12" height="12" fill="#FFF8FC" stroke="#8E174D" strokeWidth="3" />
                  <rect x="34" y="36" width="5" height="7" fill="#8E174D" />
                  
                  <rect x="55" y="34" width="12" height="12" fill="#FFF8FC" stroke="#8E174D" strokeWidth="3" />
                  <rect x="56" y="36" width="5" height="7" fill="#8E174D" />
                </>
              )}

              {emotion === 'sweating' && (
                <>
                  {/* Wide Shocked / Guilty Eyes */}
                  <rect x="31" y="32" width="14" height="14" fill="#FFF8FC" stroke="#8E174D" strokeWidth="3" />
                  <rect x="37" y="38" width="4" height="4" fill="#8E174D" />

                  <rect x="55" y="32" width="14" height="14" fill="#FFF8FC" stroke="#8E174D" strokeWidth="3" />
                  <rect x="61" y="38" width="4" height="4" fill="#8E174D" />
                </>
              )}

              {emotion === 'crying' && (
                <>
                  {/* Tightly Closed Crying Eyes T_T */}
                  <path d="M 32 38 L 44 38 M 38 34 L 38 44" stroke="#8E174D" strokeWidth="4" />
                  <path d="M 56 38 L 68 38 M 62 34 L 62 44" stroke="#8E174D" strokeWidth="4" />
                  {/* Tears */}
                  <rect x="35" y="46" width="4" height="12" fill="#70A1FF" />
                  <rect x="61" y="46" width="4" height="12" fill="#70A1FF" />
                </>
              )}

              {/* Mouth Based on Emotion */}
              {emotion === 'happy' && (
                <path d="M 38 52 Q 50 64 62 52" stroke="#8E174D" strokeWidth="4" fill="#E94C91" />
              )}

              {emotion === 'nervous' && (
                /* Wobbly nervous line mouth ~~~ */
                <path d="M 38 54 L 44 51 L 50 54 L 56 51 L 62 54" stroke="#8E174D" strokeWidth="3" fill="none" strokeLinecap="square" />
              )}

              {emotion === 'sweating' && (
                /* Open shocked small O mouth */
                <rect x="44" y="52" width="12" height="10" fill="#8E174D" rx="2" />
              )}

              {emotion === 'crying' && (
                /* Sad downturned mouth */
                <path d="M 40 56 Q 50 48 60 56" stroke="#8E174D" strokeWidth="4" fill="none" />
              )}

              {/* Hands Holding Empty Wallet / Coin */}
              {emotion === 'happy' ? (
                /* Holding a shiny Gold Coin */
                <g>
                  <circle cx="50" cy="74" r="10" fill="#FFD700" stroke="#8E174D" strokeWidth="3" />
                  <text x="46" y="78" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#8E174D">$</text>
                </g>
              ) : (
                /* Hands clasped together nervously */
                <g>
                  <rect x="36" y="68" width="28" height="12" fill="#E94C91" stroke="#8E174D" strokeWidth="3" rx="2" />
                  <text x="42" y="77" fontFamily="monospace" fontSize="8" fill="#FFF8FC">EMPTY</text>
                </g>
              )}

            </svg>
          </motion.div>

        </div>

        {/* Emotion Tag Badge */}
        <div className="mt-3 px-3 py-0.5 bg-[#8E174D] text-[#FFF8FC] text-[10px] font-press-start shadow-[2px_2px_0px_#D4146E]">
          {emotion === 'happy' && 'STATUS: PAYING BACK 🎉'}
          {emotion === 'nervous' && 'STATUS: SWEATING HARD 😅'}
          {emotion === 'sweating' && 'STATUS: PANIC MODE 😰'}
          {emotion === 'crying' && 'STATUS: BROKE 😭'}
        </div>

      </div>
    </div>
  );
};
