import React, { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BackgroundScene } from './components/BackgroundScene';
import { GameHUD } from './components/GameHUD';
import { FloatingDecorations } from './components/FloatingDecorations';
import { MoneyRequestScreen } from './components/MoneyRequestScreen';
import { MoneyAmountScreen } from './components/MoneyAmountScreen';
import { RepaymentDateScreen } from './components/RepaymentDateScreen';
import { PaymentMethodScreen } from './components/PaymentMethodScreen';
import { EmotionalNotesScreen } from './components/EmotionalNotesScreen';
import { ConfirmationScreen } from './components/ConfirmationScreen';
import { PixelButton } from './components/PixelButton';
import type { AppStep } from './types';
import { sound } from './utils/sound';

const STEPS_ORDER: AppStep[] = ['request', 'amount', 'date', 'method', 'notes', 'confirmation'];

export const App: React.FC = () => {
  // 1. Centralized Step Completion Flags persisted in sessionStorage
  const [askCompleted, setAskCompleted] = useState<boolean>(() => {
    return sessionStorage.getItem('mb_ask_completed') === 'true';
  });

  const [amountCompleted, setAmountCompleted] = useState<boolean>(() => {
    return sessionStorage.getItem('mb_amount_completed') === 'true';
  });

  const [dateCompleted, setDateCompleted] = useState<boolean>(() => {
    return sessionStorage.getItem('mb_date_completed') === 'true';
  });

  const [methodCompleted, setMethodCompleted] = useState<boolean>(() => {
    return sessionStorage.getItem('mb_method_completed') === 'true';
  });

  const [paymentCompleted, setPaymentCompleted] = useState<boolean>(() => {
    return sessionStorage.getItem('mb_payment_completed') === 'true';
  });

  // 2. Centralized Payment Flow Data
  const [returningAmount, setReturningAmount] = useState<number>(() => {
    const saved = sessionStorage.getItem('mb_returning_amount');
    return saved ? Number(saved) : 0;
  });

  const [repaymentDate, setRepaymentDate] = useState<Date>(() => {
    const saved = sessionStorage.getItem('mb_repayment_date');
    return saved ? new Date(saved) : new Date();
  });

  const [paymentMethod, setPaymentMethod] = useState<string>(() => {
    return sessionStorage.getItem('mb_payment_method') || 'UPI';
  });

  // 3. Compute Max Allowed Unlocked Step Index
  const maxUnlockedIndex = useMemo(() => {
    if (!askCompleted) return 0; // Only ASK unlocked (idx 0)
    if (!amountCompleted || returningAmount <= 0) return 1; // Up to AMOUNT unlocked (idx 1)
    if (!dateCompleted) return 2; // Up to DATE unlocked (idx 2)
    if (!methodCompleted) return 3; // Up to METHOD unlocked (idx 3)
    if (!paymentCompleted) return 4; // Up to NOTES unlocked (idx 4)
    return 5; // All unlocked including CONFIRMATION (idx 5)
  }, [askCompleted, amountCompleted, returningAmount, dateCompleted, methodCompleted, paymentCompleted]);

  // 4. Current Step State with Auto-Redirect Protection
  const [currentStep, setCurrentStep] = useState<AppStep>(() => {
    const saved = sessionStorage.getItem('mb_current_step') as AppStep;
    if (saved && STEPS_ORDER.includes(saved)) {
      const idx = STEPS_ORDER.indexOf(saved);
      if (idx <= maxUnlockedIndex) return saved;
    }
    return STEPS_ORDER[maxUnlockedIndex];
  });

  // Sync currentStep with sessionStorage and guard against unauthorized step jumps
  useEffect(() => {
    const currentIdx = STEPS_ORDER.indexOf(currentStep);
    if (currentIdx > maxUnlockedIndex) {
      const allowedStep = STEPS_ORDER[maxUnlockedIndex];
      setCurrentStep(allowedStep);
      sessionStorage.setItem('mb_current_step', allowedStep);
    } else {
      sessionStorage.setItem('mb_current_step', currentStep);
    }
  }, [currentStep, maxUnlockedIndex]);

  // 5. Step Navigation & Progress Handler
  const navigateToStep = (targetStep: AppStep) => {
    const targetIdx = STEPS_ORDER.indexOf(targetStep);
    if (targetIdx <= maxUnlockedIndex) {
      sound.playPixelClick();
      setCurrentStep(targetStep);
    } else {
      sound.playErrorSound();
    }
  };

  // --- STEP TRANSITION HANDLERS ---

  // Step 1 (ASK) Completed -> Unlock & Go to AMOUNT
  const handleRequestPaySuccess = () => {
    setAskCompleted(true);
    sessionStorage.setItem('mb_ask_completed', 'true');
    setCurrentStep('amount');
  };

  // Step 2 (AMOUNT) Completed -> Unlock & Go to DATE
  const handleAmountContinue = (amount: number) => {
    if (amount <= 0 || isNaN(amount)) {
      sound.playErrorSound();
      return;
    }
    setReturningAmount(amount);
    sessionStorage.setItem('mb_returning_amount', String(amount));
    setAmountCompleted(true);
    sessionStorage.setItem('mb_amount_completed', 'true');
    setCurrentStep('date');
  };

  // Step 3 (DATE) Completed -> Unlock & Go to METHOD
  const handleDateContinue = (selectedDate: Date) => {
    setRepaymentDate(selectedDate);
    sessionStorage.setItem('mb_repayment_date', selectedDate.toISOString());
    setDateCompleted(true);
    sessionStorage.setItem('mb_date_completed', 'true');
    setCurrentStep('method');
  };

  // Step 4 (METHOD Grid View NOTES 📝 Clicked) -> Open NOTES Page
  const handleMethodOpenNotes = (method: string) => {
    setPaymentMethod(method);
    sessionStorage.setItem('mb_payment_method', method);
    setMethodCompleted(true);
    sessionStorage.setItem('mb_method_completed', 'true');
    setCurrentStep('notes');
  };

  // Step 4/5 (Payment Detail Sub-Screen DONE ✓ Clicked) -> Unlock & Open SUCCESSFUL PAGE directly!
  const handlePaymentDone = () => {
    setMethodCompleted(true);
    sessionStorage.setItem('mb_method_completed', 'true');
    setPaymentCompleted(true);
    sessionStorage.setItem('mb_payment_completed', 'true');
    setCurrentStep('confirmation');
  };

  // Back Button Navigations
  const handleAmountBack = () => navigateToStep('request');
  const handleDateBack = () => navigateToStep('amount');
  const handleMethodBack = () => navigateToStep('date');
  const handleNotesBack = () => setCurrentStep('method');

  // Complete Flow Reset / START OVER Handler
  const handleStartOver = () => {
    sessionStorage.removeItem('mb_ask_completed');
    sessionStorage.removeItem('mb_amount_completed');
    sessionStorage.removeItem('mb_date_completed');
    sessionStorage.removeItem('mb_method_completed');
    sessionStorage.removeItem('mb_payment_completed');
    sessionStorage.removeItem('mb_returning_amount');
    sessionStorage.removeItem('mb_repayment_date');
    sessionStorage.removeItem('mb_payment_method');
    sessionStorage.removeItem('mb_current_step');

    setAskCompleted(false);
    setAmountCompleted(false);
    setDateCompleted(false);
    setMethodCompleted(false);
    setPaymentCompleted(false);
    setReturningAmount(0);
    setRepaymentDate(new Date());
    setPaymentMethod('UPI');
    setCurrentStep('request');
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col font-pixelify select-none">
      
      {/* 8-Bit Pixel Parallax Background Scene */}
      <BackgroundScene>
        {/* Retro Game Status HUD */}
        <GameHUD />

        {/* Floating Animated & Interactive 8-Bit Coin, Star, & Heart Decor */}
        <FloatingDecorations />

        {/* Responsive Controlled Step Navigation Bar (Strict 5 Steps) */}
        <div className="w-full max-w-5xl mx-auto px-2 pt-2 pb-1 z-30 flex flex-wrap items-center justify-center gap-1 sm:gap-2">
          
          {/* 1. ASK STEP BUTTON */}
          <PixelButton
            variant={currentStep === 'request' ? 'primary' : 'secondary'}
            size="sm"
            fontVariant="press-start"
            onClick={() => navigateToStep('request')}
            className={askCompleted && currentStep !== 'request' ? 'opacity-90' : ''}
          >
            {askCompleted ? '1️⃣ ✓ ASK' : '1️⃣ ASK'}
          </PixelButton>

          {/* 2. AMOUNT STEP BUTTON */}
          <PixelButton
            variant={currentStep === 'amount' ? 'primary' : 'secondary'}
            size="sm"
            fontVariant="press-start"
            disabled={maxUnlockedIndex < 1}
            onClick={() => navigateToStep('amount')}
            className={maxUnlockedIndex < 1 ? 'opacity-40 cursor-not-allowed' : amountCompleted && currentStep !== 'amount' ? 'opacity-90' : ''}
          >
            {maxUnlockedIndex < 1 ? '🔒 2️⃣ AMOUNT' : amountCompleted ? '2️⃣ ✓ AMOUNT' : '2️⃣ AMOUNT'}
          </PixelButton>

          {/* 3. DATE STEP BUTTON */}
          <PixelButton
            variant={currentStep === 'date' ? 'primary' : 'secondary'}
            size="sm"
            fontVariant="press-start"
            disabled={maxUnlockedIndex < 2}
            onClick={() => navigateToStep('date')}
            className={maxUnlockedIndex < 2 ? 'opacity-40 cursor-not-allowed' : dateCompleted && currentStep !== 'date' ? 'opacity-90' : ''}
          >
            {maxUnlockedIndex < 2 ? '🔒 3️⃣ DATE' : dateCompleted ? '3️⃣ ✓ DATE' : '3️⃣ DATE'}
          </PixelButton>

          {/* 4. METHOD STEP BUTTON */}
          <PixelButton
            variant={currentStep === 'method' || currentStep === 'notes' ? 'primary' : 'secondary'}
            size="sm"
            fontVariant="press-start"
            disabled={maxUnlockedIndex < 3}
            onClick={() => navigateToStep('method')}
            className={maxUnlockedIndex < 3 ? 'opacity-40 cursor-not-allowed' : methodCompleted && currentStep !== 'method' && currentStep !== 'notes' ? 'opacity-90' : ''}
          >
            {maxUnlockedIndex < 3 ? '🔒 4️⃣ METHOD' : methodCompleted ? '4️⃣ ✓ METHOD' : '4️⃣ METHOD'}
          </PixelButton>

          {/* 5. FINAL STEP BUTTON */}
          <PixelButton
            variant={currentStep === 'confirmation' ? 'gold' : 'secondary'}
            size="sm"
            fontVariant="press-start"
            disabled={maxUnlockedIndex < 5}
            onClick={() => navigateToStep('confirmation')}
            className={maxUnlockedIndex < 5 ? 'opacity-40 cursor-not-allowed' : ''}
          >
            {maxUnlockedIndex < 5 ? '🔒 5️⃣ FINAL' : '5️⃣ FINAL 💰'}
          </PixelButton>

        </div>

        {/* Central Interactive Screen Container with Animated Retro Pixel Dissolve */}
        <main className="flex-1 flex items-center justify-center p-2 sm:p-4 z-20 my-auto">
          <AnimatePresence mode="wait">
            
            {currentStep === 'request' && (
              <motion.div
                key="request-screen"
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.04, y: -10 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                <MoneyRequestScreen onPaySuccess={handleRequestPaySuccess} />
              </motion.div>
            )}

            {currentStep === 'amount' && (
              <motion.div
                key="amount-screen"
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.04, y: -10 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                <MoneyAmountScreen
                  initialAmount={returningAmount}
                  onContinue={handleAmountContinue}
                  onBack={handleAmountBack}
                />
              </motion.div>
            )}

            {currentStep === 'date' && (
              <motion.div
                key="date-screen"
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.04, y: -10 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                <RepaymentDateScreen
                  initialDate={repaymentDate}
                  onContinue={handleDateContinue}
                  onBack={handleDateBack}
                />
              </motion.div>
            )}

            {currentStep === 'method' && (
              <motion.div
                key="method-screen"
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.04, y: -10 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                <PaymentMethodScreen
                  initialMethod={paymentMethod}
                  initialSubView="grid"
                  amount={returningAmount}
                  onOpenNotes={handleMethodOpenNotes}
                  onDone={handlePaymentDone}
                  onBack={handleMethodBack}
                />
              </motion.div>
            )}

            {currentStep === 'notes' && (
              <motion.div
                key="notes-screen"
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.04, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full flex justify-center"
              >
                <EmotionalNotesScreen
                  onBack={handleNotesBack}
                />
              </motion.div>
            )}

            {currentStep === 'confirmation' && (
              <motion.div
                key="confirmation-screen"
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.04, y: -10 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                <ConfirmationScreen
                  amount={returningAmount}
                  date={repaymentDate}
                  method={paymentMethod}
                  onStartOver={handleStartOver}
                />
              </motion.div>
            )}

          </AnimatePresence>
        </main>
      </BackgroundScene>
    </div>
  );
};

export default App;
