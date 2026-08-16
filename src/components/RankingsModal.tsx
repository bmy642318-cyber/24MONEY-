import React from 'react';
import { X, Trophy, Award, Users, Calendar, Sparkles } from 'lucide-react';
import { RANKINGS_DATA } from '../data/mockData';
import { Logo24Money } from './Logo24Money';

interface RankingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RankingsModal: React.FC<RankingsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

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
              <h3 className="text-base font-black text-white tracking-wide">24MONEY Rankings</h3>
              <span className="text-[11px] text-emerald-100 font-medium">Invite New Users Global Event</span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white rounded-full bg-black/20 hover:bg-black/40 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
          
          {/* Event Period Banner */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-600" />
              <div>
                <span className="text-slate-900 font-bold block text-[11px]">Event Period</span>
                <span className="text-slate-500 text-[10px]">7 Aug 2026, 12:00 noon - 14 Aug 2026, 12:00 noon</span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">Active</span>
          </div>

          {/* Top 10 Rankings List */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Top 10 Leaders</h4>
            <div className="space-y-1.5">
              {RANKINGS_DATA.map((item) => (
                <div 
                  key={item.rank}
                  className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center font-black text-xs">
                      {item.rank === 1 && <span className="text-base">🥇</span>}
                      {item.rank === 2 && <span className="text-base">🥈</span>}
                      {item.rank === 3 && <span className="text-base">🥉</span>}
                      {item.rank > 3 && <span className="text-slate-500 font-mono">{item.rank}</span>}
                    </div>
                    <span className="font-mono text-slate-800">{item.maskedPhone}</span>
                  </div>
                  <span className="font-bold text-emerald-700">{item.peopleCount} people</span>
                </div>
              ))}
            </div>
          </div>

          {/* My Ranking Card */}
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <div className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold font-mono text-xs shadow-sm">
                100+
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">My Ranking</span>
                <span className="font-mono text-slate-900 font-bold">074****260</span>
              </div>
            </div>
            <span className="font-bold text-slate-700">0 people</span>
          </div>

          {/* Reward Rules Breakdown */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs text-slate-700">
            <div className="flex items-center gap-1.5 font-bold text-slate-900">
              <Award className="w-4 h-4 text-emerald-600" />
              <span>Reward Rules</span>
            </div>
            
            <p className="text-[11px] text-slate-600 leading-relaxed">
              During the event, invite LV1 newly registered users who complete their first recharge to participate in the event statistics.
            </p>

            <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
              <div className="p-2 rounded-lg bg-white border border-slate-200 flex justify-between">
                <span className="text-emerald-700 font-bold">1st Place</span>
                <span className="text-slate-900 font-semibold">500,000 UGX</span>
              </div>
              <div className="p-2 rounded-lg bg-white border border-slate-200 flex justify-between">
                <span className="text-emerald-700 font-bold">2nd Place</span>
                <span className="text-slate-900 font-semibold">300,000 UGX</span>
              </div>
              <div className="p-2 rounded-lg bg-white border border-slate-200 flex justify-between">
                <span className="text-emerald-700 font-bold">3rd Place</span>
                <span className="text-slate-900 font-semibold">200,000 UGX</span>
              </div>
              <div className="p-2 rounded-lg bg-white border border-slate-200 flex justify-between">
                <span className="text-emerald-700 font-bold">4th–5th</span>
                <span className="text-slate-900 font-semibold">100,000 UGX</span>
              </div>
              <div className="p-2 rounded-lg bg-white border border-slate-200 flex justify-between col-span-2">
                <span className="text-emerald-700 font-bold">6th–10th Place</span>
                <span className="text-slate-900 font-semibold">50,000 UGX</span>
              </div>
            </div>

            <p className="text-[10px] text-slate-500 italic pt-1">
              Only data from 7 Aug 2026, 12:00 noon to 14 Aug 2026, 12:00 noon will be counted. Rewards will be distributed after the event ends.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
