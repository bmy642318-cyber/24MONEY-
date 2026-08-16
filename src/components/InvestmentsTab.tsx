import React, { useState, useEffect } from 'react';
import { AIMachine } from '../types';
import { formatUGX } from '../utils/crypto';
import { Sparkles, Shield, Cpu, Clock, Zap } from 'lucide-react';
import { Logo24Money } from './Logo24Money';

interface InvestmentsTabProps {
  machines: AIMachine[];
  onBuyMachine: (machine: AIMachine) => void;
}

const MACHINE_SKINS = [
  { name: 'Total War Emerald', border: 'border-emerald-500/70', glow: 'shadow-emerald-950/50', badge: 'bg-emerald-600/30 text-emerald-300 border-emerald-500/50', aura: 'text-emerald-400' },
  { name: 'Cyber Gold Apex', border: 'border-amber-400/80', glow: 'shadow-amber-950/50', badge: 'bg-amber-500/20 text-amber-300 border-amber-400/60', aura: 'text-amber-300' },
  { name: 'Quantum Jade', border: 'border-teal-400/80', glow: 'shadow-teal-950/50', badge: 'bg-teal-500/20 text-teal-300 border-teal-400/60', aura: 'text-teal-300' },
  { name: 'Neon Cyber Mint', border: 'border-cyan-400/80', glow: 'shadow-cyan-950/50', badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/60', aura: 'text-cyan-300' },
  { name: 'Forest Green Master', border: 'border-green-500/80', glow: 'shadow-green-950/50', badge: 'bg-green-500/20 text-green-300 border-green-400/60', aura: 'text-green-300' },
];

export const InvestmentsTab: React.FC<InvestmentsTabProps> = ({
  machines,
  onBuyMachine
}) => {
  const [skinIndex, setSkinIndex] = useState(0);
  const [clockTick, setClockTick] = useState(0);

  // 1-second auto skin changer for all AI machines
  useEffect(() => {
    const timer = setInterval(() => {
      setSkinIndex(prev => (prev + 1) % MACHINE_SKINS.length);
      setClockTick(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentSkin = MACHINE_SKINS[skinIndex];

  return (
    <div className="space-y-4 pb-20">
      {/* Top Header */}
      <div className="pt-2 px-1 flex items-center justify-between">
        <Logo24Money 
          size="xs"
          showText={true}
          textColor="text-slate-900"
        />
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-bold">
          <Zap className="w-3 h-3 text-emerald-600 animate-pulse" />
          <span>1s AI Auto: {currentSkin.name}</span>
        </div>
      </div>

      {/* Machine Cards List */}
      <div className="space-y-5">
        {machines.map((machine, idx) => {
          const machineSkin = MACHINE_SKINS[(skinIndex + idx) % MACHINE_SKINS.length];
          return (
            <div
              key={machine.id}
              className="rounded-2xl overflow-hidden bg-white border-2 border-slate-200 shadow-md transition-all hover:border-emerald-500"
            >
              {/* Card Header Visual Art */}
              <div className="relative aspect-[16/7] w-full bg-slate-900 overflow-hidden flex items-center justify-center p-3">
                {/* Creative Assembly / Total War Character Artwork Motif */}
                <div className="absolute inset-0 bg-cover bg-center opacity-90" style={{ backgroundImage: `url(${machine.image})` }}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
                
                {/* Badge Overlay */}
                <div className="absolute top-3 left-3 flex items-center gap-2 flex-wrap">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white font-extrabold text-xs shadow-md">
                    {machine.name.includes('VIP 1') ? '💵' : machine.name.includes('VIP 2') ? '💳' : machine.name.includes('iPhone') ? '📡' : machine.name.includes('Home Job') ? '🤖' : 'CA'}
                  </div>
                  <div className="px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-sm border border-slate-200 text-[10px] font-bold text-slate-900 flex items-center gap-1">
                    <span>{machine.tag}</span>
                    {machine.id.startsWith('vip') && <span className="text-amber-600 font-extrabold">🎁 BOGO</span>}
                    {machine.name.includes('iPhone') && <span className="animate-bounce">🔔</span>}
                  </div>
                  {machine.purchasedCount > 0 ? (
                    <div className="bg-emerald-600 px-2.5 py-1 rounded-lg text-[10px] font-black text-white flex items-center gap-1 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                      1s AI Auto Active
                    </div>
                  ) : (
                    <div className="bg-slate-950/70 backdrop-blur-sm px-2 py-0.5 rounded-lg border border-white/20 text-[9px] font-mono text-slate-200">
                      1s Skin Sync
                    </div>
                  )}
                </div>

                <div className="absolute top-3 right-3 text-right">
                  <span className="text-xs font-mono font-bold text-white bg-slate-950/80 px-2 py-0.5 rounded border border-white/20">
                    {machine.purchasedCount}/{machine.maxLimit}
                  </span>
                </div>
              </div>

              {/* Metrics Information Grid */}
              <div className="p-4 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 tracking-wide">{machine.name}</h3>
                    <p className="text-[11px] text-slate-500">{machine.description}</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-600">{machine.purchasedCount}/{machine.maxLimit}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-left">
                  <div>
                    <div className="text-base font-black text-slate-900">{formatUGX(machine.dailyProfit)}</div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mt-0.5">DAILY PROFIT</div>
                  </div>

                  <div className="text-right">
                    <div className="text-base font-black text-slate-900">{machine.periodDays} days</div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mt-0.5">PERIOD</div>
                  </div>

                  <div>
                    <div className="text-base font-black text-emerald-700">{formatUGX(machine.totalProfit)}</div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mt-0.5">TOTAL PROFIT</div>
                  </div>

                  <div className="text-right">
                    <div className="text-base font-black text-emerald-600">{formatUGX(machine.price)}</div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mt-0.5">PRICE</div>
                  </div>
                </div>

                {/* Emerald BUY Button */}
                <button
                  onClick={() => onBuyMachine(machine)}
                  className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-black text-sm tracking-widest uppercase shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>BUY</span>
                  <span className="text-xs font-normal opacity-90 font-mono">• 1s AI Compounding</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
