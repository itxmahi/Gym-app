"use client";

import { useState, useEffect, use } from "react";
import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { getCoaches, getPlans } from "@/lib/actions/marketplace";
import Link from "next/link";
import { ArrowLeft, Star, Target, Zap, Activity, Users, Award, ShieldCheck, Mail, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CoachProfile({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const [coach, setCoach] = useState<any>(null);
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() {
      const allCoaches = await getCoaches();
      const allPlans = await getPlans();
      
      const foundCoach = allCoaches.find((c: any) => c.id === id);
      if (!foundCoach) return router.push("/marketplace");
      
      setCoach(foundCoach);
      setPlans(allPlans.filter((p: any) => p.coachId === id));
      setLoading(false);
    }
    init();
  }, [id]);

  if (loading) return (
     <AppLayout>
        <div className="flex h-[80vh] items-center justify-center text-[#00f0ff] animate-pulse font-black italic uppercase tracking-widest">
           RETRIEVING ARCHITECT DATA...
        </div>
     </AppLayout>
  );

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto pb-40">
        <Link href="/marketplace" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest mb-10 italic">
          <ArrowLeft size={16} /> Marketplace Matrix
        </Link>

        {/* PROFILE HEADER */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start mb-20">
           <div className="lg:col-span-1">
              <div className="relative rounded-[3rem] overflow-hidden border-2 border-[#00F0FF]/20 p-2 shadow-[0_0_50px_rgba(0,240,255,0.1)]">
                 <img src={coach.avatar} alt={coach.name} className="w-full aspect-square object-cover rounded-[2.5rem]" />
                 <div className="absolute top-6 right-6 px-4 py-2 bg-black/80 backdrop-blur-md border border-white/20 rounded-2xl text-[10px] font-black uppercase text-[#00F0FF] italic">
                    Top Tier
                 </div>
              </div>
           </div>

           <div className="lg:col-span-2 space-y-8 py-4">
              <div>
                 <p className="text-[#00F0FF] text-[10px] font-black uppercase tracking-[0.3em] mb-3 italic">Master Architect Protocol</p>
                 <h1 className="text-7xl font-black text-white italic tracking-tighter uppercase leading-none mb-6">{coach.name}</h1>
                 <div className="flex flex-wrap gap-6 text-gray-500">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase italic tracking-widest leading-none border-l-2 border-[#00F0FF]/30 pl-4">
                       <Target size={14} className="text-[#00F0FF]" /> {coach.specialty}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase italic tracking-widest leading-none border-l-2 border-purple-500/30 pl-4">
                       <Star size={14} className="text-yellow-500 fill-yellow-500" /> {coach.rating} Score
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase italic tracking-widest leading-none border-l-2 border-green-500/30 pl-4">
                       <ShieldCheck size={14} className="text-green-500" /> Verified Architect
                    </div>
                 </div>
              </div>

              <div className="p-8 bg-white/5 border border-white/5 rounded-[2.5rem] relative overflow-hidden group">
                 <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/5 via-transparent to-transparent"></div>
                 <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 italic">Personnel Brief</h3>
                 <p className="text-white italic text-lg font-medium leading-[1.6] relative z-10">"{coach.bio}"</p>
              </div>

              <div className="flex gap-4">
                 <button className="px-10 py-5 bg-[#00F0FF] text-black text-xs font-black uppercase rounded-2xl hover:scale-[1.02] transition-all shadow-[0_10px_30px_rgba(0,240,255,0.3)]">
                    Initiate Direct Sync
                 </button>
                 <button className="p-5 bg-white/5 border border-white/10 rounded-2xl text-white hover:bg-white/10 transition-all">
                    <Mail size={20} />
                 </button>
              </div>
           </div>
        </div>

        {/* PROTOCOLS ARCHIVE */}
        <div>
           <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter mb-10 flex items-center gap-4">
              <Award className="text-purple-500" /> Protocol Archive
           </h2>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {plans.map((p) => (
                <GlassCard key={p.id} className="flex flex-col group overflow-hidden border border-white/5 hover:border-white/10 transition-all">
                   <div className="h-56 overflow-hidden relative">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute top-4 left-4">
                         <span className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-lg text-[9px] font-black uppercase text-[#00F0FF]">
                            {p.level}
                         </span>
                      </div>
                   </div>
                   <div className="p-6">
                      <h3 className="text-xl font-black text-white uppercase tracking-tighter italic mb-4">{p.title}</h3>
                      <div className="flex items-center justify-between pt-6 border-t border-white/5">
                         <div className="flex flex-col">
                            <p className="text-[9px] font-black text-gray-500 uppercase italic">Investment</p>
                            <p className="text-xl font-black text-white italic">PKR {p.price}</p>
                         </div>
                         <Link href={`/marketplace/plan/${p.id}`} className="px-6 py-3 bg-white text-black text-[10px] font-black uppercase rounded-xl hover:bg-[#00F0FF] transition-all">
                            Analyze
                         </Link>
                      </div>
                   </div>
                </GlassCard>
              ))}
              {plans.length === 0 && (
                 <div className="col-span-full py-20 text-center border-2 border-dashed border-white/5 rounded-[3rem] text-gray-700 font-black uppercase italic tracking-[0.2em]">
                    NO ACTIVE PROTOCOLS DEPLOYED BY THIS ARCHITECT
                 </div>
              )}
           </div>
        </div>
      </div>
    </AppLayout>
  );
}
