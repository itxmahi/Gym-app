"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import {
  Flame, Activity as ActivityIcon, Trophy, TrendingUp, Zap, Target,
  BrainCircuit, ShieldCheck, Star, CheckCircle2, ChevronRight,
  Medal, Award, Crown, Diamond as DiamondIcon, Utensils,
  Settings, Droplet, Clock, RefreshCcw
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);
  const [data, setData] = useState<any>(null);
  const [metabolic, setMetabolic] = useState({ cal: 0, precision: 0 });
  const [workoutProgress, setWorkoutProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [resetting, setResetting] = useState(false);

  const fetchMatrix = async () => {
    try {
      const [gamRes, goalRes, metaRes, precRes] = await Promise.all([
        fetch("/api/gamification"),
        fetch("/api/workout-goals"),
        fetch("/api/consume?type=diet"),
        fetch("/api/consume?type=shake")
      ]);

      if (gamRes.ok) setData(await gamRes.json());

      if (goalRes.ok) {
        const allGoals = await goalRes.json();
        const trainingGoals = allGoals.filter((g: any) => 
          !g.name.toLowerCase().includes("rest") && 
          !g.name.toLowerCase().includes("free")
        );
        const completed = trainingGoals.filter((g: any) => g.completed).length;
        setWorkoutProgress(Math.round((completed / Math.max(1, trainingGoals.length)) * 100));
      }

      const metaData = metaRes.ok ? await metaRes.json() : { totalToday: 0 };
      const precData = precRes.ok ? await precRes.json() : { totalToday: 0 };
      setMetabolic({ cal: metaData.totalToday || 0, precision: precData.totalToday || 0 });

    } catch (err) { console.error("Matrix Sync Error", err); }
    finally { setLoading(false); }
  };

  const resetXP = async () => {
    if (!confirm("CRITICAL PROTOCOL: Reset all progress logs for the entire team? This will purge XP, metabolic logs, and training history.")) return;
    setResetting(true);
    try {
      const res = await fetch("/api/gamification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset-all" })
      });
      if (res.ok) {
        await fetchMatrix();
        alert("SYSTEM PURGE COMPLETE: Neural links reset.");
      }
    } catch (err) { console.error("Reset Failed", err); }
    finally { setResetting(false); }
  };

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    setMounted(true);
    fetchMatrix();

    // Poll for live updates every 30 seconds
    const interval = setInterval(fetchMatrix, 30000);
    
    // Ticking clock
    const clock = setInterval(() => setCurrentTime(new Date()), 1000);
    
    return () => {
      clearInterval(interval);
      clearInterval(clock);
    };
  }, []);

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
          <span className="text-xs font-black">{mounted ? `${percentage}%` : '0%'}</span>
          {label && <span className="text-[7px] font-black uppercase text-gray-500">{label}</span>}
        </div>
      </div>
    );
  };

  if (!mounted || loading) return <AppLayout><div className="flex h-[80vh] items-center justify-center text-[#00f0ff] animate-pulse font-black italic uppercase tracking-widest">ESTABLISHING REAL-TIME NEURAL SYNC...</div></AppLayout>;

  const { evolution, totalXP = 0, uniqueDays = 0, remains = 0, medals = [] } = data || {};

  return (
    <AppLayout>
      {/* CONGRATULATIONS NOTIFICATION OVERLAY */}
      <AnimatePresence>
        {evolution?.justUnlocked && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed top-10 left-0 w-full z-[100] flex justify-center pointer-events-none px-4"
          >
            <div className="bg-[#39ff14] text-black px-10 py-6 rounded-[2.5rem] font-black uppercase italic shadow-[0_0_80px_rgba(57,255,20,0.6)] flex items-center gap-6 border-4 border-black/10">
              <div className="bg-black/10 p-4 rounded-full animate-bounce">
                <Trophy size={40} />
              </div>
              <div>
                <p className="text-[10px] leading-none mb-1 opacity-70 tracking-widest">ACHIEVEMENT UNLOCKED</p>
                <p className="text-2xl leading-tight">Congratulations! You Won the {evolution.unlockedMedal} Medal</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-[#00f0ff]/10 px-3 py-1 rounded-full border border-[#00f0ff]/20">
               <div className="text-[8px] font-black text-[#00f0ff] uppercase tracking-[0.2em] flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-ping"></div>
                  System Sync: {currentTime.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()} | {currentTime.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
               </div>
            </div>
          </div>
          <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase leading-none">Athletic <span className="text-[#00f0ff]">Matrix</span></h1>
          <div className="flex items-center gap-3 mt-4">
            <p className="text-gray-500 font-bold uppercase tracking-widest text-[9px] italic flex items-center gap-2">
              Current Rank: <span className="text-[#00f0ff] uppercase">{evolution?.tier}</span>
            </p>
            <div className="h-1 w-1 bg-gray-700 rounded-full"></div>
            <p className="text-yellow-500 font-bold uppercase tracking-widest text-[9px] flex items-center gap-1">
              <Zap size={10} fill="currentColor" /> {totalXP?.toLocaleString()} LIFETIME XP
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2 text-right">
          <div>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">Matrix Completion</p>
            <p className="text-2xl font-black text-[#00f0ff] italic tracking-tight">{uniqueDays} / 300 DAYS</p>
          </div>
          <button 
            onClick={resetXP}
            disabled={resetting}
            className={`flex items-center gap-2 text-[8px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg border border-red-500/30 text-red-500 hover:bg-red-500/10 transition-all ${resetting ? 'animate-pulse opacity-50' : ''}`}
          >
            <RefreshCcw size={10} className={resetting ? 'animate-spin' : ''} />
            {resetting ? 'PURGING...' : 'RESET GLOBAL XP'}
          </button>
        </div>
      </div>

      {/* EVOLUTION HUB - MAIN PROGRESSION */}
      <GlassCard className="group relative overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(0,240,255,0.1)] p-10 mb-12 hover:border-[#00f0ff]/30 transition-all duration-700">
        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:rotate-180 transition-transform duration-[2000ms]"><BrainCircuit size={100} className="text-[#00f0ff]" /></div>

        <div className="relative z-10">
          <div className="text-[10px] font-black text-blue-400 uppercase tracking-[0.4em] mb-10 italic flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div> EVOLUTION HUB PROTOCOL V2
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* CIRCULAR MEDAL GAUGE */}
            <div className="relative">
              <div className="relative w-56 h-56 flex items-center justify-center scale-110">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="112" cy="112" r="95" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/5" />
                  <circle cx="112" cy="112" r="95" stroke="#00f0ff" strokeWidth="12" fill="transparent" strokeDasharray={597} strokeDashoffset={597 - (597 * (evolution?.medalProgress || 0)) / 100} className="transition-all duration-1000 ease-out" strokeLinecap="round" />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-7xl mb-2 drop-shadow-[0_0_20px_rgba(0,240,255,0.4)]">{evolution?.icon}</span>
                  <span className="text-[10px] font-black uppercase text-gray-500 tracking-[0.2em]">Tier Target</span>
                  <span className="text-xs font-black text-white italic mt-1">{evolution?.tier}</span>
                </div>
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-black/60 border border-white/10 px-6 py-2 rounded-2xl backdrop-blur-md">
                <p className="text-[9px] font-black text-[#00f0ff] uppercase tracking-widest text-center">Day {uniqueDays}</p>
              </div>
            </div>

            {/* PROGRESS DATA */}
            <div className="flex-1 w-full space-y-10">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-7xl font-black italic text-white uppercase tracking-tighter leading-none mb-3">
                    PHASE <span className="text-[#00f0ff]">{evolution?.phase}</span>
                  </h3>
                  <p className="text-xs font-black text-gray-500 uppercase tracking-widest flex items-center gap-2 italic">
                    Next Evolution in <span className="text-white">{evolution?.daysToNextMedal} Days</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">XP Points</p>
                  <p className="text-5xl font-black text-[#00f0ff] italic tracking-tighter tabular-nums drop-shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                    {totalXP?.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* PREMIUM PROGRESS BAR */}
              <div className="space-y-6">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-500">
                  <span>Medal Achievement Matrix</span>
                  <span className="text-[#00f0ff] group-hover:animate-pulse">{Math.round(evolution?.medalProgress || 0)}% Synchronized</span>
                </div>

                <div className="h-5 bg-black/40 border border-white/5 rounded-full overflow-hidden p-1 shadow-inner relative group/bar">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.max(2, evolution?.medalProgress || 0)}%` }}
                    className="h-full bg-gradient-to-r from-blue-700 via-[#00f0ff] to-blue-400 rounded-full shadow-[0_0_25px_rgba(0,240,255,0.5)] relative"
                  >
                    <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,rgba(255,255,255,0.1)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.1)_50%,rgba(255,255,255,0.1)_75%,transparent_75%,transparent)] bg-[length:20px_20px] animate-[slide_1s_linear_infinite]"></div>
                  </motion.div>
                </div>

                {/* REMAINING STATS CARDS */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/5 p-5 rounded-3xl flex items-center justify-between group/card hover:bg-[#00f0ff]/5 hover:border-[#00f0ff]/20 transition-all">
                    <div>
                      <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">Wait Period</p>
                      <p className="text-xl font-black text-white italic tracking-tighter">{evolution?.daysToNextMedal} DAYS LEFT</p>
                    </div>
                    <Clock size={20} className="text-gray-700 group-hover/card:text-[#00f0ff] transition-colors" />
                  </div>
                  <div className="bg-white/5 border border-white/5 p-5 rounded-3xl flex items-center justify-between group/card hover:bg-purple-500/5 hover:border-purple-500/20 transition-all">
                    <div>
                      <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1 group-hover/card:text-purple-400">XP Deficit</p>
                      <p className="text-xl font-black text-white italic tracking-tighter">{evolution?.xpToNextMedal?.toLocaleString()} XP REMAINING</p>
                    </div>
                    <Zap size={20} className="text-gray-700 group-hover/card:text-purple-500 transition-colors" />
                  </div>
                </div>
              </div>

              {/* PHASE SEGMENT TRACKER */}
              <div className="flex gap-3 h-2.5">
                {[5, 4, 3, 2, 1].map(phi => (
                  <div key={phi} className={`flex-1 rounded-full transition-all duration-700 ${evolution?.phase === phi ? 'bg-[#00f0ff] shadow-[0_0_15px_#00f0ff] scale-y-125' : phi > evolution?.phase ? 'bg-blue-600/30' : 'bg-white/10'}`}></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* PERFORMANCE GAUGES */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <GlassCard className="flex flex-col items-center py-6 border-b-2 border-b-red-500/40 hover:bg-red-500/10 transition-all">
              <CircularProgress percentage={Math.min(100, (metabolic.cal / 2500) * 100)} color="#ff3b3b" icon={Flame} label="Metabolic" />
              <p className="mt-4 text-[9px] font-black uppercase text-gray-500">{metabolic.cal} KCAL</p>
            </GlassCard>
            <GlassCard className="flex flex-col items-center py-6 border-b-2 border-b-[#00f0ff]/40 hover:bg-[#00f0ff]/10 transition-all">
              <CircularProgress percentage={Math.min(100, (uniqueDays / 300) * 100)} color="#00f0ff" icon={Target} label="Path" />
              <p className="mt-4 text-[9px] font-black uppercase text-gray-500">DAY {uniqueDays}</p>
            </GlassCard>
            <GlassCard className="flex flex-col items-center py-6 border-b-2 border-b-purple-500/40 hover:bg-purple-500/10 transition-all">
              <CircularProgress percentage={Math.min(100, (totalXP / (uniqueDays * 500 || 1)) * 100)} color="#a855f7" icon={Zap} label="Sync" />
              <p className="mt-4 text-[9px] font-black uppercase text-gray-500">{totalXP?.toLocaleString()} XP</p>
            </GlassCard>
            <GlassCard className="flex flex-col items-center py-6 border-b-2 border-b-[#39ff14]/40 hover:bg-[#39ff14]/10 transition-all">
              <CircularProgress percentage={workoutProgress} color="#39ff14" icon={ActivityIcon} label="Split" />
              <p className="mt-4 text-[9px] font-black uppercase text-gray-500">{workoutProgress}% SYNCED</p>
            </GlassCard>
          </div>

          {/* MILESTONE GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {medals.slice(0, 6).map((m: any, i: number) => (
              <div key={i} className={`p-6 rounded-[2rem] border transition-all duration-700 relative overflow-hidden group ${m.earned ? 'bg-white/5 border-[#00f0ff]/20' : 'bg-transparent border-white/5 opacity-30 grayscale'}`}>
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity"><BadgeIcon index={i} /></div>
                <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-500">{m.icon}</div>
                <p className="text-[10px] font-black text-white uppercase tracking-widest">{m.name} Elite</p>
                <p className="text-[8px] font-bold text-gray-500 uppercase mt-2">{m.earned ? 'Mission Accomplished' : `Target: Day ${m.dayReq}`}</p>
                {m.earned && <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-ping"></div>}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-1 space-y-8">
          {/* HALL OF HONOR */}
          <GlassCard className="p-8 border border-yellow-500/20 bg-yellow-500/[0.03]">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-black uppercase italic flex items-center gap-3"><Trophy className="text-yellow-500" /> Hall of Honor</h3>
            </div>
            <div className="space-y-4">
              {medals.map((m: any, i: number) => (
                <div key={i} className={`flex items-center gap-5 p-4 rounded-3xl border transition-all duration-500 ${m.earned ? 'bg-white/5 border-yellow-500/20 shadow-lg' : 'bg-transparent border-white/5 opacity-10'}`}>
                  <span className="text-3xl">{m.icon}</span>
                  <div>
                    <p className="text-xs font-black text-white uppercase tracking-tighter">{m.name} Legend</p>
                    <p className="text-[8px] font-bold text-gray-500 uppercase">{m.earned ? 'Legendary Status' : 'Locked'}</p>
                  </div>
                  {m.earned && <CheckCircle2 size={16} className="text-yellow-500 ml-auto" />}
                </div>
              ))}
            </div>
          </GlassCard>

          {/* SYSTEM TRANSMISSION */}
          <GlassCard className="p-8 border-l-4 border-l-blue-500 bg-blue-500/[0.02]">
            <div className="flex gap-4">
              <BrainCircuit size={24} className="text-blue-500 shrink-0" />
              <p className="text-[9px] font-bold text-gray-500 uppercase italic leading-relaxed">
                "Physique optimization protocols are currenty syncing at {Math.round((uniqueDays / 300) * 100)}% efficiency. Day {uniqueDays} window is active. Maintain corporal discipline for next evolution."
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </AppLayout>
  );
}

function BadgeIcon({ index }: { index: number }) {
  const icons = [Award, ShieldCheck, Star, Zap, ActivityIcon, Crown];
  const Icon = icons[index % icons.length];
  return <Icon size={40} />;
}
