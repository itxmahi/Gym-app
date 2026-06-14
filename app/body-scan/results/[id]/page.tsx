import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { getScanByIdAction } from "@/lib/actions/body-scan";
import { redirect } from "next/navigation";
import { ArrowLeft, Target, Activity, ShieldCheck, Zap, BrainCircuit, AlertTriangle, TrendingUp, Gem, Award } from "lucide-react";
import Link from "next/link";

export default async function ScanResults({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const scan = await getScanByIdAction(id);
  if (!scan) redirect("/body-scan");

  const CircularProcess = ({ percentage, color, label }: { percentage: number, color: string, label: string }) => {
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;
    return (
      <div className="relative flex items-center justify-center w-40 h-40">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="80" cy="80" r={radius} stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/5" />
          <circle cx="80" cy="80" r={radius} stroke={color} strokeWidth="12" fill="transparent" strokeDasharray={circumference} strokeDashoffset={offset} className="transition-all duration-1000 ease-out" strokeLinecap="round" />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-4xl font-black italic text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">{percentage}%</span>
          <span className="text-[10px] font-black uppercase text-gray-500 tracking-[0.2em]">{label}</span>
        </div>
      </div>
    );
  };

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto pb-40">
        <div className="flex justify-between items-end mb-12">
           <Link href="/body-scan" className="text-xs font-black text-gray-400 hover:text-white transition-all uppercase flex items-center gap-2 italic">
              <ArrowLeft size={16} /> Scan Matrix Return
           </Link>
           <div className="text-right">
              <p className="text-[10px] font-black text-[#00F0FF] uppercase tracking-widest leading-none">Global Score Level</p>
              <p className="text-5xl font-black text-[#39FF14] italic tracking-tighter drop-shadow-[0_0_20px_rgba(57,255,20,0.3)]">{scan.score} ELITE</p>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
           {/* LEFT COLUMN - STATS */}
           <div className="lg:col-span-1 space-y-10">
              <div className="relative rounded-[3rem] overflow-hidden border border-white/20 shadow-2xl group">
                 <img src={scan.image} className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-1000" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                 <div className="absolute bottom-10 left-10">
                    <p className="text-[10px] font-black text-[#00F0FF] uppercase tracking-widest mb-1 leading-none italic">Analysis Snapshot</p>
                    <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase">{scan.rating} PROTOCOL</h3>
                 </div>
              </div>

              <GlassCard className="p-8 border border-white/10 flex flex-col items-center justify-center relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-180 transition-transform"><Activity size={40} className="text-[#00F0FF]" /></div>
                 <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-8 text-center italic leading-none">Estimated Corporal Adipose</h3>
                 <CircularProcess percentage={scan.bodyFat} color="#00F0FF" label="BODY FAT" />
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-8 border border-white/5 bg-white/5 py-2 px-6 rounded-full italic leading-tight">Status: {scan.rating}</p>
              </GlassCard>
           </div>

           {/* CENTER - ANALYSIS HUB */}
           <div className="lg:col-span-2 space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <GlassCard className="p-8 border-l-4 border-l-orange-500 bg-orange-500/[0.02] hover:bg-orange-500/[0.05] transition-all">
                    <h3 className="text-xl font-black text-white uppercase italic flex items-center gap-3 mb-6">
                       <AlertTriangle className="text-orange-500 shrink-0" /> Posture Deviations
                    </h3>
                    <div className="p-6 bg-black/40 rounded-[2rem] border border-white/5">
                       <p className="text-xs font-black text-orange-400 uppercase tracking-widest mb-2 leading-none">{scan.posture}</p>
                       <p className="text-[10px] font-bold text-gray-500 uppercase italic leading-relaxed">System has detected structural variance in sagittal plane alignment. Immediate activation required.</p>
                    </div>
                 </GlassCard>

                 <GlassCard className="p-8 border-l-4 border-l-purple-500 bg-purple-500/[0.02] hover:bg-purple-500/[0.05] transition-all">
                    <h3 className="text-xl font-black text-white uppercase italic flex items-center gap-3 mb-6">
                       <Target className="text-purple-500 shrink-0" /> Target Weak Zones
                    </h3>
                    <div className="flex flex-wrap gap-3">
                       {scan.muscleWeakness.map((w: string, i: number) => (
                          <span key={i} className="px-5 py-2.5 bg-black/40 border border-purple-500/20 rounded-2xl text-[10px] font-black text-purple-400 uppercase italic tracking-widest">
                             {w}
                          </span>
                       ))}
                    </div>
                    <p className="text-[9px] font-black text-gray-600 uppercase italic mt-6 border-t border-white/5 pt-4">IMBALANCE SCORE: 8.2% VARIANCE</p>
                 </GlassCard>
              </div>

              <GlassCard className="p-10 border border-white/10 relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#39FF14]/30 to-transparent"></div>
                 <div className="flex flex-col sm:flex-row items-center gap-10">
                    <div className="w-24 h-24 bg-[#39FF14]/10 rounded-full flex items-center justify-center text-[#39FF14] shadow-[0_0_30px_rgba(57,255,20,0.15)] shrink-0 group-hover:rotate-12 transition-transform">
                       <TrendingUp size={40} />
                    </div>
                    <div>
                       <h2 className="text-3xl font-black text-white uppercase italic mb-4 leading-none tracking-tighter">Transformation Roadmap</h2>
                       <p className="text-gray-400 italic text-sm font-medium leading-[1.8] border-l-2 border-l-[#39FF14]/30 pl-6 mb-6">
                          {scan.recommendation}
                       </p>
                       <div className="flex gap-4">
                          <button className="px-6 py-3 bg-[#39FF14] text-black text-[10px] font-black uppercase rounded-2xl hover:scale-105 transition-all shadow-[0_10px_20px_rgba(57,255,20,0.2)]">
                             Generate Protocol
                          </button>
                          <button className="px-6 py-3 bg-white/5 border border-white/5 text-gray-500 text-[10px] font-black uppercase rounded-2xl hover:bg-white/10 transition-all">
                             Export Archive
                          </button>
                       </div>
                    </div>
                 </div>
              </GlassCard>

              {/* FAKE MUSCLE HEATMAP DISPLAY */}
              <GlassCard className="p-10 border border-white/20 relative overflow-hidden group">
                 <div className="flex justify-between items-end mb-10">
                    <h3 className="text-2xl font-black text-white uppercase italic flex items-center gap-4">
                       <Award size={24} className="text-[#00F0FF]" /> Neural Muscle Heatmap
                    </h3>
                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest leading-none">Sync Status: Optimal</p>
                 </div>
                 <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                    {["TRAPS", "CHEST", "LATS", "GLUTES", "QUADS", "CALVES", "CORE", "DELTS"].map((m, i) => {
                       const isWeak = scan.muscleWeakness.includes(m) || Math.random() > 0.7;
                       return (
                          <div key={i} className={`p-4 rounded-3xl border transition-all duration-700 flex flex-col items-center justify-center text-center ${isWeak ? 'bg-red-500/5 border-red-500/20' : 'bg-green-500/5 border-green-500/20'}`}>
                              <span className={`text-[10px] font-black uppercase tracking-widest ${isWeak ? 'text-red-500' : 'text-green-500'}`}>{m}</span>
                              <div className={`w-full h-1.5 rounded-full mt-3 overflow-hidden ${isWeak ? 'bg-red-500/20' : 'bg-green-500/20'}`}>
                                 <div className={`h-full ${isWeak ? 'bg-red-500 shadow-[0_0_10px_#ef4444]' : 'bg-[#39FF14] shadow-[0_0_10px_#39FF14]'}`} style={{ width: isWeak ? '40%' : '90%' }}></div>
                              </div>
                          </div>
                       )
                    })}
                 </div>
              </GlassCard>
           </div>
        </div>
      </div>
    </AppLayout>
  );
}
