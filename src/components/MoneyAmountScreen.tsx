import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PixelText } from './PixelText';
import { PixelButton } from './PixelButton';
import { PixelCard } from './PixelCard';
import { APP_CONFIG } from '../config';
import { sound } from '../utils/sound';

interface MoneyAmountScreenProps {
  initialAmount?: number;
  onContinue: (amount: number) => void;
  onBack?: () => void;
}

export const MoneyAmountScreen: React.FC<MoneyAmountScreenProps> = ({
  initialAmount,
  onContinue,
  onBack,
}) => {
  // Input starts empty unless an initial amount > 0 is explicitly passed back when editing
  const [inputValue, setInputValue] = useState<string>(initialAmount && initialAmount > 0 ? String(initialAmount) : '');
  const [isFocused, setIsFocused] = useState<boolean>(false);

  // Parse numeric amount
  const numericAmount = parseInt(inputValue, 10) || 0;
  const isValid = !isNaN(numericAmount) && numericAmount > 0;

  // Restrict input to digits only
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const cleanDigits = raw.replace(/[^0-9]/g, '');
    
    // Prevent excessive digit count (max 9 digits)
    if (cleanDigits.length <= 9) {
      setInputValue(cleanDigits);
      sound.playPixelClick();
    }
  };

  const handleContinueClick = () => {
    if (!isValid) return;
    sound.playCoinSound();
    onContinue(numericAmount);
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
        title="STEP 2 • PAYMENT CALCULATOR"
        subtitle="ENTER REPAYMENT AMOUNT"
        headerColor="gold"
        bgColor="bg-[#FFF8FC]"
        className="w-full"
      >
        <div className="flex flex-col items-center text-center gap-6 py-3">
          
          {/* Heading */}
          <div className="flex flex-col items-center gap-2">
            <PixelText
              variant="press-start"
              size="xl"
              color="magenta"
              shadow
              as="h2"
              className="leading-tight drop-shadow-[3px_3px_0px_#8E174D]"
            >
              HOW MUCH ARE YOU RETURNING?
            </PixelText>

            <PixelText variant="pixelify" size="lg" color="dark">
              Let's settle this properly 😌
            </PixelText>
          </div>

          {/* Large Retro Pixel Money Input Container */}
          <div className="w-full max-w-md flex flex-col items-center gap-3 my-2">
            
            {/* Input Box Wrapper */}
            <div className={`
              w-full flex items-center bg-[#FFF8FC] border-4 border-[#8E174D]
              shadow-[6px_6px_0px_#8E174D] p-3 transition-all duration-150 relative
              ${isFocused ? 'ring-4 ring-[#FFD700] border-[#E94C91]' : ''}
            `}>
              {/* Rupee Symbol Icon Badge on the left */}
              <div className="px-3 py-2 bg-[#FFD700] border-2 border-[#8E174D] text-[#8E174D] font-press-start text-xl sm:text-2xl shadow-[2px_2px_0px_#8E174D] mr-3">
                {APP_CONFIG.currencySymbol}
              </div>

              {/* Text Input Element */}
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={inputValue}
                onChange={handleInputChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Type amount"
                className="w-full bg-transparent font-press-start text-lg sm:text-2xl text-[#8E174D] focus:outline-none placeholder-[#8E174D]/35 tracking-wider"
              />

              {/* Clear button if value present */}
              {inputValue !== '' && (
                <button
                  type="button"
                  onClick={() => { setInputValue(''); sound.playErrorSound(); }}
                  className="px-2 py-1 bg-[#E94C91] text-[#FFF8FC] font-press-start text-xs border border-[#8E174D] active:translate-y-0.5"
                  title="Clear input"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Simple Instruction Text below input */}
            <div className="flex flex-col items-center gap-1 mt-1">
              <PixelText variant="pixelify" size="lg" color="dark">
                Type borrowed amount
              </PixelText>
            </div>

          </div>

          {/* Action Buttons Section */}
          <div className="w-full max-w-md flex items-center justify-between gap-4 mt-4 pt-4 border-t-2 border-[#8E174D]/20">
            {/* Back Button */}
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

            {/* CONTINUE → Button (Disabled until valid amount entered) */}
            <PixelButton
              variant={isValid ? 'primary' : 'secondary'}
              size="lg"
              fontVariant="press-start"
              disabled={!isValid}
              onClick={handleContinueClick}
              soundType="coin"
              className={`ml-auto ${isValid ? 'animate-bounce shadow-[6px_6px_0px_#8E174D]' : 'opacity-60'}`}
            >
              CONTINUE →
            </PixelButton>
          </div>

        </div>
      </PixelCard>
    </motion.div>
  );
};
