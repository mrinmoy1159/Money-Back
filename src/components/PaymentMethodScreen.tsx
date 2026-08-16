import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PixelText } from './PixelText';
import { PixelButton } from './PixelButton';
import { PixelCard } from './PixelCard';
import { PixelEmoji } from './PixelEmoji';
import { sound } from '../utils/sound';

import { UpiPaymentScreen } from './payment/UpiPaymentScreen';
import { BankTransferScreen } from './payment/BankTransferScreen';
import { CashPaymentScreen } from './payment/CashPaymentScreen';
import { PhonePePaymentScreen } from './payment/PhonePePaymentScreen';
import { GooglePayPaymentScreen } from './payment/GooglePayPaymentScreen';
import { PaytmPaymentScreen } from './payment/PaytmPaymentScreen';

interface PaymentMethodOption {
  id: string;
  name: string;
  icon: string;
  tag: string;
}

const PAYMENT_OPTIONS: PaymentMethodOption[] = [
  { id: 'upi', name: 'UPI', icon: '📱', tag: 'INSTANT' },
  { id: 'bank', name: 'BANK TRANSFER', icon: '🏦', tag: 'IMPS/NEFT' },
  { id: 'cash', name: 'CASH', icon: '💵', tag: 'HAND TO HAND' },
  { id: 'phonepe', name: 'PHONEPE', icon: '💜', tag: 'FAST' },
  { id: 'gpay', name: 'GOOGLE PAY', icon: '🔵', tag: 'DIRECT' },
  { id: 'paytm', name: 'PAYTM', icon: '🔷', tag: 'WALLET' },
];

interface PaymentMethodScreenProps {
  initialMethod?: string;
  amount?: number;
  onOpenNotes: (method: string) => void;
  onDone?: () => void;
  onBack?: () => void;
  initialSubView?: string;
}

