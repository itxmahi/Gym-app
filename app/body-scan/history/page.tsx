import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { getUserScansAction } from "@/lib/actions/body-scan";
import Link from "next/link";
import { Clock, Activity, Zap, TrendingUp, ArrowRight, BrainCircuit, ShieldCheck, HeartPulse } from "lucide-react";

export default async function ScanHistory() {
  const scans = await getUserScansAction();

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto pb-40">
        <header className="mb-12 flex justify-between items-end">
           <div>
              <p className="text-[10px] font-black text-purple-500 uppercase tracking-[0.3em] mb-3 leading-none italic">Temporal Analysis Archive</p>
              <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase leading-tight">Scan <span className="text-[#00F0FF]">Timeline</span></h1>
           </div>
           <div className="text-right">
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest border border-white/5 bg-white/5 py-2 px-6 rounded-full italic leading-tight">{scans.length} DEPLOYED SCANS</span>
           </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {scans.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((s: any) => (
              <GlassCard key={s.id} className="group relative overflow-hidden border border-white/5 hover:border-[#00F0FF]/30 transition-all">
                 <div className="h-52 overflow-hidden relative border-b border-white/10">
                    <img src={s.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Scan Matrix" />
                    <div className="absolute top-4 left-4">
                       <span className="px-4 py-1.5 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-[9px] font-black uppercase text-[#39FF14]">{s.score} SCORE</span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                 </div>
                 
                 <div className="p-8">
                    <div className="flex justify-between items-start mb-6">
                       <div>
                          <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest leading-none mb-1 italic">V1 Snapshot</p>
                          <p className="text-xl font-black text-white italic tracking-tighter uppercase">{s.rating} STATUS</p>
                       </div>
                       <div className="text-right">
                          <p className="text-2xl font-black text-[#00F0FF] italic tracking-tighter">{s.bodyFat}%</p>
                          <p className="text-[8px] font-black text-gray-500 uppercase leading-none mt-1">BODY FAT</p>
                       </div>
                    </div>

                    <div className="flex items-center gap-4 mb-8 text-[9px] font-black text-gray-500 uppercase italic leading-none">
                       <Clock size={14} className="text-purple-500" /> {new Date(s.createdAt).toLocaleDateString()}
                       <Activity size={14} className="text-[#00F0FF] ml-4" /> {s.muscleWeakness.length} TARGETS
                    </div>

                    <Link href={`/body-scan/results/${s.id}`} className="w-full py-4 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-widest hover:bg-[#00F0FF] hover:text-black hover:border-transparent transition-all group-hover:translate-y-[-2px] group-hover:shadow-[0_10px_30px_rgba(0,240,255,0.15)]">
                       Open Results Matrix <ArrowRight size={14} />
                    </Link>
                 </div>
              </GlassCard>
           ))}

           {scans.length === 0 && (
             <div className="col-span-full py-40 border-2 border-dashed border-white/5 rounded-[3rem] flex flex-col items-center justify-center text-center">
                <BrainCircuit size={60} className="text-gray-800 mb-8 animate-pulse" />
                <h3 className="text-xl font-black text-gray-600 uppercase italic tracking-widest leading-none mb-3">Archive Matrix Void</h3>
                <p className="text-[10px] font-bold text-gray-800 uppercase tracking-widest italic">No physique scans detected in temporal storage.</p>
                <Link href="/body-scan" className="mt-10 px-8 py-4 bg-[#00F0FF] text-black text-[10px] font-black uppercase rounded-2xl hover:scale-110 transition-all shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                   Initialize Scan Sequence
                </Link>
             </div>
           )}
        </div>
      </div>
    </AppLayout>
  );
}
