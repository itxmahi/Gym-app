"use client";

import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { Star, CheckCircle, Loader2 } from "lucide-react";
import PaymentGateway from "@/components/PaymentGateway";

export default function Premium() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const BENEFITS = [
    "Unlock all Premium Diet Plans",
    "Unlock specialized Shake Recipes",
    "Exclusive Professional Daily Notes",
    "Detailed Analytics & AI Custom Plans"
  ];

  const handlePayment = async () => {
    setIsPaymentOpen(true);
  };

  const onPaymentSuccess = async () => {
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "monthly", amount: 850, status: "success" })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSuccess(true);
        setTimeout(() => {
          window.location.href = "/dashboard";
        }, 3000);
      }
    } catch (e) {
      console.error("Sync Error", e);
    }
  };

  return (
    <AppLayout>
      <PaymentGateway 
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        onSuccess={onPaymentSuccess}
        amount={850}
        productName="PRO PERFORMANCE MATRIX"
      />
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="p-4 bg-[rgba(255,215,0,0.2)] rounded-full mb-6 relative">
          <Star size={48} className="text-yellow-400 relative z-10" />
          <div className="absolute inset-0 bg-yellow-400/20 blur-xl rounded-full"></div>
        </div>
        <h1 className="text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-yellow-400 to-amber-600 bg-clip-text text-transparent">
          Upgrade to Premium
        </h1>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl">
          Get the most out of Nurify Fitness. Achieve your goals faster with exclusive plans and pro-tier insights.
        </p>

        {success ? (
          <GlassCard className="max-w-md w-full text-center border-green-500/50 bg-green-500/10 py-12">
            <CheckCircle className="text-green-400 w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-400 mb-2">Payment Successful!</h2>
            <p className="text-gray-300">Premium unlocked. Redirecting...</p>
          </GlassCard>
        ) : (
          <GlassCard className="max-w-md w-full text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-bl-lg">
              7 Days Free Trial
            </div>
            
            <h2 className="text-2xl font-bold border-b border-white/10 pb-4 mb-6 pt-2">Pro Subscription</h2>
            <div className="space-y-4 mb-8">
              {BENEFITS.map((b, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="text-green-400 shrink-0" size={20} />
                  <span>{b}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center pt-6 border-t border-white/10">
              <p className="text-4xl font-black mb-2 flex items-center justify-center gap-2 text-white">
                PKR 850 
                <span className="text-sm font-normal text-gray-400 self-end mb-1">/ month</span>
              </p>
              <p className="text-yellow-400 text-sm mb-6 font-semibold">Start your 7-day free trial today</p>
              
              <button 
                onClick={handlePayment}
                disabled={loading}
                className="w-full relative group overflow-hidden bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black font-black py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(250,204,21,0.3)] disabled:opacity-70 flex justify-center items-center"
              >
                {loading ? <Loader2 className="animate-spin text-black" size={24} /> : "Upgrade Now"}
              </button>
            </div>
          </GlassCard>
        )}
      </div>
    </AppLayout>
  );
}
