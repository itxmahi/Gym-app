"use client";

import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { analyzePhotoAction } from "@/lib/actions/body-scan";
import { useRouter } from "next/navigation";
import { Camera, Upload, ShieldCheck, Zap, Activity, BrainCircuit, RefreshCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function BodyScan() {
  const [file, setFile] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      const reader = new FileReader();
      reader.onloadend = () => setFile(reader.result as string);
      reader.readAsDataURL(f);
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const res = await analyzePhotoAction(file);
      router.push(`/body-scan/results/${res.id}`);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto pb-40">
        <header className="mb-12">
           <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase leading-tight">
              AI Body <span className="text-[#00F0FF]">Scanner</span>
           </h1>
           <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mt-4 flex items-center gap-2 italic">
              <BrainCircuit size={14} className="text-[#00F0FF]" /> NEXT-GEN PHYSIQUE ANALYSIS MATRIX
           </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
           <div className="space-y-8">
              <GlassCard className="p-10 border border-white/5 relative overflow-hidden group">
                 <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00F0FF]/30 to-transparent"></div>
                 
                 <AnimatePresence mode="wait">
                    {!file ? (
                      <motion.label 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-[2.5rem] py-24 cursor-pointer hover:border-[#00F0FF]/50 hover:bg-[#00F0FF]/5 transition-all group/box"
                      >
                         <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                         <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-gray-500 group-hover/box:rotate-12 group-hover/box:text-[#00F0FF] transition-all duration-500 mb-6 border border-white/5">
                            <Upload size={32} />
                         </div>
                         <p className="text-xs font-black text-gray-400 uppercase tracking-widest leading-none">UPLOAD_IMG_V1</p>
                         <p className="text-[10px] font-bold text-gray-600 uppercase mt-4 italic">Drag & Drop Protocol Initiated</p>
                      </motion.label>
                    ) : (
                      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative group/img">
                         <div className="rounded-[2rem] overflow-hidden border border-white/20 shadow-2xl relative shadow-blue-500/10">
                            <img src={file} className="w-full h-auto" />
                            <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay group-hover/img:opacity-0 transition-opacity"></div>
                            {loading && (
                               <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center">
                                  <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden mb-6">
                                     <motion.div initial={{ x: -100 }} animate={{ x: 100 }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-1/2 h-full bg-[#00F0FF] shadow-[0_0_15px_#00F0FF]"></motion.div>
                                  </div>
                                  <p className="text-xs font-black text-[#00F0FF] uppercase italic animate-pulse">Analyzing Physique Matrix...</p>
                               </div>
                            )}
                         </div>
                         {!loading && (
                            <button onClick={() => setFile(null)} className="absolute -top-4 -right-4 w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all border border-white/20">
                               <RefreshCcw size={18} />
                            </button>
                         )}
                      </motion.div>
                    )}
                 </AnimatePresence>
              </GlassCard>

              <button 
                onClick={handleAnalyze} disabled={!file || loading}
                className={`w-full py-6 rounded-[2rem] text-xs font-black uppercase italic tracking-widest flex items-center justify-center gap-3 transition-all ${
                  !file || loading 
                  ? "bg-white/5 text-gray-700 cursor-not-allowed border border-white/5" 
                  : "bg-white text-black hover:bg-[#00F0FF] shadow-[0_15px_40px_rgba(255,255,255,0.1)] active:scale-95"
                }`}
              >
                 <Zap size={18} fill="currentColor" /> {loading ? "SYNCHRONIZING..." : "EXECUTE PHYSIQUE SCAN"}
              </button>
           </div>

           <div className="space-y-8">
              <h3 className="text-xl font-black text-white uppercase italic flex items-center gap-3">
                 <ShieldCheck size={24} className="text-[#39FF14]" /> Scan Protocol
              </h3>
              <div className="space-y-4">
                 {[
                   { t: "Body Fat Matrix", d: "High-precision computer vision analysis for visceral and subcutaneous fat estimation." },
                   { t: "Posture Variance", d: "Detection of sagittal plane deviations including APT and Rounded Shoulders." },
                   { t: "Muscle Symmetery", d: "Isolation of minor/major muscle groups for hypertrophy imbalance tracking." },
                   { t: "Transformation Path", d: "AI-generated roadmap for optimal cellular recomposition." }
                 ].map((p, i) => (
                    <GlassCard key={i} className="p-6 border border-white/5 group hover:border-[#00F0FF]/30 transition-all">
                       <p className="text-xs font-black text-[#00F0FF] uppercase italic mb-2 tracking-widest">{p.t}</p>
                       <p className="text-[10px] font-bold text-gray-500 uppercase leading-relaxed">{p.d}</p>
                    </GlassCard>
                 ))}
              </div>
              <GlassCard className="p-8 border-l-4 border-l-purple-500 bg-purple-500/[0.03]">
                 <div className="flex gap-4">
                    <Activity size={24} className="text-purple-500 shrink-0" />
                    <div>
                       <p className="text-[10px] font-black text-purple-400 uppercase tracking-widest mb-2 leading-none">Security Transmission</p>
                       <p className="text-[10px] font-bold text-gray-500 uppercase italic">Physique data is encrypted and discarded after matrix synchronization. Zero storage unauthorized access policy.</p>
                    </div>
                 </div>
              </GlassCard>
           </div>
        </div>
      </div>
    </AppLayout>
  );
}
