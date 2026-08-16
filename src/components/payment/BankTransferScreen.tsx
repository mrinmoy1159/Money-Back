import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PixelText } from '../PixelText';
import { PixelButton } from '../PixelButton';
import { PixelFrame } from '../PixelFrame';
import { CopyButton } from './CopyButton';
import { PAYMENT_CONFIG } from '../../config';
import { sound } from '../../utils/sound';

interface BankTransferScreenProps {
  amount: number;
  onBack: () => void;
  onDone?: () => void;
}

export const BankTransferScreen: React.FC<BankTransferScreenProps> = ({ amount, onBack, onDone }) => {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const accountHolder = PAYMENT_CONFIG.accountHolder || 'Not configured';
  const bankName = PAYMENT_CONFIG.bankName || 'Not configured';
  const accountNumber = PAYMENT_CONFIG.accountNumber || 'Not configured';
  const ifsc = PAYMENT_CONFIG.ifsc || 'Not configured';
  const branch = PAYMENT_CONFIG.branch || 'Not configured';
  const accountType = PAYMENT_CONFIG.accountType || 'Not configured';

  const rows = [
    { label: 'ACCOUNT HOLDER', value: accountHolder },
    { label: 'BANK', value: bankName },
    { label: 'ACCOUNT NUMBER', value: accountNumber },
    { label: 'IFSC', value: ifsc },
    { label: 'BRANCH', value: branch },
    { label: 'ACCOUNT TYPE', value: accountType },
  ];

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
          BANK TRANSFER
        </PixelText>
        <PixelText variant="pixelify" size="lg" color="dark">
          Direct bank transfer details for settlement 🏦
        </PixelText>
      </div>

      {/* Retro Pixel Bank Info Card */}
      <PixelFrame variant="gold" className="p-4 w-full max-w-md shadow-[6px_6px_0px_#8E174D]">
        <div className="flex flex-col gap-3">
          
          <div className="text-[10px] font-press-start text-[#8E174D] border-b-2 border-[#8E174D] pb-1 flex justify-between items-center">
            <span>TARGET AMOUNT:</span>
            <span className="text-[#D4146E] font-bold text-xs">₹{amount.toLocaleString('en-IN')}</span>
          </div>

          {rows.map((r) => (
            <div key={r.label} className="flex flex-col gap-1 text-left border-b border-[#8E174D]/20 pb-2">
              <span className="font-press-start text-[9px] text-[#8E174D]/80">
                {r.label}
              </span>
              <div className="flex items-center justify-between bg-[#FFF8FC] border-2 border-[#8E174D] px-2.5 py-1.5 shadow-[1.5px_1.5px_0px_#8E174D]">
                <span className="font-press-start text-xs text-[#D4146E] font-bold truncate mr-2 select-all">
                  {r.value}
                </span>
                <CopyButton textToCopy={r.value} label="COPY" size="sm" />
              </div>
            </div>
          ))}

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
