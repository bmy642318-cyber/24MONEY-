import React, { useState, useEffect } from 'react';
import { 
  X, Copy, Check, QrCode, RefreshCw, ChevronLeft, FileText, CheckCircle2, ShieldCheck, HelpCircle
} from 'lucide-react';
import { DEPOSIT_PRESETS } from '../data/mockData';
import { formatUGX } from '../utils/crypto';
import { Logo24Money } from './Logo24Money';

interface DepositModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentBalance: number;
  onDepositSuccess: (amount: number, channel: string, account: string) => void;
}

export const DepositModal: React.FC<DepositModalProps> = ({
  isOpen,
  onClose,
  currentBalance,
  onDepositSuccess
}) => {
  const [step, setStep] = useState<'deposit' | 'checkout' | 'copy_pay'>('deposit');
  const [amount, setAmount] = useState<number>(25000);
  const [customAmountStr, setCustomAmountStr] = useState<string>('25000');
  const [selectedChannel, setSelectedChannel] = useState<'MTN & Airtel Pay' | 'Shpay' | 'Crypto USDT'>('MTN & Airtel Pay');
  const [networkType, setNetworkType] = useState<'MTN' | 'Airtel'>('MTN');
  
  // Checkout & Account inputs
  const [rechargePhone, setRechargePhone] = useState<string>('');
  const [paymentSmsOrTxId, setPaymentSmsOrTxId] = useState<string>('');
  const [screenshotFile, setScreenshotFile] = useState<string | null>(null);
  const [screenshotName, setScreenshotName] = useState<string | null>(null);
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [refreshState, setRefreshState] = useState<'idle' | 'checking' | 'verified'>('idle');
  const [payPromptActive, setPayPromptActive] = useState(false);

  // Countdown timer for 09:30 in checkout counter
  const [secondsRemaining, setSecondsRemaining] = useState(9 * 60 + 30);

  useEffect(() => {
    if (!isOpen) {
      setStep('deposit');
      setRefreshState('idle');
      setPayPromptActive(false);
      return;
    }
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  const formatTimerMinutes = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const formatTimerDetailed = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    const mStr = String(mins).padStart(2, '0');
    const sStr = String(secs).padStart(2, '0');
    return {
      h0: '0',
      h1: '0',
      m0: mStr[0],
      m1: mStr[1],
      s0: sStr[0],
      s1: sStr[1]
    };
  };

  const timerObj = formatTimerDetailed(secondsRemaining);

  // Find bonus for selected amount
  const selectedPresetObj = DEPOSIT_PRESETS.find(p => p.amount === amount);
  const currentCashback = selectedPresetObj && selectedPresetObj.bonus > 0 
    ? selectedPresetObj.bonus 
    : (amount >= 100000 ? Math.floor(amount * 0.05) : (amount >= 25000 ? 1000 : 0));

  const handleSelectPreset = (val: number) => {
    setAmount(val);
    setCustomAmountStr(String(val));
  };

  const handleCustomChange = (valStr: string) => {
    setCustomAmountStr(valStr);
    const num = parseInt(valStr.replace(/[^0-9]/g, ''), 10);
    if (!isNaN(num)) {
      setAmount(num);
    }
  };

  const handleClearCustom = () => {
    setCustomAmountStr('');
    setAmount(0);
  };

  const handleCopyAccount = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2000);
  };

  const handleRefreshCheck = () => {
    setRefreshState('checking');
    setTimeout(() => {
      setRefreshState('verified');
    }, 1500);
  };

  const handleInitiatePayNow = () => {
    if (!rechargePhone || rechargePhone.length < 5) {
      alert('Please enter a valid mobile phone number (5-13 digits).');
      return;
    }
    setPayPromptActive(true);
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
    }, 2000);
  };

  const handleConfirmPayment = () => {
    const storageKey = 'creative_assembly_last_tx';
    const now = Date.now();
    const formattedPhone = rechargePhone 
      ? (rechargePhone.startsWith('+256') ? rechargePhone : `+256${rechargePhone}`)
      : '+256787710684';
    const txSignature = screenshotName 
      ? `screenshot_${screenshotName}` 
      : paymentSmsOrTxId 
        ? `sms_${paymentSmsOrTxId.slice(0, 20)}` 
        : `phone_${formattedPhone}`;

    setIsProcessing(true);
    setTimeout(() => {
      localStorage.setItem(storageKey, JSON.stringify({
        signature: txSignature,
        timestamp: now,
        amount
      }));
      setIsProcessing(false);
      onDepositSuccess(amount, networkType, formattedPhone);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-md my-auto rounded-3xl bg-[#f8f9fa] shadow-2xl overflow-hidden max-h-[96vh] flex flex-col border border-zinc-300">
        
        {/* ========================================================= */}
        {/* SCREEN 1: DEPOSIT SCREEN (Matches IMG-20260815-WA0002.jpg) */}
        {/* ========================================================= */}
        {step === 'deposit' && (
          <div className="flex flex-col h-full overflow-hidden">
            {/* Yellow Top Bar */}
            <div className="bg-[#fbc02d] px-4 py-3 flex items-center justify-between shadow-sm shrink-0">
              <button 
                onClick={onClose}
                className="p-1 text-zinc-900 hover:bg-black/10 rounded-full transition-colors cursor-pointer"
                title="Back"
              >
                <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
              </button>
              <div className="flex items-center gap-2">
                <Logo24Money size="xs" showText={false} variant="dark" />
                <h2 className="text-lg font-bold text-zinc-900">24MONEY Deposit</h2>
              </div>
              <button 
                onClick={() => setStep('copy_pay')}
                className="p-1 text-zinc-900 hover:bg-black/10 rounded-full transition-colors cursor-pointer"
                title="Transaction History / Records"
              >
                <FileText className="w-5 h-5 stroke-[2.2]" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1 bg-white text-zinc-900">
              
              {/* Available balance & arrival helper */}
              <div className="space-y-1">
                <div className="text-xs text-zinc-600 font-medium flex items-center justify-between">
                  <span>Available balance:</span>
                  <span className="font-bold text-[#e69500] text-sm">
                    UGX {formatUGX(currentBalance || 0).replace('UGX', '').trim()}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('copy_pay')}
                  className="text-[11px] text-[#e69500] hover:underline font-semibold block cursor-pointer"
                >
                  If deposit has not arrived, click here
                </button>
              </div>

              {/* Recharge amount Section */}
              <div className="space-y-2.5">
                <h3 className="text-sm font-bold text-zinc-900">Recharge amount</h3>
                
                {/* 3-column Grid for Presets */}
                <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                  {DEPOSIT_PRESETS.map((preset) => {
                    const isSelected = amount === preset.amount;
                    return (
                      <button
                        key={preset.amount}
                        type="button"
                        onClick={() => handleSelectPreset(preset.amount)}
                        className={`py-3 px-2 rounded-xl border text-center relative transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#fffde7] border-[#fbc02d] text-zinc-900 font-extrabold shadow-sm ring-1 ring-[#fbc02d]'
                            : 'bg-white hover:bg-zinc-50 border-zinc-200 text-zinc-800 font-bold'
                        }`}
                      >
                        {preset.bonus > 0 && (
                          <div className={`absolute -top-2.5 right-1 px-1.5 py-0.2 rounded-full text-[9px] font-black tracking-tight shadow-sm ${
                            isSelected ? 'bg-emerald-600 text-white' : 'bg-zinc-400 text-white'
                          }`}>
                            +{preset.bonus.toLocaleString()}
                          </div>
                        )}
                        <span className="text-xs sm:text-sm">
                          {preset.amount.toLocaleString()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Input Field: UGX 25000 with clear button */}
              <div className="flex items-center justify-between rounded-xl border border-zinc-300 bg-white px-4 py-3 focus-within:border-[#fbc02d] focus-within:ring-2 focus-within:ring-[#fbc02d]/30 transition-all shadow-sm">
                <span className="font-black text-sm text-[#e69500] mr-2">UGX</span>
                <input
                  type="text"
                  value={customAmountStr}
                  onChange={(e) => handleCustomChange(e.target.value)}
                  placeholder="25000"
                  className="bg-transparent border-none outline-none w-full text-zinc-900 text-base font-extrabold placeholder:text-zinc-400"
                />
                {customAmountStr && (
                  <button
                    type="button"
                    onClick={handleClearCustom}
                    className="p-1 text-zinc-400 hover:text-zinc-600 rounded-full cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Payment Channels Section */}
              <div className="space-y-2 pt-1">
                <h3 className="text-sm font-bold text-zinc-900">Payment Channels</h3>
                
                <div className="space-y-2">
                  {/* Channel 1: MTN & Airtel Pay */}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedChannel('MTN & Airtel Pay');
                      setNetworkType('MTN');
                    }}
                    className={`w-full p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                      selectedChannel === 'MTN & Airtel Pay'
                        ? 'bg-zinc-50 border-zinc-300 shadow-sm'
                        : 'bg-zinc-50 hover:bg-zinc-100 border-zinc-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="px-1.5 py-0.5 rounded bg-amber-400 text-black text-[9px] font-black">MTN</span>
                        <span className="px-1.5 py-0.5 rounded bg-red-600 text-white text-[9px] font-black">AIR</span>
                      </div>
                      <div className="text-left">
                        <div className="text-xs sm:text-sm font-bold text-zinc-900">MTN & Airtel Pay</div>
                        <div className="text-[10px] text-zinc-500 font-mono">+256787710684 / +256754169621</div>
                      </div>
                    </div>
                    {selectedChannel === 'MTN & Airtel Pay' ? (
                      <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-zinc-300 shrink-0"></div>
                    )}
                  </button>

                  {/* Channel 2: Shpay */}
                  <button
                    type="button"
                    onClick={() => setSelectedChannel('Shpay')}
                    className={`w-full p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                      selectedChannel === 'Shpay'
                        ? 'bg-zinc-50 border-zinc-300 shadow-sm'
                        : 'bg-zinc-50 hover:bg-zinc-100 border-zinc-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold text-xs shrink-0">
                        Sh
                      </div>
                      <div className="text-left">
                        <div className="text-xs sm:text-sm font-bold text-zinc-900">Shpay</div>
                        <div className="text-[10px] text-zinc-500">Instant Express Gateway Channel</div>
                      </div>
                    </div>
                    {selectedChannel === 'Shpay' ? (
                      <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-zinc-300 shrink-0"></div>
                    )}
                  </button>

                  {/* Channel 3: Crypto USDT */}
                  <button
                    type="button"
                    onClick={() => setSelectedChannel('Crypto USDT')}
                    className={`w-full p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                      selectedChannel === 'Crypto USDT'
                        ? 'bg-zinc-50 border-zinc-300 shadow-sm'
                        : 'bg-zinc-50 hover:bg-zinc-100 border-zinc-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-teal-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                        ₮
                      </div>
                      <div className="text-left">
                        <div className="text-xs sm:text-sm font-bold text-zinc-900">Crypto USDT (UID: 1182877576)</div>
                        <div className="text-[10px] text-zinc-500">Account: Black diamonds</div>
                      </div>
                    </div>
                    {selectedChannel === 'Crypto USDT' ? (
                      <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-zinc-300 shrink-0"></div>
                    )}
                  </button>
                </div>
              </div>

              {/* Deposit Action Button with Cashback bubble */}
              <div className="pt-3 pb-1 relative space-y-2">
                <div className="flex justify-end pr-6 -mb-2 relative z-10">
                  <div className="bg-emerald-600 text-white px-3 py-0.5 rounded-t-lg rounded-br-lg text-[11px] font-bold shadow-md">
                    cash back UGX {amount === 25000 ? '9,000' : (currentCashback > 0 ? currentCashback.toLocaleString() : '1,000')}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full py-4 rounded-xl bg-black hover:bg-zinc-900 active:scale-[0.99] text-white font-extrabold text-sm sm:text-base tracking-wide shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>⚡</span>
                  <span>First payment • UGX {amount.toLocaleString()} Deposit</span>
                </button>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 font-bold text-white text-xs shadow-sm transition-colors text-center cursor-pointer"
                  >
                    First payment
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="py-2.5 px-3 rounded-xl bg-zinc-200 hover:bg-zinc-300 font-bold text-zinc-800 text-xs transition-colors text-center cursor-pointer"
                  >
                    Close the data
                  </button>
                </div>
              </div>

              {/* Top-up Steps detailed text */}
              <div className="pt-4 border-t border-zinc-200 text-xs text-zinc-700 space-y-3 leading-relaxed">
                <h4 className="font-bold text-zinc-900 text-xs">Top-up Steps:</h4>
                <p>1. Enter the amount you wish to invest. The entered amount must match the transfer amount; otherwise, your deposit will not be received.</p>
                <p>2. Select a payment method and copy the system account to your mobile banking account.</p>
                <p>3. Top up using the account provided by the system.</p>
                <p>4. After the transfer is complete, return to the homepage.</p>
                <p className="text-zinc-600">You can use different bank accounts to top up. To avoid delays in fund arrival, please be sure to follow the top-up steps.</p>
                <p className="text-zinc-900 font-semibold">Note: Do not save your top-up account. Each top-up will use a different account.</p>
                <p className="text-amber-800">If you have not yet received your top-up funds, you can send the top-up voucher to customer service.</p>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* SCREEN 2: CHECKOUT COUNTER (Matches User Layout & WA0003)  */}
        {/* ========================================================== */}
        {step === 'checkout' && (
          <div className="flex flex-col h-full overflow-hidden bg-[#f9fafb]">
            {/* Yellow Top Bar */}
            <div className="bg-[#fbc02d] px-4 py-3.5 flex items-center justify-between shadow-sm shrink-0">
              <button 
                onClick={() => setStep('deposit')}
                className="p-1 text-zinc-900 hover:bg-black/10 rounded-full transition-colors cursor-pointer"
                title="Back to Deposit"
              >
                <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
              </button>
              <div className="flex items-center gap-1.5">
                <Logo24Money size="xs" showText={false} variant="dark" />
                <h2 className="text-base font-bold text-zinc-900">24MONEY Checkout</h2>
              </div>
              <button 
                onClick={() => setStep('copy_pay')}
                className="p-1 text-zinc-900 hover:bg-black/10 rounded-full transition-colors cursor-pointer"
                title="Advanced Verification"
              >
                <FileText className="w-5 h-5 stroke-[2.2]" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1 text-zinc-900">
              
              {/* Available balance indicator */}
              <div className="text-xs text-zinc-600 font-medium flex items-center justify-between">
                <span>Available balance:</span>
                <span className="font-bold text-[#e69500] text-sm">
                  UGX {formatUGX(currentBalance || 0).replace('UGX', '').trim()}
                </span>
              </div>

              {/* Transaction expires later countdown */}
              <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-center space-y-1.5 shadow-sm text-white">
                <div className="text-xs font-bold text-amber-300">Transaction expires later</div>
                <div className="flex items-center justify-center gap-1 font-mono font-black text-base">
                  <span className="w-6 h-7 bg-black/60 rounded flex items-center justify-center border border-zinc-700 text-amber-400">{timerObj.h0}</span>
                  <span className="w-6 h-7 bg-black/60 rounded flex items-center justify-center border border-zinc-700 text-amber-400">{timerObj.h1}</span>
                  <span className="text-amber-400 font-bold">:</span>
                  <span className="w-6 h-7 bg-black/60 rounded flex items-center justify-center border border-zinc-700 text-amber-400">{timerObj.m0}</span>
                  <span className="w-6 h-7 bg-black/60 rounded flex items-center justify-center border border-zinc-700 text-amber-400">{timerObj.m1}</span>
                  <span className="text-amber-400 font-bold">:</span>
                  <span className="w-6 h-7 bg-black/60 rounded flex items-center justify-center border border-zinc-700 text-amber-400">{timerObj.s0}</span>
                  <span className="w-6 h-7 bg-black/60 rounded flex items-center justify-center border border-zinc-700 text-amber-400">{timerObj.s1}</span>
                </div>
              </div>

              {/* Network Selectors: M / MTN and A / Airtel */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setNetworkType('MTN')}
                  className={`py-2 px-3 text-xs font-bold rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    networkType === 'MTN' 
                      ? 'bg-amber-400 text-black border-amber-300 shadow-md font-black ring-1 ring-amber-300' 
                      : 'bg-white text-zinc-700 border-zinc-200 hover:border-amber-400/50'
                  }`}
                >
                  <span className="w-5 h-5 rounded-md bg-black text-amber-400 flex items-center justify-center text-[10px] font-black">M</span>
                  <span>MTN</span>
                </button>
                <button
                  type="button"
                  onClick={() => setNetworkType('Airtel')}
                  className={`py-2 px-3 text-xs font-bold rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    networkType === 'Airtel' 
                      ? 'bg-red-600 text-white border-red-500 shadow-md font-black ring-1 ring-red-400' 
                      : 'bg-white text-zinc-700 border-zinc-200 hover:border-red-500/50'
                  }`}
                >
                  <span className="w-5 h-5 rounded-md bg-white text-red-600 flex items-center justify-center text-[10px] font-black">A</span>
                  <span>Airtel</span>
                </button>
              </div>

              {/* COPY & PAY Box in Checkout Counter */}
              <div className="p-3.5 rounded-2xl bg-white border border-zinc-200 shadow-sm space-y-2.5">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                  <div>
                    <h4 className="text-xs font-black text-zinc-900">COPY & PAY</h4>
                    <p className="text-[11px] text-zinc-500">Copy this {networkType} account and make payment</p>
                  </div>
                  <button 
                    onClick={() => setShowQrModal(true)}
                    className="p-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border border-zinc-300 cursor-pointer"
                    title="View QR Code"
                  >
                    <QrCode className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Total Amount:</span>
                    <span className="font-black text-[#e69500] text-sm">UGX {amount.toLocaleString()}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">{networkType} Account:</span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono font-bold text-zinc-900 text-xs">
                        {networkType === 'MTN' ? '+256787710684' : '+256754169621'}
                      </span>
                      <button
                        onClick={() => handleCopyAccount(networkType === 'MTN' ? '+256787710684' : '+256754169621')}
                        className="p-1 rounded bg-zinc-900 hover:bg-black text-white cursor-pointer"
                        title="Copy Account"
                      >
                        {copiedAccount ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Account Name:</span>
                    <span className="font-bold text-zinc-800 text-xs">
                      {networkType === 'MTN' ? 'SOFIANA MUZAKI' : 'ISMALUGEMWA'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pay remaining time & Amount */}
              <div className="text-center space-y-0.5 pt-1">
                <div className="text-xs text-zinc-600 font-medium">
                  Pay remaining time: <span className="font-mono text-zinc-800 font-bold">{formatTimerMinutes(secondsRemaining)}</span>
                </div>
                <div className="text-3xl font-black text-zinc-900 tracking-tight">
                  UGX {amount.toLocaleString()}
                </div>
              </div>

              {/* White Card with Input and Instructions */}
              <div className="rounded-2xl bg-white border border-zinc-200 p-4 shadow-sm space-y-3">
                <label className="text-xs font-bold text-zinc-900 block">
                  Recharge mobile phone number
                </label>

                {/* +256 Input Box */}
                <div className="space-y-1">
                  <div className="flex items-center rounded-xl border border-zinc-300 px-3.5 py-2.5 focus-within:border-[#fbc02d] focus-within:ring-2 focus-within:ring-[#fbc02d]/20 bg-white transition-all">
                    <span className="text-zinc-900 font-bold text-xs pr-2.5">+256</span>
                    <input
                      type="tel"
                      value={rechargePhone}
                      onChange={(e) => {
                        const clean = e.target.value.replace(/[^0-9]/g, '');
                        setRechargePhone(clean);
                      }}
                      placeholder="Recharge mobile phone number"
                      maxLength={13}
                      className="bg-transparent border-none outline-none w-full text-zinc-900 text-xs font-medium placeholder:text-zinc-400"
                    />
                  </div>
                  <div className="text-[11px] text-rose-500 font-medium pl-1">
                    Mobile phone number format: 5-13 digits
                  </div>
                </div>

                {/* Prompt Instruction text */}
                <p className="text-xs text-zinc-600 leading-relaxed">
                  After you click "PAY NOW", your phone will automatically initiate a payment request. Please ensure that the number you entered is inserted into your phone, otherwise the request will fail and the deposit cannot be completed.
                </p>

                {payPromptActive && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-xs text-emerald-800 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>USSD Push Sent!</strong> Check your handset and authorize the UGX {amount.toLocaleString()} PIN request.
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleInitiatePayNow}
                  disabled={isProcessing}
                  className="w-full py-3.5 rounded-xl bg-[#fbc02d] hover:bg-[#f9a825] active:scale-[0.99] font-bold text-zinc-900 text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-zinc-900" />
                      <span>Initiating Payment Request...</span>
                    </>
                  ) : (
                    <span>Pay Now</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setStep('copy_pay')}
                  className="w-full py-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 font-bold text-xs shadow-sm transition-all text-center cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>⏱️</span>
                  <span>I have code 3 minutes</span>
                </button>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleInitiatePayNow}
                    className="py-2.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-zinc-950 font-bold text-xs transition-colors cursor-pointer text-center"
                  >
                    First payment
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="py-2.5 px-3 rounded-xl bg-zinc-200 hover:bg-zinc-300 text-zinc-800 font-bold text-xs transition-colors cursor-pointer text-center"
                  >
                    Close the data
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================== */}
        {/* SCREEN 3: COPY & PAY CHECKOUT (Verification & Manual Flow)  */}
        {/* ========================================================== */}
        {step === 'copy_pay' && (
          <div className="flex flex-col h-full overflow-hidden bg-[#061a14] text-white">
            {/* Top Bar */}
            <div className="px-4 py-3 bg-[#03110d] border-b border-[#0d3327] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <Logo24Money size="xs" showText={false} variant="dark" />
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white tracking-wide">
                    24MONEY Checkout Counter
                  </h3>
                  <span className="text-[10px] text-zinc-400 font-medium">Available balance: <strong className="text-white">UGX {formatUGX(currentBalance).replace('UGX', '').trim()}</strong></span>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-1.5 text-zinc-400 hover:text-white rounded-full bg-black/40 hover:bg-black/70 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Container */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
              {/* Transaction expires later countdown */}
              <div className="p-3.5 rounded-2xl bg-gradient-to-b from-[#0e382b] to-[#061a14] border border-emerald-800/60 text-center space-y-2">
                <div className="text-xs font-bold text-emerald-200">Transaction expires later</div>
                <div className="flex items-center justify-center gap-1.5 font-mono font-black text-lg">
                  <span className="w-7 h-8 bg-black/60 rounded flex items-center justify-center border border-emerald-900 text-emerald-400">{timerObj.h0}</span>
                  <span className="w-7 h-8 bg-black/60 rounded flex items-center justify-center border border-emerald-900 text-emerald-400">{timerObj.h1}</span>
                  <span className="text-emerald-400 font-bold">:</span>
                  <span className="w-7 h-8 bg-black/60 rounded flex items-center justify-center border border-emerald-900 text-emerald-400">{timerObj.m0}</span>
                  <span className="w-7 h-8 bg-black/60 rounded flex items-center justify-center border border-emerald-900 text-emerald-400">{timerObj.m1}</span>
                  <span className="text-emerald-400 font-bold">:</span>
                  <span className="w-7 h-8 bg-black/60 rounded flex items-center justify-center border border-emerald-900 text-emerald-400">{timerObj.s0}</span>
                  <span className="w-7 h-8 bg-black/60 rounded flex items-center justify-center border border-emerald-900 text-emerald-400">{timerObj.s1}</span>
                </div>
              </div>

              {/* COPY & PAY Box */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0c2e23] to-[#04140f] border border-emerald-700/60 space-y-3 shadow-lg">
                <div className="flex items-center justify-between border-b border-emerald-950 pb-2">
                  <div>
                    <h4 className="text-sm font-black text-white">COPY & PAY</h4>
                    <p className="text-[11px] text-zinc-400">Copy this {networkType} account and make payment</p>
                  </div>
                  <button 
                    onClick={() => setShowQrModal(true)}
                    className="p-1.5 rounded-lg bg-black/50 hover:bg-black text-emerald-300 border border-emerald-500/30 cursor-pointer"
                    title="View QR Code"
                  >
                    <QrCode className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Total Amount:</span>
                    <span className="font-black text-emerald-300 text-base">{formatUGX(amount)}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">{networkType} Account:</span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono font-bold text-white text-sm">
                        {networkType === 'MTN' ? '+256787710684' : '+256754169621'}
                      </span>
                      <button
                        onClick={() => handleCopyAccount(networkType === 'MTN' ? '+256787710684' : '+256754169621')}
                        className="p-1 rounded bg-emerald-700/60 hover:bg-emerald-700 text-white cursor-pointer"
                        title="Copy Account"
                      >
                        {copiedAccount ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Account Name:</span>
                    <span className="font-bold text-zinc-200">
                      {networkType === 'MTN' ? 'SOFIANA MUZAKI' : 'ISMALUGEMWA'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment completed? Section */}
              <div className="p-4 rounded-2xl bg-[#09221a] border border-emerald-900/50 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-emerald-100 uppercase tracking-wider">Payment completed?</h4>
                  <button
                    onClick={handleRefreshCheck}
                    disabled={refreshState === 'checking'}
                    className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 hover:text-emerald-300 cursor-pointer"
                  >
                    <RefreshCw className={`w-3 h-3 ${refreshState === 'checking' ? 'animate-spin' : ''}`} />
                    <span>Click "Refresh" to check if it is successful</span>
                  </button>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-black/40 border border-emerald-950 text-xs">
                  <span className="text-zinc-400">Amount paid:</span>
                  <span className="font-bold text-emerald-300">
                    {refreshState === 'verified' ? formatUGX(amount) : 'UGX 0'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handleRefreshCheck}
                    className="py-1.5 px-3 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className={`w-3 h-3 ${refreshState === 'checking' ? 'animate-spin' : ''}`} />
                    <span>Refresh</span>
                  </button>
                  <p className="text-[11px] text-zinc-400 text-right">
                    The payment is expected to be successful in 2-10 minutes. Click to refresh the results.
                  </p>
                </div>

                {/* Form fields for actual payment account */}
                <div className="pt-2 space-y-3">
                  <label className="text-xs font-bold text-emerald-100 block leading-snug">
                    Your payment account: insert your mobile number below to begin the verification process.
                  </label>

                  {/* Network Selectors: MTN and Airtel */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setNetworkType('MTN')}
                      className={`py-2 px-3 text-xs font-bold rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        networkType === 'MTN' 
                          ? 'bg-amber-400 text-black border-amber-300 shadow-md font-black ring-1 ring-amber-300' 
                          : 'bg-[#061a14] text-zinc-300 border-[#124a38] hover:border-emerald-400/50'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-md bg-black text-amber-400 flex items-center justify-center text-[10px] font-black">M</span>
                      <span>MTN</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setNetworkType('Airtel')}
                      className={`py-2 px-3 text-xs font-bold rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        networkType === 'Airtel' 
                          ? 'bg-emerald-600 text-white border-emerald-500 shadow-md font-black ring-1 ring-emerald-400' 
                          : 'bg-[#061a14] text-zinc-300 border-[#124a38] hover:border-emerald-500/50'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-md bg-white text-emerald-700 flex items-center justify-center text-[10px] font-black">A</span>
                      <span>Airtel</span>
                    </button>
                  </div>

                  {/* Phone input with +256 prefix */}
                  <div className="space-y-1">
                    <div className="flex items-center rounded-xl border border-emerald-900/60 px-3.5 py-2.5 bg-black/60 focus-within:border-emerald-400 transition-all">
                      <span className="text-emerald-400 font-bold text-xs pr-2">+256</span>
                      <input
                        type="tel"
                        value={rechargePhone}
                        onChange={(e) => {
                          const clean = e.target.value.replace(/[^0-9]/g, '');
                          setRechargePhone(clean);
                        }}
                        placeholder="Please enter your actual payment account"
                        maxLength={13}
                        className="bg-transparent border-none outline-none w-full text-white text-xs font-medium placeholder:text-zinc-500"
                      />
                    </div>
                  </div>

                  {/* Accuracy Warning */}
                  <p className="text-[11px] text-emerald-200/90 leading-normal bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-500/20">
                    Please fill in your payment account accurately, incorrect filling may result in the loss of the transferred funds.
                  </p>

                  {/* Payment screenshot upload section */}
                  <div className="p-3 rounded-2xl bg-[#08221a] border border-[#134434] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-200">Payment screenshot money</span>
                      <span className="text-[10px] text-zinc-400">
                        {screenshotName ? <span className="text-emerald-400 font-bold">Attached ✓</span> : 'please enter payment screenshot'}
                      </span>
                    </div>

                    <label className="flex flex-col items-center justify-center p-3 rounded-xl border-2 border-dashed border-emerald-900/60 hover:border-emerald-400/60 bg-[#0b2b21]/60 cursor-pointer transition-all">
                      <div className="flex items-center gap-2 text-xs text-zinc-300">
                        <span className="text-lg">🖼️</span>
                        <span className="font-medium">
                          {screenshotName ? screenshotName : 'please enter payment screenshot'}
                        </span>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            const file = e.target.files[0];
                            setScreenshotName(file.name);
                            const reader = new FileReader();
                            reader.onload = () => {
                              setScreenshotFile(reader.result as string);
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>

                  {/* Policy Notice */}
                  <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-900/60 text-[11px] text-emerald-300/90 flex items-start gap-2">
                    <span className="text-sm shrink-0">💻</span>
                    <span className="leading-snug">
                      <strong>Policy:</strong> please enter payment screenshot
                    </span>
                  </div>

                  {/* Traffic Light Payment Alert */}
                  <div className="p-2.5 rounded-xl bg-emerald-950/50 border border-emerald-600/50 text-[11px] text-emerald-200 flex items-center gap-2 font-bold shadow-sm">
                    <span className="text-base shrink-0">🚦</span>
                    <span>Not 10</span>
                  </div>
                </div>

                <div className="flex gap-2.5 pt-3">
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="py-3.5 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-bold text-xs transition-colors cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="py-3.5 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 font-bold text-xs transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Close data
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmPayment}
                    disabled={isProcessing}
                    className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-700 hover:from-emerald-600 hover:to-teal-600 active:scale-[0.98] font-bold text-sm text-white tracking-wide shadow-lg flex items-center justify-center gap-2 border border-emerald-500/40 transition-all cursor-pointer"
                  >
                    {isProcessing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Submitting & Verifying...</span>
                      </>
                    ) : (
                      <span>Confirm / Done</span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* QR Code Popup Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-xs rounded-3xl bg-[#061a14] border border-emerald-900 p-6 text-center text-white space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-emerald-950">
              <h4 className="text-sm font-bold text-emerald-100">Scan QR Code</h4>
              <button onClick={() => setShowQrModal(false)} className="text-zinc-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 bg-white rounded-2xl mx-auto inline-block shadow-inner">
              <div className="w-44 h-44 bg-zinc-900 rounded-lg p-2 flex flex-col items-center justify-center space-y-2">
                <QrCode className="w-32 h-32 text-emerald-400" />
                <span className="text-[9px] font-mono text-zinc-300 uppercase">24MONEY GATEWAY</span>
              </div>
            </div>

            <div className="text-xs font-mono text-emerald-300 break-all">
              {networkType === 'MTN' ? '+256787710684' : '+256754169621'}
            </div>

            <button
              onClick={() => setShowQrModal(false)}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs cursor-pointer shadow-md"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
