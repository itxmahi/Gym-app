"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck, CreditCard, Wallet, Lock, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import GlassCard from "./GlassCard";

interface PaymentGatewayProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  amount: number;
  productName: string;
  currency?: string;
}

export default function PaymentGateway({ isOpen, onClose, onSuccess, amount, productName, currency = "PKR" }: PaymentGatewayProps) {
  const [method, setMethod] = useState<"card" | "mobile" | "bank">("card");
  const [subMethod, setSubMethod] = useState<"easypaisa" | "jazzcash" | null>(null);
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState<"details" | "otp" | "success">("details");

  const handlePay = async () => {
    if (method === "mobile" && !subMethod) return alert("Select Mobile Provider (Easypaisa/JazzCash)");
    setProcessing(true);
    // Simulate professional bank/gateway processing
    setTimeout(() => {
      setStep("otp");
      setProcessing(false);
    }, 2500);
  };

  const handleVerify = async () => {
    setProcessing(true);
    setTimeout(() => {
      setStep("success");
      setProcessing(false);
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 2000);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md" 
      />
      
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-lg z-10"
      >
        <GlassCard className="overflow-hidden border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.8)]">
          {/* HEADER */}
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 p-6 flex justify-between items-center border-b border-white/10">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-[#00F0FF] rounded-xl flex items-center justify-center text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]">
                   <ShieldCheck size={24} />
               </div>
               <div>
                  <h3 className="text-sm font-black text-white uppercase tracking-tighter">Secure Checkout</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none mt-0.5">Matrix Encryption Active</p>
               </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-all text-gray-500 hover:text-white">
              <X size={20} />
            </button>
          </div>

          <div className="p-8">
            {step === "details" && (
              <div className="space-y-8 animate-in fade-in duration-500">
                {/* SUMMARY */}
                <div className="flex justify-between items-end p-6 bg-white/5 border border-white/5 rounded-[2rem]">
                   <div>
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1 leading-none">Subscription Item</p>
                      <h4 className="text-xl font-black text-white italic uppercase tracking-tighter">{productName}</h4>
                   </div>
                   <div className="text-right">
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1 leading-none">Total Investment</p>
                      <p className="text-2xl font-black text-[#00F0FF] italic tracking-tight">{currency} {amount}</p>
                   </div>
                </div>

                {/* PAYMENT METHODS */}
                <div className="grid grid-cols-3 gap-3">
                   {[
                     { id: "card", icon: CreditCard, label: "Cards" },
                     { id: "mobile", icon: Wallet, label: "Mobile" },
                     { id: "bank", icon: Sparkles, label: "Wallets" }
                   ].map(m => (
                     <button
                       key={m.id}
                       onClick={() => { setMethod(m.id as any); setSubMethod(null); }}
                       className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${method === m.id ? 'bg-[#00F0FF]/10 border-[#00F0FF]/50 text-[#00F0FF]' : 'bg-white/5 border-white/5 text-gray-500 hover:bg-white/10'}`}
                     >
                       <m.icon size={20} />
                       <span className="text-[8px] font-black uppercase tracking-widest">{m.label}</span>
                     </button>
                   ))}
                </div>

                {/* MOBILE SUB-METHODS */}
                {method === "mobile" && (
                   <div className="grid grid-cols-2 gap-4 animate-in slide-in-from-top-2 duration-300">
                      <button 
                         onClick={() => setSubMethod("easypaisa")}
                         className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 ${subMethod === "easypaisa" ? 'bg-green-500/20 border-green-500 text-green-500 shadow-[0_0_20px_rgba(34,197,94,0.2)]' : 'bg-black/40 border-white/10 text-gray-500 grayscale'}`}
                      >
                         <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white font-black text-[8px] italic">ep</div>
                         <span className="text-[8px] font-black uppercase italic">Easypaisa</span>
                      </button>
                      <button 
                         onClick={() => setSubMethod("jazzcash")}
                         className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 ${subMethod === "jazzcash" ? 'bg-red-500/20 border-red-500 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.2)]' : 'bg-black/40 border-white/10 text-gray-500 grayscale'}`}
                      >
                         <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center text-white font-black text-[8px] italic">JC</div>
                         <span className="text-[8px] font-black uppercase italic">JazzCash</span>
                      </button>
                   </div>
                )}

                {/* FORM */}
                <div className="space-y-4">
                   <div className="relative">
                      {method === "mobile" ? <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} /> : <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />}
                      <input 
                        type="text" 
                        placeholder={method === "mobile" ? "ENTER ACCOUNT NUMBER (03XX-XXXXXXX)" : "ENTER CARD NUMBER (XXXX-XXXX-XXXX-XXXX)"} 
                        className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-xs font-black uppercase text-white placeholder-gray-700 outline-none focus:border-[#00F0FF]/50 transition-all shadow-inner" 
                      />
                   </div>
                   {method === "card" && (
                      <div className="grid grid-cols-2 gap-4 animate-in slide-in-from-top-2">
                        <input 
                          type="text" 
                          placeholder="MM / YY" 
                          className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-4 text-xs font-black uppercase text-white placeholder-gray-700 outline-none focus:border-[#00F0FF]/50 transition-all shadow-inner" 
                        />
                        <input 
                          type="text" 
                          placeholder="CVC / PIN" 
                          className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 px-4 text-xs font-black uppercase text-white placeholder-gray-700 outline-none focus:border-[#00F0FF]/50 transition-all shadow-inner" 
                        />
                      </div>
                   )}
                   {method === "mobile" && subMethod && (
                      <div className="p-4 bg-white/5 border border-white/5 rounded-2xl text-[9px] font-black uppercase text-gray-600 tracking-widest italic animate-in fade-in">
                         {subMethod === "easypaisa" ? "Easypaisa Direct: Authorization prompt will appear on your phone." : "JazzCash Direct: Enter your mobile account to proceed."}
                      </div>
                   )}
                </div>

                <button 
                  onClick={handlePay}
                  disabled={processing}
                  className="w-full py-5 bg-[#00F0FF] hover:bg-white text-black font-black uppercase italic rounded-2xl transition-all shadow-[0_10px_30px_rgba(0,240,255,0.4)] flex items-center justify-center gap-3 relative overflow-hidden group"
                >
                   <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform"></div>
                  {processing ? <Loader2 className="animate-spin" size={24} /> : (
                    <>
                      <Lock size={18} />
                      {method === "mobile" ? `Sync ${subMethod || 'Mobile'}` : 'Authorize Transaction'}
                    </>
                  )}
                </button>
              </div>
            )}

            {step === "otp" && (
              <div className="text-center py-6 animate-in zoom-in duration-500">
                 <h4 className="text-xl font-black text-white italic uppercase mb-2">Matrix Verification</h4>
                 <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-8">Enter the 6-digit sync code sent to your device</p>
                 <div className="flex justify-center gap-2 mb-10">
                    {[1,2,3,4,5,6].map(i => (
                      <input 
                        key={i} 
                        type="text" 
                        maxLength={1} 
                        className="w-12 h-14 bg-white/5 border border-white/10 rounded-xl text-center text-xl font-black text-[#00F0FF] outline-none focus:border-[#00F0FF]" 
                      />
                    ))}
                 </div>
                 <button 
                  onClick={handleVerify}
                  disabled={processing}
                  className="w-full py-5 border-2 border-[#00F0FF] text-[#00F0FF] hover:bg-[#00F0FF] hover:text-black font-black uppercase rounded-2xl transition-all flex items-center justify-center gap-3"
                >
                  {processing ? <Loader2 className="animate-spin" size={24} /> : "Validate Protocol"}
                </button>
              </div>
            )}

            {step === "success" && (
              <div className="text-center py-10 animate-in bounce-in duration-700">
                 <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/50">
                    <CheckCircle2 size={48} className="animate-bounce" />
                 </div>
                 <h4 className="text-3xl font-black text-white italic uppercase mb-2">Protocol Unlocked</h4>
                 <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em]">Syndicating Asset To Matrix Library...</p>
                 
                 <div className="mt-8 flex justify-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse delay-75"></div>
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse delay-150"></div>
                 </div>
              </div>
            )}
          </div>

          {/* FOOTER */}
          <div className="p-4 bg-black/40 border-t border-white/5 text-center">
             <div className="flex items-center justify-center gap-4 grayscale opacity-40">
                {/* Simulated Partner Logos */}
                <div className="text-[10px] font-black text-white">VISA</div>
                <div className="text-[10px] font-black text-white">MASTERCARD</div>
                <div className="text-[10px] font-black text-[#00F0FF]">EASYPAISA</div>
                <div className="text-[10px] font-black text-red-500">JAZZCASH</div>
             </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
