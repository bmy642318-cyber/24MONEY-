import React, { useState } from 'react';
import { X, Sparkles, Bot, ArrowRight, RefreshCw, Send, ShieldCheck, TrendingUp } from 'lucide-react';
import { AIMachine } from '../types';
import { formatUGX } from '../utils/crypto';
import { Logo24Money } from './Logo24Money';

interface GeminiAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentBalance: number;
  machines: AIMachine[];
  onSelectMachine: (machine: AIMachine) => void;
}

export const GeminiAdvisorModal: React.FC<GeminiAdvisorModalProps> = ({
  isOpen,
  onClose,
  currentBalance,
  machines,
  onSelectMachine
}) => {
  const [budget, setBudget] = useState(currentBalance > 0 ? currentBalance : 25000);
  const [question, setQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [advice, setAdvice] = useState<string | null>(
    `Welcome to the 24MONEY AI Machine Center! Based on your target, allocating into CA 1 (UGX 25,000) or VIP 1 yields rapid 24/7 automated compounding returns with up to 200% profit efficiency.`
  );

  if (!isOpen) return null;

  const handleAskAdvisor = async (customPrompt?: string) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: customPrompt || question || `I have a budget of UGX ${budget.toLocaleString()}. What is the optimal machine allocation strategy for maximum daily profit?`,
          currentBalance: budget,
          machines
        })
      });
      const data = await res.json();
      setAdvice(data.advice);
    } catch (e) {
      setAdvice("AI Strategy: Recommended to initiate node sync with CA 1 (Popular Entry - UGX 25,000) to generate UGX 50,000/day and reinvest into higher-tier master rigs.");
    } finally {
      setIsLoading(false);
    }
  };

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
              <h3 className="text-base font-black text-white tracking-wide">24MONEY AI Advisor</h3>
              <span className="text-[11px] text-emerald-100 font-medium">Smart Compounding & Machine Strategist</span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white rounded-full bg-black/20 hover:bg-black/40 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Advisor Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
          
          {/* Quick preset questions */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
              Quick Investment Queries
            </label>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setBudget(25000);
                  handleAskAdvisor("How fast can I double my capital starting with CA 1 (UGX 25,000)?");
                }}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] text-slate-800 border border-slate-200 font-medium cursor-pointer"
              >
                🚀 Strategy for UGX 25,000
              </button>
              <button
                type="button"
                onClick={() => {
                  setBudget(108000);
                  handleAskAdvisor("Explain CA 4 Master Rig ROI breakdown and referral bonuses.");
                }}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] text-slate-800 border border-slate-200 font-medium cursor-pointer"
              >
                💎 Master Rig Plan (UGX 108k)
              </button>
              <button
                type="button"
                onClick={() => {
                  handleAskAdvisor("What is the best compounding strategy for long term team earnings?");
                }}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] text-slate-800 border border-slate-200 font-medium cursor-pointer"
              >
                👥 30% Team Compounding
              </button>
            </div>
          </div>

          {/* AI Strategy Response Box */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-xs text-emerald-700 font-bold">
              <span className="flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-emerald-600" />
                <span>AI Recommendation</span>
              </span>
              <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded-full">Gemini Flash Node</span>
            </div>

            {isLoading ? (
              <div className="py-6 text-center space-y-2">
                <RefreshCw className="w-6 h-6 text-emerald-600 animate-spin mx-auto" />
                <p className="text-xs text-slate-500">Computing real-time compounding projection...</p>
              </div>
            ) : (
              <div className="text-xs text-slate-700 leading-relaxed space-y-2">
                <p>{advice}</p>
              </div>
            )}
          </div>

          {/* Custom Question input */}
          <div className="space-y-2">
            <div className="flex items-center rounded-xl bg-slate-50 border border-slate-200 p-2 focus-within:border-emerald-600">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask custom question about machine ROI or strategy..."
                className="bg-transparent border-none outline-none w-full text-slate-900 text-xs px-2 placeholder:text-slate-400"
                onKeyDown={(e) => e.key === 'Enter' && handleAskAdvisor()}
              />
              <button
                onClick={() => handleAskAdvisor()}
                disabled={isLoading}
                className="p-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
