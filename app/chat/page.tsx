"use client";

import { useEffect, useState, useRef } from "react";
import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { Send, User, Bot, Sparkles, Zap, MessageSquare, Flame } from "lucide-react";

export default function WorldChat() {
  const [mounted, setMounted] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const fetchMessages = async () => {
    try {
      const res = await fetch("/api/chat");
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  useEffect(() => {
    setMounted(true);
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000); // Polling for "real-time" feel
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, mounted]);

  const handleSend = async (e: any) => {
    if (e.preventDefault) e.preventDefault();
    if (!input.trim() || sending) return;

    setSending(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input })
      });
      if (res.ok) {
        setInput("");
        fetchMessages();
      }
    } catch (err) { console.error(err); } finally { setSending(false); }
  };

  if (!mounted) return <AppLayout><div className="flex h-[80vh] items-center justify-center text-[#00f0ff] animate-pulse font-black text-xs uppercase tracking-[0.3em]">Establishing Secure Channel...</div></AppLayout>;

  return (
    <AppLayout>
      <div className="flex flex-col h-[85vh] max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between px-2">
           <div>
              <h1 className="text-4xl font-black text-white uppercase italic tracking-tighter">GLOBAL SYNC</h1>
              <p className="text-[10px] text-[#00f0ff] font-black uppercase tracking-[0.4em] opacity-70">Strategic Communications Matrix</p>
           </div>
           <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-2xl">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Global Hub: Active</span>
           </div>
        </div>

        <GlassCard className="flex-1 overflow-hidden flex flex-col p-0 border border-white/5 bg-black/40 shadow-2xl relative">
           {/* DECORATIVE MESH */}
           <div className="absolute top-0 right-0 w-[30%] h-[30%] bg-blue-600/10 blur-[100px] pointer-events-none"></div>
           <div className="absolute bottom-0 left-0 w-[30%] h-[30%] bg-purple-600/10 blur-[100px] pointer-events-none"></div>

           <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {loading && messages.length === 0 ? (
                <div className="flex h-full items-center justify-center text-[#00f0ff] animate-pulse font-black text-xs uppercase tracking-[0.3em]">Downloading Communication Stream...</div>
              ) : (
                messages.map((msg, idx) => {
                  const isSystem = msg.type === "system";
                  return (
                    <div key={msg.id} className={`flex flex-col ${isSystem ? 'items-center px-4' : 'items-start'}`}>
                       {isSystem ? (
                         <div className="flex flex-col items-center gap-3 py-6 group">
                            <div className="p-3 bg-blue-600/20 rounded-2xl border border-blue-500/30 group-hover:scale-110 transition-transform"><Bot size={20} className="text-[#00f0ff]" /></div>
                            <div className="text-center max-w-md">
                               <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1 italic">SYSTEM BROADCAST</p>
                               <p className="text-xs font-bold text-gray-300 italic leading-relaxed">"{msg.message}"</p>
                            </div>
                         </div>
                       ) : (
                         <div className="flex items-end gap-3 max-w-[85%] group">
                            <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 group-hover:bg-[#00f0ff]/10 group-hover:text-blue-400 transition-all">
                               <User size={20} />
                            </div>
                            <div className="space-y-1.5">
                               <div className="flex items-center gap-3">
                                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{msg.userName}</span>
                                  <span className="text-[8px] font-black text-gray-700 uppercase">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                               </div>
                               <div className="bg-white/[0.03] border border-white/5 p-4 rounded-2xl rounded-bl-none shadow-inner group-hover:border-white/10 transition-colors">
                                  <p className="text-sm font-medium text-gray-200 leading-relaxed font-sans">{msg.message}</p>
                               </div>
                            </div>
                         </div>
                       )}
                    </div>
                  );
                })
              )}
           </div>

           {/* INPUT ZONE */}
           <div className="p-4 bg-black/40 border-t border-white/5 backdrop-blur-xl">
              <form onSubmit={handleSend} className="relative flex items-center gap-3">
                 <input 
                   value={input}
                   onChange={(e) => setInput(e.target.value)}
                   placeholder="Enter encrypted transmission..."
                   className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-medium focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all placeholder:text-gray-600 focus:placeholder:text-blue-900"
                 />
                 <button 
                   disabled={!input.trim() || sending}
                   className="absolute right-2 p-3 bg-[#00f0ff] text-black rounded-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-20 flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.4)]"
                 >
                   <Send size={18} />
                 </button>
              </form>
              <div className="flex justify-between items-center mt-3 px-2">
                 <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest italic flex items-center gap-2">
                    <Zap size={10} className="text-yellow-500" /> End-to-End Quantum Encryption Active
                 </p>
                 <div className="flex gap-4">
                    <div className="flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-blue-500"></div> <span className="text-[8px] font-black text-gray-700 uppercase tracking-tighter">Latency: 4ms</span></div>
                    <div className="flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-purple-500"></div> <span className="text-[8px] font-black text-gray-700 uppercase tracking-tighter">Node: GLOBAL-01</span></div>
                 </div>
              </div>
           </div>
        </GlassCard>
      </div>
    </AppLayout>
  );
}
