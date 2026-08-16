import React, { useState } from 'react';
import { X, Coins, ArrowDownLeft, ArrowUpRight, ShieldCheck, Inbox } from 'lucide-react';
import { Transaction } from '../types';
import { formatUGX } from '../utils/crypto';
import { Logo24Money } from './Logo24Money';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: 'profit' | 'deposit' | 'withdrawal';
  transactions: Transaction[];
}

export const HistoryModal: React.FC<HistoryModalProps> = ({
  isOpen,
  onClose,
  initialType = 'profit',
  transactions
}) => {
  const [activeTab, setActiveTab] = useState<'profit' | 'deposit' | 'withdrawal'>(initialType);

  if (!isOpen) return null;

  const filteredTransactions = transactions.filter((t) => {
    if (activeTab === 'profit') return t.type === 'profit' || t.type === 'commission' || t.type === 'bonus' || t.type === 'lottery';
    if (activeTab === 'deposit') return t.type === 'deposit';
    if (activeTab === 'withdrawal') return t.type === 'withdrawal';
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-md my-auto rounded-3xl bg-white border-2 border-slate-200 shadow-2xl text-slate-900 overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Top Header */}
        <div className="px-4 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-700 border-b border-emerald-700 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <Logo24Money 
              size="xs"
              showText={false}
              variant="dark"
            />
            <div>
              <h3 className="text-base font-black text-white tracking-wide">
                24MONEY {activeTab === 'profit' ? 'Profit History' : activeTab === 'deposit' ? 'Deposit History' : 'Withdrawal History'}
              </h3>
              <span className="text-[11px] text-emerald-100 font-medium">Your private verified records</span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white rounded-full bg-black/20 hover:bg-black/40 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex bg-slate-100 p-1 border-b border-slate-200 text-xs">
          <button
            onClick={() => setActiveTab('profit')}
            className={`flex-1 py-2 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'profit' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Profit
          </button>
          <button
            onClick={() => setActiveTab('deposit')}
            className={`flex-1 py-2 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'deposit' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Deposit
          </button>
          <button
            onClick={() => setActiveTab('withdrawal')}
            className={`flex-1 py-2 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'withdrawal' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Withdrawal
          </button>
        </div>

        {/* List Content */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1">
          {filteredTransactions.length === 0 ? (
            /* Empty State */
            <div className="py-14 text-center space-y-3 rounded-2xl bg-slate-50 border border-slate-200 p-6">
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto">
                <Inbox className="w-7 h-7" />
              </div>
              <h4 className="text-sm font-bold text-slate-800">No Records Yet</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Your profit records will appear here after you start earning profit.
              </p>
            </div>
          ) : (
            filteredTransactions.map((tx) => (
              <div key={tx.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 uppercase">{tx.channel}</span>
                  <span className={`font-black ${tx.type === 'withdrawal' ? 'text-rose-600' : 'text-emerald-700'}`}>
                    {tx.type === 'withdrawal' ? '-' : '+'}{formatUGX(tx.amount)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>{tx.timestamp}</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                    {tx.status}
                  </span>
                </div>
                <div className="text-[10px] font-mono text-slate-400 truncate">
                  Hash: {tx.hash}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
