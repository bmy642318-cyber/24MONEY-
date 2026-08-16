import React, { useState, useEffect } from 'react';
import { 
  Home, Layers, Share2, Users, User, Bell, Shield, 
  ArrowDownLeft, ArrowUpRight, Sparkles 
} from 'lucide-react';
import { AIMachine, UserProfile, Transaction } from './types';
import { 
  INITIAL_MACHINES, INITIAL_USER, INITIAL_TRANSACTIONS 
} from './data/mockData';
import { generateTelemetryHash, formatUGX } from './utils/crypto';
import { 
  getActiveAccount, 
  setActiveAccountPhone, 
  syncPrivateAccountData, 
  StoredPrivateAccount,
  getStoredAccounts
} from './utils/accountStorage';

// Sub-components
import { Header } from './components/Header';
import { HomeTab } from './components/HomeTab';
import { InvestmentsTab } from './components/InvestmentsTab';
import { InviteTab } from './components/InviteTab';
import { TeamTab } from './components/TeamTab';
import { ProfileTab } from './components/ProfileTab';

// Modals
import { NoticeModal } from './components/NoticeModal';
import { AuthModal } from './components/AuthModal';
import { DepositModal } from './components/DepositModal';
import { WithdrawModal } from './components/WithdrawModal';
import { LinkAccountModal } from './components/LinkAccountModal';
import { LuckyDrawModal } from './components/LuckyDrawModal';
import { RankingsModal } from './components/RankingsModal';
import { HistoryModal } from './components/HistoryModal';
import { GeminiAdvisorModal } from './components/GeminiAdvisorModal';

