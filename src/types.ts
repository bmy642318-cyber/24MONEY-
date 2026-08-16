export interface AIMachine {
  id: string;
  name: string;
  tag: string;
  level: number;
  price: number;
  dailyProfit: number;
  periodDays: number;
  totalProfit: number;
  purchasedCount: number;
  maxLimit: number;
  image: string;
  description: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  countryCode?: string;
  dialCode?: string;
  id: string;
  invitationCode: string;
  withdrawalBalance: number;
  rechargeBalance: number;
  totalProfit: number;
  todayProfit: number;
  loginPassword?: string;
  withdrawalPassword?: string; // Strictly 6 digits private security pin
  failedPasswordAttempts?: number;
  machines?: AIMachine[];
  transactions?: Transaction[];
  createdDate?: string;
  payoutAccount: {
    method: 'MTN' | 'Airtel' | 'USDT_TRC20' | 'USDT_BEP20';
    accountNumber: string;
    holderName: string;
  };
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'profit' | 'commission' | 'bonus' | 'lottery';
  amount: number;
  fee?: number;
  channel: string;
  account: string;
  status: 'completed' | 'pending' | 'processing' | 'failed';
  timestamp: string;
  hash: string;
}

export interface TeamStats {
  totalRecharge: number;
  totalMembers: number;
  totalCommission: number;
  newMembersToday: number;
  l1Members: TeamMember[];
  l2Members: TeamMember[];
  l3Members: TeamMember[];
}

export interface TeamMember {
  id: string;
  phone: string;
  level: 1 | 2 | 3;
  rechargeAmount: number;
  joinedDate: string;
  status: 'active' | 'pending';
}

export interface TeamBonusTask {
  id: string;
  threshold: number;
  reward: number;
  currentProgress: number;
  status: 'in_progress' | 'claimable' | 'claimed';
}

export interface RankingUser {
  rank: number;
  maskedPhone: string;
  peopleCount: number;
  reward?: string;
}

export interface LuckyWinner {
  id: string;
  maskedPhone: string;
  amount: string;
  time: string;
}

export interface WithdrawalLiveTicker {
  id: string;
  maskedPhone: string;
  amount: number;
}
