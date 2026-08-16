import React, { useEffect, useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  ArrowDownLeft, ArrowUpRight, Cpu, Radio, Shield, Zap, Sparkles, ChevronRight, Activity,
  CreditCard, Lock, Users, FileText, Gift, ChevronDown, Briefcase, Monitor, Terminal, CheckCircle2, Play, Trophy, CheckCircle, TrendingUp
} from 'lucide-react';
import { AIMachine } from '../types';
import { formatUGX, generateNodeLog } from '../utils/crypto';
import { WITHDRAWAL_STREAM_TICKER } from '../data/mockData';
import { Logo24Money } from './Logo24Money';

interface HomeTabProps {
  balance: number;
  machines: AIMachine[];
  onOpenDeposit: () => void;
  onOpenWithdraw: () => void;
  onOpenAdvisor: () => void;
  onOpenTeam: () => void;
  onOpenLuckyDraw: () => void;
  availableSpins?: number;
  onSelectMachine: (machine: AIMachine) => void;
  onNavigateToInvest: () => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  balance,
  machines,
  onOpenDeposit,
  onOpenWithdraw,
  onOpenAdvisor,
  onOpenTeam,
  onOpenLuckyDraw,
  availableSpins = 0,
  onSelectMachine,
  onNavigateToInvest
}) => {
  // Chart live dynamic simulation data with 2-second automated tick
  const [chartData, setChartData] = useState([
    { time: '00:00', profit: 120000, expense: 15000 },
    { time: '04:00', profit: 240000, expense: 28000 },
    { time: '08:00', profit: 480000, expense: 45000 },
    { time: '12:00', profit: 620000, expense: 52000 },
    { time: '16:00', profit: 750000, expense: 60000 },
    { time: '20:00', profit: 890000, expense: 71000 },
    { time: '24:00', profit: 980000, expense: 80000 },
  ]);

  // Telemetry stream logs with 1-second real-time AI auto updates
  const [telemetryLogs, setTelemetryLogs] = useState<Array<{ node: number; type: string; hash: string; timestamp: string }>>([
    generateNodeLog(726, 'CA-1'),
    generateNodeLog(566, 'CA-1'),
    generateNodeLog(585, 'CA-1'),
    generateNodeLog(620, 'CA-1'),
    generateNodeLog(818, 'CA-1'),
    generateNodeLog(203, 'CA-1'),
  ]);

  // Dynamic 1-Second AI Auto Machine Skin Engine
  const [skinIndex, setSkinIndex] = useState(0);
  const [computeLoad, setComputeLoad] = useState(98.4);

  // Home Job Machines Company AI Auto interactive state
  const [activeJobIndex, setActiveJobIndex] = useState(0);
  const [jobProgress, setJobProgress] = useState(65);
  const [completedJobsCount, setCompletedJobsCount] = useState(1420);
  const [jobYieldUGX, setJobYieldUGX] = useState(384500);

  // 30-Second AI Auto update countdown state & live winners engine
  const [countdownSeconds, setCountdownSeconds] = useState(30);
  const [totalPayoutToday, setTotalPayoutToday] = useState(48924150);
  const [activeWinnersCount, setActiveWinnersCount] = useState(2847);
  const [liveWinnersList, setLiveWinnersList] = useState([
    { id: 'lw-1', phone: '077****849', machine: 'iPhone 17 Pro 📡🔔', amount: 120800, time: 'Just now', status: 'PAID MTN' },
    { id: 'lw-2', phone: '075****192', machine: 'Home Job AI Auto 🤖', amount: 185000, time: '12s ago', status: 'PAID Airtel' },
    { id: 'lw-3', phone: '078****931', machine: 'CA 6Ai Machines', amount: 100625, time: '28s ago', status: 'PAID MTN' },
    { id: 'lw-4', phone: '070****412', machine: 'CA 5 Node', amount: 48000, time: '1m ago', status: 'PAID Airtel' },
    { id: 'lw-5', phone: '074****670', machine: 'CA 4 Node', amount: 20000, time: '1m ago', status: 'PAID MTN' },
    { id: 'lw-6', phone: '076****883', machine: 'CA 3 Node', amount: 8000, time: '2m ago', status: 'PAID MTN' },
  ]);

  const HOME_JOBS = [
    { title: 'Algorithmic Financial Arbitrage', reward: 'UGX 4,250/min', speed: '4.8 GHz Multi-Screen Matrix', status: 'Running Autonomous AI Task' },
    { title: 'Neural 3D Unreal Simulation Pipeline', reward: 'UGX 5,100/min', speed: '128-Core AI Render Array', status: 'Active Remote Node' },
    { title: 'Cloud Data Mining & Matrix Compression', reward: 'UGX 3,800/min', speed: 'Real-Time Quantum Buffer', status: 'Processing 24/7' },
    { title: 'Total War AI Tactics Optimization Engine', reward: 'UGX 6,400/min', speed: 'CA Strategic Cluster', status: 'Compounding Live' },
    { title: 'Automated Remote Code Synthesis Pipeline', reward: 'UGX 4,950/min', speed: 'Autonomous Deep Learning', status: 'High-Yield Pipeline' },
  ];

  const MACHINE_SKINS = [
    { name: 'Karate Emerald Master', border: 'border-emerald-500/80', glow: 'shadow-emerald-900/50', bg: 'from-[#06301d] via-[#042416] to-[#02130b]', badge: 'bg-emerald-500/25 text-emerald-300 border-emerald-400/70', aura: 'text-emerald-300', accent: '#10b981' },
    { name: 'Karate White Dojo Belt', border: 'border-slate-300', glow: 'shadow-slate-800/40', bg: 'from-[#2b333e] via-[#1a212b] to-[#0f141a]', badge: 'bg-white/20 text-white border-white/40', aura: 'text-slate-100', accent: '#ffffff' },
    { name: 'Karate Red Belt Champion', border: 'border-red-500/80', glow: 'shadow-red-900/50', bg: 'from-[#420f0c] via-[#2c0a08] to-[#170504]', badge: 'bg-red-600/30 text-amber-300 border-red-500/70', aura: 'text-red-400', accent: '#ef4444' },
  ];

  const currentSkin = MACHINE_SKINS[skinIndex % MACHINE_SKINS.length];

  // Real-time AI 1-second system clock & 30-second AI Auto Records and Amounts update cycle
  useEffect(() => {
    const prefixes = ['077', '078', '075', '070', '074', '076', '256'];
    const machineTags = ['iPhone 17 Pro 📡🔔', 'Home Job AI Auto 🤖', 'CA 6Ai Machines', 'CA 5 Node', 'CA 4 Node', 'CA 7 Pro Node'];
    const paymentMethods = ['PAID MTN Mobile Money', 'PAID Airtel Money'];
    const prizeAmounts = [8000, 20000, 48000, 100625, 120800, 185000, 228000, 308000];

    const interval = setInterval(() => {
      // 1-second skin change & compute load fluctuation
      setSkinIndex(prev => (prev + 1) % MACHINE_SKINS.length);
      setComputeLoad(Number((97.5 + Math.random() * 2.4).toFixed(1)));

      // 30-second AI Auto countdown cycle
      setCountdownSeconds(prevCount => {
        if (prevCount <= 1) {
          // Exactly every 30 seconds: push a fresh batch of live payout records & update payout totals
          setTotalPayoutToday(prev => prev + Math.floor(Math.random() * 45000) + 15000);
          setActiveWinnersCount(prev => prev + Math.floor(Math.random() * 3) + 1);

          const randPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
          const randSuffix = Math.floor(Math.random() * 899 + 100);
          const randAmount = prizeAmounts[Math.floor(Math.random() * prizeAmounts.length)];
          const randMachine = machineTags[Math.floor(Math.random() * machineTags.length)];
          const randMethod = paymentMethods[Math.floor(Math.random() * paymentMethods.length)];

          setLiveWinnersList(prev => [
            {
              id: 'lw-' + Date.now(),
              phone: `${randPrefix}****${randSuffix}`,
              machine: randMachine,
              amount: randAmount,
              time: 'Just now (AI Auto)',
              status: randMethod
            },
            ...prev.slice(0, 6)
          ]);

          return 30; // Reset countdown to 30s
        }
        return prevCount - 1;
      });

      // 1-second Home Job progress compounding
      setJobProgress(prev => {
        if (prev >= 98) {
          setCompletedJobsCount(c => c + 1);
          setJobYieldUGX(y => y + Math.floor(Math.random() * 250) + 150);
          setActiveJobIndex(j => (j + 1) % HOME_JOBS.length);
          return 5;
        }
        return prev + 12;
      });

      // Rotate telemetry logs every 1s
      setTelemetryLogs(prev => [generateNodeLog(Math.floor(Math.random() * 900) + 100, 'CA-' + (Math.floor(Math.random() * 5) + 1)), ...prev.slice(0, 5)]);

      // Update real-time chart pulse
      setChartData(prev => {
        const last = prev[prev.length - 1];
        const variance = Math.floor((Math.random() - 0.4) * 4000);
        return [
          ...prev.slice(1),
          { ...last, profit: Math.max(700000, last.profit + variance) }
        ];
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4 pb-20">
      {/* Top Banner & Header Section - Green and White Karate Dojo Edition */}
      <div className="rounded-3xl overflow-hidden bg-white border-2 border-emerald-600/30 shadow-lg">
        {/* Top Header line */}
        <div className="px-5 pt-4 pb-2 flex items-center justify-between bg-gradient-to-r from-emerald-50 via-white to-emerald-50/60 border-b border-slate-100">
          <div>
            <Logo24Money 
              size="sm"
              variant="dark"
              showText={true}
              textColor="text-slate-900"
            />
            <span className="text-[9px] text-emerald-700 font-mono font-bold flex items-center gap-1 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>256-Bit E2E Encrypted</span>
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="text-right">
              <span className="text-xs text-slate-500 font-bold block uppercase tracking-wider">Total Balance</span>
              <span className="text-xl font-black text-slate-900 tracking-tight">{formatUGX(balance)}</span>
            </div>
            <div className="w-10 h-10 rounded-2xl border-2 border-emerald-400 bg-emerald-50 flex items-center justify-center text-emerald-600 shadow-md">
              <span className="text-xl drop-shadow">💰</span>
            </div>
          </div>
        </div>

        {/* Hero Visual Image */}
        <div className="px-4 py-2 bg-slate-50">
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-sm aspect-[16/9] bg-slate-900">
            <img
              src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80"
              alt="Creative Assembly Team & Total War"
              className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-3 text-white">
              <div className="flex items-center gap-1.5 text-emerald-300 font-bold text-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Creative Assembly AI Machine Center</span>
              </div>
              <p className="text-[11px] text-slate-200 font-medium">Automated 24/7 Daily Compounding Profits & Node Sync (1s Auto update changing skin machines ai)</p>
            </div>
          </div>
        </div>

        {/* DEPOSIT & WITHDRAW Action Button Duo */}
        <div className="grid grid-cols-2 gap-0 border-t-2 border-slate-900">
          <button
            onClick={onOpenDeposit}
            className="py-3.5 flex items-center justify-center gap-2 font-black text-sm tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 active:opacity-90 border-r border-emerald-700 transition-all shadow-inner cursor-pointer"
          >
            <ArrowDownLeft className="w-4 h-4 text-emerald-200" />
            <span>DEPOSIT</span>
          </button>
          <button
            onClick={onOpenWithdraw}
            className="py-3.5 flex items-center justify-center gap-2 font-black text-sm tracking-wider text-white bg-slate-900 hover:bg-black active:opacity-90 transition-all shadow-inner cursor-pointer"
          >
            <ArrowUpRight className="w-4 h-4 text-emerald-300" />
            <span>WITHDRAW</span>
          </button>
        </div>
      </div>

      {/* 5 White Interactive Quick-Access Action Cards matching Screenshot 4 */}
      <div className="grid grid-cols-5 gap-2">
        {/* Recharge */}
        <button
          onClick={onOpenDeposit}
          className="bg-white rounded-2xl p-2.5 shadow-md flex flex-col items-center justify-between text-center hover:scale-105 active:scale-95 transition-all min-h-[90px] cursor-pointer"
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center shadow-inner">
            <CreditCard className="w-5 h-5 text-emerald-800" />
            <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 text-white text-[9px] font-black flex items-center justify-center shadow">+</span>
          </div>
          <span className="text-[11px] font-bold text-zinc-900 mt-1.5 leading-tight">Recharge</span>
        </button>

        {/* Withdrawal */}
        <button
          onClick={onOpenWithdraw}
          className="bg-white rounded-2xl p-2.5 shadow-md flex flex-col items-center justify-between text-center hover:scale-105 active:scale-95 transition-all min-h-[90px] cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-emerald-400/50 flex items-center justify-center shadow">
            <Lock className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-[11px] font-bold text-zinc-900 mt-1.5 leading-tight">Withdrawal</span>
        </button>

        {/* Team */}
        <button
          onClick={onOpenTeam}
          className="bg-white rounded-2xl p-2.5 shadow-md flex flex-col items-center justify-between text-center hover:scale-105 active:scale-95 transition-all min-h-[90px] cursor-pointer"
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-zinc-200 to-zinc-300 flex items-center justify-center shadow-inner">
            <Users className="w-5 h-5 text-zinc-800" />
            <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 text-white text-[9px] font-black flex items-center justify-center shadow">+</span>
          </div>
          <span className="text-[11px] font-bold text-zinc-900 mt-1.5 leading-tight">Team</span>
        </button>

        {/* Withdrawal voucher */}
        <button
          onClick={onOpenWithdraw}
          className="bg-white rounded-2xl p-2.5 shadow-md flex flex-col items-center justify-between text-center hover:scale-105 active:scale-95 transition-all min-h-[90px] cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-zinc-800 to-black border border-emerald-500/40 flex items-center justify-center shadow">
            <FileText className="w-4 h-4 text-emerald-300" />
          </div>
          <span className="text-[10px] font-bold text-zinc-900 mt-1.5 leading-tight">Withdrawal voucher</span>
        </button>

        {/* Free cash */}
        <button
          onClick={onOpenLuckyDraw}
          className="bg-white rounded-2xl p-2.5 shadow-md flex flex-col items-center justify-between text-center hover:scale-105 active:scale-95 transition-all min-h-[90px] relative cursor-pointer"
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow">
            <Gift className="w-5 h-5 text-white fill-emerald-200" />
            <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.2 rounded-full bg-emerald-700 text-white text-[9px] font-black shadow-md">
              {availableSpins}
            </span>
          </div>
          <span className="text-[11px] font-bold text-zinc-900 mt-1.5 leading-tight">Free cash</span>
        </button>
      </div>

      {/* SPECIAL PRIZE - CLICK HERE TO ENTER THE LOTTERY TOUR Banner */}
      <div 
        onClick={onOpenLuckyDraw}
        className="rounded-3xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-700 border-2 border-slate-900 p-4 shadow-xl cursor-pointer hover:shadow-2xl transition-all relative overflow-hidden group text-white"
      >
        <div className="flex items-center justify-between relative z-10">
          <div className="space-y-2 max-w-[200px]">
            <div className="text-[11px] font-black tracking-widest text-emerald-100 uppercase flex items-center gap-1.5">
              <Logo24Money size="xs" showText={false} variant="dark" />
              <span>SPECIAL PRIZE</span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-white leading-tight uppercase tracking-tight">
              CLICK HERE TO ENTER THE LOTTERY TOUR
            </h3>
            <div className="pt-1">
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-950 text-white font-black text-xs uppercase tracking-wider group-hover:bg-slate-800 shadow-md">
                <span>GO TO VIEW</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Lucky Wheel & Box Graphic element */}
          <div className="relative w-28 h-28 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full border-4 border-slate-950 bg-white flex items-center justify-center text-slate-950 font-black text-[10px] shadow-xl group-hover:rotate-45 transition-transform duration-500">
              <div className="text-center font-mono">
                <div className="text-emerald-600 font-black">5000</div>
                <div className="text-[8px] font-bold text-slate-800">1000</div>
                <div className="text-amber-600 font-bold">3000</div>
              </div>
            </div>
            <span className="absolute -bottom-1 -right-1 text-2xl drop-shadow-md">🎁</span>
          </div>
        </div>
      </div>

      {/* Real-Time Daily Sync & Expenses Visualizer - Green and White Karate */}
      <div className="rounded-3xl bg-white border border-slate-200 p-4 shadow-md">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-600" />
            <h3 className="text-sm font-bold text-slate-900">Real-Time Daily Sync & Expenses</h3>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>2s Live AI Auto</span>
          </div>
        </div>

        <div className="h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.7}/>
                  <stop offset="95%" stopColor="#059669" stopOpacity={0.05}/>
                </linearGradient>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d97706" stopOpacity={0.7}/>
                  <stop offset="95%" stopColor="#d97706" stopOpacity={0.05}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="time" stroke="#94a3b8" tick={{ fill: '#475569', fontSize: 10 }} />
              <YAxis stroke="#94a3b8" tick={{ fill: '#475569', fontSize: 10 }} tickFormatter={(v) => `${v/1000}k`} />
              <Tooltip
                contentStyle={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1', borderRadius: '12px', color: '#0f172a', fontSize: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                formatter={(value: any) => [`UGX ${Number(value).toLocaleString()}`, '']}
              />
              <Area type="monotone" dataKey="profit" name="Generated Profit" stroke="#059669" strokeWidth={2} fillOpacity={1} fill="url(#colorProfit)" />
              <Area type="monotone" dataKey="expense" name="Sync Upkeep" stroke="#d97706" strokeWidth={1.5} fillOpacity={1} fill="url(#colorExpense)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 256-Bit Cryptographic Telemetry Log - Karate White Card */}
      <div className="rounded-3xl bg-white border border-slate-200 p-3.5 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Shield className="w-3.5 h-3.5 text-emerald-600" />
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">256-Bit Cryptographic Telemetry Log</h4>
          </div>
          <span className="text-[10px] text-emerald-700 font-mono font-bold">Sync: 1s Auto</span>
        </div>
        <div className="space-y-1.5 font-mono text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-2xl border border-slate-200">
          {telemetryLogs.map((log, index) => (
            <div key={index} className="flex items-center justify-between text-xs overflow-hidden text-ellipsis whitespace-nowrap">
              <span className="text-emerald-700 font-bold">[NODE #{log.node}] {log.type}</span>
              <span className="text-slate-400 text-[10px] truncate max-w-[200px]">Hash: {log.hash}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Creative Assembly Team & Total War Precision Workshop Operations Center - Green and White Karate */}
      <div className="rounded-3xl bg-white border-2 border-slate-200 p-4 shadow-md space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-extrabold text-xs shadow-sm">
              CA
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                <span>Creative Assembly Team & Total War</span>
                <span className="text-xs">⚙️🏭</span>
              </h3>
              <p className="text-[10px] text-slate-500">Precision Machine Precision Workshop • Operations & Crew</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span>24/7 Precision Sync</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-slate-200 group">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80" 
              alt="Assembly Division Crew"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-1.5">
              <span className="text-[9px] font-bold text-white">Assembly Crew</span>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-slate-200 group">
            <img 
              src="https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=600&q=80" 
              alt="Precision Machine Precision Workshop"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-1.5">
              <span className="text-[9px] font-bold text-white">Precision Workshop</span>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-slate-200 group">
            <img 
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80" 
              alt="Precision Calibration & Maintenance Technician"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-1.5">
              <span className="text-[9px] font-bold text-white">Technical Calibration</span>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-slate-200 group">
            <img 
              src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80" 
              alt="AI Machine Hub"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-1.5">
              <span className="text-[9px] font-bold text-white">AI Machine Hub</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-1.5 text-center text-xs font-mono">
          <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-[8px] text-slate-500 block uppercase font-sans font-bold">Assembly Line</span>
            <span className="text-slate-900 font-bold text-[10px]">100% Active</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-[8px] text-slate-500 block uppercase font-sans font-bold">Precision Press</span>
            <span className="text-emerald-700 font-bold text-[10px]">Calibrated</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-[8px] text-slate-500 block uppercase font-sans font-bold">Tech Crew</span>
            <span className="text-emerald-700 font-bold text-[10px]">Active</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-[8px] text-slate-500 block uppercase font-sans font-bold">Dojo Center</span>
            <span className="text-slate-900 font-bold text-[10px]">24/7 Live</span>
          </div>
        </div>
      </div>

      {/* Home Job Machines Company AI Auto Workstation Hub - Green and White Karate */}
      <div className="rounded-3xl bg-white border-2 border-emerald-600/40 p-4 shadow-lg space-y-3.5 relative overflow-hidden">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-sm">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                <span>Home Job Machines Company AI Auto</span>
                <span className="text-xs">🤖💼</span>
              </h3>
              <p className="text-[10px] text-slate-500 font-mono">Multi-Screen Autonomous Remote Work Desk Node</p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-mono font-bold text-emerald-700 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping"></span>
            <span>1s AI Auto</span>
          </span>
        </div>

        {/* Multi-Screen Desk Robot Artwork Showcase */}
        <div className="relative aspect-[16/8] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-inner">
          <img 
            src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=80" 
            alt="AI Robot Seated at Multi-Screen Workstation Desk"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-between p-3">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 rounded-md bg-black/80 border border-white/20 text-[10px] font-mono text-white flex items-center gap-1">
                <Monitor className="w-3 h-3 text-cyan-400" />
                <span>Multi-Screen Algorithmic Command</span>
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-950/80 border border-emerald-400/50 text-[10px] font-mono text-emerald-300">
                Jobs Completed: {completedJobsCount.toLocaleString()}
              </span>
            </div>

            <div className="bg-slate-900/90 backdrop-blur-md rounded-xl p-2.5 border border-slate-700 space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1.5 text-white font-bold truncate">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="truncate">{HOME_JOBS[activeJobIndex].title}</span>
                </div>
                <span className="text-emerald-300 font-mono font-bold whitespace-nowrap">{HOME_JOBS[activeJobIndex].reward}</span>
              </div>
              {/* Animated 1-Second Progress Bar */}
              <div className="w-full h-1.5 rounded-full bg-slate-700 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-300 transition-all duration-300 rounded-full"
                  style={{ width: `${jobProgress}%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between text-[9px] font-mono text-slate-300">
                <span>{HOME_JOBS[activeJobIndex].speed}</span>
                <span className="text-emerald-400 font-bold">{jobProgress}% AI Compounding</span>
              </div>
            </div>
          </div>
        </div>

        {/* Remote Work AI Job Selector Matrix */}
        <div className="space-y-1.5">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
            <span>Autonomous AI Job Pipeline</span>
            <span className="text-emerald-700 font-mono font-bold">Live Yield: {formatUGX(jobYieldUGX)}</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {HOME_JOBS.slice(0, 4).map((job, jIdx) => (
              <button
                key={jIdx}
                onClick={() => setActiveJobIndex(jIdx)}
                className={`p-2 rounded-xl text-left border transition-all cursor-pointer ${
                  activeJobIndex === jIdx
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-950 shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="text-[10px] font-bold truncate flex items-center gap-1">
                  {activeJobIndex === jIdx ? <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-400 flex-shrink-0"></div>}
                  <span className="truncate">{job.title}</span>
                </div>
                <div className="text-[9px] font-mono text-emerald-700 font-bold mt-0.5">{job.reward}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Action Button Duo for Home Job Machine */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => {
              setJobProgress(99);
              setCompletedJobsCount(c => c + 1);
              setJobYieldUGX(y => y + 1200);
            }}
            className="py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-900 font-black text-xs tracking-wider transition-all flex items-center justify-center gap-1.5 active:scale-95 shadow-sm cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            <span>INSTANT AI TICK</span>
          </button>

          {(() => {
            const homeJobMachine = machines.find(m => m.id === 'ca-8') || machines[machines.length - 1];
            return (
              <button
                onClick={() => onSelectMachine(homeJobMachine)}
                className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-black text-xs tracking-wider shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>BUY HOME JOB AI</span>
              </button>
            );
          })()}
        </div>
      </div>

      {/* Creative Assembly AI Machine Center — iPhone 17 Pro Machine 📡🔔 Flagship Spotlight */}
      {(() => {
        const iphoneMachine = machines.find(m => m.id === 'ca-7') || machines[machines.length - 1];
        if (!iphoneMachine) return null;
        return (
          <div className="rounded-3xl bg-white border-2 border-emerald-600/50 p-4 shadow-xl space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xl">📡</span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base font-black text-slate-900">{iphoneMachine.name}</h3>
                    <span className="text-sm animate-bounce">🔔</span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-mono">Creative Assembly AI Machine Center Flagship</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full text-[10px] font-bold text-emerald-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span>📡 Satellite Sync Live</span>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden aspect-[16/7] border border-slate-200">
              <img 
                src={iphoneMachine.image} 
                alt="iPhone 17 Pro Machine" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex items-end p-3">
                <div className="flex items-center justify-between w-full">
                  <span className="px-2 py-0.5 rounded-md bg-slate-950/80 text-emerald-300 font-mono text-[10px] border border-white/20">
                    🔔 Instant Auto Payouts • 1s AI Compounding
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-600/90 text-white font-bold text-[10px]">
                    10 Days / 1.2M+ UGX
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
                <div className="text-[9px] text-slate-500 uppercase font-semibold">Daily Profit</div>
                <div className="text-xs font-black text-slate-900">{formatUGX(iphoneMachine.dailyProfit)}</div>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
                <div className="text-[9px] text-slate-500 uppercase font-semibold">Period</div>
                <div className="text-xs font-black text-slate-900">{iphoneMachine.periodDays} days</div>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
                <div className="text-[9px] text-slate-500 uppercase font-semibold">Total Yield</div>
                <div className="text-xs font-black text-emerald-700">{formatUGX(iphoneMachine.totalProfit)}</div>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
                <div className="text-[9px] text-slate-500 uppercase font-semibold">Price</div>
                <div className="text-xs font-black text-emerald-600">{formatUGX(iphoneMachine.price)}</div>
              </div>
            </div>

            <button
              onClick={() => onSelectMachine(iphoneMachine)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-700 to-slate-900 hover:from-emerald-700 hover:to-black active:scale-[0.98] text-white font-black text-xs tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>📡 ACTIVATE IPHONE 17 PRO MACHINE 🔔</span>
              <span className="text-[10px] opacity-90 font-mono">({formatUGX(iphoneMachine.price)})</span>
            </button>
          </div>
        );
      })()}

      {/* Featured AI Machines with 1s Auto Changing Skin Engine */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">Automated Income Machines</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black border border-emerald-200 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-600 animate-spin" style={{ animationDuration: '3s' }} />
              <span>Skin: {currentSkin.name}</span>
            </span>
            <button 
              onClick={onNavigateToInvest}
              className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center cursor-pointer"
            >
              View All ({machines.length}) <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {machines.slice(0, 2).map((machine) => (
          <div 
            key={machine.id}
            className="rounded-3xl bg-white border border-slate-200 p-4 shadow-md flex flex-col justify-between space-y-3 transition-all"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-base font-black text-slate-900">{machine.name}</span>
                <span className="px-2 py-0.5 text-[10px] font-extrabold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {machine.tag}
                </span>
                {machine.purchasedCount > 0 ? (
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    1s Auto Active
                  </span>
                ) : (
                  <span className="px-2 py-0.5 text-[9px] font-mono text-slate-500 bg-slate-50 rounded-full border border-slate-200">
                    Load: {computeLoad}% • 4.8 GHz
                  </span>
                )}
              </div>
              <span className="text-xs text-slate-500 font-mono font-bold">{machine.purchasedCount}/{machine.maxLimit}</span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
                <div className="text-[10px] text-slate-500 uppercase font-semibold">Daily Profit</div>
                <div className="text-xs font-black text-slate-900">{formatUGX(machine.dailyProfit)}</div>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
                <div className="text-[10px] text-slate-500 uppercase font-semibold">Period</div>
                <div className="text-xs font-black text-slate-900">{machine.periodDays} days</div>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
                <div className="text-[10px] text-slate-500 uppercase font-semibold">Total Profit</div>
                <div className="text-xs font-black text-emerald-700">{formatUGX(machine.totalProfit)}</div>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
                <div className="text-[10px] text-slate-500 uppercase font-semibold">Price</div>
                <div className="text-xs font-black text-emerald-600">{formatUGX(machine.price)}</div>
              </div>
            </div>

            <button
              onClick={() => onSelectMachine(machine)}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-black text-xs tracking-wider shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>BUY ({formatUGX(machine.price)})</span>
              <span className="text-[10px] opacity-75 font-mono">• 1s AI Auto</span>
            </button>
          </div>
        ))}
      </div>

      {/* Live Proof Recent Winners & AI Auto 30-Second Changing Records */}
      <div className="rounded-3xl bg-white border-2 border-emerald-600/30 p-4 shadow-lg space-y-3.5 relative overflow-hidden">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-sm">
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                <span>Live Proof Recent Winners</span>
                <span className="text-xs">🏆✨</span>
              </h3>
              <p className="text-[10px] text-slate-500 font-mono">
                AI Auto: New records and amounts update every 30 seconds
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-[10px] font-mono font-black text-emerald-800 flex items-center gap-1.5 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>{countdownSeconds}s remaining</span>
          </span>
        </div>

        {/* Daily Stats Grid with Changing Numbers */}
        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-center gap-1 text-[10px] text-slate-500 uppercase font-semibold">
              <TrendingUp className="w-3 h-3 text-emerald-600" />
              <span>Today Total Payouts</span>
            </div>
            <div className="text-sm font-black text-slate-900 font-mono mt-0.5">
              {formatUGX(totalPayoutToday)}
            </div>
            <div className="text-[9px] text-emerald-700 font-mono font-bold">
              ↑ AI Auto ({countdownSeconds}s)
            </div>
          </div>

          <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-center gap-1 text-[10px] text-slate-500 uppercase font-semibold">
              <Users className="w-3 h-3 text-emerald-600" />
              <span>Active Winners Today</span>
            </div>
            <div className="text-sm font-black text-slate-900 font-mono mt-0.5">
              {activeWinnersCount.toLocaleString()} Members
            </div>
            <div className="text-[9px] text-emerald-700 font-mono font-bold">100% Instant Delivery</div>
          </div>
        </div>

        {/* Live Automatic Changing Winners Records Feed */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider px-1">
            <span>Real-Time Payout Records</span>
            <span className="text-emerald-700 font-mono font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-600 animate-spin" style={{ animationDuration: '3s' }} />
              <span>AI Auto: {countdownSeconds}s remaining</span>
            </span>
          </div>

          <div className="space-y-1.5">
            {liveWinnersList.map((winner, wIdx) => (
              <div 
                key={winner.id}
                className={`p-2.5 rounded-2xl border transition-all duration-500 flex items-center justify-between ${
                  wIdx === 0
                    ? 'bg-emerald-50/70 border-emerald-300 shadow-sm scale-[1.01]'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold ${
                    wIdx === 0 ? 'bg-emerald-600 text-white font-black' : 'bg-slate-200 text-slate-800'
                  }`}>
                    {wIdx + 1}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900 font-mono">{winner.phone}</span>
                      <span className="text-[9px] px-1.5 py-0.2 rounded bg-white text-emerald-700 border border-emerald-200 truncate max-w-[110px] font-bold">
                        {winner.machine}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[9px] text-emerald-700 font-mono mt-0.5 font-semibold">
                      <CheckCircle className="w-2.5 h-2.5" />
                      <span>{winner.status}</span>
                      <span className="text-slate-400">• {winner.time}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <div className="text-xs font-black text-emerald-600 font-mono">
                    +{formatUGX(winner.amount)}
                  </div>
                  <div className="text-[8px] text-slate-400 font-mono">Instant Auto</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action button */}
        <button
          onClick={onOpenLuckyDraw}
          className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-black active:scale-[0.98] text-white font-black text-xs tracking-wider shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Gift className="w-4 h-4 text-emerald-400" />
          <span>JOIN LIVE LUCKY DRAW & WINNERS POOL</span>
        </button>
      </div>
    </div>
  );
};

