import { AIMachine, UserProfile, TeamBonusTask, RankingUser, LuckyWinner, WithdrawalLiveTicker, Transaction } from '../types';

export const INITIAL_MACHINES: AIMachine[] = [
  {
    id: 'ca-1',
    name: 'CA 1',
    tag: 'Popular Entry',
    level: 1,
    price: 25000,
    dailyProfit: 50000,
    periodDays: 2,
    totalProfit: 100000,
    purchasedCount: 0,
    maxLimit: 10,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    description: 'High-speed algorithmic unit optimized for rapid return and entry-level 24/7 computation.'
  },
  {
    id: 'ca-2',
    name: 'CA 2',
    tag: 'High Yield',
    level: 2,
    price: 45000,
    dailyProfit: 70000,
    periodDays: 3,
    totalProfit: 210000,
    purchasedCount: 0,
    maxLimit: 10,
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=600&q=80',
    description: 'Dual-core neural engine generating stable daily compounding yield across 3 full cycles.'
  },
  {
    id: 'ca-3',
    name: 'CA 3',
    tag: 'Pro Node',
    level: 3,
    price: 68000,
    dailyProfit: 75500,
    periodDays: 4,
    totalProfit: 302000,
    purchasedCount: 0,
    maxLimit: 10,
    image: 'https://images.unsplash.com/photo-1642104704074-907c0698cbd9?auto=format&fit=crop&w=600&q=80',
    description: 'Professional computing cluster with enhanced network priority and automated income routing.'
  },
  {
    id: 'ca-4',
    name: 'CA 4',
    tag: 'Master Rig',
    level: 4,
    price: 108000,
    dailyProfit: 130000,
    periodDays: 5,
    totalProfit: 650000,
    purchasedCount: 0,
    maxLimit: 10,
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80',
    description: 'Master enterprise rig with multi-threaded node execution and sustained output capacity.'
  },
  {
    id: 'ca-5',
    name: 'CA 5',
    tag: 'VIP Server',
    level: 5,
    price: 158000,
    dailyProfit: 117500,
    periodDays: 6,
    totalProfit: 705000,
    purchasedCount: 0,
    maxLimit: 10,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80',
    description: 'VIP dedicated cloud server infrastructure with zero-latency synchronization.'
  },
  {
    id: 'ca-6',
    name: 'CA 6',
    tag: 'CA 6Ai Machines',
    level: 6,
    price: 228000,
    dailyProfit: 100625,
    periodDays: 8,
    totalProfit: 805000,
    purchasedCount: 0,
    maxLimit: 10,
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    description: 'CA 6Ai Machines high-intelligence robotic node with neural holographic tablet interface, 8-day period and UGX 100,625 daily profit.'
  },
  {
    id: 'ca-7',
    name: 'iPhone 17 Pro Machine 📡🔔',
    tag: 'iPhone 17 Pro Flagship',
    level: 7,
    price: 308000,
    dailyProfit: 120800,
    periodDays: 10,
    totalProfit: 1208000,
    purchasedCount: 0,
    maxLimit: 10,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
    description: 'Flagship Creative Assembly AI Machine Center flagship node with Satellite link (📡) & Live Alert System (🔔), 10-day compounding cycle and 1.2M+ total profit.'
  },
  {
    id: 'ca-8',
    name: 'Home Job AI Auto Machine 🤖💼',
    tag: 'Home Job AI Auto',
    level: 8,
    price: 420000,
    dailyProfit: 185000,
    periodDays: 12,
    totalProfit: 2220000,
    purchasedCount: 0,
    maxLimit: 10,
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    description: 'Company AI Auto home job workstation with multi-screen autonomous algorithmic worker, real-time remote data processing, 12-day compounding cycle and 2.22M+ total profit.'
  },
  {
    id: 'vip-1',
    name: 'VIP 1 Plan 💵💷',
    tag: 'VIP1 Buy 1 Get 1 Free',
    level: 9,
    price: 550000,
    dailyProfit: 240000,
    periodDays: 15,
    totalProfit: 3600000,
    purchasedCount: 0,
    maxLimit: 20,
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80',
    description: 'VIP1 high-frequency yield plan. Purchase Bonus: Buy 1 plan, get 1 free. Can be purchased repeatedly for multiple compounding earnings.'
  },
  {
    id: 'vip-2',
    name: 'VIP 2 Plan 💳💴',
    tag: 'VIP2 Buy 1 Get 1 Free',
    level: 10,
    price: 850000,
    dailyProfit: 380000,
    periodDays: 20,
    totalProfit: 7600000,
    purchasedCount: 0,
    maxLimit: 20,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    description: 'VIP2 apex multi-threaded computing node. Purchase Bonus: Buy 1 plan, get 1 free. Repeatable purchase with boosted 24/7 instant cash routing.'
  }
];

