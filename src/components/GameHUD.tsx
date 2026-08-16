import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PixelText } from './PixelText';
import { PixelButton } from './PixelButton';
import { sound } from '../utils/sound';

export const GameHUD: React.FC = () => {
  const [isMuted, setIsMuted] = useState<boolean>(sound.getMuted());

  const handleMuteToggle = () => {
    const nextMuted = sound.toggleMute();
    setIsMuted(nextMuted);
  };

  return (
    <header className="w-full bg-[#8E174D] border-b-4 border-[#FFF8FC] px-3 py-2 text-[#FFF8FC] shadow-[0px_4px_0px_#D4146E] select-none relative z-50 pointer-events-auto">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
        
        {/* Left: Player Profile & LET'S PLAY Badge */}
        <div className="flex items-center gap-3">
          {/* Avatar Frame (Fixed Frame with Floating Inner Image) */}
          <div className="w-10 h-10 bg-[#FFD700] border-2 border-[#FFF8FC] shadow-[2px_2px_0px_#D4146E] flex items-center justify-center rounded-sm overflow-hidden relative">
            <motion.img
              src="/assets/player-avatar.png"
              alt="Player Avatar Mrinmoy"
              animate={{
                y: [0, -3, 0, 3, 0],
              }}
              transition={{
                duration: 3,
                ease: 'easeInOut',
                repeat: Infinity,
              }}
              className="w-full h-full object-cover select-none"
            />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              {/* Floating MRINMOY Player Name */}
              <motion.div
                animate={{
                  y: [0, -2, 0, 2, 0],
                }}
                transition={{
                  duration: 3.5,
                  ease: 'easeInOut',
                  repeat: Infinity,
                }}
              >
                <PixelText variant="press-start" size="xs" color="gold">
                  MRINMOY
                </PixelText>
              </motion.div>

              {/* LET'S PLAY Badge (Fixed) */}
              <span className="px-1.5 py-0.5 bg-[#D4146E] text-[10px] font-press-start border border-[#FFF8FC]">
                LET'S PLAY
              </span>
            </div>

            {/* HP Indicators (Fixed) */}
            <div className="flex items-center gap-1 text-xs text-[#F7B6D2]">
              <span>HP:</span>
              <span className="text-[#E94C91] font-bold tracking-widest text-sm">❤️❤️❤️</span>
            </div>
          </div>
        </div>

        {/* Center: Fixed Retro Box with Floating WELCOME Text */}
        <div className="bg-[#D4146E] px-4 py-1.5 border-2 border-[#FFF8FC] shadow-[3px_3px_0px_#8E174D] min-w-[120px] flex items-center justify-center overflow-hidden">
          <motion.div
            animate={{
              y: [0, -4, 0, 4, 0],
              x: [0, 2, 0, -2, 0],
            }}
            transition={{
              duration: 3,
              ease: 'easeInOut',
              repeat: Infinity,
            }}
            className="inline-block"
          >
            <PixelText variant="press-start" size="xs" color="gold" shadow className="tracking-widest">
              WELCOME
            </PixelText>
          </motion.div>
        </div>

        {/* Right: Sound Control Button */}
        <div className="flex items-center gap-2 relative z-50 pointer-events-auto">
          <PixelButton
            variant={isMuted ? 'danger' : 'mint'}
            size="sm"
            fontVariant="press-start"
            onClick={handleMuteToggle}
            title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
            className="relative z-50 pointer-events-auto"
          >
            <span>{isMuted ? '🔇 MUTE' : '🔊 SOUND'}</span>
          </PixelButton>
        </div>

      </div>
    </header>
  );
};
