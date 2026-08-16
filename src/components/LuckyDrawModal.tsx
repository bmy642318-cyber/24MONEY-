import React, { useState, useEffect, useRef } from 'react';
import { X, Gift, Sparkles, Trophy, HelpCircle, History, RotateCw, Volume2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { LUCKY_WINNERS, WITHDRAWAL_STREAM_TICKER } from '../data/mockData';
import { formatUGX } from '../utils/crypto';
import { Logo24Money } from './Logo24Money';

interface LuckyDrawModalProps {
  isOpen: boolean;
  onClose: () => void;
  availableSpins: number;
  setAvailableSpins: React.Dispatch<React.SetStateAction<number>>;
  onAddPrizeToBalance: (amount: number) => void;
  onOpenDeposit?: () => void;
  onOpenInvite?: () => void;
}

export const LuckyDrawModal: React.FC<LuckyDrawModalProps> = ({
  isOpen,
  onClose,
  availableSpins,
  setAvailableSpins,
  onAddPrizeToBalance,
  onOpenDeposit,
  onOpenInvite
}) => {
  const [activeTab, setActiveTab] = useState<'draw' | 'rules' | 'records'>('draw');
  const [earnedRewards, setEarnedRewards] = useState(5000);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [wonPrize, setWonPrize] = useState<number | null>(null);
  const [quickSpinMode, setQuickSpinMode] = useState(false);
  const [records, setRecords] = useState<Array<{ prize: string; time: string }>>([]);

  const wheelPrizes = [
    { label: 'UGX 500', value: 500, color: '#059669' },
    { label: 'UGX 7000', value: 7000, color: '#0d9488' },
    { label: 'UGX 200', value: 200, color: '#047857' },
    { label: 'UGX 250', value: 250, color: '#0f766e' },
    { label: 'UGX 5,000', value: 5000, color: '#059669' },
    { label: 'UGX 50', value: 50, color: '#0d9488' },
    { label: 'UGX 200', value: 200, color: '#047857' },
    { label: 'UGX 80', value: 80, color: '#0f766e' },
  ];

  const [liveStream, setLiveStream] = useState(WITHDRAWAL_STREAM_TICKER);
  const [liveLuckyWinners, setLiveLuckyWinners] = useState(LUCKY_WINNERS);

  const [roundTimer, setRoundTimer] = useState(15);

  useEffect(() => {
    if (!isOpen) return;

    // 15-Second Lucky Wins round timer
    const roundInterval = setInterval(() => {
      setRoundTimer(prev => (prev <= 1 ? 15 : prev - 1));
    }, 1000);

    const streamInterval = setInterval(() => {
      // 1-second automatic changing live withdrawal stream ticker numbers
      const prefixes = ['70', '74', '75', '77', '78', '070', '078', '077', '075', '256'];
      const randPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
      const randSuffix = Math.floor(Math.random() * 899 + 100);
      const randAmount = Math.floor(Math.random() * 22000) + 1200;

      setLiveStream((prev) => [
        {
          id: 'wt-' + Date.now(),
          maskedPhone: `${randPrefix}****${randSuffix}`,
          amount: randAmount
        },
        ...prev.slice(0, 24)
      ]);

      // 1-second dynamic updating recent winners feed
      if (Math.random() > 0.4) {
        const luckyMasked = [
          '77******95', '77******10', '07******25', '78******72', 
          '76******87', '70******86', '76******50', '70******97',
          '77******95', '77******10', '07******25', '78******72'
        ];
        const randLuckyPhone = luckyMasked[Math.floor(Math.random() * luckyMasked.length)];

        setLiveLuckyWinners((prev) => [
          {
            id: 'lw-' + Date.now(),
            maskedPhone: randLuckyPhone,
            amount: 'UGX 1-999',
            time: 'Just now'
          },
          ...prev.slice(0, 19)
        ]);
      }
    }, 1000);

    return () => {
      clearInterval(roundInterval);
      clearInterval(streamInterval);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSpin = () => {
    if (availableSpins <= 0) {
      alert('No spins remaining! Invite 1 friend or purchase machines to get instant lucky spins.');
      return;
    }
    if (isSpinning) return;

    setIsSpinning(true);
    setWonPrize(null);

    // Randomize prize index (0 - 7)
    const prizeIndex = Math.floor(Math.random() * wheelPrizes.length);
    const selectedPrize = wheelPrizes[prizeIndex];
    const segmentAngle = 360 / wheelPrizes.length;
    
    // Calculate new rotation: multiple 360 spins + target angle
    const extraRounds = quickSpinMode ? 2 : (5 + Math.floor(Math.random() * 3));
    const targetAngle = rotationAngle + (extraRounds * 360) + (360 - (prizeIndex * segmentAngle + segmentAngle / 2));

    setRotationAngle(targetAngle);

    const spinDuration = quickSpinMode ? 1000 : 3500;

    setTimeout(() => {
      setIsSpinning(false);
      setAvailableSpins((prev) => Math.max(0, prev - 1));
      setWonPrize(selectedPrize.value);
      setEarnedRewards((prev) => prev + selectedPrize.value);
      setRecords((prev) => [
        { prize: `Won ${formatUGX(selectedPrize.value)}`, time: 'Just now' },
        ...prev
      ]);
      onAddPrizeToBalance(selectedPrize.value);

      // Trigger confetti effect
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // ignore
      }
    }, spinDuration);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-md my-auto rounded-3xl bg-white border-2 border-slate-200 shadow-2xl text-slate-900 overflow-hidden max-h-[94vh] flex flex-col">
        
        {/* Top Header */}
        <div className="px-4 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-700 border-b border-emerald-700 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <Logo24Money 
              size="xs"
              showText={false}
              variant="dark"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-white tracking-wide">24MONEY Lucky Draw</h3>
                <span className="px-2 py-0.5 rounded-full bg-black/20 border border-white/30 text-[10px] text-white font-medium">
                  Verified Vault
                </span>
              </div>
              <span className="text-[11px] text-emerald-100 font-medium">Auto-Credit Withdrawal Gift Package</span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white rounded-full bg-black/20 hover:bg-black/40 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Withdrawal Stream Ticker */}
        <div className="bg-slate-50 border-b border-slate-200 py-1.5 px-3 overflow-hidden whitespace-nowrap">
          <div className="flex gap-6 animate-[marquee_25s_linear_infinite] text-[11px] text-emerald-800 font-mono">
            {liveStream.slice(0, 15).map((item) => (
              <span key={item.id} className="inline-flex items-center gap-1">
                <span className="text-slate-600">{item.maskedPhone}</span>
                <span>successfully withdrew</span>
                <span className="font-bold text-emerald-700">{formatUGX(item.amount)}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Sub Tabs */}
        <div className="flex bg-slate-100 p-1 border-b border-slate-200 text-xs">
          <button
            onClick={() => setActiveTab('draw')}
            className={`flex-1 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'draw' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Lucky Draw
          </button>
          <button
            onClick={() => setActiveTab('rules')}
            className={`flex-1 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'rules' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Rules
          </button>
          <button
            onClick={() => setActiveTab('records')}
            className={`flex-1 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'records' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Records
          </button>
        </div>

        {/* Main Content */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1">
          
          {/* TAB 1: Lucky Draw Wheel & Stats */}
          {activeTab === 'draw' && (
            <div className="space-y-4">
              
              {/* Rewards Target & Progress Bar */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-slate-500 block text-[10px]">Total Rewards:</span>
                    <span className="text-base font-black text-slate-900">UGX 100,000</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500 block text-[10px]">Earned Rewards</span>
                    <span className="text-sm font-black text-emerald-700">UGX {earnedRewards}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span className="font-semibold text-slate-700">Withdrawal</span>
                    <span className="font-bold text-emerald-700">{Math.min(100, Math.round((earnedRewards / 100000) * 100))}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-600 to-teal-500 transition-all duration-500"
                      style={{ width: `${Math.min(100, (earnedRewards / 100000) * 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Expiry Banner */}
                <div className="py-1 px-2 rounded-lg bg-white border border-slate-200 flex items-center justify-between text-[10px] text-slate-700 font-mono">
                  <span className="text-emerald-700 font-bold">Lottery: {availableSpins || 3}</span>
                  <span className="text-slate-500">Expires after 11:44:50</span>
                </div>

                <div className="flex items-center justify-between pt-0.5 text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-600">Available Spins</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white font-black text-xs shadow-sm">
                      {availableSpins}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[10px] text-emerald-700 font-mono flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping"></span>
                    <span>Recharge Lucky⌛ {roundTimer}s</span>
                  </span>
                </div>

                {/* Lucky payment, ⚡ Lucky ▶️, INVITE LV2, and Cancel Bar */}
                <div className="space-y-2 pt-1 border-t border-slate-200">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        if (onOpenDeposit) {
                           onOpenDeposit();
                        } else {
                          setActiveTab('rules');
                        }
                      }}
                      className="py-2.5 px-2.5 rounded-xl text-xs font-black bg-emerald-500 hover:bg-emerald-600 border border-emerald-400 text-white shadow-sm flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Lucky payment</span>
                    </button>

                    <button
                      onClick={() => {
                        if (availableSpins <= 0 && onOpenDeposit) {
                          if (confirm('No spins remaining! Recharge now to get lucky spins?')) {
                            onOpenDeposit();
                            return;
                          }
                        }
                        setQuickSpinMode(true);
                        handleSpin();
                      }}
                      disabled={isSpinning}
                      className="py-2.5 px-2.5 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-700 border border-emerald-500 text-white shadow-sm flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer"
                    >
                      <span>⚡</span>
                      <span>Lucky ▶️</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        if (onOpenInvite) {
                          onOpenInvite();
                        } else {
                          setActiveTab('rules');
                        }
                      }}
                      className="py-2 px-3 rounded-xl text-xs font-black bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Gift className="w-3.5 h-3.5 text-emerald-600" />
                      <span>INVITE LV2</span>
                    </button>

                    <button
                      onClick={onClose}
                      className="py-2 px-3 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all flex items-center justify-center gap-1 cursor-pointer border border-slate-300"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Cancel</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Animated 8-segment Spin Wheel container */}
              <div className="relative flex flex-col items-center justify-center py-2">
                {/* Pointer triangle */}
                <div className="z-20 -mb-3.5 w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-t-[22px] border-t-emerald-600 drop-shadow-md"></div>

                {/* The Wheel */}
                <div className="relative w-64 h-64 rounded-full border-4 border-slate-300 shadow-2xl p-1 bg-gradient-to-tr from-emerald-800 via-slate-900 to-teal-700">
                  <div 
                    className={`w-full h-full rounded-full overflow-hidden relative transition-transform ease-out shadow-inner ${
                      quickSpinMode ? 'duration-[1000ms]' : 'duration-[3500ms]'
                    }`}
                    style={{ transform: `rotate(${rotationAngle}deg)` }}
                  >
                    {wheelPrizes.map((prize, idx) => {
                      const angle = idx * 45;
                      return (
                        <div
                          key={idx}
                          className="absolute top-0 left-0 w-full h-full"
                          style={{
                            transform: `rotate(${angle}deg)`,
                            transformOrigin: '50% 50%'
                          }}
                        >
                          <div 
                            className="w-1/2 h-full absolute right-1/2 origin-right flex items-start justify-center pt-3"
                            style={{
                              backgroundColor: prize.color,
                              clipPath: 'polygon(0 0, 100% 0, 100% 100%)'
                            }}
                          >
                            <span className="text-[10px] font-black text-white uppercase tracking-tighter drop-shadow-sm rotate-45 transform mt-2">
                              {prize.label}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Center SPIN Button */}
                  <button
                    onClick={handleSpin}
                    disabled={isSpinning}
                    className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-600 border-2 border-white shadow-xl flex flex-col items-center justify-center text-white active:scale-95 transition-transform z-30 cursor-pointer"
                  >
                    <span className="text-sm font-black tracking-wider leading-none">SPIN</span>
                    <span className="text-[8px] font-bold text-emerald-100 leading-tight mt-0.5">Try Your Luck</span>
                  </button>
                </div>
              </div>

              {/* Prize Won Banner */}
              {wonPrize && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-center animate-bounce">
                  <span className="text-xs text-slate-700">Congratulations! You won </span>
                  <span className="text-sm font-black text-emerald-700">{formatUGX(wonPrize)}</span>
                </div>
              )}

              {/* Quick Rules Card */}
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs text-slate-700">
                <div className="flex items-center gap-1.5 text-slate-900 font-bold">
                  <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Rules</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                  When user A invites LV1 user B, both A and B receive one spin each time B completes a successful investment. Every successful investment can earn another spin.
                </p>
              </div>

              {/* Recent Winners masked feed */}
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                  <div className="flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Recent Winners</span>
                  </div>
                  <span className="text-[9px] font-mono text-emerald-700 font-bold">1s Auto Update</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-700 max-h-60 overflow-y-auto pr-1">
                  {liveLuckyWinners.map((winner, idx) => (
                    <div key={winner.id || idx} className="p-2 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <span className="text-slate-500 font-mono font-medium">{winner.maskedPhone}</span>
                      <span className="text-emerald-700 font-bold">{winner.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Rules */}
          {activeTab === 'rules' && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs text-slate-700 leading-relaxed">
              <h4 className="font-bold text-slate-900 text-sm">Rules & Guidelines</h4>
              <p>
                When user A invites LV1 user B, both A and B receive one spin each time B completes a successful investment. Every successful investment can earn another spin.
              </p>
              <p>
                All rewards won from the Lucky Draw are credited directly to your withdrawal balance.
              </p>
              <p>
                Gift packages expire within the displayed countdown timer. Ensure you draw all available lotteries before expiration.
              </p>
            </div>
          )}

          {/* TAB 3: Records */}
          {activeTab === 'records' && (
            <div className="space-y-2">
              {records.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-xs rounded-2xl bg-slate-50 border border-slate-200">
                  No records yet. Spin the wheel to win instant rewards!
                </div>
              ) : (
                records.map((rec, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-emerald-700 font-bold">{rec.prize}</span>
                    <span className="text-slate-500 text-[10px]">{rec.time}</span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
