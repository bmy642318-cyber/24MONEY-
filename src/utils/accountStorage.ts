import { UserProfile, AIMachine, Transaction } from '../types';
import { INITIAL_MACHINES, INITIAL_USER } from '../data/mockData';

const ACCOUNTS_STORAGE_KEY = '24money_private_accounts_v2';
const ACTIVE_USER_PHONE_KEY = '24money_active_session_phone_v2';

export interface StoredPrivateAccount {
  user: UserProfile;
  loginPassword: string;
  withdrawalPassword: string; // strictly 6-digit PIN
  loginAttempts: number;
  lastLoginTime: string;
  machines: AIMachine[];
  transactions: Transaction[];
  invitationBonusClaimed: boolean;
}

// Generate unique 5-6 digit user ID
export const generatePrivateUserId = (): string => {
  return String(Math.floor(10000 + Math.random() * 90000));
};

// Generate invitation code
export const generateInvitationCode = (phone: string): string => {
  const digits = phone.replace(/[^0-9]/g, '').slice(-4);
  return `24M${digits || '8888'}`;
};

export const getStoredAccounts = (): Record<string, StoredPrivateAccount> => {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse stored accounts', e);
    return {};
  }
};

export const saveAllAccounts = (accounts: Record<string, StoredPrivateAccount>) => {
  try {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
  } catch (e) {
    console.error('Failed to save accounts to localStorage', e);
  }
};

export const getActiveAccount = (): StoredPrivateAccount | null => {
  const activePhone = localStorage.getItem(ACTIVE_USER_PHONE_KEY);
  const accounts = getStoredAccounts();
  if (activePhone && accounts[activePhone]) {
    return accounts[activePhone];
  }
  return null;
};

export const setActiveAccountPhone = (phone: string | null) => {
  if (phone) {
    localStorage.setItem(ACTIVE_USER_PHONE_KEY, phone);
  } else {
    localStorage.removeItem(ACTIVE_USER_PHONE_KEY);
  }
};

/**
 * Register a brand new private person account
 * New account starts with strictly 00 balance (0 UGX) as specified by user:
 * "new account 00 balance after create your account you deposed now immediately"
 */
export const registerPrivateAccount = (
  countryCode: string,
  dialCode: string,
  rawPhone: string,
  loginPassword: string,
  withdrawalPassword: string,
  invitationCodeParam?: string
): { success: boolean; error?: string; account?: StoredPrivateAccount } => {
  const accounts = getStoredAccounts();
  const cleanPhone = rawPhone.replace(/[^0-9]/g, '');
  const fullPhone = `${dialCode}${cleanPhone}`;

  if (accounts[fullPhone]) {
    return { 
      success: false, 
      error: 'An independent private account with this phone number already exists. Please log in.' 
    };
  }

  const userId = generatePrivateUserId();
  const invitationCode = invitationCodeParam || generateInvitationCode(cleanPhone);

  const newUser: UserProfile = {
    name: 'Private Account Holder',
    phone: fullPhone,
    countryCode,
    dialCode,
    id: userId,
    invitationCode,
    withdrawalBalance: 0, // 00 balance upon new account creation
    rechargeBalance: 0,
    totalProfit: 0,
    todayProfit: 0,
    loginPassword,
    withdrawalPassword,
    failedPasswordAttempts: 0,
    createdDate: new Date().toISOString(),
    payoutAccount: {
      method: 'MTN',
      accountNumber: fullPhone,
      holderName: 'ACCOUNT HOLDER'
    }
  };

  const freshMachines: AIMachine[] = INITIAL_MACHINES.map(m => ({
    ...m,
    purchasedCount: 0 // New accounts start with 0 active machines until deposited & purchased
  }));

  const storedAccount: StoredPrivateAccount = {
    user: newUser,
    loginPassword,
    withdrawalPassword,
    loginAttempts: 0,
    lastLoginTime: new Date().toISOString(),
    machines: freshMachines,
    transactions: [],
    invitationBonusClaimed: false
  };

  accounts[fullPhone] = storedAccount;
  saveAllAccounts(accounts);
  setActiveAccountPhone(fullPhone);

  return { success: true, account: storedAccount };
};

/**
 * Log in to an existing private account
 */
export const loginPrivateAccount = (
  fullPhone: string,
  loginPassword: string
): { success: boolean; error?: string; account?: StoredPrivateAccount } => {
  const accounts = getStoredAccounts();
  const account = accounts[fullPhone];

  if (!account) {
    return {
      success: false,
      error: 'Account not found. Please check phone number or sign up for a private account.'
    };
  }

  if (account.loginPassword !== loginPassword) {
    // Increment private failed attempt counter
    account.loginAttempts = (account.loginAttempts || 0) + 1;
    saveAllAccounts(accounts);
    return {
      success: false,
      error: `Incorrect login password. Private attempt count: ${account.loginAttempts}. Make sure your password count is private.`
    };
  }

  // Reset failed attempts upon successful login
  account.loginAttempts = 0;
  account.lastLoginTime = new Date().toISOString();
  saveAllAccounts(accounts);
  setActiveAccountPhone(fullPhone);

  return { success: true, account };
};

/**
 * Update private account data (balances, machines, transactions, etc.)
 */
export const syncPrivateAccountData = (
  phone: string,
  user: UserProfile,
  machines?: AIMachine[],
  transactions?: Transaction[]
) => {
  const accounts = getStoredAccounts();
  if (!accounts[phone]) {
    // Create new entry if missing
    accounts[phone] = {
      user,
      loginPassword: user.loginPassword || '123456',
      withdrawalPassword: user.withdrawalPassword || '123456',
      loginAttempts: 0,
      lastLoginTime: new Date().toISOString(),
      machines: machines || INITIAL_MACHINES,
      transactions: transactions || [],
      invitationBonusClaimed: false
    };
  } else {
    accounts[phone].user = { ...accounts[phone].user, ...user };
    if (machines) accounts[phone].machines = machines;
    if (transactions) accounts[phone].transactions = transactions;
  }
  saveAllAccounts(accounts);
};
