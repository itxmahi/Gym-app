import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { getProtocols } from "@/lib/actions/marketplace";
import { Search, Filter, Activity, Zap, Dumbbell, Flame, Trophy, ChevronRight, Shield, Cpu } from "lucide-react";

export default async function ProtocolLibrary() {
  const protocols = await getProtocols();
  const exercises = Array.isArray(protocols) ? protocols : [];

  const muscles = ["Chest", "Back", "Legs", "Shoulders", "Arms", "Core"];
  const equipmentNames = ["Barbell", "Dumbbell", "Machine", "Bodyweight"];

  return (
    <AppLayout>
      <div className="min-h-screen pb-32 relative font-sans overflow-x-hidden">
        {/* CYBER BACKGROUND CANVAS */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
           <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
           <div className="absolute inset-0 bg-radial-gradient(circle_at_50%_50%,rgba(0,0,0,0)_0%,#0f172a_100%)" />
        </div>

        <div className="relative pt-10">
          <header className="mb-16">
            <div className="flex items-center gap-3 mb-4">
               <Cpu size={14} className="text-[#00f0ff] animate-pulse" />
               <p className="text-[10px] font-black text-[#00f0ff] uppercase tracking-[0.5em] italic leading-none">
                 NEURAL_EXERCISE_ARCHIVE_v4.0
               </p>
            </div>
            <h1 className="text-7xl font-black text-white italic tracking-tighter uppercase leading-none">
              Protocol <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">Library</span>
            </h1>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* NEURAL FILTER ENGINE SIDEBAR */}
            <aside className="lg:col-span-1 space-y-10">
               <div className="sticky top-10 space-y-10">
                  <section>
                    <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-6 flex items-center gap-2 italic">
                       <Filter size={12} className="text-[#00f0ff]" /> FILTER_MATRIX
                    </h3>
                    
                    <div className="space-y-8">
                       <div className="space-y-4">
                          <p className="text-[9px] font-black text-white uppercase tracking-widest leading-none italic font-mono">MUSCLE_NODES</p>
                          <div className="grid grid-cols-2 gap-2">
                             {muscles.map(m => (
                                <button key={m} className="px-4 py-3 bg-white/5 border border-white/5 rounded-xl text-[9px] font-black uppercase tracking-tighter text-gray-400 hover:border-[#00f0ff] hover:text-[#00f0ff] transition-all text-left truncate">
                                   {m}
                                </button>
                             ))}
                          </div>
                       </div>

                       <div className="space-y-4">
                          <p className="text-[9px] font-black text-white uppercase tracking-widest leading-none italic font-mono">EQUIP_SYS</p>
                          <div className="space-y-2">
                             {equipmentNames.map(e => (
                                <button key={e} className="w-full px-4 py-3 bg-white/5 border border-white/5 rounded-xl text-[9px] font-black uppercase tracking-tighter text-gray-400 hover:border-purple-500 hover:text-purple-400 transition-all text-left flex justify-between items-center group">
                                   {e} <ChevronRight size={10} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                             ))}
                          </div>
                       </div>

                       <div className="space-y-4">
                          <p className="text-[9px] font-black text-white uppercase tracking-widest leading-none italic font-mono">INTENSITY_LVL</p>
                          <div className="flex flex-col gap-2">
                             {["LOW", "MEDIUM", "HIGH"].map(i => (
                                <button key={i} className={`px-4 py-4 border rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all text-center ${
                                   i === "HIGH" ? "border-red-500/20 bg-red-500/5 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.1)]" : "border-white/5 bg-white/5 text-gray-500"
                                }`}>
                                   {i}
                                </button>
                             ))}
                          </div>
                       </div>
                    </div>
                  </section>

                  <div className="p-6 bg-gradient-to-br from-[#00f0ff]/10 to-purple-500/5 border border-white/5 rounded-[2rem] relative overflow-hidden group">
                     <div className="absolute inset-0 bg-[#00f0ff]/5 animate-pulse" />
                     <div className="relative z-10">
                        <p className="text-[9px] font-black text-white uppercase tracking-widest mb-2 italic">Neural_Sync_Status</p>
                        <p className="text-xl font-black italic text-[#00f0ff] uppercase tracking-tighter font-mono animate-pulse">OPTIMIZED</p>
                        <div className="h-1 w-full bg-white/5 rounded-full mt-4 overflow-hidden">
                           <div className="h-full w-[88%] bg-[#00f0ff] shadow-[0_0_10px_#00f0ff]" />
                        </div>
                     </div>
                  </div>
               </div>
            </aside>

            {/* EXERCISE GRID */}
            <main className="lg:col-span-3">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {exercises.map((ex: any, idx: number) => {
                    const difficulty = Math.floor(Math.random() * 10) + 1;
                    const xp = difficulty * 150;
                    
                    return (
                      <GlassCard key={idx} variant="none" className="group rounded-[2.5rem] border border-white/5 bg-white/[0.01] hover:border-[#00f0ff]/20 transition-all duration-700 overflow-hidden" hover={false}>
                         <div className="relative h-64 overflow-hidden">
                            <img src={"https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000"} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 opacity-60 group-hover:opacity-100" alt={ex.title} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                            <div className="absolute top-6 left-6 p-4 bg-black/80 backdrop-blur-2xl border border-white/10 rounded-2xl">
                               <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest italic leading-none mb-1">NODE_TAG</p>
                               <p className="text-xs font-black italic text-[#00f0ff] uppercase tracking-tighter leading-none font-mono">{(ex.muscle_group || "GENERAL").toUpperCase()}</p>
                            </div>
                            <div className="absolute bottom-6 right-6">
                               <div className="flex items-center gap-2 px-4 py-2 bg-purple-600 border border-purple-400 rounded-xl text-[9px] font-black uppercase italic text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]">
                                  <Trophy size={12} /> {ex.xp_reward || xp} XP_GAIN
                               </div>
                            </div>
                         </div>
                         
                         <div className="p-10 space-y-8">
                            <div>
                               <h3 className="text-3xl font-black italic uppercase tracking-tighter text-white group-hover:text-[#00f0ff] transition-colors leading-tight">{ex.title}</h3>
                               <p className="text-[10px] font-black text-gray-600 uppercase mt-2 italic tracking-[0.2em] font-mono">SYS_ARCHIVE_ID: {idx.toString().padStart(4, '0')}</p>
                            </div>

                            <div className="space-y-4">
                               <div className="flex justify-between items-baseline">
                                  <p className="text-[9px] font-black text-white uppercase tracking-[0.2em] italic font-mono">DIFF_INDEX</p>
                                  <p className="text-sm font-black italic text-[#00f0ff] font-mono">{difficulty}/10</p>
                               </div>
                               <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                                  <div className="h-full bg-[#00f0ff] transition-all duration-1000 group-hover:shadow-[0_0_10px_#00f0ff]" style={{ width: `${difficulty * 10}%` }} />
                               </div>
                            </div>

                            <div className="flex items-center justify-between pt-6 border-t border-white/5">
                               <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-500">
                                     <Dumbbell size={14} />
                                  </div>
                                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest italic">{ex.intensity || "Normal"}</p>
                               </div>
                               <button className="flex items-center gap-3 text-xs font-black italic uppercase text-white hover:text-[#00f0ff] transition-colors group/btn">
                                  ANALYZE_MOD <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </div>
                         </div>
                      </GlassCard>
                    );
                  })}
               </div>
            </main>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
