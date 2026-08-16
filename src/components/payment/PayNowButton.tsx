import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { PixelButton } from '../PixelButton';
import { sound } from '../../utils/sound';

interface PayNowButtonProps {
  deeplinkUrl: string;
  appName: string;
  amount: number;
  className?: string;
}

export const PayNowButton: React.FC<PayNowButtonProps> = ({
  deeplinkUrl,
  appName,
  amount,
  className = '',
}) => {
  const [appUnavailableNotice, setAppUnavailableNotice] = useState<string | null>(null);

  const handlePayNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playCoinSound();

    // Trigger confetti
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFD700', '#E94C91', '#2ECC71'],
    });

    // Attempt deep link navigation
    try {
      window.location.href = deeplinkUrl;
    } catch {
      // Fallback
    }

    // Set fallback notice if app doesn't take over or if on desktop
    setTimeout(() => {
      setAppUnavailableNotice(`${appName} app not available here. Copy UPI ID to pay manually.`);
    }, 800);
  };

  return (
    <div className="w-full flex flex-col items-center gap-2">
      <PixelButton
        variant="primary"
        size="lg"
        fontVariant="press-start"
        soundType="coin"
        onClick={handlePayNow}
        className={`w-full max-w-sm shadow-[6px_6px_0px_#8E174D] animate-bounce ${className}`}
      >
        💸 PAY NOW (₹{amount.toLocaleString('en-IN')})
      </PixelButton>

      {appUnavailableNotice && (
        <div className="text-[10px] sm:text-xs font-press-start text-[#D4146E] bg-[#FFD700] px-3 py-1 border-2 border-[#8E174D] shadow-[2px_2px_0px_#8E174D] text-center max-w-sm mt-1">
          {appUnavailableNotice}
        </div>
      )}
    </div>
  );
};