export const PaymentMethodScreen: React.FC<PaymentMethodScreenProps> = ({
  initialMethod = '',
  amount = 5000,
  onOpenNotes,
  onDone,
  onBack,
  initialSubView = 'grid',
}) => {
  // Find matching option ID from method name
  const findOptionId = (methodName: string) => {
    if (!methodName) return 'upi';
    const found = PAYMENT_OPTIONS.find(
      (o) => o.name.toLowerCase() === methodName.toLowerCase() || o.id.toLowerCase() === methodName.toLowerCase()
    );
    return found ? found.id : 'upi';
  };

  const [selectedMethod, setSelectedMethod] = useState<string>(() => {
    return findOptionId(initialMethod);
  });

  const [activeSubView, setActiveSubView] = useState<string>(() => {
    if (initialSubView && initialSubView !== 'grid') {
      return findOptionId(initialSubView);
    }
    return 'grid';
  });

  const handleSelectOption = (optionId: string) => {
    setSelectedMethod(optionId);
    sound.playCoinSound();
    setActiveSubView(optionId);
  };

  // Called when user clicks NOTES 📝 on Grid View
  const handleNotesClick = () => {
    if (!selectedMethod) return;
    sound.playCoinSound();

    const chosen = PAYMENT_OPTIONS.find((o) => o.id === selectedMethod);
    onOpenNotes(chosen ? chosen.name : selectedMethod.toUpperCase());
  };

  // Called when user clicks DONE ✓ on any payment detail sub-screen
  const handleDoneClick = () => {
    if (onDone) {
      onDone();
    }
  };

  const handleReturnToGrid = () => {
    sound.playPixelClick();
    setActiveSubView('grid');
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
        title="STEP 4 • PAYMENT METHOD"
        subtitle="CHOOSE RETURN CHANNEL"
        headerColor="magenta"
        bgColor="bg-[#FFF8FC]"
        className="w-full"
      >
        <AnimatePresence mode="wait">
          
          {/* 1. GRID SELECTION VIEW */}
          {activeSubView === 'grid' && (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center text-center gap-5 py-2 w-full"
            >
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
                  HOW ARE YOU PAYING?
                </PixelText>

                <PixelText variant="pixelify" size="lg" color="dark">
                  Click any method to view details & pay 💳
                </PixelText>
              </div>

              {/* Grid of Retro Pixel-Art Selectable Buttons */}
              <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-3 my-2">
                {PAYMENT_OPTIONS.map((opt) => {
                  const isSelected = selectedMethod === opt.id;

                  return (
                    <motion.button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(opt.id)}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      animate={{
                        scale: isSelected ? 1.04 : 1,
                      }}
                      transition={{ type: 'spring', stiffness: 350, damping: 22 }}
                      className={`
                        relative p-3.5 sm:p-4 border-4 flex flex-col items-center justify-center gap-2
                        cursor-pointer transition-all duration-100 select-none rounded-xs text-center
                        ${isSelected
                          ? 'bg-[#E94C91] border-[#8E174D] text-[#FFF8FC] shadow-[6px_6px_0px_#8E174D] z-10'
                          : 'bg-[#FFF8FC] hover:bg-[#F7B6D2]/50 border-[#8E174D] text-[#8E174D] shadow-[4px_4px_0px_#8E174D]'
                        }
                      `}
                    >
                      {/* Icon & Selected Check Mark */}
                      <div className="flex items-center justify-center relative">
                        <span className="text-2xl sm:text-3xl">{opt.icon}</span>
                        {isSelected && (
                          <span className="absolute -top-2 -right-3 text-sm bg-[#FFD700] text-[#8E174D] border border-[#8E174D] px-1 rounded-full shadow-[1px_1px_0px_#8E174D] animate-bounce">
                            <PixelEmoji emoji="🪙" size="sm" />
                          </span>
                        )}
                      </div>

                      {/* Option Title */}
                      <span className={`font-press-start text-xs sm:text-sm tracking-wider ${isSelected ? 'text-[#FFF8FC]' : 'text-[#8E174D]'}`}>
                        {opt.name}
                      </span>

                      {/* Subtag Badge */}
                      <span className={`text-[9px] font-press-start px-1.5 py-0.5 border ${
                        isSelected
                          ? 'bg-[#8E174D] text-[#FFF8FC] border-[#FFF8FC]'
                          : 'bg-[#EE8FBE]/40 text-[#8E174D] border-[#8E174D]'
                      }`}>
                        {opt.tag}
                      </span>
                    </motion.button>
                  );
                })}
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

                {/* NOTES Button (Triggers transition to Emotional Notes Screen) */}
                <PixelButton
                  variant={selectedMethod ? 'primary' : 'secondary'}
                  size="lg"
                  fontVariant="press-start"
                  disabled={!selectedMethod}
                  onClick={handleNotesClick}
                  soundType="coin"
                  className={`ml-auto ${selectedMethod ? 'animate-bounce shadow-[6px_6px_0px_#8E174D]' : 'opacity-60'}`}
                >
                  NOTES 📝
                </PixelButton>
              </div>
            </motion.div>
          )}

          {/* 2. DEDICATED SUB-SCREENS */}
          {activeSubView === 'upi' && (
            <UpiPaymentScreen amount={amount} onBack={handleReturnToGrid} onDone={handleDoneClick} />
          )}

          {activeSubView === 'bank' && (
            <BankTransferScreen amount={amount} onBack={handleReturnToGrid} onDone={handleDoneClick} />
          )}

          {activeSubView === 'cash' && (
            <CashPaymentScreen amount={amount} onBack={handleReturnToGrid} onDone={handleDoneClick} />
          )}

          {activeSubView === 'phonepe' && (
            <PhonePePaymentScreen appName="PhonePe" amount={amount} onBack={handleReturnToGrid} onDone={handleDoneClick} />
          )}

          {activeSubView === 'gpay' && (
            <GooglePayPaymentScreen amount={amount} onBack={handleReturnToGrid} onDone={handleDoneClick} />
          )}

          {activeSubView === 'paytm' && (
            <PaytmPaymentScreen amount={amount} onBack={handleReturnToGrid} onDone={handleDoneClick} />
          )}

        </AnimatePresence>
      </PixelCard>
    </motion.div>
  );
};
