import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { getCoaches, getPlans } from "@/lib/actions/marketplace";
import { Zap, Activity, Users, Award, Shield, DollarSign, Star, Flame, Sparkles, ChevronRight, Filter } from "lucide-react";
import NeuralSearch from "@/components/NeuralSearch";
import Link from "next/link";

export default async function Marketplace() {
  const coaches = await getCoaches();
  const plans = await getPlans();
  const featuredCoach = coaches[0] || { name: "LEGENDARY_ARCHITECT", specialty: "Elite Hybrid", avatar_url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000", rating: 5.0 };

  return (
    <AppLayout>
      <div className="min-h-screen pb-32 text-white font-sans relative overflow-x-hidden">
        {/* BACKGROUND DECORATIONS */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden h-full w-full">
           <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.01)_1px,transparent_1px)] bg-[size:50px_50px] [mask:linear-gradient(rgba(0,0,0,0.8),transparent)]" />
           <div className="absolute top-[10%] right-[-10%] w-[600px] h-[600px] bg-[#00f0ff]/10 blur-[150px] -z-10 animate-pulse" />
           <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-purple-500/10 blur-[150px] -z-10" />
        </div>

        <div className="relative pt-10">
           {/* HERO SECTION - FEATURED SPOTLIGHT */}
           <section className="mb-24 relative overflow-hidden">
              <header className="mb-12">
                 <p className="text-[10px] font-black text-[#00f0ff] uppercase tracking-[0.6em] leading-none mb-4 italic">
                   [ ELITE // STOREFRONT // V2.0 ]
                 </p>
                 <h1 className="text-8xl font-black italic tracking-tighter uppercase leading-none">
                   Cyber <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">Market</span>
                 </h1>
              </header>

              <div className="relative group">
                 <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-[#00f0ff] rounded-[3rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
                 <GlassCard variant="none" className="p-0 border-white/5 relative bg-white/[0.02] backdrop-blur-[100px] h-[500px] overflow-hidden" hover={false}>
                    <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                       <div className="p-16 flex flex-col justify-center space-y-8 relative z-10">
                          <div className="flex items-center gap-3">
                             <div className="h-[2px] w-12 bg-[#00f0ff]" />
                             <span className="text-[10px] font-black text-[#00f0ff] uppercase tracking-[0.4em] italic leading-none animate-pulse">FEATURED_ARCHITECT</span>
                             <div className="h-[2px] w-12 bg-[#00f0ff]" />
                          </div>
                          
                          <div className="space-y-4">
                             <h2 className="text-6xl font-black italic tracking-tighter uppercase text-white leading-tight">Mastering The <br/> <span className="text-[#00f0ff]">Aesthetic Matrix</span></h2>
                             <p className="text-gray-400 text-sm font-black uppercase tracking-widest max-w-md italic leading-relaxed">Systematic Protocol Deployment by the World's First Hybrid Coach.</p>
                          </div>

                          <div className="flex items-center gap-10">
                             <div>
                                <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest leading-none mb-3 italic">IDENT_TAG</p>
                                <p className="text-xl font-black italic text-white uppercase tracking-tighter font-mono">{featuredCoach.name}</p>
                             </div>
                             <div>
                                <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest leading-none mb-3 italic">CORE_SPEC</p>
                                <p className="text-xl font-black italic text-white uppercase tracking-tighter font-mono">{featuredCoach.specialty || "Elite Hybrid"}</p>
                             </div>
                             <div>
                                <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest leading-none mb-3 italic">XP_RATING</p>
                                <div className="flex items-center gap-2">
                                   <Star size={16} className="text-[#00f0ff] fill-[#00f0ff] animate-pulse" />
                                   <p className="text-xl font-black italic text-white uppercase tracking-tighter font-mono">{featuredCoach.rating || 5.0}</p>
                                </div>
                             </div>
                          </div>

                          <button className="relative group/btn mt-4 inline-flex items-center w-fit">
                             <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl blur opacity-40 group-hover/btn:opacity-80 transition duration-300 shadow-[0_0_20px_rgba(0,240,255,0.3)]" />
                             <div className="relative px-10 py-5 bg-black border border-white/10 rounded-2xl flex items-center gap-4 text-xs font-black uppercase italic tracking-widest group-hover/btn:bg-transparent transition-all">
                                ANALYZE_PROFILE <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                             </div>
                          </button>
                       </div>
                       
                       <div className="relative h-full overflow-hidden">
                          <img 
                             src={featuredCoach.avatar_url} 
                             className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-1000 scale-105 group-hover:scale-100" 
                             alt={featuredCoach.name}
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-transparent to-transparent" />
                          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0f172a] to-transparent" />
                       </div>
                    </div>
                 </GlassCard>
              </div>
           </section>

           {/* NEURAL SEARCH ENGINE */}
           <section className="mb-24">
              <div className="flex flex-col md:flex-row gap-6">
                 <NeuralSearch plans={plans} />
                 <button className="px-12 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4 text-xs font-black uppercase italic tracking-widest hover:bg-[#00f0ff] hover:text-black transition-all group overflow-hidden relative">
                    <div className="absolute inset-0 bg-[#00f0ff] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                    <span className="relative flex items-center gap-4">
                       <Filter size={20} className="group-hover:rotate-12 transition-transform" /> FILTER_MATRIX
                    </span>
                 </button>
              </div>
           </section>

           {/* PROGRAM PROTOCOLS */}
           <section className="space-y-12">
              <div className="flex items-center justify-between">
                 <h2 className="text-3xl font-black italic uppercase tracking-tighter flex items-center gap-6">
                    <Zap className="text-[#00f0ff] fill-[#00f0ff] animate-pulse" /> Training Protocols
                 </h2>
                 <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest italic font-mono leading-none">{plans.length} ARCHIVE_NODES_ACTIVE</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                 {plans.map((p: any) => {
                    const successRate = 92 + Math.floor(Math.random() * 8);
                    const intensity = p.level === "Advanced" ? "ULTRA" : p.level === "Intermediate" ? "DISCIPLE" : "INITIATE";
                    
                    return (
                       <GlassCard key={p.id} variant="none" className="group rounded-[3rem] border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-700 overflow-hidden" hover={false}>
                          <div className="relative h-72 overflow-hidden group-hover:h-64 transition-all duration-700">
                             <img 
                                src={p.image} 
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 opacity-60 group-hover:opacity-100" 
                                alt={p.title}
                             />
                             <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-80" />
                             <div className="absolute top-6 left-6 p-4 bg-black/80 backdrop-blur-3xl border border-white/10 rounded-2xl shadow-2xl">
                                <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest italic leading-none mb-1">ARCHITECT</p>
                                <p className="text-xs font-black italic text-[#00f0ff] uppercase tracking-tighter leading-none font-mono">{p.coachName || "ANONYMOUS"}</p>
                             </div>
                             
                             <div className="absolute top-6 right-6">
                                <span className="px-4 py-2 bg-[#00f0ff] border border-white/20 rounded-xl text-[9px] font-black uppercase italic text-black shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-transform group-hover:scale-110">
                                   V2_VERIFIED
                                </span>
                             </div>
                          </div>

                          <div className="p-10 space-y-8">
                             <div>
                                <h3 className="text-3xl font-black italic uppercase tracking-tighter text-white group-hover:text-[#00f0ff] transition-colors leading-tight">{p.title}</h3>
                                <p className="text-[10px] font-black text-gray-600 uppercase mt-2 italic tracking-widest font-mono">PROTOCOL://{p.id.slice(0, 8)}_SYS_DEPLOY</p>
                             </div>

                             <div className="grid grid-cols-3 gap-4">
                                <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl group-hover:border-purple-500/20 transition-colors">
                                   <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest italic mb-2">SUCCESS</p>
                                   <p className="text-lg font-black italic tracking-tighter text-white font-mono">{successRate}%</p>
                                </div>
                                <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl group-hover:border-[#00f0ff]/20 transition-colors">
                                   <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest italic mb-2">INT_LVL</p>
                                   <p className="text-lg font-black italic tracking-tighter text-white font-mono">{intensity}</p>
                                </div>
                                <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl group-hover:border-purple-500/20 transition-colors">
                                   <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest italic mb-2">CYCLES</p>
                                   <p className="text-lg font-black italic tracking-tighter text-white font-mono">{p.duration.split(' ')[0]}</p>
                                </div>
                             </div>

                             <div className="flex items-center justify-between pt-4 border-t border-white/5 group-hover:border-white/10 transition-colors">
                                <div className="flex flex-col">
                                   <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest italic mb-1">ASSET_VALUE</p>
                                   <p className="text-4xl font-black italic tracking-tighter bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform origin-left font-mono">PKR {p.price.toLocaleString()}</p>
                                </div>
                                
                                <Link href={`/marketplace/plan/${p.id}`} className="relative h-16 w-16 group/buy hover:scale-110 transition-transform">
                                   <div className="absolute inset-0 bg-[#00f0ff] rounded-2xl animate-pulse blur group-hover/buy:animate-none opacity-20" />
                                   <div className="relative h-full w-full bg-white text-black rounded-2xl flex items-center justify-center group-hover/buy:bg-[#00f0ff] transition-all">
                                      <Flame size={24} className="group-hover/buy:scale-110 transition-transform group-hover:animate-bounce" />
                                   </div>
                                </Link>
                             </div>
                          </div>
                       </GlassCard>
                    );
                 })}
              </div>
           </section>
        </div>
      </div>
    </AppLayout>
  );
}
