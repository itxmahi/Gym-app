import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { readJSON } from "@/lib/filedb";
import { Utensils, Zap, Droplet, Flame, Target, ChevronRight, Activity, Clock, ShieldCheck, HeartPulse } from "lucide-react";

export default async function DietProtocol() {
  const dietData = await readJSON("dietplan.json");
  const logsData = await readJSON("metabolic_logs.json");
  
  const target = dietData.target_macros || { calories: 2500, protein: 200, carbs: 200, fats: 70 };
  const meals = dietData.meals || [];
  const matrix = dietData.precision_matrix || { average_daily_precision: 95, metabolic_efficiency: "99%", hydration_sync: "Optimal" };

  const currentCal = (logsData.logs || []).reduce((sum: number, l: any) => sum + (l.calories || 0), 0);
  const currentPro = (logsData.logs || []).reduce((sum: number, l: any) => sum + (l.protein || 0), 0);

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto pb-40">
        <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
           <div>
              <p className="text-[10px] font-black text-[#00F0FF] uppercase tracking-[0.4em] mb-4 leading-none italic animate-pulse">Metabolic Nutrition Protocol v4.2</p>
              <h1 className="text-7xl font-black text-white italic tracking-tighter uppercase leading-[0.8]">Diet <span className="text-[#39FF14]">Matrix</span></h1>
           </div>
           <div className="flex gap-4">
              <GlassCard className="p-5 border-l-4 border-l-[#39FF14] bg-[#39FF14]/5">
                 <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest leading-tight">Daily Precision</p>
                 <p className="text-3xl font-black text-white italic leading-tight">{matrix.average_daily_precision}%</p>
              </GlassCard>
           </div>
        </header>

        {/* MACRO OVERVIEW */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
           <GlassCard className="p-8 border-t-4 border-t-red-500 shadow-2xl shadow-red-500/10">
              <div className="flex justify-between items-start mb-6">
                 <div className="p-3 bg-red-500/20 rounded-2xl text-red-500"><Flame size={24} /></div>
                 <p className="text-[10px] font-black text-red-500 uppercase italic">Calories GAuge</p>
              </div>
              <h4 className="text-4xl font-black text-white italic mb-2 tracking-tighter tabular-nums">{currentCal} / {target.calories}</h4>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                 <div className="h-full bg-red-500 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]" style={{ width: `${Math.min(100, (currentCal/target.calories)*100)}%` }}></div>
              </div>
           </GlassCard>

           <GlassCard className="p-8 border-t-4 border-t-[#00F0FF] shadow-2xl shadow-blue-500/10">
              <div className="flex justify-between items-start mb-6">
                 <div className="p-3 bg-[#00F0FF]/20 rounded-2xl text-[#00F0FF]"><Zap size={24} /></div>
                 <p className="text-[10px] font-black text-[#00F0FF] uppercase italic">Protein Sync</p>
              </div>
              <h4 className="text-4xl font-black text-white italic mb-2 tracking-tighter tabular-nums">{currentPro}G / {target.protein}G</h4>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                 <div className="h-full bg-[#00F0FF] rounded-full shadow-[0_0_10px_rgba(0,240,255,0.5)]" style={{ width: `${Math.min(100, (currentPro/target.protein)*100)}%` }}></div>
              </div>
           </GlassCard>

           <GlassCard className="p-8 border-t-4 border-t-purple-500 shadow-2xl shadow-purple-500/10 flex flex-col justify-center">
              <div className="flex items-center gap-4">
                 <div className="p-4 bg-purple-500/20 rounded-3xl text-purple-500"><ShieldCheck size={32} /></div>
                 <div>
                    <p className="text-[9px] font-black text-purple-400 uppercase tracking-widest mb-1 italic">SYSTEM STATUS</p>
                    <p className="text-xl font-black text-white italic uppercase tracking-tighter leading-tight">Anabolic Peak</p>
                 </div>
              </div>
           </GlassCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
           {/* MEAL PROTOCOLS */}
           <div className="lg:col-span-3 space-y-8">
              <h3 className="text-2xl font-black uppercase italic tracking-tighter text-white/50 flex items-center gap-4">
                 <Activity size={20} className="text-[#39FF14]"/> Consumption Protocol Phases
              </h3>
              
              <div className="space-y-6">
                 {meals.map((meal: any, idx: number) => (
                    <GlassCard key={idx} className="group p-10 flex flex-col md:flex-row items-center gap-12 border border-white/5 hover:border-[#39FF14]/30 transition-all cursor-pointer overflow-hidden relative">
                       <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-150 transition-transform duration-700 pointer-events-none text-[#39FF14]"><Utensils size={100} /></div>
                       
                       <div className="flex flex-col items-center min-w-[120px]">
                          <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center mb-4 group-hover:bg-[#39FF14]/10 transition-colors">
                            <Clock size={28} className="text-gray-500 group-hover:text-[#39FF14]" />
                          </div>
                          <p className="text-xl font-black text-white italic tabular-nums">{meal.time}</p>
                       </div>

                       <div className="flex-1">
                          <p className="text-[9px] font-black text-[#39FF14] uppercase tracking-[0.3em] mb-2 leading-none italic">Sequence {idx + 1}</p>
                          <h4 className="text-3xl font-black text-white italic tracking-tighter uppercase mb-4">{meal.name}</h4>
                          <p className="text-sm font-bold text-gray-500 leading-relaxed max-w-lg mb-6 group-hover:text-gray-300 transition-colors uppercase">{meal.content}</p>
                          <div className="flex gap-8">
                             <div>
                                <p className="text-[9px] font-black text-gray-600 uppercase mb-1">PRO</p>
                                <p className="text-lg font-black text-white italic tabular-nums">{meal.protein}g</p>
                             </div>
                             <div>
                                <p className="text-[9px] font-black text-gray-600 uppercase mb-1">CHO</p>
                                <p className="text-lg font-black text-white italic tabular-nums">{meal.carbs}g</p>
                             </div>
                             <div>
                                <p className="text-[9px] font-black text-gray-600 uppercase mb-1">FAT</p>
                                <p className="text-lg font-black text-white italic tabular-nums">{meal.fats}g</p>
                             </div>
                          </div>
                       </div>

                       <div className="flex h-full items-center">
                          <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#39FF14] group-hover:bg-[#39FF14] transition-all">
                             <ChevronRight className="group-hover:text-black" />
                          </div>
                       </div>
                    </GlassCard>
                 ))}
              </div>
           </div>

           {/* SIDEBAR INTEL */}
           <div className="space-y-8">
              <GlassCard className="p-10 border border-[#39FF14]/20 bg-gradient-to-br from-[#39FF14]/5 via-transparent to-transparent">
                 <h4 className="text-xl font-black uppercase italic tracking-tighter text-[#39FF14] mb-8 flex items-center gap-2"><Target size={20}/> PRECISION INTEL</h4>
                 <div className="space-y-10">
                    <div className="flex items-center gap-6">
                       <div className="text-3xl text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]"><Droplet /></div>
                       <div>
                          <p className="text-[10px] font-black text-gray-500 uppercase mb-1">HYDRATION SYNC</p>
                          <p className="text-xl font-black text-white italic tracking-tighter uppercase">{matrix.hydration_sync}</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-6">
                       <div className="text-3xl text-[#39FF14] drop-shadow-[0_0_10px_rgba(57,255,20,0.5)]"><HeartPulse /></div>
                       <div>
                          <p className="text-[10px] font-black text-gray-500 uppercase mb-1">METABOLIC EFFICIENCY</p>
                          <p className="text-xl font-black text-white italic tracking-tighter uppercase">{matrix.metabolic_efficiency}</p>
                       </div>
                    </div>
                 </div>

                 <div className="mt-12 pt-12 border-t border-white/5">
                    <button className="w-full py-5 bg-[#39FF14] text-black text-[10px] font-black uppercase rounded-[1.5rem] flex items-center justify-center gap-3 hover:scale-105 transition-all shadow-[0_10px_40px_rgba(57,255,20,0.3)]">
                       Calibrate Real-Time Stats <Zap size={14} fill="black" />
                    </button>
                 </div>
              </GlassCard>

              <GlassCard className="p-8 border-l-4 border-l-gray-700 bg-white/[0.02]">
                 <p className="text-[10px] font-bold text-gray-500 leading-relaxed italic uppercase">
                   "Initial logs detected. You are currently established in the Diamond League Phase 2. Promotion algorithms are monitoring your daily consistent session logs for XP multipliers."
                 </p>
              </GlassCard>
           </div>
        </div>
      </div>
    </AppLayout>
  );
