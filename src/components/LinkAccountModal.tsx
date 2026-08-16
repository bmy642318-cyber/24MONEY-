import React, { useState } from 'react';
import { X, ShieldCheck, Check, Camera, RefreshCw } from 'lucide-react';
import { UserProfile } from '../types';
import { Logo24Money } from './Logo24Money';

interface LinkAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onSaveAccount: (payoutAccount: { method: 'MTN' | 'Airtel' | 'USDT_TRC20' | 'USDT_BEP20'; accountNumber: string; holderName: string }) => void;
}

export const LinkAccountModal: React.FC<LinkAccountModalProps> = ({
  isOpen,
  onClose,
  user,
  onSaveAccount
}) => {
  const [holderName, setHolderName] = useState(user.payoutAccount?.holderName || 'ISMALUGEMWA');
  const [accountNumber, setAccountNumber] = useState(
    user.payoutAccount?.accountNumber?.replace(/^\+256/, '') || '754169621'
  );
  const [method, setMethod] = useState<'MTN' | 'Airtel' | 'USDT_TRC20' | 'USDT_BEP20'>(user.payoutAccount?.method || 'MTN');
  const [screenshotName, setScreenshotName] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountNumber) {
      alert('Please enter your actual payment account');
      return;
    }

    const formattedAcc = accountNumber.startsWith('+256') 
      ? accountNumber 
      : accountNumber.startsWith('256') 
        ? `+${accountNumber}` 
        : `+256${accountNumber}`;

    // 30-minute screenshot duplicate protection check
    const storageKey = 'creative_assembly_last_link';
    const lastLinkStr = localStorage.getItem(storageKey);
    const now = Date.now();
    const signature = screenshotName ? `screenshot_${screenshotName}` : `phone_${formattedAcc}`;

    if (lastLinkStr) {
      try {
        const lastLink = JSON.parse(lastLinkStr);
        const diffMinutes = (now - lastLink.timestamp) / (1000 * 60);
        if (lastLink.signature === signature && diffMinutes < 30) {
          const remainingMins = Math.ceil(30 - diffMinutes);
          alert(`No confirm after 30 minutes the same payment screenshot not number transaction 20 minutes ot receive money on account confirm.\n\nPlease wait ${remainingMins} minute(s) before resubmitting.`);
          return;
        }
      } catch (err) {
        console.error(err);
      }
    }

    localStorage.setItem(storageKey, JSON.stringify({
      signature,
      timestamp: now
    }));

    onSaveAccount({
      method,
      accountNumber: formattedAcc,
      holderName: holderName || 'Verified Payout Account'
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-sm rounded-[32px] bg-white border-2 border-slate-200 p-6 shadow-2xl text-slate-900">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Title */}
        <div className="flex flex-col items-center justify-center text-center mt-1 mb-5">
          <Logo24Money 
            size="sm"
            variant="dark"
          />
          <h3 className="text-xl font-extrabold text-slate-900 tracking-tight mt-2">Payment Account</h3>
          <p className="text-xs text-slate-500 mt-1 leading-snug">
            Your payment account: insert your Payment screenshot money below to begin the verification process.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* MTN / Airtel Channel Toggle Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setMethod('MTN')}
              className={`py-2.5 px-3 text-xs font-bold rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                method === 'MTN' 
                  ? 'bg-amber-400 text-black border-amber-300 shadow-sm font-black ring-1 ring-amber-300' 
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-amber-400'
              }`}
            >
              <span className="w-5 h-5 rounded-md bg-black text-amber-400 flex items-center justify-center text-[10px] font-black">M</span>
              <span>MTN</span>
            </button>
            <button
              type="button"
              onClick={() => setMethod('Airtel')}
              className={`py-2.5 px-3 text-xs font-bold rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                method === 'Airtel' 
                  ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm font-black ring-1 ring-emerald-400' 
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-500'
              }`}
            >
              <span className="w-5 h-5 rounded-md bg-white text-emerald-700 flex items-center justify-center text-[10px] font-black">A</span>
              <span>Airtel</span>
            </button>
          </div>

          {/* Account Number Input with +256, Only ex numbers and 1-x pin */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800 px-1">
              <span>Please fill in your payment account</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-mono border border-emerald-200">
                Only ex numbers
              </span>
            </div>

            <div className="flex items-center rounded-2xl bg-slate-50 border border-slate-200 px-3.5 py-3 focus-within:border-emerald-600 transition-colors">
              <span className="text-slate-500 font-semibold text-xs pr-3 border-r border-slate-300">+256</span>
              <input
                type="tel"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value.replace(/[^0-9]/g, ''))}
                maxLength={12}
                placeholder="1-x pin"
                className="bg-transparent border-none outline-none w-full text-slate-900 placeholder:text-slate-400 text-xs font-medium pl-3"
                required
              />
            </div>

            {/* Over numbers digits indicator */}
            <div className="flex items-center justify-between px-1 text-[11px]">
              <span className="text-slate-500">1-x pin / Account numbers:</span>
              <span className={`font-mono font-bold ${
                accountNumber.length === 9 
                  ? 'text-emerald-700' 
                  : accountNumber.length > 9 
                    ? 'text-amber-700' 
                    : 'text-slate-500'
              }`}>
                {accountNumber.length}/9 digits (Only ex numbers) {accountNumber.length > 9 && '• Over digits'}
              </span>
            </div>
          </div>

          {/* Account Holder Name */}
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-slate-600 px-1">
              Account Holder Name
            </label>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 focus-within:border-emerald-600">
              <input
                type="text"
                value={holderName}
                onChange={(e) => setHolderName(e.target.value)}
                placeholder="Enter full name"
                className="bg-transparent border-none outline-none w-full text-slate-900 placeholder:text-slate-400 text-xs font-medium"
              />
            </div>
          </div>

          {/* Security Account Password */}
          <div className="space-y-1">
            <div className="flex items-center justify-between px-1">
              <label className="text-[11px] font-semibold text-slate-600">
                Security Account Password
              </label>
              <span className="text-[10px] text-emerald-700 font-medium">First payment not invite security</span>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 focus-within:border-emerald-600">
              <input
                type="password"
                maxLength={6}
                placeholder="Enter 6-digit payment security password"
                className="bg-transparent border-none outline-none w-full text-slate-900 placeholder:text-slate-400 text-xs font-medium tracking-widest"
              />
            </div>
          </div>

          {/* Warning Message */}
          <p className="text-[11px] text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-2xl border border-slate-200">
            Please fill in your payment account accurately, incorrect filling may result in the loss of the transferred funds.
          </p>

          {/* Payment screenshot money */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800">Payment screenshot money</span>
              <span className="text-[10px] text-slate-500">
                {screenshotName ? <span className="text-emerald-700 font-bold">Attached ✓</span> : 'Proof attachment'}
              </span>
            </div>

            <label className="flex flex-col items-center justify-center p-3 rounded-xl border-2 border-dashed border-slate-300 hover:border-emerald-500 bg-white cursor-pointer transition-all">
              <div className="flex items-center gap-2 text-xs text-slate-800">
                <Camera className="w-4 h-4 text-emerald-600" />
                <span className="font-medium">{screenshotName ? screenshotName : 'Attach Payment Screenshot'}</span>
              </div>
              <span className="text-[10px] text-slate-500 mt-0.5">PNG, JPG or Mobile Money confirmation voucher</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    setScreenshotName(e.target.files[0].name);
                  }
                }}
              />
            </label>
          </div>

          {/* 30-Minute Screenshot Protection Policy */}
          <div className="p-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-[11px] text-slate-700 flex items-start gap-2">
            <span className="text-sm">⚠️</span>
            <span className="leading-snug">
              <strong>Policy:</strong> No confirm after 30 minutes the same payment screenshot not number transaction 20 minutes ot receive money on account confirm
            </span>
          </div>

          {/* Back and Confirm Action Buttons */}
          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="py-3.5 px-5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer border border-slate-300"
            >
              Back
            </button>
            <button
              type="submit"
              className="flex-1 py-3.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 active:scale-[0.98] font-bold text-xs text-white uppercase tracking-wider shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              Confirm
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
