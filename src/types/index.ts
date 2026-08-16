export type ButtonVariant = 'primary' | 'secondary' | 'gold' | 'mint' | 'cyan' | 'dark' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type FontVariant = 'press-start' | 'pixelify' | 'vt323';

export type AppStep = 'request' | 'amount' | 'date' | 'method' | 'notes' | 'confirmation';

export interface SoundEffectOptions {
  volume?: number;
  pitch?: number;
}

export interface DecorationItem {
  id: string;
  type: 'coin' | 'heart' | 'star' | 'bill' | 'sparkle';
  x: number; // percentage
  y: number; // percentage
  size?: number;
  delay?: number;
  duration?: number;
}

export interface RecoveryState {
  borrowedAmount: number;
  returningAmount: number;
  repaymentDate?: string;
  paymentMethod?: string;
  step: AppStep;
  refusalCount: number;
}
