import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { sound } from '../utils/sound';
import { PixelEmoji } from './PixelEmoji';

interface PopEffect {
  id: number;
  text: string;
  x: number;
  y: number;
  color: string;
}

interface EmojiDecoration {
  id: string;
  emoji: string;
  type: 'heart' | 'money' | 'gem' | 'sparkle' | 'emotion' | 'gift';
  popupText: string;
  color: string;
  top: string;
  left?: string;
  right?: string;
  size: 'sm' | 'md' | 'lg' | 'xl' | '2xl'; // Size mapping for PixelEmoji
  floatY: number[];
  driftX: number[];
  duration: number;
  delay: number;
  hiddenOnMobile?: boolean;
}

const EMOJI_DECORATIONS: EmojiDecoration[] = [
  // Top Left Area
  {
    id: 'heart1',
    emoji: '❤️',
    type: 'heart',
    popupText: '+1 ❤️',
    color: 'text-[#E94C91]',
    top: '14%',
    left: '4%',
    size: 'lg',
    floatY: [0, -10, 0, 8, 0],
    driftX: [0, 4, 0, -4, 0],
    duration: 3.2,
    delay: 0,
  },
  {
    id: 'coin1',
    emoji: '🪙',
    type: 'money',
    popupText: '+₹10,000 🪙',
    color: 'text-[#FFD700]',
    top: '10%',
    left: '16%',
    size: 'lg',
    floatY: [0, -8, 0, 10, 0],
    driftX: [0, -3, 0, 3, 0],
    duration: 2.8,
    delay: 0.5,
  },
  {
    id: 'moneyface',
    emoji: '🤑',
    type: 'money',
    popupText: 'RICH 🤑',
    color: 'text-[#2ECC71]',
    top: '30%',
    left: '6%',
    size: 'lg',
    floatY: [0, -12, 0, 7, 0],
    driftX: [0, 5, 0, -3, 0],
    duration: 4.1,
    delay: 1.2,
  },

  // Top Center / Upper Right Area
  {
    id: 'star1',
    emoji: '✨',
    type: 'sparkle',
    popupText: 'SPARKLE ✨',
    color: 'text-[#FFF8FC]',
    top: '8%',
    left: '30%',
    size: 'md',
    floatY: [0, -9, 0, 9, 0],
    driftX: [0, -4, 0, 4, 0],
    duration: 3.6,
    delay: 0.8,
  },
  {
    id: 'gem1',
    emoji: '💎',
    type: 'gem',
    popupText: 'GEM ✨',
    color: 'text-[#70A1FF]',
    top: '7%',
    right: '32%',
    size: 'lg',
    floatY: [0, -11, 0, 8, 0],
    driftX: [0, 3, 0, -3, 0],
    duration: 4.4,
    delay: 1.5,
  },
  {
    id: 'cash1',
    emoji: '💵',
    type: 'money',
    popupText: '+₹1,000 💵',
    color: 'text-[#2ECC71]',
    top: '12%',
    right: '12%',
    size: 'lg',
    floatY: [0, -10, 0, 6, 0],
    driftX: [0, -4, 0, 4, 0],
    duration: 2.9,
    delay: 0.4,
  },
  {
    id: 'heart2',
    emoji: '💖',
    type: 'heart',
    popupText: '+1 💖',
    color: 'text-[#E94C91]',
    top: '22%',
    right: '18%',
    size: 'xl',
    floatY: [0, -12, 0, 10, 0],
    driftX: [0, 4, 0, -4, 0],
    duration: 3.5,
    delay: 0.9,
  },

  // Mid Left & Mid Right Area
  {
    id: 'moneybag',
    emoji: '💰',
    type: 'money',
    popupText: '+₹50,000 💰',
    color: 'text-[#FFD700]',
    top: '46%',
    left: '4%',
    size: 'xl',
    floatY: [0, -9, 0, 7, 0],
    driftX: [0, -3, 0, 3, 0],
    duration: 3.8,
    delay: 1.6,
  },
  {
    id: 'flyingmoney',
    emoji: '💸',
    type: 'money',
    popupText: '+₹5,000 💸',
    color: 'text-[#2ECC71]',
    top: '48%',
    right: '6%',
    size: 'xl',
    floatY: [0, -14, 0, 9, 0],
    driftX: [0, 5, 0, -5, 0],
    duration: 3.1,
    delay: 1.1,
  },
  {
    id: 'tearface',
    emoji: '😭',
    type: 'emotion',
    popupText: 'PLEASE 😭',
    color: 'text-[#F7B6D2]',
    top: '62%',
    left: '8%',
    size: 'lg',
    floatY: [0, -8, 0, 8, 0],
    driftX: [0, -3, 0, 3, 0],
    duration: 4.2,
    delay: 2.0,
  },

  // Lower Left & Lower Right Area
  {
    id: 'heart3',
    emoji: '💗',
    type: 'heart',
    popupText: '+1 💗',
    color: 'text-[#E94C91]',
    top: '78%',
    left: '5%',
    size: 'lg',
    floatY: [0, -11, 0, 9, 0],
    driftX: [0, 4, 0, -4, 0],
    duration: 3.0,
    delay: 0.7,
  },
  {
    id: 'coin2',
    emoji: '🪙',
    type: 'money',
    popupText: '+₹10,000 🪙',
    color: 'text-[#FFD700]',
    top: '68%',
    left: '16%',
    size: 'lg',
    floatY: [0, -10, 0, 7, 0],
    driftX: [0, -4, 0, 4, 0],
    duration: 3.7,
    delay: 1.4,
    hiddenOnMobile: true,
  },
  {
    id: 'star2',
    emoji: '⭐',
    type: 'sparkle',
    popupText: 'STAR ★',
    color: 'text-[#FFD700]',
    top: '72%',
    right: '12%',
    size: 'lg',
    floatY: [0, -9, 0, 10, 0],
    driftX: [0, 3, 0, -3, 0],
    duration: 3.3,
    delay: 0.3,
  },
  {
    id: 'gift1',
    emoji: '🎁',
    type: 'gift',
    popupText: 'BONUS 🎁',
    color: 'text-[#E94C91]',
    top: '65%',
    right: '24%',
    size: 'lg',
    floatY: [0, -10, 0, 8, 0],
    driftX: [0, -3, 0, 3, 0],
    duration: 4.0,
    delay: 1.8,
    hiddenOnMobile: true,
  },
  {
    id: 'party1',
    emoji: '🎉',
    type: 'gift',
    popupText: 'YEAH! 🎉',
    color: 'text-[#FFD700]',
    top: '80%',
    right: '6%',
    size: 'lg',
    floatY: [0, -12, 0, 10, 0],
    driftX: [0, 4, 0, -4, 0],
    duration: 3.4,
    delay: 1.0,
  },
];

