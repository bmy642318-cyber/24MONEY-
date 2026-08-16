import React, { useState, useMemo } from 'react';
import { 
  Eye, EyeOff, X, Shield, Lock, Smartphone, Search, ChevronDown, 
  CheckCircle2, AlertCircle, KeyRound, UserCheck, ShieldCheck, Sparkles, User
} from 'lucide-react';
import { Logo24Money } from './Logo24Money';
import { COUNTRIES_200, CountryInfo } from '../data/countries';
import { 
  registerPrivateAccount, 
  loginPrivateAccount, 
  StoredPrivateAccount,
  getStoredAccounts
} from '../utils/accountStorage';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (account: StoredPrivateAccount, isNewRegistration?: boolean) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [tab, setTab] = useState<'login' | 'register'>('register');
  
  // Country selection (Default: Uganda +256)
  const [selectedCountry, setSelectedCountry] = useState<CountryInfo>(COUNTRIES_200[0]);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [countrySearchQuery, setCountrySearchQuery] = useState('');

  // Form Fields
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [withdrawalPassword, setWithdrawalPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [invitationCode, setInvitationCode] = useState('');

  // Visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showWithdrawalPassword, setShowWithdrawalPassword] = useState(false);

  // Errors and feedback
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter 200+ countries with high-speed memoized search
  const filteredCountries = useMemo(() => {
    if (!countrySearchQuery.trim()) return COUNTRIES_200;
    const q = countrySearchQuery.toLowerCase();
    return COUNTRIES_200.filter(
      c => c.name.toLowerCase().includes(q) || 
           c.dialCode.includes(q) || 
           c.code.toLowerCase().includes(q)
    );
  }, [countrySearchQuery]);

  if (!isOpen) return null;

  const handlePhoneChange = (val: string) => {
    // Only permit digits
    const cleaned = val.replace(/[^0-9]/g, '');
    setPhoneNumber(cleaned);
    if (errorMessage) setErrorMessage(null);
  };

  const handleWithdrawalPinChange = (val: string) => {
    // Strictly 6 digits PIN for withdrawal password
    const cleaned = val.replace(/[^0-9]/g, '').slice(0, 6);
    setWithdrawalPassword(cleaned);
    if (errorMessage) setErrorMessage(null);
  };

  const handleCountrySelect = (c: CountryInfo) => {
    setSelectedCountry(c);
    setShowCountryDropdown(false);
    setCountrySearchQuery('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const cleanPhone = phoneNumber.replace(/[^0-9]/g, '');

    // Validation for 9 or 10 digit phone number
    if (cleanPhone.length < 7 || cleanPhone.length > 13) {
      setErrorMessage('Please enter a 9 or 10 digit phone number (e.g. 754169621)');
      return;
    }

    if (tab === 'register') {
      if (password.length < 6) {
        setErrorMessage('Login Password must be at least 6 characters long.');
        return;
      }

      if (password !== confirmPassword) {
        setErrorMessage('Confirm Login Password does not match. Please verify your private password.');
        return;
      }

      if (withdrawalPassword.length !== 6) {
        setErrorMessage('Withdrawal password must be strictly 6 digits for private account security.');
        return;
      }

      setIsSubmitting(true);

      setTimeout(() => {
        const res = registerPrivateAccount(
          selectedCountry.code,
          selectedCountry.dialCode,
          cleanPhone,
          password,
          withdrawalPassword,
          invitationCode.trim() || undefined
        );

        setIsSubmitting(false);

        if (!res.success || !res.account) {
          setErrorMessage(res.error || 'Failed to create private account.');
          return;
        }

        setSuccessMessage('Independent Private Account created successfully! Initial balance: 00 UGX. Redirecting to deposit...');
        
        setTimeout(() => {
          onLoginSuccess(res.account!, true);
          onClose();
        }, 1000);
      }, 500);

    } else {
      // Login flow
      if (!password) {
        setErrorMessage('Please enter your password.');
        return;
      }

      setIsSubmitting(true);
      const fullPhone = `${selectedCountry.dialCode}${cleanPhone}`;

      setTimeout(() => {
        const res = loginPrivateAccount(fullPhone, password);
        setIsSubmitting(false);

        if (!res.success || !res.account) {
          setErrorMessage(res.error || 'Login failed.');
          return;
        }

        setSuccessMessage('Private Account Verified & Logged in successfully!');
        setTimeout(() => {
          onLoginSuccess(res.account!, false);
          onClose();
        }, 800);
      }, 500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-md my-auto rounded-[32px] bg-white border-2 border-slate-200 p-5 sm:p-7 shadow-2xl text-slate-900 overflow-hidden">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer z-10"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* 24MONEY Brand Logo & Private Person Security Header */}
        <div className="flex flex-col items-center justify-center text-center mt-1 mb-5">
          <Logo24Money 
            size="md"
            variant="dark"
            showText={true}
            textColor="text-slate-900"
          />

          <div className="inline-flex items-center justify-center gap-1.5 mt-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-[11px] font-black shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>PRIVATE & SECURED CLOUD VAULT</span>
          </div>

          <p className="text-[11px] text-slate-500 font-medium mt-1.5">
            1 Person = 1 Private Account • Independent Balances & Instant Payouts
          </p>
        </div>

        {/* Tab Toggle: Log In / Sign Up */}
        <div className="flex bg-slate-100 rounded-full p-1.5 mb-5 border border-slate-200">
          <button
            type="button"
            onClick={() => { setTab('login'); setErrorMessage(null); }}
            className={`flex-1 py-2.5 text-center text-sm font-black rounded-full transition-all cursor-pointer ${
              tab === 'login'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => { setTab('register'); setErrorMessage(null); }}
            className={`flex-1 py-2.5 text-center text-sm font-black rounded-full transition-all cursor-pointer ${
              tab === 'register'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Error / Success Alert Messages */}
        {errorMessage && (
          <div className="mb-4 p-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2 animate-shake">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <div className="font-medium leading-relaxed">{errorMessage}</div>
          </div>
        )}

        {successMessage && (
          <div className="mb-4 p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div className="font-medium leading-relaxed">{successMessage}</div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          
          {/* Country Selector (Select Many countries 200) */}
          <div className="space-y-1 relative">
            <label className="text-[11px] font-bold text-slate-700 block uppercase tracking-wider">
              Country / Region ({COUNTRIES_200.length}+ Countries)
            </label>

            <button
              type="button"
              onClick={() => setShowCountryDropdown(!showCountryDropdown)}
              className="w-full flex items-center justify-between rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-slate-900 hover:border-emerald-500 transition-colors cursor-pointer text-left"
            >
              <div className="flex items-center gap-2.5 overflow-hidden">
                <span className="text-xl shrink-0">{selectedCountry.flag}</span>
                <span className="text-sm font-bold text-slate-800 truncate">{selectedCountry.name}</span>
                <span className="text-xs font-mono font-black text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-md shrink-0">
                  {selectedCountry.dialCode}
                </span>
              </div>
              <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${showCountryDropdown ? 'rotate-180' : ''}`} />
            </button>

            {/* 200+ Countries Searchable Dropdown Modal/Menu */}
            {showCountryDropdown && (
              <div className="absolute top-full left-0 right-0 mt-1 z-50 bg-white border-2 border-slate-300 rounded-2xl shadow-2xl max-h-60 overflow-hidden flex flex-col">
                {/* Search Bar */}
                <div className="p-2 border-b border-slate-200 bg-slate-50 flex items-center gap-2">
                  <Search className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
                  <input
                    type="text"
                    value={countrySearchQuery}
                    onChange={(e) => setCountrySearchQuery(e.target.value)}
                    placeholder="Search 200+ countries, dial code..."
                    className="w-full bg-transparent text-xs font-semibold text-slate-900 outline-none placeholder:text-slate-400"
                    autoFocus
                  />
                  {countrySearchQuery && (
                    <button
                      type="button"
                      onClick={() => setCountrySearchQuery('')}
                      className="text-slate-400 hover:text-slate-600 text-xs px-1.5"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Country List */}
                <div className="overflow-y-auto flex-1 divide-y divide-slate-100">
                  {filteredCountries.length > 0 ? (
                    filteredCountries.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => handleCountrySelect(c)}
                        className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between text-xs hover:bg-emerald-50 transition-colors cursor-pointer ${
                          selectedCountry.code === c.code ? 'bg-emerald-50 font-bold text-emerald-800' : 'text-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <span className="text-lg">{c.flag}</span>
                          <span className="truncate">{c.name}</span>
                        </div>
                        <span className="font-mono font-bold text-emerald-700 shrink-0 ml-2">{c.dialCode}</span>
                      </button>
                    ))
                  ) : (
                    <div className="p-4 text-center text-xs text-slate-400">
                      No country found matching "{countrySearchQuery}"
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Enter phone number */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 block uppercase tracking-wider">
              Enter phone number
            </label>
            <div className="flex items-center rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-slate-900 focus-within:border-emerald-600 focus-within:bg-white transition-colors">
              <span className="text-slate-700 font-bold text-sm pr-3 border-r border-slate-300 font-mono">
                {selectedCountry.dialCode}
              </span>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => handlePhoneChange(e.target.value)}
                placeholder="Please enter a 9 or 10 digit phone number"
                className="bg-transparent border-none outline-none w-full text-slate-900 placeholder:text-slate-400 text-sm font-medium pl-3 font-mono"
                required
              />
            </div>
            <div className="text-[10px] text-slate-500 px-1 font-medium">
              Please enter a 9 or 10 digit phone number (e.g. 754169621)
            </div>
          </div>

          {/* Login Password (at least 6 characters) */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 block uppercase tracking-wider">
              {tab === 'register' ? 'Login Password (at least 6 characters)' : 'Enter password'}
            </label>
            <div className="flex items-center justify-between rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-slate-900 focus-within:border-emerald-600 focus-within:bg-white transition-colors">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); if (errorMessage) setErrorMessage(null); }}
                placeholder={tab === 'register' ? 'Login Password (at least 6 characters)' : 'Enter password'}
                className="bg-transparent border-none outline-none w-full text-slate-900 placeholder:text-slate-400 text-sm font-medium"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-slate-400 hover:text-slate-700 ml-2 p-1 cursor-pointer"
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Confirm Login Password (Sign Up only) */}
          {tab === 'register' && (
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700 block uppercase tracking-wider">
                Confirm Login Password
              </label>
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-slate-900 focus-within:border-emerald-600 focus-within:bg-white transition-colors">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => { setConfirmPassword(e.target.value); if (errorMessage) setErrorMessage(null); }}
                  placeholder="Confirm Login Password"
                  className="bg-transparent border-none outline-none w-full text-slate-900 placeholder:text-slate-400 text-sm font-medium"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="text-slate-400 hover:text-slate-700 ml-2 p-1 cursor-pointer"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          {/* Withdrawal password (6 digits) (Sign Up only) */}
          {tab === 'register' && (
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-slate-700 block uppercase tracking-wider">
                  Withdrawal password (6 digits)
                </label>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  <span>Private PIN</span>
                </span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-slate-900 focus-within:border-emerald-600 focus-within:bg-white transition-colors">
                <input
                  type={showWithdrawalPassword ? 'text' : 'password'}
                  value={withdrawalPassword}
                  onChange={(e) => handleWithdrawalPinChange(e.target.value)}
                  placeholder="6-digit Withdrawal PIN (e.g. 123456)"
                  maxLength={6}
                  className="bg-transparent border-none outline-none w-full text-slate-900 placeholder:text-slate-400 text-sm font-mono tracking-widest font-bold"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowWithdrawalPassword(!showWithdrawalPassword)}
                  className="text-slate-400 hover:text-slate-700 ml-2 p-1 cursor-pointer"
                >
                  {showWithdrawalPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <div className="text-[10px] text-slate-500 px-1">
                Make sure your withdrawal password count is private only to you.
              </div>
            </div>
          )}

          {/* Invitation Code (Optional for Sign Up) */}
          {tab === 'register' && (
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-700 block uppercase tracking-wider">
                Invitation Code (Optional)
              </label>
              <div className="flex items-center rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-slate-900 focus-within:border-emerald-600 transition-colors">
                <input
                  type="text"
                  value={invitationCode}
                  onChange={(e) => setInvitationCode(e.target.value)}
                  placeholder="24money"
                  className="bg-transparent border-none outline-none w-full text-slate-900 placeholder:text-slate-400 text-sm font-medium font-mono"
                />
              </div>
            </div>
          )}

          {/* Remember me (Log In mode) */}
          {tab === 'login' && (
            <div className="flex items-center justify-between py-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300 cursor-pointer"
                />
                <span className="text-xs font-semibold text-slate-700">Remember me</span>
              </label>
              <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                Encrypted Private Vault
              </span>
            </div>
          )}

          {/* Private Person Security Notice Card */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1 text-[11px] text-slate-600">
            <div className="flex items-center gap-1.5 font-bold text-slate-800">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Private Person Security & Independent Balances</span>
            </div>
            <p className="text-[10px] leading-relaxed text-slate-500">
              1 person = 1 private account. No sharing account user. Password attempt counts are strictly private. New accounts start with 00 balance. Deposit immediately to activate 24/7 AI nodes.
            </p>
          </div>

          {/* Primary Action Button (Sign Up / Log In) */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-full bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 active:scale-[0.98] text-white font-black text-base tracking-wide shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Processing...</span>
              ) : (
                <span>{tab === 'login' ? 'Log In' : 'Sign Up'}</span>
              )}
            </button>
          </div>

          {/* Switch tab link footer */}
          <div className="text-center pt-2">
            {tab === 'register' ? (
              <p className="text-xs text-slate-600">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => { setTab('login'); setErrorMessage(null); }}
                  className="font-bold text-emerald-600 hover:text-emerald-700 underline cursor-pointer"
                >
                  Log In
                </button>
              </p>
            ) : (
              <p className="text-xs text-slate-600">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => { setTab('register'); setErrorMessage(null); }}
                  className="font-bold text-emerald-600 hover:text-emerald-700 underline cursor-pointer"
                >
                  Sign Up
                </button>
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
