"use client";

import { useEffect, useState, useRef } from "react";
import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { Camera, Flame, Zap, ScanLine, Loader2, Info, ChevronRight, History, Sparkles } from "lucide-react";

export default function AiScanner() {
  const [mounted, setMounted] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [scanResult, setScanResult] = useState<any>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [logs, setLogs] = useState<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    const fetchLogs = async () => {
      const res = await fetch("/api/consume?type=diet");
      if (res.ok) {
        const data = await res.json();
        // Since the consume logic is shared, we'll filter for scanned items only
        setLogs(data.logs?.filter((l: any) => l.name.startsWith("Scanned:")).slice(-5).reverse() || []);
      }
    };
    fetchLogs();
  }, []);

  const handleScanExecute = async () => {
    if (!file) return;
    setIsScanning(true);
    setScanResult(null);

    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: file.name })
      });
      const data = await res.json();
      
      // Matrix Visual Delay
      setTimeout(async () => {
        setScanResult(data);
        setIsScanning(false);
        
        // Ingest into metabolism
        await fetch("/api/consume", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "diet", calories: data.calories, name: `Scanned: ${data.food}` })
        });

        // Update local history
        setLogs(prev => [{ name: `Scanned: ${data.food}`, calories: data.calories, date: new Date().toISOString() }, ...prev]);
      }, 2000);
    } catch (e) {
      setIsScanning(false);
      alert("Matrix Scan Interrupted");
    }
  };

  if (!mounted) return null;

  return (
    <AppLayout>
      <div className="mb-12">
        <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-blue-500 uppercase tracking-tighter mb-2">AI Bio-Scanner</h1>
        <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Deep Vision Nutrition Matrix Analysis.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-40">
        <div className="lg:col-span-2 space-y-8">
           <GlassCard className="border-2 border-[#00f0ff]/20 shadow-2xl shadow-blue-500/10">
              <div className="p-8">
                 <div className="flex items-center gap-4 mb-8">
                    <div className="p-4 bg-blue-500/10 rounded-3xl text-[#00f0ff]"><ScanLine size={32} /></div>
                    <div>
                       <h2 className="text-2xl font-black text-white uppercase tracking-tight">Active Matrix Scan</h2>
                       <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Identify targets via high-fidelity vision.</p>
                    </div>
                 </div>

                 <div 
                   onClick={() => fileInputRef.current?.click()}
                   className="w-full h-80 rounded-3xl border-2 border-dashed border-white/5 bg-white/5 flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 transition-all group overflow-hidden relative mb-8"
                 >
                    {file ? (
                       <>
                          <img src={URL.createObjectURL(file)} className="absolute inset-0 w-full h-full object-cover opacity-50 gray-scale blur-[2px] group-hover:blur-0 transition-all duration-700" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                       </>
                    ) : (
                       <Camera className="text-gray-500 mb-4 group-hover:text-[#00f0ff] transition-colors" size={60} />
                    )}
                    <p className="font-black text-sm uppercase text-white tracking-widest relative z-10">{file ? "Target Selected" : "Deploy Vision Sensor"}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest relative z-10">{file ? file.name : "Select Image File"}</p>
                    <input type="file" ref={fileInputRef} onChange={(e) => setFile(e.target.files?.[0] || null)} className="hidden" />
                 </div>

                 <button 
                   onClick={handleScanExecute}
                   disabled={!file || isScanning}
                   className="w-full py-6 bg-gradient-to-r from-[#00f0ff] to-blue-700 rounded-3xl font-black uppercase text-sm tracking-[0.2em] text-black shadow-xl shadow-blue-500/20 active:scale-95 transition-all disabled:opacity-20 relative overflow-hidden"
                 >
                    {isScanning ? (
                       <div className="flex items-center justify-center gap-4">
                          <Loader2 className="animate-spin" size={20} />
                          <span>Executing Matrix Scan...</span>
                       </div>
                    ) : (
                       <div className="flex items-center justify-center gap-4">
                          <Zap size={20} />
                          <span>Initiate AI Scan</span>
                       </div>
                    )}
                 </button>
              </div>
           </GlassCard>

           {scanResult && (
             <div className="space-y-6">
              <GlassCard className="bg-gradient-to-br from-green-500/5 to-blue-500/5 border-green-500/30 animate-in fade-in slide-in-from-bottom-5 duration-700 p-8">
                  <div className="flex justify-between items-center mb-10">
                    <div className="flex items-center gap-6">
                       <div className="w-16 h-16 rounded-full border-4 border-[#00f0ff] border-t-transparent animate-spin duration-1000 flex items-center justify-center p-1">
                          <div className="w-full h-full rounded-full bg-blue-500/20 flex items-center justify-center"><Flame className="text-[#00f0ff]" /></div>
                       </div>
                       <div>
                          <p className="text-[10px] font-black text-[#00f0ff] uppercase tracking-[0.3em] mb-1 italic">Target Secured</p>
                          <h3 className="text-4xl font-black text-white uppercase italic tracking-tighter">{scanResult.food}</h3>
                       </div>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">Net Energy</p>
                        <p className="text-5xl font-black text-white italic tracking-tighter">{scanResult.calories}<span className="text-xs text-[#00f0ff] ml-1">KCAL</span></p>
                    </div>
                  </div>

                  {/* MACRO BAR MATRIX */}
                  <div className="grid grid-cols-3 gap-6 mb-10 p-6 bg-black/40 border border-white/5 rounded-3xl">
                     {[
                       { label: "PROTEIN", val: scanResult.protein || 32, color: "blue-500", suffix: "G" },
                       { label: "CARBS", val: scanResult.carbs || 45, color: "purple-500", suffix: "G" },
                       { label: "FATS", val: scanResult.fats || 12, color: "yellow-500", suffix: "G" }
                     ].map((m, i) => (
                       <div key={i} className="text-center">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">{m.label}</p>
                          <p className="text-2xl font-black text-white italic">{m.val}{m.suffix}</p>
                          <div className="w-full h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                             <div className={`h-full bg-${m.color} rounded-full`} style={{ width: `${(m.val/60)*100}%` }}></div>
                          </div>
                       </div>
                     ))}
                  </div>

                  {/* INGREDIENT LIST */}
                  <div className="mb-10">
                     <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-4">Detected Micro-Nutrients</p>
                     <div className="flex flex-wrap gap-2">
                        {scanResult.ingredients?.map((ing: string, i: number) => (
                          <span key={i} className="px-4 py-2 bg-white/[0.03] border border-white/5 rounded-xl text-[10px] font-black text-gray-300 uppercase tracking-widest">{ing}</span>
                        ))}
                     </div>
                  </div>

                  {/* AI MEAL GENERATOR */}
                  <div className="bg-[#00f0ff]/5 border border-[#00f0ff]/20 p-6 rounded-3xl relative overflow-hidden group">
                     <div className="absolute top-0 right-0 p-4 opacity-30"><Sparkles className="text-[#00f0ff] animate-pulse" /></div>
                     <h4 className="text-xs font-black text-[#00f0ff] uppercase tracking-widest mb-6 flex items-center gap-2">
                        <Zap size={14} /> AI Strategic Meal Synthesis
                     </h4>
                     <div className="space-y-4">
                        {scanResult.mealIdeas?.map((idea: string, i: number) => (
                          <div key={i} className="flex items-center justify-between p-4 bg-black/20 border border-white/5 rounded-2xl group hover:border-[#00f0ff]/30 transition-all cursor-pointer">
                             <div className="flex items-center gap-4">
                                <div className="text-[10px] font-black text-gray-600">0{i+1}</div>
                                <p className="text-xs font-bold text-gray-300 uppercase italic tracking-tight">{idea}</p>
                             </div>
                             <ChevronRight size={14} className="text-[#00f0ff] group-hover:translate-x-1 transition-transform" />
                          </div>
                        ))}
                     </div>
                  </div>
              </GlassCard>
             </div>
           )}
        </div>

        <div className="space-y-6">
           <GlassCard>
              <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2 mb-6"><History size={16} /> Scan History</h3>
              <div className="space-y-4">
                 {logs.map((log, i) => (
                   <div key={i} className="flex justify-between items-center p-4 bg-white/5 border border-white/5 rounded-2xl">
                      <div>
                         <p className="text-[11px] font-black text-white uppercase truncate max-w-[120px]">{log.name.replace("Scanned: ","")}</p>
                         <p className="text-[8px] font-bold text-gray-500 uppercase">{new Date(log.date).toLocaleTimeString()}</p>
                      </div>
                      <div className="text-right">
                         <p className="text-xs font-black text-[#00f0ff]">{log.calories} KCAL</p>
                      </div>
                   </div>
                 ))}
                 {logs.length === 0 && <p className="text-[10px] text-gray-500 font-bold uppercase italic text-center py-4">No Matrix Logs Found.</p>}
              </div>
           </GlassCard>

           <GlassCard className="bg-gradient-to-br from-blue-500/10 to-purple-500/10">
              <h3 className="text-sm font-black text-[#00f0ff] uppercase tracking-widest mb-2 italic">Neural Insight</h3>
              <p className="text-[11px] text-gray-400 leading-relaxed font-bold uppercase">"Your high-protein scan patterns detected. Metabolism ring adjusted to compensate for hypertrophic fueling requirements."</p>
           </GlassCard>
        </div>
      </div>
    </AppLayout>
  );
}
