import React from 'react';
import { motion } from 'framer-motion';
import { PixelText } from './PixelText';
import { PixelButton } from './PixelButton';
import { PixelCard } from './PixelCard';
import { PixelFrame } from './PixelFrame';
import { PixelCharacter } from './PixelCharacter';
import { APP_CONFIG } from '../config';
import { sound } from '../utils/sound';

interface MoneySummaryScreenProps {
  returningAmount: number;
  repaymentDate?: Date;
  paymentMethod?: string;
  onReset: () => void;
  onEditAmount?: () => void;
  onEditDate?: () => void;
  onEditMethod?: () => void;
}

const MONTH_NAMES = [
  'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
  'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
];

export const MoneySummaryScreen: React.FC<MoneySummaryScreenProps> = ({
  returningAmount,
  repaymentDate = new Date(2026, 7, 18),
  paymentMethod = 'UPI',
  onReset,
  onEditAmount,
  onEditDate,
  onEditMethod,
}) => {
  const isFullPayment = returningAmount >= APP_CONFIG.borrowedAmount;

  const formatDateStr = (d: Date): string => {
    return `${d.getDate()} ${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-2xl mx-auto px-3 py-4 flex flex-col items-center gap-6"
    >
      <PixelCard
        title="STEP 5 • OFFICIAL 8-BIT RECEIPT"
        subtitle="REPAYMENT CONTRACT SEALED"
        headerColor="gold"
        bgColor="bg-[#FFF8FC]"
        className="w-full"
      >
        <div className="flex flex-col items-center text-center gap-5 py-3">
          
          {/* Main Header */}
          <div className="flex flex-col items-center gap-1">
            <PixelText
              variant="press-start"
              size="xl"
              color="magenta"
              shadow
              as="h2"
              className="leading-tight drop-shadow-[3px_3px_0px_#8E174D]"
            >
              CONTRACT LOCKED IN! 🔒🎉
            </PixelText>

            <PixelText variant="pixelify" size="lg" color="dark">
              Friendship saved & transaction confirmed! 📜
            </PixelText>
          </div>

          {/* Happy Character Graphic */}
          <PixelCharacter emotion="happy" />

          {/* Official 8-Bit Receipt Card Box */}
          <PixelFrame variant="gold" className="p-4 w-full max-w-md my-1 shadow-[6px_6px_0px_#8E174D]">
            <div className="flex flex-col gap-3 text-left">
              
              {/* Borrowed Amount Row */}
              <div className="flex justify-between items-center border-b-2 border-[#8E174D] pb-2">
                <PixelText variant="press-start" size="xs" color="dark">
                  TOTAL BORROWED:
                </PixelText>

                <span className="font-press-start text-xs text-[#8E174D]">
                  {APP_CONFIG.currencySymbol}{APP_CONFIG.borrowedAmount.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Returning Amount Row */}
              <div className="flex justify-between items-center border-b-2 border-[#8E174D] pb-2">
                <PixelText variant="press-start" size="xs" color="magenta">
                  PROMISED RETURN:
                </PixelText>

                <span className="font-press-start text-sm text-[#D4146E] font-bold">
                  {APP_CONFIG.currencySymbol}{returningAmount.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Repayment Date Row */}
              <div className="flex justify-between items-center border-b-2 border-[#8E174D] pb-2">
                <PixelText variant="press-start" size="xs" color="dark">
                  DUE DATE:
                </PixelText>

                <span className="font-press-start text-xs text-[#E94C91] font-bold">
                  {formatDateStr(repaymentDate)}
                </span>
              </div>

              {/* Payment Method Row */}
              <div className="flex justify-between items-center border-b-2 border-[#8E174D] pb-2">
                <PixelText variant="press-start" size="xs" color="dark">
                  PAYMENT METHOD:
                </PixelText>

                <span className="font-press-start text-xs text-[#8E174D] font-bold bg-[#FFD700] px-2 py-0.5 border border-[#8E174D]">
                  {paymentMethod}
                </span>
              </div>

              {/* Status Row */}
              <div className="flex justify-between items-center pt-1">
                <PixelText variant="press-start" size="xs" color="dark">
                  STATUS:
                </PixelText>

                <span className={`font-press-start text-[10px] px-2 py-0.5 border border-[#8E174D] ${
                  isFullPayment ? 'bg-[#2ECC71] text-[#FFF8FC]' : 'bg-[#FFD700] text-[#8E174D]'
                }`}>
                  {isFullPayment ? 'PAID IN FULL 🎉' : 'PARTIAL PROMISE 🪙'}
                </span>
              </div>

            </div>
          </PixelFrame>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full mt-2">
            {onEditAmount && (
              <PixelButton
                variant="secondary"
                size="sm"
                fontVariant="press-start"
                onClick={onEditAmount}
              >
                ✏️ AMOUNT
              </PixelButton>
            )}

            {onEditDate && (
              <PixelButton
                variant="secondary"
                size="sm"
                fontVariant="press-start"
                onClick={onEditDate}
              >
                🗓️ DATE
              </PixelButton>
            )}

            {onEditMethod && (
              <PixelButton
                variant="secondary"
                size="sm"
                fontVariant="press-start"
                onClick={onEditMethod}
              >
                💳 METHOD
              </PixelButton>
            )}

            <PixelButton
              variant="gold"
              size="md"
              fontVariant="press-start"
              soundType="coin"
              onClick={() => { sound.playVictorySound(); onReset(); }}
            >
              🔄 REPLAY FLOW
            </PixelButton>
          </div>

        </div>
      </PixelCard>
    </motion.div>
  );
};
