import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { getUserOrders, getPlans, getCoaches } from "@/lib/actions/marketplace";
import Link from "next/link";
import { BookOpen, Download, PlayCircle, Star, Zap, Activity, Award, ShieldCheck, Gem } from "lucide-react";
import Image from "next/image";

export default async function Library() {
   const orders = await getUserOrders();
   const allPlans = await getPlans();
   const allCoaches = await getCoaches();

   const purchasedPlans = orders.map((order: any) => {
      const plan = allPlans.find((p: any) => p.id === order.planId);
      const coach = allCoaches.find((c: any) => c.id === order.coachId);
      return { ...plan, coach, orderId: order.id, purchasedAt: order.createdAt };
   });

   return (
      <AppLayout>
         <div className="pb-40">
            <header className="mb-12">
               <p className="text-[10px] font-black text-[#00F0FF] uppercase tracking-[0.3em] italic mb-3">Legacy Archive Matrix</p>
               <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase leading-tight">My <span className="text-purple-500">Protocols</span></h1>
               {purchasedPlans.length > 0 && (
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-4 flex items-center gap-2 italic">
                     <ShieldCheck size={14} className="text-[#00F0FF]" /> {purchasedPlans.length} MASTER PROTOCOLS SYNCHRONIZED
                  </p>
               )}
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
               {purchasedPlans.map((p: any, i: number) => (
                  <GlassCard key={i} className="group relative overflow-hidden border border-white/5 hover:border-white/10 transition-all p-8 flex flex-col md:flex-row gap-8">
                     <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/20 to-transparent"></div>
                     <div className="w-full md:w-52 h-52 rounded-3xl overflow-hidden border border-white/10 shrink-0">
                        <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={p.title} />
                     </div>
                     <div className="flex-1 flex flex-col justify-between py-2">
                        <div>
                           <div className="flex justify-between items-start mb-4">
                              <span className="text-[10px] font-black text-purple-500 uppercase tracking-widest italic leading-none border border-purple-500/10 px-3 py-1.5 rounded-full">Deployed {new Date(p.purchasedAt).toLocaleDateString()}</span>
                              <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest leading-none">ARCHIVE_ID: {p.id}</span>
                           </div>
                           <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase mb-4 leading-none">{p.title}</h3>
                           <div className="flex items-center gap-4 mb-6">
                              <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase italic">
                                 <Activity size={12} className="text-[#00F0FF]" /> {p.duration}
                              </div>
                              <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase italic">
                                 <Users size={12} className="text-purple-500" /> {p.coach?.name}
                              </div>
                           </div>
                        </div>
                        <div className="flex gap-4">
                           <button className="flex-1 py-4 bg-white text-black text-[10px] font-black uppercase rounded-2xl flex items-center justify-center gap-2 hover:bg-[#00F0FF] transition-all">
                              <PlayCircle size={18} /> Execute Matrix
                           </button>
                           <button className="px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-white hover:bg-white/10 transition-all">
                              <Download size={18} />
                           </button>
                        </div>
                     </div>
                  </GlassCard>
               ))}

               {purchasedPlans.length === 0 && (
                  <div className="col-span-full py-40 flex flex-col items-center text-center">
                     <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-gray-700 mb-8 animate-pulse">
                        <BookOpen size={40} />
                     </div>
                     <h3 className="text-2xl font-black text-gray-500 uppercase italic tracking-widest">Archive Currently Void</h3>
                     <p className="text-[10px] font-black text-gray-700 uppercase tracking-[0.2em] mt-3">NO PROTOCOLS HAVE BEEN ACQUIRED FROM THE MARKETPLACE MATRIX</p>
                     <Link href="/marketplace" className="mt-10 px-8 py-4 bg-[#00F0FF] text-black text-[10px] font-black uppercase rounded-2xl hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                        Initialize Matrix Search
                     </Link>
                  </div>
               )}
            </div>
         </div>
      </AppLayout>
   );
}

function Users({ size, className }: { size: number, className?: string }) {
   return (
      <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
   )
}