export const INITIAL_USER: UserProfile = {
  name: 'Private Account Holder',
  phone: '+256754169621',
  countryCode: 'UG',
  dialCode: '+256',
  id: '46473',
  invitationCode: '24money',
  withdrawalBalance: 0,
  rechargeBalance: 0,
  totalProfit: 0,
  todayProfit: 0,
  loginPassword: 'password123',
  withdrawalPassword: '123456',
  failedPasswordAttempts: 0,
  createdDate: new Date().toISOString(),
  payoutAccount: {
    method: 'MTN',
    accountNumber: '+256754169621',
    holderName: 'ISMALUGEMWA'
  }
};

export const DEPOSIT_PRESETS = [
  { amount: 25000, bonus: 0 },
  { amount: 45000, bonus: 0 },
  { amount: 68000, bonus: 0 },
  { amount: 108000, bonus: 11000 },
  { amount: 228000, bonus: 22000 },
  { amount: 308000, bonus: 53000 },
  { amount: 798000, bonus: 84000 },
  { amount: 1000000, bonus: 220000 },
  { amount: 3000000, bonus: 660000 },
  { amount: 5000000, bonus: 1900000 }
];

export const TEAM_BONUS_TASKS: TeamBonusTask[] = [
  { id: 'tb-1', threshold: 100000, reward: 1000, currentProgress: 0, status: 'in_progress' },
  { id: 'tb-2', threshold: 200000, reward: 2000, currentProgress: 0, status: 'in_progress' },
  { id: 'tb-3', threshold: 500000, reward: 5000, currentProgress: 0, status: 'in_progress' },
  { id: 'tb-4', threshold: 2000000, reward: 40000, currentProgress: 0, status: 'in_progress' },
  { id: 'tb-5', threshold: 5000000, reward: 100000, currentProgress: 0, status: 'in_progress' },
  { id: 'tb-6', threshold: 10000000, reward: 200000, currentProgress: 0, status: 'in_progress' },
  { id: 'tb-7', threshold: 20000000, reward: 400000, currentProgress: 0, status: 'in_progress' }
];

export const RANKINGS_DATA: RankingUser[] = [
  { rank: 1, maskedPhone: '077****092', peopleCount: 753, reward: '500,000 UGX' },
  { rank: 2, maskedPhone: '074****402', peopleCount: 440, reward: '300,000 UGX' },
  { rank: 3, maskedPhone: '074****266', peopleCount: 288, reward: '200,000 UGX' },
  { rank: 4, maskedPhone: '078****434', peopleCount: 234, reward: '100,000 UGX' },
  { rank: 5, maskedPhone: '702****861', peopleCount: 119, reward: '100,000 UGX' },
  { rank: 6, maskedPhone: '076****694', peopleCount: 107, reward: '50,000 UGX' },
  { rank: 7, maskedPhone: '256****181', peopleCount: 99, reward: '50,000 UGX' },
  { rank: 8, maskedPhone: '075****889', peopleCount: 82, reward: '50,000 UGX' },
  { rank: 9, maskedPhone: '756****299', peopleCount: 78, reward: '50,000 UGX' },
  { rank: 10, maskedPhone: '256****915', peopleCount: 72, reward: '50,000 UGX' }
];

