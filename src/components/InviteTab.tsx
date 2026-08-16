import React, { useState, useEffect } from 'react';
import { Copy, Check, Users, Gift, Share2, Award, Zap, Sparkles, Trophy, MessageCircle, Send, Play, Clock, Flame, ArrowRight, DollarSign, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Logo24Money } from './Logo24Money';

interface InviteTabProps {
  invitationCode?: string;
  onInviteOneFriendBonus?: () => void;
  onOpenLuckyDraw?: () => void;
  onOpenWithdraw?: () => void;
}

export const InviteTab: React.FC<InviteTabProps> = ({ 
  invitationCode = '24money', 
  onInviteOneFriendBonus,
  onOpenLuckyDraw,
  onOpenWithdraw
}) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [rewardedSpinsCount, setRewardedSpinsCount] = useState(29);
  const [referralBonus, setReferralBonus] = useState(0);
  const [showWinPopup, setShowWinPopup] = useState(false);
  const [autoBonusSeconds, setAutoBonusSeconds] = useState(2);
  const inviteLink = 'https://t.me/+c6LFtlhX1B4zYWJk';

  // 2s Bonus countdown & automatic trigger loop
  useEffect(() => {
    const timer = setInterval(() => {
      setAutoBonusSeconds(prev => {
        if (prev <= 1) {
          return 2;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(invitationCode);
    setCopiedCode(true);
    try {
      confetti({ particleCount: 30, spread: 45, origin: { y: 0.6 } });
    } catch (e) {}
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(inviteLink);
    setCopiedLink(true);
    try {
      confetti({ particleCount: 30, spread: 45, origin: { y: 0.6 } });
    } catch (e) {}
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const triggerBonusSpinWin = () => {
    setShowWinPopup(true);
    if (onInviteOneFriendBonus) {
      onInviteOneFriendBonus();
    }
    try {
      confetti({ particleCount: 60, spread: 60, origin: { y: 0.5 } });
    } catch (e) {}
  };

  const handleShare = (platform: 'whatsapp' | 'telegram' | 'facebook' | 'twitter' | 'sms') => {
    const text = `Join Creative Assembly AI Machines (24money)! Earn 24/7 automated compounding income & Lucky Draw spins with my invite code: ${invitationCode}. Link: ${inviteLink}`;
    let url = '';

    switch (platform) {
      case 'whatsapp':
        url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
        break;
      case 'telegram':
        url = `https://t.me/share/url?url=${encodeURIComponent(inviteLink)}&text=${encodeURIComponent(text)}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(inviteLink)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
        break;
      case 'sms':
        url = `sms:?body=${encodeURIComponent(text)}`;
        break;
    }

    if (url) {
      window.open(url, '_blank');
    }
    triggerBonusSpinWin();
  };

  return (
    <div className="space-y-4 pb-20 animate-fade-in">
      {/* Referral Top Header */}
      <div className="flex items-center justify-between pt-1">
        <Logo24Money 
          size="xs"
          showText={true}
          textColor="text-slate-900"
        />
        <div className="px-2.5 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-[11px] font-mono text-emerald-800 font-bold flex items-center gap-1.5 whitespace-nowrap shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping"></span>
          <span>{autoBonusSeconds}s Bonus</span>
        </div>
      </div>

      {/* Top 2 Stats Cards: My referrals & Referral bonus */}
      <div className="grid grid-cols-2 gap-3">
        {/* My Referrals Card */}
        <div className="p-3.5 rounded-2xl bg-white border-2 border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">My referrals</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black text-slate-900 font-mono">{rewardedSpinsCount}</div>
            <span className="text-[10px] text-emerald-700 font-medium">+1 active today</span>
          </div>
        </div>

        {/* Referral Bonus Card */}
        <div className="p-3.5 rounded-2xl bg-white border-2 border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">Referral bonus</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between gap-1">
            <div>
              <div className="text-lg font-black text-emerald-700 font-mono">UGX {referralBonus}</div>
            </div>
            <button
              type="button"
              onClick={onOpenWithdraw}
              className="py-1 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-black text-[10px] uppercase tracking-wider shadow transition-all cursor-pointer"
            >
              Withdrawal
            </button>
          </div>
        </div>
      </div>

      {/* Invite Friends & Earn Bonus Card */}
      <div className="p-4 rounded-3xl bg-white border-2 border-slate-200 shadow-sm space-y-3.5 relative overflow-hidden">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-black shadow-md">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900">Invite Friends & Earn Bonus</h3>
              <p className="text-[11px] text-slate-500 leading-tight mt-0.5">
                Share your code or referral link and earn commission whenever your friends deposit.
              </p>
            </div>
          </div>
        </div>

        {/* Invitation code box */}
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-800 font-bold uppercase tracking-wider">
            <span>Invitation code</span>
            <span className="text-[10px] text-slate-500 font-normal">Tap to copy code</span>
          </div>
          <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-semibold">Code:</span>
              <span className="font-mono text-lg sm:text-xl font-black text-emerald-700 tracking-wider select-all">
                {invitationCode}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              className={`py-2 px-4 rounded-xl font-black text-xs flex items-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer ${
                copiedCode 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              {copiedCode ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
              <span>{copiedCode ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* My Invitation Link box */}
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-800 font-bold uppercase tracking-wider">
            <span>My Invitation Link</span>
            <span className="text-[10px] text-slate-500 font-normal">Tap to copy link</span>
          </div>
          <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2 shadow-sm">
            <span className="font-mono text-xs sm:text-sm font-semibold text-slate-700 truncate select-all">
              {inviteLink}
            </span>
            <button
              type="button"
              onClick={handleCopyLink}
              className={`py-2 px-4 rounded-xl font-black text-xs flex items-center gap-1.5 shrink-0 transition-all shadow-md active:scale-95 cursor-pointer ${
                copiedLink 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              {copiedLink ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
              <span>{copiedLink ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Share Via row */}
        <div className="space-y-1.5 pt-1">
          <span className="text-[11px] text-slate-700 font-bold uppercase tracking-wider">Share Via</span>
          <div className="grid grid-cols-5 gap-2">
            <button
              type="button"
              onClick={() => handleShare('whatsapp')}
              className="py-2 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-slate-900 flex flex-col items-center justify-center gap-1 text-[10px] font-bold active:scale-95 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>whatsapp</span>
            </button>

            <button
              type="button"
              onClick={() => handleShare('telegram')}
              className="py-2 rounded-xl bg-sky-50 border border-sky-200 hover:bg-sky-100 text-slate-900 flex flex-col items-center justify-center gap-1 text-[10px] font-bold active:scale-95 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4 text-sky-600" />
              <span>telegram</span>
            </button>

            <button
              type="button"
              onClick={() => handleShare('facebook')}
              className="py-2 rounded-xl bg-blue-50 border border-blue-200 hover:bg-blue-100 text-slate-900 flex flex-col items-center justify-center gap-1 text-[10px] font-bold active:scale-95 transition-all cursor-pointer"
            >
              <Users className="w-4 h-4 text-blue-600" />
              <span>facebook</span>
            </button>

            <button
              type="button"
              onClick={() => handleShare('twitter')}
              className="py-2 rounded-xl bg-slate-100 border border-slate-300 hover:bg-slate-200 text-slate-900 flex flex-col items-center justify-center gap-1 text-[10px] font-bold active:scale-95 transition-all cursor-pointer"
            >
              <span className="text-xs font-black text-slate-900">𝕏</span>
              <span>twitter</span>
            </button>

            <button
              type="button"
              onClick={() => handleShare('sms')}
              className="py-2 rounded-xl bg-teal-50 border border-teal-200 hover:bg-teal-100 text-slate-900 flex flex-col items-center justify-center gap-1 text-[10px] font-bold active:scale-95 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-teal-600" />
              <span>sms</span>
            </button>
          </div>
        </div>

        {/* Play Lucky & INVITE Action Duo Bar */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={onOpenLuckyDraw}
            className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer"
          >
            <span>Play Lucky⌛</span>
          </button>
          <button
            type="button"
            onClick={onOpenLuckyDraw}
            className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-emerald-400 font-black text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer"
          >
            <span>⚡</span>
            <span>Play Lucky ▶️</span>
          </button>
        </div>

        {/* Primary Action Button */}
        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={triggerBonusSpinWin}
            className="w-full py-3.5 px-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 active:scale-[0.98] text-white font-black text-xs sm:text-sm tracking-wide shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer text-center leading-snug"
          >
            <Sparkles className="w-4 h-4 text-white animate-spin shrink-0" />
            <span>First payment not invite security account password ( Link on WhatsApp and all apps</span>
          </button>
        </div>

        {/* Feedback Badge */}
        <div className="p-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center text-xs text-emerald-800 font-mono flex items-center justify-center gap-2">
          <Trophy className="w-4 h-4 text-emerald-600" />
          <span>🎉 First payment free spins for inviting friends!</span>
        </div>
      </div>

      {/* How it works Section */}
      <div className="p-4 rounded-2xl bg-white border-2 border-slate-200 space-y-3 shadow-sm">
        <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
          <Flame className="w-4 h-4 text-emerald-600" />
          <span>How it works</span>
        </h4>

        <div className="space-y-2.5">
          {/* Step 1 */}
          <div className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-black text-sm flex items-center justify-center shrink-0">
              1
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">1. Share code or link</div>
              <p className="text-[11px] text-slate-500 mt-0.5">Invite your friends easily.</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-black text-sm flex items-center justify-center shrink-0">
              2
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">2. Friend registers</div>
              <p className="text-[11px] text-slate-500 mt-0.5">Your friend signs up and makes a deposit.</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-black text-sm flex items-center justify-center shrink-0">
              3
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">3. Earn commission</div>
              <p className="text-[11px] text-slate-500 mt-0.5">You earn commission on their deposits.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Commission Structure Section */}
      <div className="p-4 rounded-2xl bg-white border-2 border-slate-200 space-y-3 shadow-sm">
        <div>
          <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">Commission Structure</h4>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Each level should be readable in two seconds so users can instantly understand the benefit of sharing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {/* Direct 20% */}
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
            <div className="text-2xl font-black text-emerald-700 font-mono">20%</div>
            <div className="text-xs font-bold text-slate-900">Direct</div>
            <p className="text-[11px] text-slate-600 leading-tight">
              Instant commission on deposits made by your personal referrals.
            </p>
          </div>

          {/* Second level 2% */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="text-2xl font-black text-emerald-700 font-mono">2%</div>
            <div className="text-xs font-bold text-slate-900">Second level</div>
            <p className="text-[11px] text-slate-600 leading-tight">
              For deposits made by members invited by your direct team.
            </p>
          </div>

          {/* Third level 1% */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="text-2xl font-black text-emerald-700 font-mono">1%</div>
            <div className="text-xs font-bold text-slate-900">Third level</div>
            <p className="text-[11px] text-slate-600 leading-tight">
              Additional passive income from the depth of your network.
            </p>
          </div>
        </div>
      </div>

      {/* Congratulations! You won 1 lucky draw chances Popup */}
      {showWinPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-sm rounded-3xl bg-white border-2 border-emerald-500 p-6 text-center shadow-2xl space-y-4">
            <div className="space-y-1">
              <h3 className="text-xl font-black text-slate-900">Congratulations!</h3>
              <p className="text-xs text-slate-600">You won 1 lucky draw chances</p>
            </div>

            <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-tr from-emerald-600 to-teal-500 p-1 flex items-center justify-center shadow-xl">
              <div className="w-full h-full rounded-[22px] bg-emerald-50 flex flex-col items-center justify-center text-emerald-700">
                <Gift className="w-8 h-8 text-emerald-600 animate-bounce" />
                <span className="text-sm font-black font-mono mt-1">x 1</span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  setShowWinPopup(false);
                  if (onOpenLuckyDraw) onOpenLuckyDraw();
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-black text-sm uppercase tracking-wider shadow-lg hover:from-emerald-500 hover:to-teal-600 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Go Luck Draw</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setShowWinPopup(false)}
                className="w-full py-2 rounded-xl bg-transparent text-slate-500 hover:text-slate-900 text-xs font-semibold cursor-pointer"
              >
                Wishing you more wins ahead!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
