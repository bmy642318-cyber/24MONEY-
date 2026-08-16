import React, { useState } from 'react';
import { 
  Trophy, Gift, ArrowDownLeft, ArrowUpRight, CreditCard, 
  Coins, Calendar, FileText, Download, LogOut, ShieldCheck, ChevronRight,
  Eye, EyeOff
} from 'lucide-react';
import { UserProfile } from '../types';
import { formatUGX } from '../utils/crypto';
import { Logo24Money } from './Logo24Money';

interface ProfileTabProps {
  user: UserProfile;
  onOpenRankings: () => void;
  onOpenLuckyDraw: () => void;
  onOpenDeposit: () => void;
  onOpenWithdraw: () => void;
  onOpenLinkAccount: () => void;
  onOpenProfitHistory: () => void;
  onOpenDepositHistory: () => void;
  onOpenWithdrawalHistory: () => void;
  onOpenDownloadApp: () => void;
  onLogout: () => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({
  user,
  onOpenRankings,
  onOpenLuckyDraw,
  onOpenDeposit,
  onOpenWithdraw,
  onOpenLinkAccount,
  onOpenProfitHistory,
  onOpenDepositHistory,
  onOpenWithdrawalHistory,
  onOpenDownloadApp,
  onLogout
}) => {
  const [showMasked, setShowMasked] = useState(true);

  // Formatting helpers matching user specification
  const rawId = user.id || '46473';
  const displayId = showMasked ? 'ID: xxx' : `ID: ${rawId}`;
  
  // Format phone: masked as +256xxxxxxx21, unmasked as full clean number
  const cleanPhoneDigits = user.phone.replace(/[^0-9]/g, '');
  const last2Digits = cleanPhoneDigits.slice(-2) || '21';
  const displayPhone = showMasked 
    ? `+256xxxxxxx${last2Digits}`
    : cleanPhoneDigits.startsWith('256')
      ? `+256 ${cleanPhoneDigits.slice(3, 6)} ${cleanPhoneDigits.slice(6, 9)} ${cleanPhoneDigits.slice(9)}`.trim()
      : user.phone.startsWith('+') ? user.phone : `+256 ${user.phone}`;
  
  const totalBalanceVal = (user.withdrawalBalance || 0) + (user.rechargeBalance || 0);

  return (
    <div className="space-y-4 pb-20">
      {/* Top Header with 24MONEY Branding */}
      <div className="flex items-center justify-between pt-2 px-1">
        <Logo24Money 
          size="xs"
          showText={true}
          textColor="text-slate-900"
        />
        <button 
          onClick={() => setShowMasked(!showMasked)}
          className="p-1.5 rounded-lg bg-slate-100 border border-slate-300 text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
          title={showMasked ? "Show full ID & Balance" : "Mask ID & Balance"}
        >
          {showMasked ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>

      {/* Profile Card with 24MONEY official Logo Emblem */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 p-5 shadow-lg border border-emerald-500/40 text-white relative overflow-hidden">
        <div className="flex items-center gap-4">
          {/* Avatar with official 24MONEY Emblem & online green dot */}
          <div className="relative shrink-0">
            <Logo24Money 
              size="md"
              showText={false}
              variant="dark"
              className="shadow-xl rounded-2xl"
            />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-slate-900"></div>
          </div>

          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-block px-2.5 py-0.5 rounded-lg bg-black/40 backdrop-blur-sm text-[11px] font-mono font-bold text-white border border-white/20">
                {displayId}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-lg bg-emerald-500/30 text-emerald-100 font-black border border-emerald-400/40 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-300"></span>
                <span>24MONEY VIP Node</span>
              </span>
            </div>
            <div className="text-sm font-bold text-white tracking-wide truncate">
              {displayPhone}
            </div>
            
            <div className="pt-1 grid grid-cols-2 gap-2">
              <div className="p-2 rounded-xl bg-black/30 backdrop-blur-sm border border-white/20">
                <div className="text-[10px] uppercase font-bold text-emerald-100 tracking-wider flex items-center gap-1">
                  <span>Total Balance</span>
                  <span className="text-xs">💰</span>
                </div>
                <div className="text-base font-black text-white tracking-tight">
                  {showMasked ? 'UGX ****' : formatUGX(totalBalanceVal)}
                </div>
              </div>

              <div className="p-2 rounded-xl bg-black/30 backdrop-blur-sm border border-white/20">
                <div className="text-[10px] uppercase font-black text-emerald-100 tracking-wider">
                  WITHDRAWAL BALANCE
                </div>
                <div className="text-base font-black text-white tracking-tight">
                  {showMasked ? 'UGX ****' : formatUGX(user.withdrawalBalance || 0)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ACCOUNT FUNCTIONS Section */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center gap-2 px-1">
          <div className="w-1 h-4 bg-emerald-600 rounded-full"></div>
          <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">
            ACCOUNT FUNCTIONS
          </h3>
        </div>

        {/* 3-column Grid */}
        <div className="grid grid-cols-3 gap-3">
          {/* Rankings */}
          <button
            onClick={onOpenRankings}
            className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-white hover:bg-slate-50 active:scale-95 border-2 border-slate-200 hover:border-emerald-500 shadow-sm transition-all text-center space-y-2 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <Trophy className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-800">Rankings</span>
          </button>

          {/* Lucky Draw */}
          <button
            onClick={onOpenLuckyDraw}
            className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-white hover:bg-slate-50 active:scale-95 border-2 border-slate-200 hover:border-emerald-500 shadow-sm transition-all text-center space-y-2 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <Gift className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-800">Lucky Draw</span>
          </button>

          {/* Deposit */}
          <button
            onClick={onOpenDeposit}
            className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-white hover:bg-slate-50 active:scale-95 border-2 border-slate-200 hover:border-emerald-500 shadow-sm transition-all text-center space-y-2 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <ArrowDownLeft className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-800">Deposit</span>
          </button>

          {/* Withdraw */}
          <button
            onClick={onOpenWithdraw}
            className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-white hover:bg-slate-50 active:scale-95 border-2 border-slate-200 hover:border-emerald-500 shadow-sm transition-all text-center space-y-2 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <ArrowUpRight className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-800">Withdraw</span>
          </button>

          {/* Link Account */}
          <button
            onClick={onOpenLinkAccount}
            className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-white hover:bg-slate-50 active:scale-95 border-2 border-slate-200 hover:border-emerald-500 shadow-sm transition-all text-center space-y-2 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <CreditCard className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-800 whitespace-nowrap">Link Account</span>
          </button>

          {/* Profit History */}
          <button
            onClick={onOpenProfitHistory}
            className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-white hover:bg-slate-50 active:scale-95 border-2 border-slate-200 hover:border-emerald-500 shadow-sm transition-all text-center space-y-2 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <Coins className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-800 whitespace-nowrap">Profit History</span>
          </button>

          {/* Deposit History */}
          <button
            onClick={onOpenDepositHistory}
            className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-white hover:bg-slate-50 active:scale-95 border-2 border-slate-200 hover:border-emerald-500 shadow-sm transition-all text-center space-y-2 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <Calendar className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-800 whitespace-nowrap">Deposit History</span>
          </button>

          {/* Withdrawal History */}
          <button
            onClick={onOpenWithdrawalHistory}
            className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-white hover:bg-slate-50 active:scale-95 border-2 border-slate-200 hover:border-emerald-500 shadow-sm transition-all text-center space-y-2 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-800 whitespace-nowrap">Withdrawal History</span>
          </button>

          {/* APP Download */}
          <button
            onClick={onOpenDownloadApp}
            className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-white hover:bg-slate-50 active:scale-95 border-2 border-slate-200 hover:border-emerald-500 shadow-sm transition-all text-center space-y-2 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <Download className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-800">APP</span>
          </button>
        </div>

        {/* Log Out Button */}
        <div className="pt-2 flex items-center justify-between gap-3">
          <button
            onClick={onLogout}
            className="flex-1 flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-white hover:bg-slate-50 active:scale-95 border-2 border-slate-200 hover:border-emerald-500 shadow-sm transition-all text-center cursor-pointer text-xs font-bold text-slate-800"
          >
            <LogOut className="w-4 h-4 text-emerald-600" />
            <span>Switch / Log Out</span>
          </button>
        </div>

        {/* Private Person Security Status Card */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
          <div className="flex items-center justify-between text-slate-900 font-bold">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Private Person Security Status</span>
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-black uppercase">
              Isolated Vault
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 pt-1">
            <div className="p-2 rounded-xl bg-white border border-slate-200">
              <span className="text-[10px] text-slate-400 block">Dial / Country</span>
              <span className="font-bold text-slate-800">{user.dialCode || '+256'} ({user.countryCode || 'UG'})</span>
            </div>
            <div className="p-2 rounded-xl bg-white border border-slate-200">
              <span className="text-[10px] text-slate-400 block">Withdrawal PIN</span>
              <span className="font-bold text-emerald-700">6-Digits Active</span>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 leading-tight">
            1 Person = 1 Private Account. Balances are strictly private and not shared. Password count is private only to you.
          </p>
        </div>
      </div>
    </div>
  );
};
