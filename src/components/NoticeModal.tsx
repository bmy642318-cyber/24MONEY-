import React from 'react';
import { 
  X, Send, Sparkles, Zap, ShieldCheck, Gift, ArrowRight, CheckCircle2,
  DollarSign, Clock, Layers, Flame
} from 'lucide-react';
import { Logo24Money } from './Logo24Money';

interface NoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToInvest?: () => void;
}

export const NoticeModal: React.FC<NoticeModalProps> = ({ 
  isOpen, 
  onClose,
  onNavigateToInvest 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-md my-auto rounded-[32px] bg-white border-2 border-emerald-600/40 p-5 sm:p-6 shadow-2xl text-slate-900 overflow-hidden">
        
        {/* Top Header with 24MONEY Logo & Close Button */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
          <div className="flex items-center gap-2.5">
            <Logo24Money 
              size="xs"
              variant="dark"
              showText={false}
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-base font-black text-slate-900 tracking-tight">
                  24MONEY
                </h3>
                <span className="px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase">
                  Official Notice
                </span>
              </div>
              <span className="text-[10px] text-slate-500 font-medium">Verified System Announcement</span>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-700 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Notice Announcement Body */}
        <div className="py-3.5 space-y-3.5 overflow-y-auto max-h-[65vh]">
          
          {/* VIP Announcement Headline */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-white border border-emerald-300 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-black text-emerald-900 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-emerald-600 fill-emerald-500 animate-pulse" />
              <span>VIP Packages Activated</span>
            </div>
            <p className="text-sm font-extrabold text-slate-900 leading-snug">
              VIP1 and VIP2 packages are now available for purchase.
            </p>
          </div>

          {/* VIP1 & VIP2 Package Earnings List with Specified Emojis */}
          <div className="space-y-2.5">
            {/* VIP2 Plan */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-400 transition-all space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                  <span className="text-base">💳💴</span>
                  <span>VIP2 Apex Plan</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black">
                  Active
                </span>
              </div>
              <p className="text-xs font-bold text-emerald-800 pl-6">
                💳💴Invest in a VIP2 plan and earn daily high-frequency UDX yields.
              </p>
            </div>

            {/* VIP1 Plan */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-400 transition-all space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                  <span className="text-base">💵💷</span>
                  <span>VIP1 High-Yield Plan</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black">
                  Active
                </span>
              </div>
              <p className="text-xs font-bold text-emerald-800 pl-6">
                💵💷Invest in a VIP1 plan and earn daily compounding UDX yields.
              </p>
            </div>

            {/* Repeatable Purchase Clause */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
              <span className="text-lg shrink-0">⌛⏱️</span>
              <div>
                <span className="text-xs font-black text-slate-900 block">Repeatable Multi-Earnings</span>
                <p className="text-xs font-medium text-slate-700 mt-0.5">
                  ⌛⏱️All plans can be purchased repeatedly for multiple earnings.
                </p>
              </div>
            </div>

            {/* Purchase Bonus Clause */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-300 flex items-start gap-2.5">
              <span className="text-lg shrink-0">📦🛩️</span>
              <div>
                <span className="text-xs font-black text-amber-950 block">Purchase Bonus Program</span>
                <p className="text-xs font-bold text-amber-900 mt-0.5">
                  📦🛩️Purchase Bonus: Buy 1 plans, get 1 free; buy 1 plans, get 1 free.
                </p>
              </div>
            </div>
          </div>

          {/* Increase referral rewards section */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-purple-50 via-indigo-50 to-white border border-purple-300 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-purple-950 uppercase tracking-wide flex items-center gap-1.5">
                <span className="text-base">🔋🔮</span>
                <span>Increase referral rewards</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-purple-600 text-white text-[10px] font-black">
                +Extra Credits
              </span>
            </div>
            <p className="text-xs font-bold text-purple-900 leading-relaxed pl-6">
              🔋🔮Invite a member to complete an investment and receive an extra UGX credits, automatically added to your app balance.
            </p>
          </div>

          {/* Standard 24/7 Platform Rules Summary */}
          <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold text-slate-700">
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[10px] text-slate-500 block">Min Deposit</span>
              <span className="font-bold text-slate-900">UGX 25,000</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[10px] text-slate-500 block">Min Withdrawal</span>
              <span className="font-bold text-slate-900">UGX 20,000</span>
            </div>
          </div>
        </div>

        {/* Action Buttons: Close & Join Channel (Official Group) */}
        <div className="pt-2 grid grid-cols-2 gap-2.5">
          <button
            onClick={onClose}
            className="py-3.5 px-4 rounded-full bg-slate-100 hover:bg-slate-200 active:scale-[0.98] text-slate-800 font-bold text-sm transition-all text-center cursor-pointer border border-slate-300"
          >
            Close
          </button>

          <a
            href="https://t.me/+c6LFtlhX1B4zYWJk"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-[#0d5cb6] hover:bg-[#0b51a1] active:scale-[0.98] text-white font-bold text-sm shadow-md transition-all text-center"
          >
            <Send className="w-4 h-4 fill-white shrink-0" />
            <span>Join Channel</span>
          </a>
        </div>
      </div>
    </div>
  );
};
