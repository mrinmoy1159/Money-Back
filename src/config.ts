export const APP_CONFIG = {
  borrowedAmount: 5000,
  currencySymbol: '₹',
  currencyCode: 'INR',
  borrowerName: 'Friend',
};

export const PAYMENT_CONFIG = {
  upiId: import.meta.env.VITE_UPI_ID || 'your-upi-id@upi',
  accountHolder: import.meta.env.VITE_ACCOUNT_HOLDER || 'Account Holder',
  bankName: import.meta.env.VITE_BANK_NAME || 'Bank Name',
  accountNumber: import.meta.env.VITE_ACCOUNT_NUMBER || '000000000000',
  ifsc: import.meta.env.VITE_IFSC || 'IFSC0000000',
  branch: import.meta.env.VITE_BRANCH || 'Branch Name',
  accountType: import.meta.env.VITE_ACCOUNT_TYPE || 'Savings Account',
};

/**
 * Constructs a safe UPI payment URI using URLSearchParams
 */
export const buildUpiUri = (amount?: number): string => {
  const upiId = PAYMENT_CONFIG.upiId;
  const accountHolder = PAYMENT_CONFIG.accountHolder;

  const params = new URLSearchParams();
  if (upiId && upiId !== 'Not configured' && upiId !== 'your-upi-id@upi') params.append('pa', upiId);
  if (accountHolder && accountHolder !== 'Not configured') params.append('pn', accountHolder);
  if (amount && amount > 0) params.append('am', String(amount));
  params.append('cu', 'INR');
  params.append('tn', 'Repayment');

  return `upi://pay?${params.toString()}`;
};
