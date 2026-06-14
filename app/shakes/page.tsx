"use client";

import { useEffect, useState } from "react";
import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { Droplet, Zap, Flame, Star, Activity, Plus } from "lucide-react";

export default function Shakes() {
  const [shakes, setShakes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [consumingId, setConsumingId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const run = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/shakes");
        if (res.ok) setShakes(await res.json());
      } catch (err) { console.error(err); } finally { setLoading(false); }
    };
    run();
  }, []);

  const handleConsume = async (shake: any) => {
    setConsumingId(shake.id);
    const res = await fetch("/api/consume", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "shake", calories: shake.calories, name: shake.name })
    });
    if (res.ok) {
       alert(`${shake.name} Ingested!`);
       setConsumingId(null);
    }
  };

  if (!mounted || loading) return <AppLayout><div className="flex h-[80vh] items-center justify-center text-[#00f0ff] animate-pulse font-black italic tracking-widest text-xs uppercase">SYNCING BIO-FUEL...</div></AppLayout>;

  return (
    <AppLayout>
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-4xl font-black text-white uppercase tracking-tighter italic">BIO-SHAKES</h1>
        <p className="text-[#00f0ff] font-black uppercase tracking-[0.4em] text-[8px] opacity-70">Liquid Nutrient Synthesis Delivery</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 pb-40">
        {shakes.map((shake, index) => {
          const images = ["shake1.png", "shake2.png", "shake3.png"];
          const imgUrl = `/assets/shakes/${images[index % 3]}`;
          
          return (
            <GlassCard key={shake.id} className="group relative overflow-hidden border border-white/5 hover:border-blue-500/40 transition-all duration-500 p-0 rounded-[1.5rem] bg-black/40">
              {/* SHAKE HEADER */}
              <div className="relative h-32 overflow-hidden">
                <img src={imgUrl} alt={shake.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-opacity" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black to-transparent"></div>
                
                {/* CALS */}
                <div className="absolute top-3 right-3 px-2 py-0.5 bg-black/60 backdrop-blur-md rounded-lg border border-white/5 text-[9px] font-black text-white flex items-center gap-1">
                   <Flame size={10} className="text-orange-500" />
                   {shake.calories}
                </div>
              </div>

              <div className="p-4 flex flex-col gap-4">
                <div className="min-h-[40px]">
                   <h3 className="text-md font-black text-white uppercase tracking-tight italic leading-tight group-hover:text-blue-400 transition-colors">{shake.name}</h3>
                   <p className="text-[7px] font-black text-gray-600 uppercase tracking-widest mt-1">FORMULA 0{index+1}</p>
                </div>

                {/* COMPACT INGREDIENTS */}
                <div className="flex flex-col gap-1.5 opacity-60">
                   <div className="flex items-center gap-1.5">
                     <Droplet size={10} className="text-blue-400 shrink-0" />
                     <span className="text-[8px] font-bold text-gray-300 uppercase truncate tracking-wide">
                        {shake.ingredients?.slice(0, 2).join(" + ")} ...
                     </span>
                   </div>
                   <div className="flex items-center gap-1.5">
                     <Activity size={10} className="text-green-500 shrink-0" />
                     <span className="text-[7px] font-bold text-gray-500 uppercase truncate">
                        {shake.benefits}
                     </span>
                   </div>
                </div>

                <button 
                  onClick={() => handleConsume(shake)}
                  disabled={consumingId === shake.id}
                  className="w-full py-2.5 bg-white/5 border border-white/10 rounded-xl font-black uppercase tracking-[0.3em] text-[8px] text-gray-400 hover:bg-blue-600 hover:text-white hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-20 flex items-center justify-center gap-2"
                >
                  {consumingId === shake.id ? "INGESTING..." : <><Plus size={10}/> INGEST</>}
                </button>
              </div>

              {shake.isPremium && <div className="absolute top-3 left-3 h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]"></div>}
            </GlassCard>
          );
        })}
      </div>
    </AppLayout>
  );
}