export const FloatingDecorations: React.FC = () => {
  const [pops, setPops] = useState<PopEffect[]>([]);
  const [poppingIds, setPoppingIds] = useState<Record<string, boolean>>({});

  const triggerPop = (x: number, y: number, text: string, color: string) => {
    const newPop = { id: Date.now() + Math.random(), text, x, y, color };
    setPops((prev) => [...prev, newPop]);

    setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== newPop.id));
    }, 1100);
  };

  const handleEmojiClick = (item: EmojiDecoration, e: React.MouseEvent) => {
    // 1. Trigger Soft Retro Pop Sound (respects global mute setting)
    sound.playEmojiClickSound();

    // 2. Play category specific sound if unmuted
    if (item.type === 'money') {
      sound.playCoinSound();
    } else if (item.type === 'heart') {
      sound.playHeartSound();
    } else if (item.type === 'gem' || item.type === 'sparkle' || item.type === 'gift') {
      sound.playSparkleSound();
    }

    // 3. Mark item as popping
    setPoppingIds((prev) => ({ ...prev, [item.id]: true }));

    // Reset popping state after 350ms so idle float loop resumes seamlessly
    setTimeout(() => {
      setPoppingIds((prev) => ({ ...prev, [item.id]: false }));
    }, 350);

    // 4. Trigger Floating Text Notification
    const rect = e.currentTarget.getBoundingClientRect();
    triggerPop(rect.left + rect.width / 2, rect.top, item.popupText, item.color);
  };

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-30 select-none">
      
      {/* RENDER ALL DECORATIVE EMOJIS USING TWEMOJI SVG ASSETS */}
      {EMOJI_DECORATIONS.map((item) => {
        const isPopping = poppingIds[item.id];

        return (
          <motion.div
            key={item.id}
            style={{
              top: item.top,
              left: item.left,
              right: item.right,
              touchAction: 'manipulation',
            }}
            animate={
              isPopping
                ? { scale: [1, 1.35, 0.92, 1], rotate: [0, 15, -15, 0] }
                : { y: item.floatY, x: item.driftX }
            }
            transition={
              isPopping
                ? { duration: 0.35, ease: 'easeOut' }
                : { repeat: Infinity, duration: item.duration, delay: item.delay, ease: 'easeInOut' }
            }
            onClick={(e) => handleEmojiClick(item, e)}
            className={`
              absolute pointer-events-auto cursor-pointer z-30
              hover:scale-125 transition-transform duration-100
              ${item.hiddenOnMobile ? 'hidden sm:block' : ''}
            `}
            title={`Click ${item.emoji}!`}
          >
            <div className="flex items-center justify-center p-1">
              <PixelEmoji
                emoji={item.emoji}
                size={item.size}
                alt={item.popupText}
              />
            </div>
          </motion.div>
        );
      })}

      {/* FLOATING TEXT NOTIFICATIONS ON TAP */}
      {pops.map((pop) => (
        <div
          key={pop.id}
          style={{ left: `${pop.x}px`, top: `${pop.y}px` }}
          className={`fixed pointer-events-none font-press-start text-xs md:text-sm font-bold ${pop.color} drop-shadow-[2px_2px_0px_#8E174D] animate-bounce z-50 flex items-center gap-1`}
        >
          <span>{pop.text}</span>
        </div>
      ))}

    </div>
  );
};
