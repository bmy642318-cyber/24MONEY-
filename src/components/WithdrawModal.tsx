import React, { useState, useEffect } from 'react';
import { 
  X, CreditCard, AlertCircle, ArrowUpRight, ShieldCheck, Check, Upload, 
  Clock, FileText, ChevronRight, RefreshCw, Zap, Lock, Eye, EyeOff, KeyRound, ShieldAlert
} from 'lucide-react';
import { UserProfile } from '../types';
import { formatUGX } from '../utils/crypto';
import { LIVE_WITHDRAWAL_RECORDS, LiveWithdrawalProof, generateLiveProofRecord, getTodayDateString } from '../data/withdrawalProofs';
import { Logo24Money } from './Logo24Money';

interface WithdrawModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onOpenLinkAccount: () => void;
  onWithdrawSuccess: (amount: number, fee: number) => void;
}

export const WithdrawModal: React.FC<WithdrawModalProps> = ({
  isOpen,
  onClose,
  user,
  onOpenLinkAccount,
  onWithdrawSuccess
}) => {
  const [activeTab, setActiveTab] = useState<'withdraw' | 'records'>('withdraw');
  const [withdrawAmountStr, setWithdrawAmountStr] = useState('');
  const [withdrawalPinInput, setWithdrawalPinInput] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [pinError, setPinError] = useState<string | null>(null);
  const [failedPinAttempts, setFailedPinAttempts] = useState(user.failedPasswordAttempts || 0);

  const [isProcessing, setIsProcessing] = useState(false);
  const [showProofUploadModal, setShowProofUploadModal] = useState(false);
  const [proofFile, setProofFile] = useState<string | null>(null);
  const [proofComment, setProofComment] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [proofRecords, setProofRecords] = useState<LiveWithdrawalProof[]>(LIVE_WITHDRAWAL_RECORDS);
  const [countdown, setCountdown] = useState(60);

  // 1-minute automatic AI Auto update cycle for changing numbers and records
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          // Trigger 1-minute new AI Auto record generation
          const newRecord = generateLiveProofRecord();
          setProofRecords(oldRecords => [newRecord, ...oldRecords.slice(0, 49)]);
          return 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleManualRefresh = () => {
    const newRecord = generateLiveProofRecord();
    setProofRecords(oldRecords => [newRecord, ...oldRecords.slice(0, 49)]);
    setCountdown(60);
  };

  if (!isOpen) return null;

  const numAmount = parseInt(withdrawAmountStr.replace(/[^0-9]/g, ''), 10) || 0;
  const feeRate = 0.05; // 5%
  const feeAmount = Math.round(numAmount * feeRate);
  const estimatedReceived = Math.max(0, numAmount - feeAmount);

  const handleSelectAll = () => {
    setWithdrawAmountStr(String(user.withdrawalBalance || 0));
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setPinError(null);

    if (numAmount < 20000) {
      setPinError('Minimum withdrawal amount is UGX 20,000');
      return;
    }
    if (numAmount > user.withdrawalBalance) {
      setPinError(`Insufficient available balance (Current: UGX ${formatUGX(user.withdrawalBalance || 0)}). Please deposit to activate nodes.`);
      return;
    }

    // 6-digit withdrawal password check (Strict Private Person Security)
    const expectedPin = user.withdrawalPassword || '123456';
    if (withdrawalPinInput.length !== 6) {
      setPinError('Please enter your complete 6-digit private withdrawal password.');
      return;
    }

    if (withdrawalPinInput !== expectedPin) {
      const nextAttempts = failedPinAttempts + 1;
      setFailedPinAttempts(nextAttempts);
      setPinError(`Incorrect 6-digit withdrawal password. Private attempt count: ${nextAttempts}. Make sure your password count is private only to you.`);
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onWithdrawSuccess(numAmount, feeAmount);
      onClose();
    }, 1200);
  };

  const handleProofSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUploadSuccess(true);
    setTimeout(() => {
      setUploadSuccess(false);
      setShowProofUploadModal(false);
      setProofFile(null);
      setProofComment('');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-md my-auto rounded-3xl bg-white border-2 border-slate-200 shadow-2xl text-slate-900 overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Header Tabs */}
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo24Money 
              size="xs"
              showText={false}
              variant="dark"
            />
            <div className="flex items-center gap-4">
              <button
                onClick={() => setActiveTab('withdraw')}
                className={`text-sm sm:text-base font-black tracking-wide pb-1 transition-all border-b-2 cursor-pointer ${
                  activeTab === 'withdraw'
                    ? 'text-slate-900 border-emerald-600'
                    : 'text-slate-500 border-transparent hover:text-slate-800'
                }`}
              >
                Withdrawal
              </button>
              <button
                onClick={() => setActiveTab('records')}
                className={`text-sm sm:text-base font-black tracking-wide pb-1 transition-all border-b-2 cursor-pointer ${
                  activeTab === 'records'
                    ? 'text-slate-900 border-emerald-600'
                    : 'text-slate-500 border-transparent hover:text-slate-800'
                }`}
              >
                Records
              </button>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full bg-slate-200 hover:bg-slate-300 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab 1: Withdrawal Form */}
        {activeTab === 'withdraw' ? (
          <form onSubmit={handleConfirm} className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
            
            {/* Available Balance Box */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-slate-500 text-xs block font-medium">Available balance</span>
              <div className="text-2xl font-black text-slate-900 mt-1">
                UGX {formatUGX(user.withdrawalBalance || 0).replace('UGX', '').trim()}
              </div>
            </div>

            {/* Selected Payout Account Banner */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800 font-black text-xs">
                  {user.payoutAccount.method.includes('MTN') ? 'MTN' : user.payoutAccount.method.includes('Airtel') ? 'AIR' : 'USDT'}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">{user.payoutAccount.holderName || 'Account Holder'}</div>
                  <div className="text-[10px] font-mono text-slate-500">{user.payoutAccount.accountNumber || user.phone}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenLinkAccount}
                className="text-[11px] font-bold text-emerald-600 hover:text-emerald-700 underline cursor-pointer"
              >
                Change Account
              </button>
            </div>

            {/* Withdrawal amount Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Withdrawal amount
              </label>
              <div className="flex items-center rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3.5 focus-within:border-emerald-600 transition-colors">
                <input
                  type="text"
                  value={withdrawAmountStr}
                  onChange={(e) => { setWithdrawAmountStr(e.target.value.replace(/[^0-9]/g, '')); if (pinError) setPinError(null); }}
                  placeholder="Enter the withdrawal amount"
                  className="bg-transparent border-none outline-none w-full text-slate-900 text-sm font-semibold placeholder:text-slate-400"
                  required
                />
                <button
                  type="button"
                  onClick={handleSelectAll}
                  className="text-xs font-bold text-emerald-600 hover:text-emerald-700 ml-2 uppercase px-2 py-1 cursor-pointer"
                >
                  All
                </button>
              </div>
              <div className="text-[11px] text-slate-500 font-medium px-1">
                Minimum withdrawal amount: UGX 20,000
              </div>
            </div>

            {/* 6-Digit Withdrawal Password (Private Person Security PIN) */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 block flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Withdrawal password (6 digits)</span>
                </label>
                <span className="text-[10px] font-bold text-slate-500">
                  Private PIN
                </span>
              </div>
              <div className="flex items-center rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3.5 focus-within:border-emerald-600 transition-colors">
                <input
                  type={showPin ? 'text' : 'password'}
                  value={withdrawalPinInput}
                  onChange={(e) => { setWithdrawalPinInput(e.target.value.replace(/[^0-9]/g, '').slice(0, 6)); if (pinError) setPinError(null); }}
                  placeholder="Enter 6-digit withdrawal password"
                  maxLength={6}
                  className="bg-transparent border-none outline-none w-full text-slate-900 text-sm font-mono tracking-widest font-bold placeholder:text-slate-400 placeholder:tracking-normal placeholder:font-normal"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="text-slate-400 hover:text-slate-700 ml-2 p-1 cursor-pointer"
                >
                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-500 px-1">
                <span>Make sure your password count is private only to you.</span>
                {failedPinAttempts > 0 && (
                  <span className="text-red-600 font-bold">Attempts: {failedPinAttempts}</span>
                )}
              </div>
            </div>

            {/* Security Error Alert */}
            {pinError && (
              <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2 animate-shake">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <div className="font-medium">{pinError}</div>
              </div>
            )}

            {/* Fees and Received Amount breakdown */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-600">
                <span>Fees:</span>
                <span className="font-semibold text-slate-900">{feeAmount > 0 ? formatUGX(feeAmount) : '0'}</span>
              </div>
              <div className="flex items-center justify-between text-slate-600 border-t border-slate-200 pt-2">
                <span>Amount received:</span>
                <span className="font-bold text-emerald-700 text-sm">{estimatedReceived > 0 ? formatUGX(estimatedReceived) : '0'}</span>
              </div>
            </div>

            {/* Main Withdrawal Button */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-black text-sm tracking-wide shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isProcessing ? 'Processing Withdrawal...' : 'Withdrawal'}
            </button>

            {/* Upload your own voucher banner */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div className="text-xs text-slate-700 pr-2 leading-snug">
                Upload your own withdrawal voucher to get cash rewards
              </div>
              <button
                type="button"
                onClick={() => setShowProofUploadModal(true)}
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shrink-0 transition-colors shadow-sm cursor-pointer"
              >
                Upload proof
              </button>
            </div>

            {/* Withdrawal Rules */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs text-slate-600 leading-relaxed">
              <div className="font-black text-slate-900 text-sm">Withdrawal Rules:</div>

              <div>
                <div className="font-bold text-slate-800 mb-1">Withdrawal Time:</div>
                <p>We offer cash withdrawal services Monday through Sunday. Withdrawals are available 24 hours a day.</p>
              </div>

              <div>
                <div className="font-bold text-slate-800 mb-1">Withdrawal Amount:</div>
                <p>The minimum withdrawal amount is UGX 20,000. To ensure efficient processing, each withdrawal request must reach or exceed this amount.</p>
              </div>

              <p className="text-[11px] text-slate-500 italic pt-1">
                We are committed to providing you with a fast and secure withdrawal experience. Please feel free to contact our customer service if you have any questions or need assistance.
              </p>
            </div>
          </form>
        ) : (
          /* Tab 2: Real-time Live Withdrawal Records & Feed */
          <div className="p-4 overflow-y-auto space-y-3 flex-1">
            {/* Header with live date and 1-minute auto countdown */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2.5 border-b border-slate-200 gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Live Proof Records</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black border border-emerald-300 flex items-center gap-1">
                  <Zap className="w-3 h-3 text-emerald-600 fill-emerald-600 animate-pulse" />
                  AI Auto
                </span>
              </div>
              
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] text-slate-500 font-mono flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                  <span>Updated {getTodayDateString()}</span>
                </span>
                <button
                  type="button"
                  onClick={handleManualRefresh}
                  className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[10px] text-emerald-700 font-bold border border-slate-300 flex items-center gap-1 transition-colors cursor-pointer"
                  title="Next AI Auto refresh in 60s"
                >
                  <RefreshCw className="w-3 h-3 animate-spin text-emerald-600" style={{ animationDuration: '4s' }} />
                  <span>{countdown}s</span>
                </button>
              </div>
            </div>

            {/* AI Auto Banner Notice */}
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-[11px] text-emerald-800">
              <span className="font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                AI Auto: New records and amounts update every 1 minute
              </span>
              <span className="font-mono font-bold text-emerald-700">{countdown}s remaining</span>
            </div>

            <div className="space-y-3">
              {proofRecords.map((item, index) => (
                <div 
                  key={item.id} 
                  className={`p-3.5 rounded-2xl border transition-all space-y-1.5 text-xs ${
                    index === 0 && item.isNew
                      ? 'bg-emerald-50/70 border-emerald-300 shadow-sm'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-800">{item.phone}</span>
                      {index === 0 && item.isNew && (
                        <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-black uppercase">
                          Just now (1m AI Auto)
                        </span>
                      )}
                    </div>
                    <span className="font-black text-emerald-700 text-sm">+{formatUGX(item.amount)}</span>
                  </div>
                  <div className="text-[10px] text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>{item.date}</span>
                  </div>
                  <div className="text-slate-700 text-xs bg-white p-2.5 rounded-xl border border-slate-200 font-sans leading-relaxed">
                    {item.comment}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center py-3 text-xs text-slate-500 font-medium flex items-center justify-center gap-2">
              <RefreshCw className="w-3 h-3 animate-spin text-slate-400" />
              <span>AI Auto Live Stream Active...</span>
            </div>
          </div>
        )}

        {/* Voucher Upload Submodal */}
        {showProofUploadModal && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-20 flex flex-col justify-center p-4">
            <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900">Upload Withdrawal Voucher</h4>
                <button onClick={() => setShowProofUploadModal(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {uploadSuccess ? (
                <div className="py-6 text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <div className="font-bold text-emerald-800 text-sm">Voucher Submitted Successfully!</div>
                  <div className="text-xs text-slate-500">Cash reward will be credited after admin review.</div>
                </div>
              ) : (
                <form onSubmit={handleProofSubmit} className="space-y-3">
                  <div className="border-2 border-dashed border-slate-300 rounded-2xl p-4 text-center cursor-pointer hover:border-emerald-600 transition-colors bg-slate-50">
                    <Upload className="w-6 h-6 text-emerald-600 mx-auto mb-1" />
                    <span className="text-xs text-slate-700 font-medium block">Click or Drag & Drop Payment SMS / Screenshot</span>
                    <span className="text-[10px] text-slate-500">Supported formats: JPG, PNG, MoMo SMS</span>
                  </div>

                  <input
                    type="text"
                    value={proofComment}
                    onChange={(e) => setProofComment(e.target.value)}
                    placeholder="Add your review / testimonial (optional)"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-emerald-600"
                  />

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-sm cursor-pointer"
                  >
                    Submit Proof for Cash Reward
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

