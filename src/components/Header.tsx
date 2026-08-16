import React from 'react';
import { Bot, ShieldCheck, Sparkles, User } from 'lucide-react';
import { formatUGX } from '../utils/crypto';
import { Logo24Money } from './Logo24Money';

interface HeaderProps {
  balance: number;
  onOpenAdvisor: () => void;
  onOpenProfile: () => void;
  onOpenAuth: () => void;
  isLoggedIn: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  balance,
  onOpenAdvisor,
  onOpenProfile,
  onOpenAuth,
  isLoggedIn
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-2 border-emerald-600/20 px-4 py-2.5 shadow-sm">
      <div className="max-w-md mx-auto flex items-center justify-between">
        {/* Official 24MONEY Brand Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer active:scale-95 transition-transform"
          onClick={onOpenProfile}
          title="24MONEY Profile"
        >
          <Logo24Money 
            size="sm"
            variant="dark"
            showText={true}
            textColor="text-slate-900"
          />
        </div>

        {/* Balance & Actions */}
        <div className="flex items-center gap-2">
          <button
            id="btn-gemini-advisor-header"
            onClick={onOpenAdvisor}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-300 text-emerald-800 text-xs font-bold shadow-sm transition-all transform active:scale-95 cursor-pointer"
            title="24MONEY AI Investment Strategist"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            <span className="hidden sm:inline">AI Advisor</span>
          </button>

          <div 
            onClick={onOpenProfile}
            className="flex items-center gap-2 bg-slate-900 hover:bg-black border border-slate-800 rounded-xl px-2.5 py-1.5 cursor-pointer transition-all shadow-md text-white active:scale-95"
          >
            <div className="text-right">
              <div className="text-[9px] text-emerald-300 font-bold uppercase leading-tight tracking-wider flex items-center justify-end gap-1">
                <span>Balance</span>
              </div>
              <div className="text-xs font-black text-white leading-tight">{formatUGX(balance)}</div>
            </div>
            <div className="w-6 h-6 rounded-lg bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-xs shadow-inner text-emerald-400 font-bold">
              UGX
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

