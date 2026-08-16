import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PixelText } from '../PixelText';
import { PixelButton } from '../PixelButton';
import { PixelFrame } from '../PixelFrame';
import { CopyButton } from './CopyButton';
import { PayNowButton } from './PayNowButton';
import { PAYMENT_CONFIG, buildUpiUri } from '../../config';
import { sound } from '../../utils/sound';

interface AppPaymentScreenProps {
  appName?: string;
  amount: number;
  onBack: () => void;
  onDone?: () => void;
}

export const PhonePePaymentScreen: React.FC<AppPaymentScreenProps> = ({ amount, onBack, onDone }) => {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const upiId = PAYMENT_CONFIG.upiId || 'Not configured';
  const deeplinkUrl = buildUpiUri(amount);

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
          PHONEPE PAYMENT
        </PixelText>
        <PixelText variant="pixelify" size="lg" color="dark">
          Pay directly using PhonePe 💜
        </PixelText>
      </div>

      {/* Info Card */}
      <PixelFrame variant="gold" className="p-4 w-full max-w-md shadow-[6px_6px_0px_#8E174D]">
        <div className="flex flex-col items-center gap-3">
          
          <div className="flex flex-col items-center gap-0.5">
            <span className="font-press-start text-[10px] text-[#8E174D] uppercase tracking-wider">
              REPAYMENT AMOUNT
            </span>
            <span className="font-press-start text-xl text-[#D4146E] font-bold">
              ₹{amount.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="w-full border-t-2 border-[#8E174D]/20 pt-2 flex flex-col gap-1">
            <span className="font-press-start text-[9px] text-[#8E174D]/80">MY UPI ID</span>
            <div className="w-full flex items-center justify-between bg-[#FFF8FC] border-2 border-[#8E174D] px-3 py-2 shadow-[2px_2px_0px_#8E174D]">
              <span className="font-press-start text-xs text-[#D4146E] font-bold truncate mr-2 select-all">
                {upiId}
              </span>
              <CopyButton textToCopy={upiId} label="COPY UPI ID" />
            </div>
          </div>

          {/* PAY NOW DEEP LINK BUTTON */}
          <div className="w-full pt-2">
            <PayNowButton deeplinkUrl={deeplinkUrl} appName="PhonePe" amount={amount} />
          </div>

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
