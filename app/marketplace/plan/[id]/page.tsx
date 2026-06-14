"use client";

import { useState, useEffect, use } from "react";
import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { getPlans, getCoaches } from "@/lib/actions/marketplace";
import { purchasePlan } from "@/lib/actions/marketplace";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Star, Target, Zap, Activity, Award, ShieldCheck, Gem, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import PaymentGateway from "@/components/PaymentGateway";

export default function PlanDetails({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const [plan, setPlan] = useState<any>(null);
  const [coach, setCoach] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  useEffect(() => {
    async function init() {
      const plans = await getPlans();
      const coaches = await getCoaches();
      const foundPlan = plans.find((p: any) => p.id === id);
      if (!foundPlan) return router.push("/marketplace");
      
      setPlan(foundPlan);
      setCoach(coaches.find((c: any) => c.id === foundPlan.coachId));
      setLoading(false);
    }
    init();
  }, [id]);

  const onPurchaseSuccess = async () => {
    const res = await purchasePlan(id);
    if (res.success) {
      router.push("/dashboard/library?status=purchased");
    }
  };

  if (loading) return (
     <AppLayout>
        <div className="flex h-[80vh] items-center justify-center text-[#00f0ff] animate-pulse font-black italic uppercase italic">
           SYNCING PROTOCOL DATA...
        </div>
     </AppLayout>
  );

  return (
    <AppLayout>
      <PaymentGateway 
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        onSuccess={onPurchaseSuccess}
        amount={plan.price}
        productName={plan.title}
      />
      <div className="max-w-6xl mx-auto pb-40">
        <Link href="/marketplace" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest mb-10">
          <ArrowLeft size={16} /> Protocol Matrix
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* MAIN CONTENT */}
          <div className="lg:col-span-2 space-y-12">
             <div className="relative rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] group">
                <img src={plan.image} alt={plan.title} className="w-full h-[500px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                <div className="absolute bottom-10 left-10">
                   <div className="flex gap-4 mb-4">
                      <span className="px-4 py-2 bg-black/80 backdrop-blur-md border border-white/20 rounded-2xl text-xs font-black uppercase text-[#00F0FF]">{plan.level}</span>
                      <span className="px-4 py-2 bg-black/80 backdrop-blur-md border border-white/20 rounded-2xl text-xs font-black uppercase text-purple-500">{plan.duration}</span>
                   </div>
                   <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase leading-none drop-shadow-2xl">{plan.title}</h1>
                </div>
             </div>

             <div className="space-y-8">
                <h2 className="text-2xl font-black text-white uppercase italic flex items-center gap-3">
                   <Target className="text-[#00F0FF]" /> Protocol Narrative
                </h2>
                <p className="text-gray-400 text-lg font-medium leading-relaxed italic">
                   {plan.description}
                </p>
             </div>

             <div className="space-y-8">
                <h2 className="text-2xl font-black text-white uppercase italic flex items-center gap-3">
                   <Gem className="text-purple-500" /> Matrix Modules
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {plan.includes.map((item: string, i: number) => (
                      <div key={i} className="flex items-center gap-4 bg-white/5 border border-white/5 p-5 rounded-2xl group hover:border-[#00F0FF]/30 transition-all">
                         <div className="w-10 h-10 rounded-full bg-[#00F0FF]/10 flex items-center justify-center text-[#00F0FF] group-hover:rotate-12 transition-transform">
                            <CheckCircle2 size={20} />
                         </div>
                         <span className="text-xs font-black text-gray-300 uppercase italic tracking-widest">{item}</span>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* SIDEBAR */}
          <div className="space-y-8">
             <GlassCard className="p-8 border border-white/10 hover:border-[#00F0FF]/21 transition-all">
                <div className="flex flex-col gap-6">
                   <div className="flex flex-col">
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">Investment Value</p>
                      <p className="text-5xl font-black text-white italic tracking-tighter mt-2">PKR {plan.price}</p>
                   </div>
                   <div className="space-y-3">
                      <div className="flex items-center gap-2 text-[9px] font-black text-gray-500 uppercase italic"><ShieldCheck size={14} className="text-green-500" /> Instant Matrix Access</div>
                      <div className="flex items-center gap-2 text-[9px] font-black text-gray-500 uppercase italic"><Zap size={14} className="text-yellow-500" /> One-Time Protocol Unlock</div>
                   </div>
                    <button 
                      onClick={() => setIsPaymentOpen(true)}
                      className="w-full py-5 bg-gradient-to-r from-blue-600 to-purple-800 text-white text-xs font-black uppercase rounded-[1.5rem] shadow-[0_10px_30px_rgba(59,130,246,0.3)] hover:scale-[1.02] transition-all"
                    >
                       Acquire Protocol
                    </button>
                   <p className="text-[8px] font-black text-center text-gray-700 uppercase tracking-[0.2em]">Secure Checkout • Encrypted Protocol Matrix</p>
                </div>
             </GlassCard>

             <GlassCard className="p-8 border border-white/5">
                <div className="flex flex-col items-center text-center">
                   <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white/10 p-1 mb-4">
                      <img src={coach?.avatar} alt={coach?.name} className="w-full h-full rounded-full object-cover" />
                   </div>
                   <p className="text-[10px] font-black text-[#00F0FF] uppercase tracking-widest">Master Architect</p>
                   <h3 className="text-xl font-black text-white uppercase italic mt-1">{coach?.name}</h3>
                   <div className="flex items-center gap-1 mt-3 justify-center">
                      {[...Array(5)].map((_, i) => (
                         <Star key={i} size={10} className={i < Math.floor(coach?.rating) ? "text-yellow-500 fill-yellow-500" : "text-gray-700"} />
                      ))}
                      <span className="text-[9px] font-black text-gray-500 ml-2">{coach?.rating} Global Score</span>
                   </div>
                   <p className="text-[10px] font-bold text-gray-500 uppercase mt-6 leading-relaxed">
                      "{coach?.bio}"
                   </p>
                </div>
             </GlassCard>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