export const LUCKY_WINNERS: LuckyWinner[] = [
  { id: 'w-1', maskedPhone: '77******95', amount: 'UGX 1-999', time: 'Just now' },
  { id: 'w-2', maskedPhone: '77******10', amount: 'UGX 1-999', time: '1m ago' },
  { id: 'w-3', maskedPhone: '07******25', amount: 'UGX 1-999', time: '2m ago' },
  { id: 'w-4', maskedPhone: '78******72', amount: 'UGX 1-999', time: '4m ago' },
  { id: 'w-5', maskedPhone: '78******72', amount: 'UGX 1-999', time: '5m ago' },
  { id: 'w-6', maskedPhone: '76******87', amount: 'UGX 1-999', time: '7m ago' },
  { id: 'w-7', maskedPhone: '78******72', amount: 'UGX 1-999', time: '9m ago' },
  { id: 'w-8', maskedPhone: '70******86', amount: 'UGX 1-999', time: '12m ago' },
  { id: 'w-9', maskedPhone: '76******50', amount: 'UGX 1-999', time: '15m ago' },
  { id: 'w-10', maskedPhone: '70******97', amount: 'UGX 1-999', time: '18m ago' },
  { id: 'w-11', maskedPhone: '77******95', amount: 'UGX 1-999', time: '21m ago' },
  { id: 'w-12', maskedPhone: '77******10', amount: 'UGX 1-999', time: '24m ago' },
  { id: 'w-13', maskedPhone: '07******25', amount: 'UGX 1-999', time: '27m ago' },
  { id: 'w-14', maskedPhone: '78******72', amount: 'UGX 1-999', time: '30m ago' },
  { id: 'w-15', maskedPhone: '78******72', amount: 'UGX 1-999', time: '33m ago' },
  { id: 'w-16', maskedPhone: '76******87', amount: 'UGX 1-999', time: '36m ago' },
  { id: 'w-17', maskedPhone: '78******72', amount: 'UGX 1-999', time: '39m ago' },
  { id: 'w-18', maskedPhone: '70******86', amount: 'UGX 1-999', time: '42m ago' },
  { id: 'w-19', maskedPhone: '76******50', amount: 'UGX 1-999', time: '45m ago' },
  { id: 'w-20', maskedPhone: '70******97', amount: 'UGX 1-999', time: '48m ago' }
];

export const WITHDRAWAL_STREAM_TICKER: WithdrawalLiveTicker[] = [
  { id: 'wt-1', maskedPhone: '077****005', amount: 6232 },
  { id: 'wt-2', maskedPhone: '077****005', amount: 7591 },
  { id: 'wt-3', maskedPhone: '077****005', amount: 14254 },
  { id: 'wt-4', maskedPhone: '77****532', amount: 6872 },
  { id: 'wt-5', maskedPhone: '77****532', amount: 4503 },
  { id: 'wt-6', maskedPhone: '77****532', amount: 9272 },
  { id: 'wt-7', maskedPhone: '70****746', amount: 5177 },
  { id: 'wt-8', maskedPhone: '70****746', amount: 1579 },
  { id: 'wt-9', maskedPhone: '70****746', amount: 11344 },
  { id: 'wt-10', maskedPhone: '78****919', amount: 15574 },
  { id: 'wt-11', maskedPhone: '78****919', amount: 16611 },
  { id: 'wt-12', maskedPhone: '79****454', amount: 2508 },
  { id: 'wt-13', maskedPhone: '78****919', amount: 9198 },
  { id: 'wt-14', maskedPhone: '074****967', amount: 4921 },
  { id: 'wt-15', maskedPhone: '79****454', amount: 3410 },
  { id: 'wt-16', maskedPhone: '75****038', amount: 14062 },
  { id: 'wt-17', maskedPhone: '77****400', amount: 5461 },
  { id: 'wt-18', maskedPhone: '75****038', amount: 16748 },
  { id: 'wt-19', maskedPhone: '074****967', amount: 6457 },
  { id: 'wt-20', maskedPhone: '75****038', amount: 2325 },
  { id: 'wt-21', maskedPhone: '074****967', amount: 14936 },
  { id: 'wt-22', maskedPhone: '77****400', amount: 12273 },
  { id: 'wt-23', maskedPhone: '76****992', amount: 15531 },
  { id: 'wt-24', maskedPhone: '76****992', amount: 17691 },
  { id: 'wt-25', maskedPhone: '77****400', amount: 8547 },
  { id: 'wt-26', maskedPhone: '76****992', amount: 14282 },
  { id: 'wt-27', maskedPhone: '75****427', amount: 9907 },
  { id: 'wt-28', maskedPhone: '75****427', amount: 5811 },
  { id: 'wt-29', maskedPhone: '75****427', amount: 17450 },
  { id: 'wt-30', maskedPhone: '77****147', amount: 15025 }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [];
