import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PixelText } from './PixelText';
import { PixelButton } from './PixelButton';
import { PixelCard } from './PixelCard';
import { PixelFrame } from './PixelFrame';
import { sound } from '../utils/sound';

interface RepaymentDateScreenProps {
  initialDate?: Date;
  onContinue: (date: Date) => void;
  onBack?: () => void;
}

const MONTH_NAMES = [
  'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
  'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
];

const WEEKDAY_NAMES = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

export const RepaymentDateScreen: React.FC<RepaymentDateScreenProps> = ({
  initialDate,
  onContinue,
  onBack,
}) => {
  // 1. Detect today's real date from device/browser
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // 2. Initialize default selected date to today if initialDate is not provided
  const effectiveInitialDate = initialDate ? new Date(initialDate) : new Date(today);
  effectiveInitialDate.setHours(0, 0, 0, 0);

  // 3. Initialize calendar viewing month/year to selected date
  const [currentViewDate, setCurrentViewDate] = useState<Date>(
    new Date(effectiveInitialDate.getFullYear(), effectiveInitialDate.getMonth(), 1)
  );

  const [selectedDate, setSelectedDate] = useState<Date>(effectiveInitialDate);
  const [justSelected, setJustSelected] = useState<boolean>(false);

  const year = currentViewDate.getFullYear();
  const month = currentViewDate.getMonth();

  // Get total days in current viewing month
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  // Get starting day index (0 = Sun, 1 = Mon, etc.)
  const firstDayIndex = new Date(year, month, 1).getDay();

  // Month navigation handlers
  const handlePrevMonth = () => {
    sound.playPixelClick();
    setCurrentViewDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    sound.playPixelClick();
    setCurrentViewDate(new Date(year, month + 1, 1));
  };

  // Day selection handler
  const handleDateSelect = (dayNumber: number) => {
    const picked = new Date(year, month, dayNumber);
    picked.setHours(0, 0, 0, 0);

    // Disable selection of dates in the past
    if (picked < today) {
      sound.playErrorSound();
      return;
    }

    sound.playSparkleSound();
    setSelectedDate(picked);
    setJustSelected(true);
    setTimeout(() => setJustSelected(false), 500);

    // Sparkle & Coin particle burst
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.65 },
      colors: ['#FFD700', '#FFF8FC', '#E94C91', '#70A1FF'],
    });
  };

  // Format date string for display (e.g. 14 AUGUST 2026)
  const formatSelectedDate = (d: Date | null): string => {
    if (!d) return 'NO DATE SELECTED';
    const dayNum = d.getDate();
    const monthStr = MONTH_NAMES[d.getMonth()];
    const yearNum = d.getFullYear();
    return `${dayNum} ${monthStr} ${yearNum}`;
  };

  const handleContinueClick = () => {
    if (!selectedDate) return;
    sound.playCoinSound();
    onContinue(selectedDate);
  };

  // Helper to check if two dates are same day
  const isSameDay = (d1: Date | null, year2: number, month2: number, day2: number): boolean => {
    if (!d1) return false;
    return d1.getFullYear() === year2 && d1.getMonth() === month2 && d1.getDate() === day2;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className="w-full max-w-2xl mx-auto px-3 py-4 flex flex-col items-center gap-6"
    >
      <PixelCard
        title="STEP 3 • REPAYMENT SCHEDULE"
        subtitle="SELECT TARGET RETURN DATE"
        headerColor="pink"
        bgColor="bg-[#FFF8FC]"
        className="w-full"
      >
        <div className="flex flex-col items-center text-center gap-5 py-2">
          
          {/* Main Heading */}
          <div className="flex flex-col items-center gap-2">
            <PixelText
              variant="press-start"
              size="xl"
              color="magenta"
              shadow
              as="h2"
              className="leading-tight drop-shadow-[3px_3px_0px_#8E174D]"
            >
              WHEN WILL I GET MY MONEY?
            </PixelText>

            <PixelText variant="pixelify" size="lg" color="dark">
              Pick the day you'll return it 🗓️
            </PixelText>
          </div>

          {/* LARGE PIXEL CARD DISPLAYING SELECTED DATE */}
          <PixelFrame variant="gold" className="p-4 w-full max-w-md my-1 shadow-[5px_5px_0px_#8E174D]">
            <div className="flex flex-col items-center gap-1">
              <span className="font-press-start text-[10px] text-[#8E174D] tracking-widest uppercase">
                PROMISED PAYMENT DATE
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedDate ? selectedDate.toISOString() : 'empty'}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: justSelected ? [1, 1.15, 1] : 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <PixelText variant="press-start" size="lg" color="magenta" shadow>
                    {formatSelectedDate(selectedDate)}
                  </PixelText>
                </motion.div>
              </AnimatePresence>
            </div>
          </PixelFrame>

          {/* CUSTOM 8-BIT RETRO CALENDAR WIDGET */}
          <div className="w-full max-w-md bg-[#FFF8FC] border-4 border-[#8E174D] shadow-[6px_6px_0px_#8E174D] p-3 sm:p-4 flex flex-col gap-3">
            
            {/* Calendar Header with Month Navigation */}
            <div className="flex items-center justify-between bg-[#EE8FBE] border-2 border-[#8E174D] px-3 py-2 shadow-[2px_2px_0px_#8E174D]">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="px-2 py-1 bg-[#FFF8FC] hover:bg-[#F7B6D2] text-[#8E174D] font-press-start text-xs border border-[#8E174D] shadow-[1.5px_1.5px_0px_#8E174D] active:translate-y-0.5"
                title="Previous Month"
              >
                ◀ PREV
              </button>

              <PixelText variant="press-start" size="xs" color="dark">
                {MONTH_NAMES[month]} {year}
              </PixelText>

              <button
                type="button"
                onClick={handleNextMonth}
                className="px-2 py-1 bg-[#FFF8FC] hover:bg-[#F7B6D2] text-[#8E174D] font-press-start text-xs border border-[#8E174D] shadow-[1.5px_1.5px_0px_#8E174D] active:translate-y-0.5"
                title="Next Month"
              >
                NEXT ▶
              </button>
            </div>

            {/* Weekday Names Header Row */}
            <div className="grid grid-cols-7 gap-1 text-center font-press-start text-[9px] sm:text-[10px] text-[#D4146E] py-1 border-b-2 border-[#8E174D]">
              {WEEKDAY_NAMES.map((wk) => (
                <div key={wk} className="py-0.5">{wk}</div>
              ))}
            </div>

            {/* Calendar Days Grid */}
            <div className="grid grid-cols-7 gap-1 sm:gap-1.5 pt-1">
              {/* Empty leading padding slots */}
              {Array.from({ length: firstDayIndex }).map((_, idx) => (
                <div key={`empty-${idx}`} className="h-9 sm:h-10 opacity-0 pointer-events-none"></div>
              ))}

              {/* Month Days */}
              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const dayNum = idx + 1;
                const thisDate = new Date(year, month, dayNum);
                thisDate.setHours(0, 0, 0, 0);

                const isPast = thisDate < today;
                const isTodayDate = thisDate.getTime() === today.getTime();
                const isSelected = isSameDay(selectedDate, year, month, dayNum);

                return (
                  <button
                    key={`day-${dayNum}`}
                    type="button"
                    disabled={isPast}
                    onClick={() => handleDateSelect(dayNum)}
                    className={`
                      h-9 sm:h-10 border-2 font-press-start text-xs sm:text-sm flex flex-col items-center justify-center relative
                      transition-all duration-75 select-none
                      ${isPast
                        ? 'bg-[#8E174D]/10 border-[#8E174D]/20 text-[#8E174D]/30 cursor-not-allowed'
                        : isSelected
                        ? 'bg-[#FFD700] border-[#8E174D] text-[#8E174D] shadow-[3px_3px_0px_#8E174D] scale-105 z-10 font-bold'
                        : isTodayDate
                        ? 'bg-[#F7B6D2] border-[#E94C91] text-[#8E174D] shadow-[1.5px_1.5px_0px_#8E174D] hover:bg-[#EE8FBE]'
                        : 'bg-[#FFF8FC] border-[#8E174D] text-[#8E174D] shadow-[1.5px_1.5px_0px_#8E174D] hover:bg-[#F7B6D2] hover:scale-105'
                      }
                    `}
                  >
                    <span>{dayNum}</span>

                    {/* Today Badge */}
                    {isTodayDate && (
                      <span className="absolute -bottom-1 text-[7px] bg-[#E94C91] text-[#FFF8FC] px-1 rounded-xs">
                        TODAY
                      </span>
                    )}

                    {/* Selected Star Marker */}
                    {isSelected && (
                      <span className="absolute -top-1 -right-1 text-[9px] text-[#8E174D]">
                        ★
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

          </div>

          {/* Action Buttons Section */}
          <div className="w-full max-w-md flex items-center justify-between gap-4 mt-4 pt-4 border-t-2 border-[#8E174D]/20">
            {onBack && (
              <PixelButton
                variant="secondary"
                size="md"
                fontVariant="press-start"
                onClick={onBack}
              >
                ← BACK
              </PixelButton>
            )}

            {/* CONTINUE → Button (Disabled until date selected) */}
            <PixelButton
              variant={selectedDate ? 'primary' : 'secondary'}
              size="lg"
              fontVariant="press-start"
              disabled={!selectedDate}
              onClick={handleContinueClick}
              soundType="coin"
              className={`ml-auto ${selectedDate ? 'animate-bounce shadow-[6px_6px_0px_#8E174D]' : 'opacity-60'}`}
            >
              CONTINUE →
            </PixelButton>
          </div>

        </div>
      </PixelCard>
    </motion.div>
  );
};
