"use client";

import { useState } from "react";
import { signup } from "@/lib/auth-actions";
import Link from "next/link";
import GlassCard from "@/components/GlassCard";
import { Activity, ShieldCheck, UserPlus, Cpu } from "lucide-react";

export default function Signup() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setError("");
    try {
      const result = await signup(formData);
      if (result?.error) {
        setError(result.error);
      }
    } catch (err: any) {
      if (err.message === 'NEXT_REDIRECT') throw err;
      setError("SIGNUP_FAILED: PROTOCOL_ERROR");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] p-4 text-white font-sans relative overflow-hidden">
      {/* CYBER EFFECTS */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

      <GlassCard className="w-full max-w-md p-10 border-white/5 bg-white/[0.02] backdrop-blur-3xl relative z-10" variant="none">
        <div className="flex flex-col items-center mb-10">
          <div className="w-20 h-20 bg-gradient-to-tr from-[#00f0ff] to-purple-500 rounded-[2rem] mb-6 flex items-center justify-center p-0.5 shadow-[0_0_30px_rgba(112,0,255,0.3)]">
            <div className="w-full h-full bg-[#0f172a] rounded-[1.9rem] flex items-center justify-center">
               <Cpu size={36} className="text-purple-400 animate-pulse" />
            </div>
          </div>
          <p className="text-[10px] font-black text-purple-400 uppercase tracking-[0.4em] mb-2 italic">AESTHETIQ // REGISTER_NODE</p>
          <h1 className="text-4xl font-black italic tracking-tighter uppercase text-white leading-none">Access <span className="text-purple-500">Initialize</span></h1>
        </div>

        <form action={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest italic flex items-center gap-2">
               <ShieldCheck size={12} /> Full_Identity
            </label>
            <input 
              name="name"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm font-black italic focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/20 transition-all placeholder:text-gray-700"
              type="text" 
              placeholder="IDENTITY_LABEL_SYS"
              required 
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest italic flex items-center gap-2">
               <ShieldCheck size={12} /> Email_Protocol
            </label>
            <input 
              name="email"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm font-black italic focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/20 transition-all placeholder:text-gray-700"
              type="email" 
              placeholder="IDENTITY@PROTOCOL.SYS"
              required 
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest italic flex items-center gap-2">
               <ShieldCheck size={12} /> Access_Key
            </label>
            <input 
              name="password"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm font-black italic focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/20 transition-all placeholder:text-gray-700"
              type="password" 
              placeholder="••••••••"
              required 
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest italic flex items-center gap-2">
               <ShieldCheck size={12} /> System_Role
            </label>
            <select 
              name="role"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm font-black italic focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/20 transition-all text-gray-300"
              required
            >
              <option value="user" className="bg-[#0f172a]">ATHLETE_PROTOCOL</option>
              <option value="coach" className="bg-[#0f172a]">SYSTEM_ARCHITECT</option>
            </select>
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
               <p className="text-red-400 text-[10px] font-black text-center uppercase tracking-widest italic">{error}</p>
            </div>
          )}

          <button 
            type="submit" 
            disabled={pending}
            className="w-full group relative h-16 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(168,85,247,0.2)] disabled:opacity-50"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-[#00f0ff] group-hover:scale-105 transition-transform duration-500" />
            <span className="relative text-xs font-black uppercase italic tracking-widest text-white transition-all flex items-center justify-center gap-3">
               {pending ? "SYNCHRONIZING..." : "ACCESS_GRANT_INIT"}
            </span>
          </button>
        </form>

        <p className="text-center mt-10 text-[10px] font-black text-gray-600 uppercase tracking-widest italic font-mono transition-opacity">
          NODE_EXISTS? <Link href="/login" className="text-purple-400 hover:text-white transition-colors underline underline-offset-4">LOGIN_LINK_001</Link>
        </p>
      </GlassCard>
    </div>
  );
}
