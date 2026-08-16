import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PixelText } from '../PixelText';
import { PixelButton } from '../PixelButton';
import { PixelFrame } from '../PixelFrame';
import { PixelEmoji } from '../PixelEmoji';
import { CopyButton } from './CopyButton';
import { PAYMENT_CONFIG, buildUpiUri } from '../../config';
import { sound } from '../../utils/sound';

interface UpiPaymentScreenProps {
  amount: number;
  onBack: () => void;
  onDone?: () => void;
}

export const UpiPaymentScreen: React.FC<UpiPaymentScreenProps> = ({ amount, onBack, onDone }) => {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const upiId = PAYMENT_CONFIG.upiId || 'Not configured';

  // Dynamically construct standard UPI URI based on current selectedAmount
  const upiUri = useMemo(() => {
    return buildUpiUri(amount);
  }, [amount]);

  // Dynamically generate QR code URL encoding the complete UPI payment URI
  const qrCodeUrl = useMemo(() => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiUri)}`;
  }, [upiUri]);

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
          UPI PAYMENT
        </PixelText>
        <PixelText variant="pixelify" size="lg" color="dark">
          Scan or use my UPI ID to send the money 📱
        </PixelText>
      </div>

      {/* UPI ID Info Card */}
      <PixelFrame variant="gold" className="p-4 w-full max-w-md shadow-[6px_6px_0px_#8E174D]">
        <div className="flex flex-col items-center gap-2">
          <span className="font-press-start text-[10px] text-[#8E174D] uppercase tracking-wider">
            MY UPI ID
          </span>

          <div className="w-full flex items-center justify-between bg-[#FFF8FC] border-2 border-[#8E174D] px-3 py-2 shadow-[2px_2px_0px_#8E174D]">
            <span className="font-press-start text-xs sm:text-sm text-[#D4146E] font-bold truncate mr-2 select-all">
              {upiId}
            </span>
            <CopyButton textToCopy={upiId} label="COPY UPI ID" />
          </div>

          <div className="text-[10px] font-press-start text-[#8E174D]/80 mt-1">
            AMOUNT TO RETURN: <span className="text-[#D4146E] font-bold">₹{amount > 0 ? amount.toLocaleString('en-IN') : '0'}</span>
          </div>

          {(!amount || amount <= 0) && (
            <div className="text-[9px] font-press-start text-[#D4146E] bg-[#FFD700] px-2 py-0.5 border border-[#8E174D] mt-1">
              ENTER AMOUNT TO SET PAYMENT VALUE
            </div>
          )}
        </div>
      </PixelFrame>

      {/* Retro Presentation Frame for Dynamically Generated Payment QR */}
      <PixelFrame variant="pink" className="p-4 flex flex-col items-center gap-2 shadow-[6px_6px_0px_#8E174D] max-w-md w-full">
        <span className="font-press-start text-[10px] text-[#8E174D] tracking-wider uppercase">
          SCAN QR CODE TO PAY
        </span>

        {/* Dynamically Generated QR Image encoding upiUri */}
        <div className="w-48 h-48 sm:w-56 sm:h-56 bg-[#FFF8FC] border-4 border-[#8E174D] p-2 flex items-center justify-center shadow-[4px_4px_0px_#8E174D]">
          <img
            key={qrCodeUrl}
            src={qrCodeUrl}
            alt={`Dynamic UPI Payment QR Code for ₹${amount}`}
            className="w-full h-full object-contain image-pixelated select-none"
          />
        </div>

        <div className="flex items-center justify-center gap-1.5 mt-1 text-xs font-pixelify text-[#8E174D] text-center">
          <span>Compatible with Google Pay, PhonePe, Paytm, BHIM</span>
          <PixelEmoji emoji="✨" size="sm" />
        </div>
      </PixelFrame>

      {/* Action Buttons Section (BACK & DONE ✓) */}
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
