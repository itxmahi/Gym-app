"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { CheckCircle2, Circle, Target, RefreshCcw, Trophy, MoreVertical, Info, Activity, Zap, BrainCircuit, X, Star, Crown, ShieldAlert, ChevronRight, Flame } from "lucide-react";

export default function Workouts() {
  const [goals, setGoals] = useState<any[]>([]);
  const [gamification, setGamification] = useState<any>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [metabolic, setMetabolic] = useState({ cal: 0, precision: 0 });
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const fetchData = async () => {
    try {
      const [goalRes, gamRes, leadRes, metaRes] = await Promise.all([
        fetch("/api/workout-goals"),
        fetch("/api/gamification"),
        fetch("/api/leaderboard"),
        fetch("/api/consume?type=diet")
      ]);
      
      if (goalRes.ok) setGoals(await goalRes.json());
      if (gamRes.ok) setGamification(await gamRes.json());
      if (leadRes.ok) setLeaderboard(await leadRes.json());
      
      const metaData = metaRes.ok ? await metaRes.json() : { totalToday: 0 };
      setMetabolic({ cal: metaData.totalToday || 0, precision: 0 });
    } catch (err) {
      console.error("Failed to fetch workout data", err);
    } finally {
      setLoading(false);
    }
  };

  const CircularProgress = ({ percentage, color, icon: Icon, label }: { percentage: number, color: string, icon: any, label?: string }) => {
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;
    return (
      <div className="relative flex items-center justify-center w-28 h-28">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="56" cy="56" r={radius} stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
          <circle cx="56" cy="56" r={radius} stroke={color} strokeWidth="8" fill="transparent" strokeDasharray={circumference} strokeDashoffset={offset} className="transition-all duration-1000 ease-out" strokeLinecap="round" />
        </svg>
        <div className="absolute flex flex-col items-center">
          <Icon size={20} color={color} className={percentage > 0 ? "animate-pulse" : ""} />
          <span className="text-xs font-black">{mounted ? `${Math.round(percentage)}%` : '0%'}</span>
          {label && <span className="text-[7px] font-black uppercase text-gray-500">{label}</span>}
        </div>
      </div>
    );
  };

  useEffect(() => {
    setMounted(true);
    fetchData();
  }, []);

  const completeGoal = async (id: string, name: string) => {
    const res = await fetch("/api/workout-goals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ goalId: id, action: "complete", workoutName: name })
    });
    if (res.ok) fetchData();
  };

  const resetWeek = async () => {
    const res = await fetch("/api/workout-goals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reset" })
    });
    if (res.ok) fetchData();
  };

  const { evolution, totalXP = 0, uniqueDays = 0, medals = [] } = gamification || {};
  const trainingGoals = goals.filter(g => !g.name.toLowerCase().includes("rest") && !g.name.toLowerCase().includes("free"));
  const completedCount = trainingGoals.filter(g => g.completed).length;
  const isWeekComplete = completedCount === trainingGoals.length && trainingGoals.length > 0;
  const workoutProgress = Math.round((completedCount / Math.max(1, trainingGoals.length)) * 100);
  const ascensionProgress = Math.min(100, (uniqueDays / 300) * 100);

  if (!mounted || loading) return <AppLayout><div className="flex h-[80vh] items-center justify-center text-[#00f0ff] animate-pulse font-black italic text-xl">BOOTING MATRIX CORE...</div></AppLayout>;

  return (
    <AppLayout>
      {/* 300 DAY TARGET BAR */}
      <div className="mb-12 group">
        <div className="flex justify-between items-end mb-4">
          <div>
            <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] mb-1 italic">300 Days Conqueror Protocol</p>
            <h2 className="text-4xl font-black text-white uppercase italic tracking-tighter shadow-blue-500/10">Ascension Path: Day {uniqueDays}</h2>
          </div>
          <div className="flex items-center gap-2 text-[#00f0ff] font-black italic">
            <Zap size={18} className="animate-pulse" />
            <span className="text-2xl">{Math.round(ascensionProgress)}%</span>
          </div>
        </div>
        <div className="h-4 w-full bg-black/40 rounded-full overflow-hidden border border-white/10 p-1 shadow-[0_0_30px_rgba(30,58,138,0.2)]">
          <div 
            className="h-full bg-gradient-to-r from-blue-700 via-[#00f0ff] to-purple-700 rounded-full transition-all duration-[2000ms] shadow-[0_0_20px_rgba(0,240,255,0.6)]"
            style={{ width: `${ascensionProgress}%` }}
          ></div>
        </div>
        <div className="flex justify-between mt-3 text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] italic">
           <span>Initiation Protocol</span>
           <div className="flex items-center gap-2 text-blue-500/50">
              <Star size={12} />
              <span>Conqueror Level Reached: 300 Units</span>
           </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 uppercase tracking-tighter leading-none italic">The 7-Day Cycle</h1>
          <div className="text-gray-500 font-bold text-[11px] uppercase tracking-[0.25em] mt-2 flex items-center gap-2 italic">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            Arnold's discipline framework. Push beyond failure.
          </div>
        </div>
        <button
          onClick={resetWeek}
          className="w-full md:w-auto flex items-center justify-center gap-3 bg-white/5 border border-white/10 px-8 py-5 rounded-[2rem] hover:bg-white/10 transition-all text-[11px] font-black uppercase tracking-[0.3em] text-[#00f0ff] shadow-[0_0_30px_rgba(0,240,255,0.1)] active:scale-95 group"
        >
          <RefreshCcw size={18} className="group-hover:rotate-180 transition-transform duration-700" /> Cycle Matrix
        </button>
      </div>

      {isWeekComplete && (
        <div className="mb-10 animate-in zoom-in-95 duration-700">
          <GlassCard className="bg-green-500/10 border-green-500/30 py-10 text-center flex flex-col items-center gap-5 shadow-2xl shadow-green-500/10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-transparent"></div>
            <Trophy size={80} className="text-yellow-500 drop-shadow-[0_0_25px_rgba(234,179,8,0.7)]" />
            <div>
              <h2 className="text-4xl font-black text-white uppercase tracking-tighter shadow-sm italic">Week Fully Conquered</h2>
              <p className="text-green-400 font-black uppercase tracking-[0.3em] text-[11px] mt-2 italic flex items-center justify-center gap-2">
                 <Target size={14} /> Matrix Synchronized. Target the Next Cycle.
              </p>
            </div>
          </GlassCard>
        </div>
      )}

      {/* PROGRESS OVERVIEW */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
        <GlassCard className="group flex items-center justify-between p-10 border-l-4 border-l-[#00f0ff] hover:bg-white/10 transition-all duration-500 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity"><Activity size={100} /></div>
          <div className="relative z-10">
            <p className="text-[11px] font-black text-gray-500 uppercase tracking-[0.3em] mb-3">Cycle Discipline Sync</p>
            <h3 className="text-5xl font-black text-white italic">{completedCount} <span className="text-base font-normal text-gray-600 tracking-widest">/ {trainingGoals.length} UNITS</span></h3>
          </div>
          <div className={`text-5xl font-black italic p-4 rounded-full border border-white/5 bg-black/20 ${completedCount === trainingGoals.length ? 'text-[#00f0ff] shadow-[0_0_20px_rgba(0,240,255,0.3)]' : 'text-gray-600'}`}>
            {Math.round((completedCount / Math.max(1, trainingGoals.length)) * 100)}%
          </div>
        </GlassCard>
        
        <GlassCard className="p-10 border-l-4 border-l-orange-500 hover:bg-white/10 transition-all duration-500 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity"><Trophy size={100} /></div>
          <p className="text-[11px] font-black text-gray-500 uppercase tracking-[0.3em] mb-6 italic">Hypertrophy Evolution Blueprint</p>
          <div className="flex gap-2.5 h-6 w-full bg-black/40 rounded-full overflow-hidden border border-white/5 p-1.5 shadow-inner">
            {trainingGoals.map((g, i) => (
              <div key={i} className={`h-full flex-1 rounded-full transition-all duration-1000 ${g.completed ? 'bg-gradient-to-r from-red-600 to-orange-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 'bg-white/5'}`}></div>
            ))}
          </div>
          <div className="flex justify-between mt-3 px-1">
             {[...Array(trainingGoals.length)].map((_, i) => <div key={i} className={`w-1 h-1 rounded-full ${i < completedCount ? 'bg-orange-500 shadow-[0_0_5px_orange]' : 'bg-gray-800'}`}></div>)}
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-32">
        {goals.map((g) => {
          const isRestDay = g.name.toLowerCase().includes("rest") || g.name.toLowerCase().includes("free");
          
          return (
            <div
              key={g.id}
              className={`text-left w-full group relative ${isRestDay ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <button
                disabled={g.completed || isRestDay}
                onClick={() => completeGoal(g.id, g.name)}
                className="w-full text-left outline-none"
              >
                <GlassCard className={`h-full relative overflow-hidden transition-all duration-700 border border-white/5 ${g.completed ? 'opacity-50 grayscale scale-[0.98]' : isRestDay ? 'bg-blue-900/10 shadow-inner border-blue-500/10' : 'hover:scale-[1.05] hover:border-[#00f0ff]/50 hover:shadow-[0_0_40px_rgba(0,240,255,0.1)] active:scale-[0.95]'}`}>
                  {/* Neon Glow on Top */}
                  {!g.completed && !isRestDay && <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00f0ff]/50 to-transparent group-hover:via-[#00f0ff] transition-all"></div>}
                  
                  <div className="flex flex-col h-full relative z-10 p-4">
                    <div className="flex justify-between items-start mb-10">
                      <div className={`p-5 rounded-3xl transition-all duration-700 ${g.completed ? 'bg-green-500/10 text-green-500' : isRestDay ? 'bg-blue-500/20 text-blue-500' : 'bg-red-500/10 text-red-500 group-hover:bg-[#00f0ff]/10 group-hover:text-[#00f0ff] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.2)] transform group-hover:rotate-12'}`}>
                        <Activity size={32} />
                      </div>
                      <div className="p-2 bg-black/20 rounded-xl backdrop-blur-md border border-white/5">
                        {g.completed ? (
                          <CheckCircle2 size={24} className="text-green-500 animate-in fade-in zoom-in duration-1000" />
                        ) : isRestDay ? (
                          <Zap size={24} className="text-blue-500 animate-pulse" />
                        ) : (
                          <Target size={24} className="text-gray-800 group-hover:text-[#00f0ff] transition-all duration-500 group-hover:scale-125" />
                        )}
                      </div>
                    </div>
 
                    <div className="mb-3">
                      <p className={`text-[11px] font-black uppercase tracking-[0.4em] mb-1 italic ${isRestDay ? 'text-blue-500' : 'text-[#00f0ff] group-hover:text-white transition-colors'}`}>{g.day}</p>
                      <h3 className={`text-3xl font-black uppercase tracking-tighter leading-none ${g.completed ? 'text-gray-600 italic' : 'text-white'}`}>
                        {g.name}
                      </h3>
                    </div>
                    <p className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.25em] italic">{g.target}</p>
 
                    <div className="mt-10 pt-8 border-t border-white/5">
                      {g.completed ? (
                        <div className="flex items-center justify-between">
                          <p className="text-[11px] font-black text-green-500 uppercase tracking-[0.2em] flex items-center gap-2 italic">
                            <ShieldCheck size={14} /> Protocol Locked
                          </p>
                          <p className="text-[10px] font-black text-gray-700 uppercase tracking-widest">{new Date(g.lastDone).toLocaleDateString()}</p>
                        </div>
                      ) : (
                        <div className={`flex items-center justify-between text-[11px] font-black uppercase tracking-[0.3em] italic transition-all duration-500 ${isRestDay ? 'text-blue-600' : 'text-gray-600 group-hover:text-[#00f0ff] group-hover:translate-x-3'}`}>
                          {isRestDay ? 'Standby Matrix' : 'Initiate Session'} <ChevronRight size={18} className={isRestDay ? 'text-blue-700' : "group-hover:text-[#00f0ff]"} />
                        </div>
                      )}
                    </div>
                  </div>
 
                  {/* LARGE BG TEXT */}
                  <div className={`absolute -bottom-6 -right-6 text-9xl font-black select-none pointer-events-none uppercase tracking-tighter italic transition-all duration-1000 ${g.completed ? 'text-green-500/[0.02]' : isRestDay ? 'text-blue-500/[0.03]' : 'text-white/[0.02] group-hover:text-[#00f0ff]/[0.05] group-hover:translate-x-2 group-hover:-translate-y-2'}`}>
                    {isRestDay ? 'Rest' : 'Train'}
                  </div>
                </GlassCard>
              </button>
            </div>
          );
        })}

        {/* EXTRA CARD 1: UPDATED LEADERBOARD */}
        <div className="hidden lg:block">
           <GlassCard className="h-full border border-[#00f0ff]/20 bg-[#00f0ff]/[0.02] p-8 flex flex-col justify-between shadow-2xl relative group overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-[100px] opacity-10 group-hover:opacity-20 transition-opacity"></div>
              <div>
                <div className="flex items-center justify-between mb-10">
                   <h3 className="text-xl font-black text-white uppercase tracking-tighter flex items-center gap-3 italic"><Crown size={24} className="text-yellow-500 drop-shadow-[0_0_5px_orange]" /> Matrix Elite</h3>
                   <div className="h-2 w-2 rounded-full bg-blue-500 animate-ping"></div>
                </div>
                
                <div className="space-y-4">
                   {leaderboard.slice(0, 5).map((u, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, x: -10 }} 
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        onClick={() => setSelectedUser(u)}
                        className={`flex justify-between items-center p-4 rounded-2xl border transition-all cursor-pointer select-none group/user ${u.isMe ? 'bg-[#00f0ff]/10 border-[#00f0ff]/30 shadow-lg' : 'bg-black/20 border-white/5 hover:border-white/20 hover:bg-white/5'}`}
                      >
                         <div className="flex items-center gap-4">
                            <span className={`text-xs font-black italic ${i === 0 ? 'text-yellow-500' : i === 1 ? 'text-gray-400' : i === 2 ? 'text-orange-500' : 'text-gray-700'}`}>0{i+1}</span>
                            <div className="text-left">
                               <p className={`text-[11px] font-black uppercase tracking-widest ${u.isMe ? "text-[#00f0ff]" : "text-white"}`}>{u.name.split('@')[0]}</p>
                               <p className="text-[8px] font-black text-gray-500 uppercase mt-0.5 tracking-widest">{u.tier} {u.phase}</p>
                            </div>
                         </div>
                         <div className="text-right">
                            <p className="text-[11px] font-black text-[#00f0ff] group-hover/user:scale-110 transition-transform tracking-tighter">{u.points.toLocaleString()} XP</p>
                         </div>
                      </motion.div>
                   ))}
                </div>
              </div>
              
              <div className="mt-10 pt-6 border-t border-white/5">
                 <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] italic text-center group-hover:text-blue-400 transition-colors">Global Hierarchy Refreshed</p>
              </div>
           </GlassCard>
        </div>

        {/* EXTRA CARD 2: XP DOSSIER */}
        <div className="hidden lg:block lg:col-span-1">
           <GlassCard className="h-full border border-green-500/20 bg-green-500/[0.02] p-8 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-green-600 rounded-full blur-[100px] opacity-10 group-hover:opacity-20 transition-opacity"></div>
              <div>
                <div className="flex items-center justify-between mb-10">
                   <h3 className="text-xl font-black text-white uppercase tracking-tighter flex items-center gap-3 italic"><BrainCircuit size={24} className="text-green-500" /> XP Protocol</h3>
                   <Zap size={18} className="text-[#00f0ff] animate-pulse" />
                </div>
                <div className="space-y-5">
                   <div className="p-4 bg-black/40 border border-white/10 rounded-2xl group-hover:shadow-[0_0_20px_rgba(0,240,255,0.05 transition-all shadow-inner">
                      <p className="text-[10px] font-black text-[#00f0ff] uppercase tracking-[0.2em]">Day Multiplier</p>
                      <p className="text-3xl font-black text-white mt-1 italic tracking-tighter">+500 <span className="text-[10px] text-gray-500 font-normal ml-1">XP / UNIT</span></p>
                      <p className="text-[9px] text-gray-500 font-black uppercase mt-2 italic flex items-center gap-2"><Target size={10} /> Sync: 24h Threshold Required</p>
                   </div>
                   
                   <div className="p-4 bg-black/40 border border-white/10 rounded-2xl group-hover:border-purple-500/30 transition-all shadow-inner">
                      <div className="flex justify-between items-start mb-3">
                         <div>
                            <p className="text-[10px] font-black text-purple-400 uppercase tracking-[0.2em]">Phase Shift</p>
                            <p className="text-3xl font-black text-white mt-1 italic tracking-tighter">10 <span className="text-[10px] text-gray-500 font-normal ml-1">DAYS / SEGMENT</span></p>
                         </div>
                         <Crown size={20} className="text-purple-600 opacity-30" />
                      </div>
                      
                      {gamification?.evolution && (
                         <div className="mt-4 pt-4 border-t border-white/5">
                            <div className="flex justify-between text-[9px] font-black uppercase mb-2">
                               <span className="text-gray-600">JUMP PROGRESSION</span>
                               <span className="text-[#00f0ff]">{gamification.evolution.daysToNextPhase} Session Target</span>
                            </div>
                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden shadow-inner flex items-center px-0.5">
                               <div className="h-0.5 bg-gradient-to-r from-blue-700 to-[#00f0ff] rounded-full shadow-[0_0_10px_rgba(0,240,255,0.8)]" style={{ width: `${gamification.evolution.phaseProgress}%` }}></div>
                            </div>
                         </div>
                      )}
                   </div>

                   <div className="p-4 bg-red-900/10 border border-red-500/10 rounded-2xl hover:bg-red-900/20 transition-all border-dashed">
                      <p className="text-[10px] font-black text-red-400 uppercase tracking-[0.2em] flex items-center gap-2"><ShieldAlert size={14} /> Decay Penalty</p>
                      <p className="text-3xl font-black text-white mt-1 italic tracking-tighter">-500 <span className="text-[10px] text-gray-500 font-normal ml-1">XP / 0% ACTIVITY</span></p>
                      <p className="text-[9px] text-gray-600 font-black uppercase mt-2 leading-tight italic">Warning: Applied after 48h idle status. Defend your rank position daily.</p>
                   </div>
                </div>
              </div>
              <div className="mt-8 text-[9px] font-black text-gray-700 uppercase tracking-[0.3em] flex items-center justify-center gap-4 border border-white/5 py-2 rounded-xl">
                 <ShieldCheck size={12} /> PROTOCOL ENFORCED <ShieldCheck size={12} />
              </div>
           </GlassCard>
        </div>
      </div>

      {/* USER DETAIL MODAL */}
      <AnimatePresence>
        {selectedUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-md relative"
            >
              <GlassCard className="p-10 border-2 border-[#00f0ff]/30 shadow-[0_0_100px_rgba(0,240,255,0.2)] relative overflow-hidden">
                <button 
                  onClick={() => setSelectedUser(null)}
                  className="absolute top-6 right-6 p-2 bg-white/5 rounded-full hover:bg-red-500 transition-colors group z-20"
                >
                  <X size={20} className="text-gray-500 group-hover:text-white" />
                </button>

                <div className="relative z-10 text-center">
                   <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-blue-600 to-purple-900 rounded-[2rem] flex items-center justify-center text-5xl shadow-[0_0_40px_rgba(59,130,246,0.3)] border border-white/20">
                      {selectedUser.id === 'user_4' ? '👑' : selectedUser.tier === 'Bronze' ? '🥉' : selectedUser.tier === 'Silver' ? '🥈' : '🎖️'}
                   </div>
                   
                   <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-1 italic">{selectedUser.name}</h2>
                   <p className="text-[11px] font-black text-[#00f0ff] uppercase tracking-[0.3em] mb-10 italic">{selectedUser.rank} ELITE</p>
                   
                   <div className="grid grid-cols-2 gap-4 text-left">
                      <div className="p-5 bg-white/5 border border-white/10 rounded-2xl shadow-inner">
                         <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Total Power</p>
                         <p className="text-2xl font-black text-white italic">{selectedUser.points.toLocaleString()} <span className="text-[10px] text-blue-500 font-normal tracking-wide ml-1 uppercase">XP</span></p>
                      </div>
                      <div className="p-5 bg-white/5 border border-white/10 rounded-2xl shadow-inner">
                         <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Consitency</p>
                         <p className="text-2xl font-black text-white italic">{selectedUser.consistency} <span className="text-[10px] text-green-500 font-normal tracking-wide ml-1 uppercase">DAYS</span></p>
                      </div>
                   </div>

                   <div className="mt-8 p-6 bg-black/40 rounded-3xl border border-white/5 text-left relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-5"><Zap size={40} /></div>
                      <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-3">Ascension Readiness</p>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden mb-3">
                         <div className="h-full bg-gradient-to-r from-blue-500 to-[#00f0ff] shadow-[0_0_10px_#00f0ff]" style={{ width: `${Math.min(100, (selectedUser.consistency / 300) * 100)}%` }}></div>
                      </div>
                      <div className="flex justify-between text-[10px] font-black tracking-widest">
                         <span className="text-[#00f0ff] italic">SYNC STATUS: {Math.round((selectedUser.consistency / 300) * 100)}%</span>
                         <span className="text-gray-500">Day {selectedUser.consistency} of 300</span>
                      </div>
                   </div>

                   <button 
                      onClick={() => setSelectedUser(null)}
                      className="mt-10 w-full py-5 bg-white/5 border border-white/10 rounded-[1.5rem] hover:bg-white/10 transition-all text-xs font-black uppercase tracking-[0.4em] italic text-gray-400 hover:text-white"
                   >
                      Exit Dossier
                   </button>
                </div>

                {/* Decorative BG */}
                <div className="absolute -bottom-10 -left-10 text-[120px] font-black text-white/[0.02] select-none pointer-events-none uppercase tracking-tighter italic whitespace-nowrap">MATRIX ELITE</div>
              </GlassCard>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AppLayout>
  );
}

function ShieldCheck({ size, className }: { size: number, className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
