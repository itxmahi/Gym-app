import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { getCoachByUserId, getPlans, getCoachOrders, deletePlan } from "@/lib/actions/marketplace";
import { createServerSupabaseClient } from "@/lib/supabase";
import { redirect } from "next/navigation";
import { 
  Zap, TrendingUp, Users, DollarSign, Activity, Plus, Trash2, 
  ChevronRight, BrainCircuit, ShieldCheck, CreditCard, LayoutGrid 
} from "lucide-react";
import AnalyticsHUD from "@/components/coach/AnalyticsHUD";
import ProtocolForge from "@/components/coach/ProtocolForge";

export default async function CoachDashboard() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return redirect("/login");

  const coach = await getCoachByUserId(user.id);
  if (!coach || coach.role !== 'coach') return (
    <AppLayout>
      <div className="flex h-[80vh] items-center justify-center flex-col text-[#00f0ff] font-sans">
        <BrainCircuit size={100} className="mb-6 animate-pulse opacity-50" />
        <h1 className="text-3xl font-black italic tracking-tighter uppercase mb-2">ACCESS RESTRICTED</h1>
        <p className="text-gray-500 text-xs font-black uppercase tracking-widest">ENROLL AS ARCHITECT TO PROCEED</p>
      </div>
    </AppLayout>
  );

  const allPlans = await getPlans();
  const coachPlans = allPlans.filter((p: any) => p.coach_id === coach.id);
  const orders = await getCoachOrders(coach.id);

  const totalSales = orders.reduce((acc: number, o: any) => acc + (o.amount_pkr || 0), 0);
  const totalEarnings = orders.reduce((acc: number, o: any) => acc + (o.coach_earning_pkr || 0), 0);
  const conversionRate = coachPlans.length > 0 ? ((orders.length / (coachPlans.length * 50)) * 100).toFixed(1) : "0.0";

  // Mock student data based on orders
  const uniqueStudents = [...new Set(orders.map((o: any) => o.user_id))];
  const students = uniqueStudents.map((id: any, index: number) => ({
    id,
    name: `OPTIMIZED_USER_${id.slice(-4)}`,
    status: index % 3 === 0 ? "Active" : index % 3 === 1 ? "Needs Plan" : "Paused",
    lastActive: "2H_AGO",
    progress: Math.floor(Math.random() * 100)
  }));

  return (
    <AppLayout>
      <div className="min-h-screen pb-24 text-white font-sans overflow-x-hidden">
        {/* HEADER HUD */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8 pt-8 relative">
          <div className="absolute top-0 left-0 w-40 h-[1px] bg-[#00f0ff]/20 animate-pulse blur-sm" />
          <div>
            <p className="text-[10px] font-black text-[#00f0ff] uppercase tracking-[0.4em] leading-none mb-3 opacity-80 italic">
              [ COMMAND // CENTER // V2.06 ]
            </p>
            <h1 className="text-7xl font-black italic tracking-tighter uppercase leading-none">
              Elite <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">Architect</span>
            </h1>
          </div>
          <GlassCard variant="purple" className="px-8 py-5 border-purple-500/20" hover={false}>
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-[1.5rem] overflow-hidden border-2 border-[#00f0ff]/30 p-1 group">
                <img src={coach.avatar_url || "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=100"} className="w-full h-full rounded-[1.2rem] object-cover group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase leading-none tracking-widest font-mono italic">{coach.name}</p>
                <div className="flex items-center gap-2 mt-2">
                  <ShieldCheck size={14} className="text-[#00f0ff] animate-pulse" />
                  <p className="text-sm font-black text-white uppercase italic tracking-tighter shadow-[0_0_10px_rgba(0,240,255,0.2)]">LVL 04 ARCHITECT</p>
                </div>
              </div>
            </div>
          </GlassCard>
        </header>

        {/* ANALYTICS HUD GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-16">
          <div className="lg:col-span-3">
             <GlassCard variant="cyan" className="p-10 h-full border-[#00f0ff]/10">
                <div className="flex justify-between items-start mb-2">
                    <div>
                       <h3 className="text-xl font-black italic uppercase tracking-tighter text-[#00f0ff]">Earnings Tracer</h3>
                       <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-1 italic">Real-time Matrix Revenue Streams</p>
                    </div>
                    <div className="text-right">
                       <p className="text-4xl font-black italic tracking-tighter text-white font-mono">PKR {totalSales.toLocaleString()}</p>
                       <p className="text-[9px] font-black text-green-500 uppercase flex items-center gap-1 justify-end animate-pulse mt-1 font-mono">
                         <TrendingUp size={10} /> NET_GAIN +12.4%
                       </p>
                    </div>
                </div>
                <AnalyticsHUD />
             </GlassCard>
          </div>
          <div className="space-y-8">
             <GlassCard variant="purple" className="p-8 flex flex-col justify-between hover:border-purple-500/40 transition-all border-purple-500/10 hover:shadow-[0_0_20px_rgba(112,0,255,0.1)]">
                <div className="flex justify-between items-start mb-6">
                   <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/20">
                      <Users size={24} />
                   </div>
                   <span className="text-[10px] font-black text-purple-400 uppercase tracking-widest italic">Active Clients</span>
                </div>
                <div>
                   <p className="text-5xl font-black italic tracking-tighter text-white font-mono">{uniqueStudents.length}</p>
                   <p className="text-[9px] font-black text-gray-500 uppercase mt-2 italic leading-none font-mono">Neural Connections Stable</p>
                </div>
             </GlassCard>

             <GlassCard variant="cyan" className="p-8 flex flex-col justify-between hover:border-[#00f0ff]/40 transition-all border-[#00f0ff]/10 hover:shadow-[0_0_20px_rgba(0,240,255,0.1)]">
                <div className="flex justify-between items-start mb-6">
                   <div className="w-12 h-12 rounded-2xl bg-[#00f0ff]/10 flex items-center justify-center text-[#00f0ff] border border-[#00f0ff]/20">
                      <Activity size={24} />
                   </div>
                   <span className="text-[10px] font-black text-[#00f0ff] uppercase tracking-widest italic">Conversion Index</span>
                </div>
                <div>
                   <p className="text-5xl font-black italic tracking-tighter text-white font-mono">{conversionRate}%</p>
                   <p className="text-[9px] font-black text-gray-500 uppercase mt-2 italic leading-none font-mono">Protocol Efficiency Index</p>
                </div>
             </GlassCard>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
           {/* INTERACTIVE PROTOCOL FORGE */}
           <div className="lg:col-span-2">
               <ProtocolForge />
           </div>

           {/* STUDENT MANAGEMENT & ARCHIVE */}
           <div className="lg:col-span-3 space-y-12">
              <section>
                 <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-black italic uppercase tracking-tighter flex items-center gap-4">
                       <Users className="text-[#00f0ff] animate-pulse" /> Client Neural Link
                    </h2>
                    <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest italic font-mono">{students.length} ENROLLED</span>
                 </div>
                 <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.02] backdrop-blur-3xl shadow-2xl">
                    <div className="min-w-full overflow-x-auto">
                       <table className="w-full">
                          <thead className="border-b border-white/5 bg-white/[0.01]">
                             <tr>
                                <th className="text-left px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest italic leading-none">Identity_Node</th>
                                <th className="text-left px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest italic leading-none">Status</th>
                                <th className="text-right px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest italic leading-none">Uptime</th>
                                <th className="px-8 py-5"></th>
                             </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                             {students.map((s: any) => (
                                <tr key={s.id} className="group hover:bg-[#00f0ff]/5 transition-all">
                                   <td className="px-8 py-6">
                                      <p className="text-sm font-black italic text-white group-hover:text-[#00f0ff] transition-colors">{s.name}</p>
                                      <p className="text-[9px] font-black text-gray-600 uppercase mt-1 font-mono">USER_ID: {s.id.slice(0, 8)}_SYS</p>
                                   </td>
                                   <td className="px-8 py-6">
                                      <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase italic tracking-tighter border transition-all ${
                                         s.status === "Active" ? "bg-green-500/10 text-green-400 border-green-500/30 shadow-[0_0_15px_rgba(74,222,128,0.2)]" :
                                         s.status === "Paused" ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/30" :
                                         "bg-purple-500/10 text-purple-400 border-purple-500/30 shadow-[0_0_15px_rgba(112,0,255,0.2)]"
                                      }`}>
                                         {s.status}
                                      </span>
                                   </td>
                                   <td className="px-8 py-6 text-right">
                                      <p className="text-[10px] font-black text-white italic font-mono">{s.lastActive}</p>
                                   </td>
                                   <td className="px-8 py-6 text-right">
                                      <button className="p-3 bg-white/5 hover:bg-[#00f0ff] hover:text-black rounded-xl transition-all group-hover:scale-110">
                                         <ChevronRight size={16} />
                                      </button>
                                   </td>
                                </tr>
                             ))}
                          </tbody>
                       </table>
                    </div>
                 </div>
              </section>

              <section>
                 <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-black italic uppercase tracking-tighter flex items-center gap-4">
                       <LayoutGrid className="text-purple-500" /> Active Protocols
                    </h2>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {coachPlans.map((p: any) => (
                       <GlassCard key={p.id} variant="white" className="p-8 group border-white/5 hover:border-white/10 transition-all">
                          <div className="flex gap-6">
                             <div className="w-24 h-24 rounded-2xl overflow-hidden border border-white/10 relative shrink-0">
                                <img src={p.image} className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                             </div>
                             <div className="flex-1 min-w-0">
                                <h4 className="text-[9px] font-black text-gray-500 uppercase tracking-[0.3em] mb-2 italic leading-none font-mono">V2_ARCHIVE_NODE</h4>
                                <h3 className="text-xl font-black italic text-white uppercase tracking-tighter group-hover:text-[#00f0ff] transition-colors truncate">{p.title}</h3>
                                <div className="flex items-center gap-4 mt-3">
                                   <div className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase italic font-mono">
                                      <Activity size={12} className="text-purple-500" /> {p.duration}
                                   </div>
                                   <div className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase italic font-mono">
                                      <CreditCard size={12} className="text-[#00f0ff]" /> PKR {p.price.toLocaleString()}
                                   </div>
                                </div>
                             </div>
                             <form action={deletePlan.bind(null, p.id)}>
                                <button className="p-4 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-2xl transition-all border border-red-500/20 shadow-lg">
                                   <Trash2 size={18} />
                                </button>
                             </form>
                          </div>
                       </GlassCard>
                    ))}
                    {coachPlans.length === 0 && (
                       <div className="col-span-2 py-20 text-center border-2 border-dashed border-white/5 rounded-[2rem] text-gray-700 font-black uppercase italic tracking-[0.3em] font-mono">
                          NO_PROTOCOLS_FOUND_IN_NODE
                       </div>
                    )}
                 </div>
              </section>
           </div>
        </div>
      </div>
    </AppLayout>
  );
}