export default function App() {
  // App navigation state
  const [activeTab, setActiveTab] = useState<'home' | 'invest' | 'invite' | 'team' | 'profile'>('home');
  
  // 1-second live AI Auto system background cycle (Green, White, Red, Blue/Brew, and Black Karate backgrounds)
  const [bgCycleIndex, setBgCycleIndex] = useState(0);
  const KARATE_BG_CLASSES = [
    { name: 'Karate Emerald Master (Green)', class: 'karate-bg-green', accent: 'border-emerald-500/40', tag: 'bg-emerald-600 text-white' },
    { name: 'Karate White Dojo Belt (White)', class: 'karate-bg-white', accent: 'border-slate-300', tag: 'bg-slate-800 text-white' },
    { name: 'Karate Red Belt Champion (Red)', class: 'karate-bg-red', accent: 'border-red-500/40', tag: 'bg-red-600 text-white' },
    { name: 'Karate Blue Wave Belt (Brew/Blue)', class: 'karate-bg-blue', accent: 'border-blue-500/40', tag: 'bg-blue-600 text-white' },
    { name: 'Karate Black Belt Grandmaster (Black)', class: 'karate-bg-black', accent: 'border-slate-700', tag: 'bg-slate-900 text-emerald-400' },
  ];
  const currentBg = KARATE_BG_CLASSES[bgCycleIndex % KARATE_BG_CLASSES.length];

  // User state initialized from persistent private account storage
  const [user, setUser] = useState<UserProfile>(() => {
    const active = getActiveAccount();
    if (active && active.user) return active.user;
    return INITIAL_USER;
  });
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [machines, setMachines] = useState<AIMachine[]>(() => {
    const active = getActiveAccount();
    if (active && active.machines && active.machines.length > 0) return active.machines;
    return INITIAL_MACHINES;
  });
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const active = getActiveAccount();
    if (active && active.transactions) return active.transactions;
    return INITIAL_TRANSACTIONS;
  });

  // Sync back to persistent storage whenever state changes
  useEffect(() => {
    if (user && user.phone) {
      syncPrivateAccountData(user.phone, user, machines, transactions);
    }
  }, [user, machines, transactions]);

  // Modals state
  const [showNotice, setShowNotice] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showDeposit, setShowDeposit] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [showLinkAccount, setShowLinkAccount] = useState(false);
  const [showLuckyDraw, setShowLuckyDraw] = useState(false);
  const [availableSpins, setAvailableSpins] = useState(0);
  const [showRankings, setShowRankings] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [historyType, setHistoryType] = useState<'profit' | 'deposit' | 'withdrawal'>('profit');
  const [showAdvisor, setShowAdvisor] = useState(false);

  // Auto-prompt initial notice on mount
  useEffect(() => {
    const hasSeenNotice = sessionStorage.getItem('ca_seen_notice');
    if (!hasSeenNotice) {
      setShowNotice(true);
      sessionStorage.setItem('ca_seen_notice', 'true');
    }
  }, []);

  // 24/7 Automated Income Generation & 1-second live AI Auto system background cycle (Green, White, Red Karate backgrounds)
  useEffect(() => {
    const systemTimer = setInterval(() => {
      // 1-second dynamic AI background rotation across all system tabs
      setBgCycleIndex(prev => (prev + 1) % KARATE_BG_CLASSES.length);

      // Calculate total daily income rate strictly from active paid/purchased machines
      const activePurchasedCount = machines.reduce((acc, m) => acc + (m.purchasedCount || 0), 0);
      const activeDailyRate = machines.reduce((acc, m) => acc + ((m.purchasedCount || 0) * m.dailyProfit), 0);

      // Only start automatic compounding if user has paid for and activated at least one machine
      if (activePurchasedCount > 0 && activeDailyRate > 0) {
        // 1-second incremental tick calculated from 24h daily yield
        const incremental = Math.max(1, Math.round(activeDailyRate / (24 * 3600)));
        setUser(prev => ({
          ...prev,
          withdrawalBalance: prev.withdrawalBalance + incremental,
          totalProfit: prev.totalProfit + incremental,
          todayProfit: prev.todayProfit + incremental
        }));
      }
    }, 1000);
    return () => clearInterval(systemTimer);
  }, [machines]);

  // Handlers
  const handleLoginSuccess = (account: StoredPrivateAccount, isNewRegistration?: boolean) => {
    setUser(account.user);
    if (account.machines && account.machines.length > 0) {
      setMachines(account.machines);
    }
    if (account.transactions) {
      setTransactions(account.transactions);
    }
    setIsLoggedIn(true);
    setActiveAccountPhone(account.user.phone);

    // If new registration with 00 balance, immediately prompt deposit as requested:
    // "new account 00 balance after create your account you deposed now immediately"
    if (isNewRegistration) {
      setTimeout(() => {
        setShowDeposit(true);
      }, 400);
    }
  };

  const handleDepositSuccess = (amount: number, channel: string, account: string) => {
    const newTx: Transaction = {
      id: 'tx-' + Date.now(),
      type: 'deposit',
      amount,
      channel,
      account,
      status: 'completed',
      timestamp: new Date().toLocaleTimeString([], { hour12: false }),
      hash: generateTelemetryHash('0xDEP_')
    };

    setUser(prev => ({
      ...prev,
      withdrawalBalance: prev.withdrawalBalance + amount,
      rechargeBalance: prev.rechargeBalance + amount
    }));
    setTransactions(prev => [newTx, ...prev]);
  };

  const handleWithdrawSuccess = (amount: number, fee: number) => {
    const netReceived = amount - fee;
    const newTx: Transaction = {
      id: 'tx-' + Date.now(),
      type: 'withdrawal',
      amount,
      fee,
      channel: user.payoutAccount.method,
      account: user.payoutAccount.accountNumber,
      status: 'completed',
      timestamp: new Date().toLocaleTimeString([], { hour12: false }),
      hash: generateTelemetryHash('0xWTH_')
    };

    setUser(prev => ({
      ...prev,
      withdrawalBalance: Math.max(0, prev.withdrawalBalance - amount)
    }));
    setTransactions(prev => [newTx, ...prev]);
  };

  const handleBuyMachine = (machine: AIMachine) => {
    if (user.withdrawalBalance < machine.price) {
      // Prompt deposit modal with amount pre-selected
      setShowDeposit(true);
      return;
    }

    setUser(prev => ({
      ...prev,
      withdrawalBalance: prev.withdrawalBalance - machine.price
    }));

    // Award +2 Free Lucky Draw Spins after machine payment & automatically open Lucky Wins
    setAvailableSpins(prev => prev + 2);

    setMachines(prev => prev.map(m => {
      if (m.id === machine.id) {
        return { ...m, purchasedCount: Math.min(m.maxLimit, m.purchasedCount + 1) };
      }
      return m;
    }));

    const newTx: Transaction = {
      id: 'tx-' + Date.now(),
      type: 'profit',
      amount: machine.price,
      channel: machine.name,
      account: 'Node Rig Contract',
      status: 'completed',
      timestamp: new Date().toLocaleTimeString([], { hour12: false }),
      hash: generateTelemetryHash('0xRIG_')
    };
    setTransactions(prev => [newTx, ...prev]);

    // Open Lucky Draw immediately to play lucky wins after machine payment
    setTimeout(() => {
      setShowLuckyDraw(true);
    }, 600);
  };

  const handleInviteFriendSpinBonus = () => {
    // Grant +1 free lucky spin when inviting one friend
    setAvailableSpins(prev => prev + 1);
  };

  const handleSavePayoutAccount = (payoutAccount: { method: 'MTN' | 'Airtel' | 'USDT_TRC20' | 'USDT_BEP20'; accountNumber: string; holderName: string }) => {
    setUser(prev => ({
      ...prev,
      payoutAccount
    }));
  };

  const handleAddPrizeToBalance = (prizeAmount: number) => {
    setUser(prev => ({
      ...prev,
      withdrawalBalance: prev.withdrawalBalance + prizeAmount,
      totalProfit: prev.totalProfit + prizeAmount
    }));

    const newTx: Transaction = {
      id: 'tx-' + Date.now(),
      type: 'lottery',
      amount: prizeAmount,
      channel: 'Lucky Draw Wheel',
      account: 'Prize Pool',
      status: 'completed',
      timestamp: new Date().toLocaleTimeString([], { hour12: false }),
      hash: generateTelemetryHash('0xPRIZE_')
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  const handleOpenHistory = (type: 'profit' | 'deposit' | 'withdrawal') => {
    setHistoryType(type);
    setShowHistory(true);
  };

  const handleDownloadApp = () => {
    alert("24MONEY Mobile Applet APK is optimized for instant web installation. Bookmark or add to your home screen for seamless 24/7 access!");
  };

  return (
    <div className={`min-h-screen ${currentBg.class} text-slate-800 flex flex-col font-sans selection:bg-emerald-600 selection:text-white relative transition-colors duration-700`}>
      
      {/* Karate Dojo Background Watermark Accent & 1s AI System Background Status Indicator */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.04] flex items-center justify-center overflow-hidden">
        <span className="text-[280px] font-black font-serif select-none text-emerald-950 tracking-widest">空手</span>
      </div>

      {/* 1-Second AI Auto Background Status Chip */}
      <div className="fixed top-1 left-1/2 -translate-x-1/2 z-40 pointer-events-none hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[9px] font-mono text-white border border-white/20 shadow-md">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
        <span>AI Auto 1s Background: {currentBg.name}</span>
      </div>

      {/* Top Application Header */}
      <Header
        balance={user.withdrawalBalance}
        onOpenAdvisor={() => setShowAdvisor(true)}
        onOpenProfile={() => setActiveTab('profile')}
        onOpenAuth={() => setShowAuth(true)}
        isLoggedIn={isLoggedIn}
      />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-md mx-auto px-3.5 pt-3 relative z-10">
        {activeTab === 'home' && (
          <HomeTab
            balance={user.withdrawalBalance}
            machines={machines}
            onOpenDeposit={() => setShowDeposit(true)}
            onOpenWithdraw={() => setShowWithdraw(true)}
            onOpenAdvisor={() => setShowAdvisor(true)}
            onOpenTeam={() => setActiveTab('team')}
            onOpenLuckyDraw={() => setShowLuckyDraw(true)}
            availableSpins={availableSpins}
            onSelectMachine={handleBuyMachine}
            onNavigateToInvest={() => setActiveTab('invest')}
          />
        )}

        {activeTab === 'invest' && (
          <InvestmentsTab
            machines={machines}
            onBuyMachine={handleBuyMachine}
          />
        )}

        {activeTab === 'invite' && (
          <InviteTab
            invitationCode={user.invitationCode || '24money'}
            onInviteOneFriendBonus={handleInviteFriendSpinBonus}
            onOpenLuckyDraw={() => setShowLuckyDraw(true)}
            onOpenWithdraw={() => setShowWithdraw(true)}
          />
        )}

        {activeTab === 'team' && (
          <TeamTab
            onOpenInvite={() => setActiveTab('invite')}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileTab
            user={user}
            onOpenRankings={() => setShowRankings(true)}
            onOpenLuckyDraw={() => setShowLuckyDraw(true)}
            onOpenDeposit={() => setShowDeposit(true)}
            onOpenWithdraw={() => setShowWithdraw(true)}
            onOpenLinkAccount={() => setShowLinkAccount(true)}
            onOpenProfitHistory={() => handleOpenHistory('profit')}
            onOpenDepositHistory={() => handleOpenHistory('deposit')}
            onOpenWithdrawalHistory={() => handleOpenHistory('withdrawal')}
            onOpenDownloadApp={handleDownloadApp}
            onLogout={() => setShowAuth(true)}
          />
        )}
      </main>

      {/* Bottom 5-Tab Navigation Bar - Green and White Karate Dojo Edition */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t-2 border-slate-900 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="max-w-md mx-auto grid grid-cols-5 py-2 px-1 text-center">
          
          {/* Home */}
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center justify-center gap-1 py-1 transition-all rounded-xl cursor-pointer ${
              activeTab === 'home' ? 'text-emerald-800 font-black scale-105 bg-emerald-50/80' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Home className={`w-5 h-5 ${activeTab === 'home' ? 'text-emerald-600' : ''}`} />
            <span className="text-[10px] font-bold leading-tight">Home</span>
          </button>

          {/* Invest */}
          <button
            onClick={() => setActiveTab('invest')}
            className={`flex flex-col items-center justify-center gap-1 py-1 transition-all rounded-xl cursor-pointer ${
              activeTab === 'invest' ? 'text-emerald-800 font-black scale-105 bg-emerald-50/80' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Layers className={`w-5 h-5 ${activeTab === 'invest' ? 'text-emerald-600' : ''}`} />
            <span className="text-[10px] font-bold leading-tight">Invest</span>
          </button>

          {/* Invite */}
          <button
            onClick={() => setActiveTab('invite')}
            className={`flex flex-col items-center justify-center gap-1 py-1 transition-all rounded-xl cursor-pointer ${
              activeTab === 'invite' ? 'text-emerald-800 font-black scale-105 bg-emerald-50/80' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Share2 className={`w-5 h-5 ${activeTab === 'invite' ? 'text-emerald-600' : ''}`} />
            <span className="text-[10px] font-bold leading-tight">Invite</span>
          </button>

          {/* Team */}
          <button
            onClick={() => setActiveTab('team')}
            className={`flex flex-col items-center justify-center gap-1 py-1 transition-all rounded-xl cursor-pointer ${
              activeTab === 'team' ? 'text-emerald-800 font-black scale-105 bg-emerald-50/80' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Users className={`w-5 h-5 ${activeTab === 'team' ? 'text-emerald-600' : ''}`} />
            <span className="text-[10px] font-bold leading-tight">Team</span>
          </button>

          {/* Profile */}
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center justify-center gap-1 py-1 transition-all rounded-xl cursor-pointer ${
              activeTab === 'profile' ? 'text-emerald-800 font-black scale-105 bg-emerald-50/80' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <User className={`w-5 h-5 ${activeTab === 'profile' ? 'text-emerald-600' : ''}`} />
            <span className="text-[10px] font-bold leading-tight">Profile</span>
          </button>
        </div>
      </nav>

      {/* MODALS */}
      <NoticeModal
        isOpen={showNotice}
        onClose={() => setShowNotice(false)}
      />

      <AuthModal
        isOpen={showAuth}
        onClose={() => setShowAuth(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <DepositModal
        isOpen={showDeposit}
        onClose={() => setShowDeposit(false)}
        currentBalance={user.withdrawalBalance}
        onDepositSuccess={handleDepositSuccess}
      />

      <WithdrawModal
        isOpen={showWithdraw}
        onClose={() => setShowWithdraw(false)}
        user={user}
        onOpenLinkAccount={() => {
          setShowWithdraw(false);
          setShowLinkAccount(true);
        }}
        onWithdrawSuccess={handleWithdrawSuccess}
      />

      <LinkAccountModal
        isOpen={showLinkAccount}
        onClose={() => setShowLinkAccount(false)}
        user={user}
        onSaveAccount={handleSavePayoutAccount}
      />

      <LuckyDrawModal
        isOpen={showLuckyDraw}
        onClose={() => setShowLuckyDraw(false)}
        availableSpins={availableSpins}
        setAvailableSpins={setAvailableSpins}
        onAddPrizeToBalance={handleAddPrizeToBalance}
        onOpenDeposit={() => {
          setShowLuckyDraw(false);
          setShowDeposit(true);
        }}
        onOpenInvite={() => {
          setShowLuckyDraw(false);
          setActiveTab('invite');
        }}
      />

      <RankingsModal
        isOpen={showRankings}
        onClose={() => setShowRankings(false)}
      />

      <HistoryModal
        isOpen={showHistory}
        onClose={() => setShowHistory(false)}
        initialType={historyType}
        transactions={transactions}
      />

      <GeminiAdvisorModal
        isOpen={showAdvisor}
        onClose={() => setShowAdvisor(false)}
        currentBalance={user.withdrawalBalance}
        machines={machines}
        onSelectMachine={handleBuyMachine}
      />
    </div>
  );
}
