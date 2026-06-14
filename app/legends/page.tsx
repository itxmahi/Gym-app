"use client";

import { useEffect, useState } from "react";
import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { Award, Trophy, Star, Shield, Crown, Medal, User } from "lucide-react";

export default function HallOfLegends() {
  const [legends, setLegends] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetch("/api/legends")
      .then(res => res.json())
      .then(data => {
        setLegends(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (!mounted) return <AppLayout><div className="flex h-[80vh] items-center justify-center text-yellow-500 animate-pulse font-black text-xs uppercase tracking-[0.3em]">Accessing Elite Registry...</div></AppLayout>;

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-12 py-10">
        <div className="text-center space-y-4">
           <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-yellow-500/10 border border-yellow-500/30 animate-pulse">
                 <Crown size={48} className="text-yellow-500" />
              </div>
           </div>
           <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#ffd700] to-[#b8860b] uppercase tracking-tighter italic">Hall of Legends</h1>
           <p className="text-[10px] text-yellow-500/70 font-black uppercase tracking-[0.5em] max-w-md mx-auto leading-relaxed">
              "The permanent gold-inscription wall for those who survived the 300-day protocol."
           </p>
        </div>

        <div className="relative">
           {/* GOLDEN GLOW BACKDROP */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-yellow-500/5 blur-[120px] pointer-events-none"></div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
              {loading ? (
                [...Array(4)].map((_, i) => (
                  <GlassCard key={i} className="h-32 border-yellow-500/10 animate-pulse bg-white/5"><div /></GlassCard>
                ))
              ) : legends.length === 0 ? (
                <div className="md:col-span-2 text-center py-20 border border-dashed border-yellow-500/20 rounded-3xl">
                   <p className="text-xs text-gray-500 uppercase tracking-widest font-black italic">The Wall Awaits its First Legend...</p>
                </div>
              ) : (
                legends.map((legend, idx) => (
                  <GlassCard 
                    key={legend.id} 
                    className="relative group overflow-hidden border-yellow-500/30 bg-gradient-to-br from-yellow-500/[0.05] to-transparent hover:border-yellow-500 transition-all duration-700 p-8"
                  >
                     <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                        <Star size={16} className="text-yellow-500" />
                     </div>
                     
                     <div className="flex items-center gap-6">
                        <div className="relative">
                           <div className="w-16 h-16 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-500 group-hover:rotate-12 transition-transform">
                              <User size={30} />
                           </div>
                           <div className="absolute -bottom-2 -right-2 bg-yellow-500 text-black p-1 rounded-md shadow-lg">
                              <Shield size={10} />
                           </div>
                        </div>

                        <div>
                           <div className="flex items-center gap-3 mb-1">
                              <h3 className="text-xl font-black text-white italic tracking-tighter group-hover:text-yellow-500 transition-colors">{legend.name}</h3>
                              <span className="text-[10px] font-black bg-yellow-500 text-black px-1.5 py-0.5 rounded italic">ELITE</span>
                           </div>
                           <p className="text-[9px] font-black text-yellow-500/50 uppercase tracking-[0.2em]">{legend.days} DAYS CONSISTENCY</p>
                        </div>
                     </div>

                     <div className="mt-6 pt-6 border-t border-yellow-500/10 flex justify-between items-center">
                        <div className="flex gap-2">
                           <Medal size={14} className="text-yellow-500" />
                           <Trophy size={14} className="text-yellow-500" />
                           <Award size={14} className="text-yellow-500" />
                        </div>
                        <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest italic tracking-tighter">Inscribed: March 2026</span>
                     </div>
                  </GlassCard>
                ))
              )}
           </div>
        </div>

        <div className="text-center">
           <p className="text-[8px] font-bold text-gray-600 uppercase tracking-[0.4em] italic mb-10">
              "History is written by those who stay. Integrity is the only currency accepted here."
           </p>
        </div>
      </div>
    </AppLayout>
  );
}
