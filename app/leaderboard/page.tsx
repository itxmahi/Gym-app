"use client";

import { useEffect, useState } from "react";
import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { Trophy, Medal as MedalIcon, Star, ShieldCheck, Flame, Target, TrendingUp, User, Swords, Shield, Zap, ChevronRight, CheckCircle2 } from "lucide-react";

export default function Leaderboard() {
  const [board, setBoard] = useState<any[]>([]);
  const [me, setMe] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const run = async () => {
      try {
        const res = await fetch("/api/leaderboard");
        if (res.ok) {
           const data = await res.json();
           setBoard(data);
           setMe(data.find((u: any) => u.isMe));
        }
      } catch (err) { console.error(err); } finally { setLoading(false); }
    };
    run();
  }, []);

  const getTierColor = (tier: string) => {
    switch(tier) {
      case "Bronze": return "text-orange-400";
      case "Silver": return "text-gray-300 border-gray-300/30";
      case "Gold": return "text-yellow-400 border-yellow-400/30";
      case "Platinum": return "text-blue-300 border-blue-300/30";
      case "Diamond": return "text-blue-500 border-blue-500/30";
      case "Conqueror": return "text-[#00f0ff] animate-pulse border-[#00f0ff]/30";
      default: return "text-white";
    }
  };

  const getTierIcon = (tier: string) => {
    switch(tier) {
      case "Bronze": return "🥉";
      case "Silver": return "🥈";
      case "Gold": return "🥇";
      case "Platinum": return "💎";
      case "Diamond": return "💠";
      case "Conqueror": return "👑";
      default: return "👤";
    }
  };

  if (!mounted || loading) return <AppLayout><div className="flex h-[80vh] items-center justify-center font-black animate-pulse text-[#00f0ff]">SYNCHRONIZING GLOBAL WARRIORS...</div></AppLayout>;

  return (
    <AppLayout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-white to-[#00f0ff] uppercase tracking-tighter flex items-center gap-4">
             Global Leagues
          </h1>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-[9px] mt-2 italic shadow-sm">Dominate the iron board. Rise through the phases using Battle XP.</p>
        </div>
        <div className="flex gap-4">
           <GlassCard className="border-l-4 border-l-[#00f0ff] p-4 text-center min-w-[160px]">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Season</p>
              <p className="text-xl font-black text-white italic">THE ASCENSION</p>
           </GlassCard>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-40">
        <div className="lg:col-span-2 space-y-4">
           {board.map((user, index) => (
             <GlassCard key={user.id} className={`group relative overflow-hidden transition-all duration-500 border-l-4 ${
                user.isMe ? 'border-2 border-[#00f0ff] shadow-[0_0_20px_rgba(0,240,255,0.15)] bg-blue-500/5' : 
                index === 0 ? 'border-l-yellow-500 bg-yellow-500/5' : 
                index === 1 ? 'border-l-gray-300 border-l-4' :
                index === 2 ? 'border-l-orange-600 border-l-4' : 'border-l-white/10'
             }`}>
                <div className="flex items-center gap-6 relative z-10">
                   <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl shadow-inner ${
                      index === 0 ? 'bg-yellow-500 text-black shadow-yellow-500/30' : 
                      index === 1 ? 'bg-gray-400 text-black' :
                      index === 2 ? 'bg-orange-600 text-white' : 'bg-white/10 text-gray-400'
                   }`}>
                      {index + 1}
                   </div>
                   
                   <div className="flex-grow">
                      <div className="flex items-center gap-3">
                        <h3 className={`text-lg font-black uppercase tracking-tight ${user.isMe ? 'text-[#00f0ff]' : 'text-white'}`}>{user.name}</h3>
                        {user.isMe && <span className="text-[8px] font-black bg-blue-500 text-white px-2 py-0.5 rounded-full uppercase">You</span>}
                        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border text-[9px] font-black uppercase ${getTierColor(user.tier)}`}>
                           {getTierIcon(user.tier)} {user.rank}
                        </div>
                      </div>
                      <div className="flex gap-4 mt-2">
                        <div className="flex items-center gap-1.5 text-gray-500">
                           <Shield size={10} />
                           <span className="text-[9px] font-black uppercase tracking-widest">{user.consistency} DAYS ACCUMULATED</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-yellow-500/80">
                           <Zap size={10} />
                           <span className="text-[9px] font-black uppercase tracking-widest">{user.points.toLocaleString()} TOTAL XP</span>
                        </div>
                      </div>
                   </div>

                   <div className="flex flex-col items-center pr-4">
                      <p className="text-[9px] font-black text-gray-500 uppercase mb-2">Phase Rank</p>
                      <div className="flex gap-1">
                         {[5,4,3,2,1].map(p => (
                            <div key={p} className={`w-3 h-1.5 rounded-full transition-all ${user.phase === p ? 'bg-[#00f0ff] shadow-[0_0_10px_rgba(0,240,255,0.6)]' : p > user.phase ? 'bg-white/20' : 'bg-white/5'}`}></div>
                         ))}
                      </div>
                   </div>
                </div>
                {user.isMe && <div className="absolute inset-0 bg-blue-500/5 animate-pulse pointer-events-none"></div>}
             </GlassCard>
           ))}
        </div>

        {/* BATTLE CONTEXT SIDEBAR */}
        <div className="space-y-6">
           <GlassCard className="border-t-4 border-t-[#00f0ff] relative overflow-hidden p-8 shadow-2xl shadow-blue-500/10">
              <div className="absolute top-0 right-0 p-4 opacity-10"><Swords size={80} /></div>
              <h3 className="text-xl font-black uppercase tracking-tighter mb-8 flex items-center gap-2"><Trophy size={20} className="text-yellow-500"/> BATTLE LOGS</h3>
              
              {me ? (
                <div className="space-y-8">
                   <div className="p-6 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-3xl border border-blue-500/30 shadow-xl">
                      <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">Global Ranking</p>
                      <p className="text-4xl font-black text-white italic">#{board.findIndex(u => u.isMe) + 1}</p>
                      <p className="text-[10px] font-bold text-gray-500 uppercase mt-2 tracking-widest">POSITION STABLE</p>
                   </div>

                   <div className="space-y-4">
                      <div className="flex justify-between items-end">
                         <span className="text-[10px] font-black text-gray-400 uppercase">TIER PROGRESSION</span>
                         <span className="text-[10px] font-black text-yellow-500 uppercase italic">LEVEL {me.tier} Phase {me.phase}</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-0.5">
                         <div className="h-full bg-gradient-to-r from-blue-600 via-[#00f0ff] to-purple-600 rounded-full" style={{ width: `${(me.consistency % 50 / 50) * 100}%` }}></div>
                      </div>
                      <div className="flex justify-between text-[9px] font-black text-gray-600 uppercase italic">
                         <span>Iron Path</span>
                         <span>{50 - (me.consistency % 50)} Days to Promotion</span>
                      </div>
                   </div>

                   <div className="pt-6 border-t border-white/5">
                      <p className="text-[10px] font-black text-[#00f0ff] uppercase tracking-widest mb-4 flex items-center gap-2"><CheckCircle2 size={12}/> RECENT REWARDS</p>
                      <div className="grid grid-cols-4 gap-2">
                         {["🥉", "🥈", "🥇", "💎"].map((ico, i) => (
                            <div key={i} className={`h-12 flex items-center justify-center rounded-xl bg-white/5 border transition-all ${me.consistency >= (i+1)*50 ? 'border-yellow-500/30' : 'opacity-10 border-white/5'}`}>{ico}</div>
                         ))}
                      </div>
                   </div>
                </div>
              ) : (
                <div className="text-center py-10 opacity-20">
                   <User size={60} className="mx-auto mb-4" />
                   <p className="text-xs font-black uppercase">Syncing Warrior Identity...</p>
                </div>
              )}
           </GlassCard>

           <GlassCard className="bg-gradient-to-br from-purple-500/5 to-blue-500/5 border-purple-500/20">
              <h4 className="font-black text-purple-400 uppercase tracking-[0.2em] text-[10px] mb-4 flex items-center gap-2 italic"><Zap size={14}/> NEURAL INTEL</h4>
              <p className="text-[11px] text-gray-500 leading-relaxed font-bold italic uppercase">"Initial logs detected. You are currently established in the {me?.tier || '---'} League Phase {me?.phase || '---'}. Promotion algorithms are monitoring your daily consistent session logs for XP multipliers."</p>
           </GlassCard>
        </div>
      </div>
    </AppLayout>
  );
}
