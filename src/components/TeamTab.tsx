import React, { useState } from 'react';
import { Users, ChevronRight, Star, Award, ShieldCheck, X } from 'lucide-react';
import { TeamBonusTask } from '../types';
import { formatUGX } from '../utils/crypto';
import { TEAM_BONUS_TASKS } from '../data/mockData';
import { Logo24Money } from './Logo24Money';

interface TeamTabProps {
  onOpenInvite: () => void;
}

export const TeamTab: React.FC<TeamTabProps> = ({ onOpenInvite }) => {
  const [subTab, setSubTab] = useState<'team' | 'bonus'>('team');
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);

  const teamBonusTasks: TeamBonusTask[] = TEAM_BONUS_TASKS;

  return (
    <div className="space-y-4 pb-20">
      {/* Top Header */}
      <div className="flex items-center justify-between pt-2 px-1">
        <Logo24Money 
          size="xs"
          showText={true}
          textColor="text-slate-900"
        />
        <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-300">
          Team Multiplier
        </span>
      </div>

      {/* Sub navigation toggle */}
      <div className="flex bg-slate-100 rounded-xl p-1 border border-slate-200">
        <button
          onClick={() => setSubTab('team')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            subTab === 'team'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          My Team
        </button>
        <button
          onClick={() => setSubTab('bonus')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            subTab === 'bonus'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Team Bonus
        </button>
      </div>

      {subTab === 'team' && (
        <div className="space-y-4 animate-fade-in">
          {/* Top Emerald Card */}
          <div className="rounded-2xl bg-gradient-to-b from-emerald-600 to-teal-700 p-6 text-center shadow-md border border-emerald-500/30 text-white">
            <div className="w-14 h-14 rounded-full bg-white/15 border-2 border-white/30 flex items-center justify-center text-white mx-auto mb-3 shadow-inner">
              <Users className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-black text-white tracking-tight">My Team</h3>
            <p className="text-xs text-emerald-100 mt-1 max-w-xs mx-auto">
              Manage team members and track commission income
            </p>
          </div>

          {/* Creative Assembly Team & Total War Precision Machine Precision Workshop Showcase */}
          <div className="rounded-2xl bg-white border-2 border-slate-200 p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div>
                <h4 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Creative Assembly Team & Total War</span>
                </h4>
                <p className="text-[10px] text-slate-500">Precision Machine Precision Workshop & Engineering Assembly Crew</p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-700">
                24/7 Active Crew
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80" 
                  alt="Creative Assembly Engineering Team"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2">
                  <span className="text-[9px] font-bold text-white">Assembly Crew</span>
                </div>
              </div>

              <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=600&q=80" 
                  alt="Precision Machine Precision Workshop"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2">
                  <span className="text-[9px] font-bold text-white">Precision Workshop</span>
                </div>
              </div>

              <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80" 
                  alt="Precision Calibration & Service Technician"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2">
                  <span className="text-[9px] font-bold text-white">Calibration Tech</span>
                </div>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs font-mono">
              <div className="text-slate-600">Workshop Facility Operations:</div>
              <div className="text-emerald-700 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                <span>100% Online • 1s Auto Sync</span>
              </div>
            </div>
          </div>

          {/* Team Overview Card */}
          <div className="rounded-2xl bg-white border-2 border-slate-200 p-4 shadow-sm">
            <h4 className="text-sm font-bold text-slate-900 mb-3 border-b border-slate-100 pb-2">Team Overview</h4>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] text-slate-500 font-semibold">Total Recharge</div>
                <div className="text-base font-black text-slate-900 mt-0.5">UGX 0</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] text-slate-500 font-semibold">Total Members</div>
                <div className="text-base font-black text-slate-900 mt-0.5">0</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] text-slate-500 font-semibold">Total Commission</div>
                <div className="text-base font-black text-slate-900 mt-0.5">UGX 0</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] text-slate-500 font-semibold">New Members Today</div>
                <div className="text-base font-black text-slate-900 mt-0.5">0</div>
              </div>
            </div>
          </div>

          {/* Team Members Section */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900 px-1">Team Members</h4>

            {/* L1 Card */}
            <div className="rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm">
              <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-4 flex items-center gap-3 text-white">
                <div className="w-10 h-10 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-white font-extrabold text-sm">
                  L1
                </div>
                <div>
                  <h5 className="text-white font-black text-base">Direct Referrals</h5>
                  <span className="text-xs text-emerald-100 font-bold">30% commission</span>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">MEMBERS</div>
                  <div className="text-lg font-black text-slate-900">0</div>
                </div>
                <button
                  onClick={() => setSelectedLevel(1)}
                  className="flex items-center gap-1 text-xs font-black text-emerald-700 hover:text-emerald-800 uppercase tracking-wide cursor-pointer"
                >
                  <span>CLICK TO VIEW MORE</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* L2 Card */}
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-900 font-bold text-xs">
                  L2
                </div>
                <div>
                  <h5 className="text-slate-900 font-bold text-sm">Level Two</h5>
                  <span className="text-xs text-slate-500 font-medium">2% commission</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <div>
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">MEMBERS</div>
                  <div className="text-base font-black text-slate-900">0</div>
                </div>
                <button
                  onClick={() => setSelectedLevel(2)}
                  className="flex items-center gap-1 text-xs font-black text-slate-500 hover:text-slate-900 uppercase tracking-wide cursor-pointer"
                >
                  <span>CLICK TO VIEW MORE</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* L3 Card */}
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-900 font-bold text-xs">
                  L3
                </div>
                <div>
                  <h5 className="text-slate-900 font-bold text-sm">Level Three</h5>
                  <span className="text-xs text-slate-500 font-medium">1% commission</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <div>
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">MEMBERS</div>
                  <div className="text-base font-black text-slate-900">0</div>
                </div>
                <button
                  onClick={() => setSelectedLevel(3)}
                  className="flex items-center gap-1 text-xs font-black text-slate-500 hover:text-slate-900 uppercase tracking-wide cursor-pointer"
                >
                  <span>CLICK TO VIEW MORE</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'bonus' && (
        <div className="space-y-4 animate-fade-in">
          {/* Team Bonus Header */}
          <div className="p-4 rounded-2xl bg-white border-2 border-slate-200 space-y-1 shadow-sm">
            <h3 className="text-lg font-black text-slate-900">Team Bonus</h3>
            <p className="text-xs text-slate-500">
              Team members can receive a team bonus when their total recharge amount reaches the specified threshold.
            </p>
          </div>

          {/* Bonus List Tasks */}
          <div className="space-y-3">
            {teamBonusTasks.map((task) => (
              <div 
                key={task.id}
                className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-sm">
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                  <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-black uppercase tracking-wider">
                    IN PROGRESS
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-1.5">
                    <span>Progress</span>
                    <span className="font-mono text-slate-900 font-bold">0/{task.threshold}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                    <div className="h-full bg-gradient-to-r from-emerald-600 to-teal-500 w-0 transition-all duration-500"></div>
                  </div>
                </div>

                <div className="pt-1">
                  <div className="w-full py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center text-slate-900 font-black text-sm flex items-center justify-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 inline-block"></span>
                    <span>{formatUGX(task.reward)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Detail Modal for Level Members */}
      {selectedLevel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-sm rounded-2xl bg-[#061a14] border border-emerald-900/60 p-5 shadow-2xl text-white">
            <div className="flex items-center justify-between pb-3 border-b border-emerald-950">
              <h3 className="text-base font-bold text-emerald-100">Level {selectedLevel} Members</h3>
              <button 
                onClick={() => setSelectedLevel(null)}
                className="p-1 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="py-8 text-center space-y-2">
              <Users className="w-10 h-10 text-emerald-500/40 mx-auto" />
              <p className="text-sm font-semibold text-zinc-300">No Level {selectedLevel} Members Yet</p>
              <p className="text-xs text-zinc-500">Share your referral link to build your team and unlock commissions.</p>
            </div>
            <button
              onClick={() => {
                setSelectedLevel(null);
                onOpenInvite();
              }}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-800 font-bold text-xs uppercase text-white shadow-md cursor-pointer"
            >
              Copy Invitation Link
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
