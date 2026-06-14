"use client";

import { useEffect, useState } from "react";
import AppLayout from "@/components/AppLayout";
import GlassCard from "@/components/GlassCard";
import { LockOpen, CheckCircle } from "lucide-react";

export default function AdminDashboard() {
  const [diets, setDiets] = useState<any[]>([]);
  const [shakes, setShakes] = useState<any[]>([]);
  const [message, setMessage] = useState("");
  const [mounted, setMounted] = useState(false);

  const fetchData = async () => {
    try {
      const [dRes, sRes] = await Promise.all([
        fetch("/api/diets"),
        fetch("/api/shakes")
      ]);
      if (dRes.ok) setDiets((await dRes.json()).filter((i: any) => i.locked || i.isPremium));
      if (sRes.ok) setShakes((await sRes.json()).filter((i: any) => i.locked || i.isPremium));
    } catch (e) {
      console.error("Admin fetch error", e);
    }
  };

  useEffect(() => {
    setMounted(true);
    fetchData();
  }, []);

  const unlockItem = async (type: string, id: string) => {
    const res = await fetch("/api/admin/unlock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, id })
    });

    if (res.ok) {
      setMessage(`Successfully unlocked ${type} item!`);
      fetchData();
      setTimeout(() => setMessage(""), 3000);
    } else {
      setMessage("Failed to unlock. Ensure you are an admin.");
    }
  };

  if (!mounted) return null;

  return (
    <AppLayout>
      <h1 className="text-3xl font-bold mb-2 uppercase tracking-tighter">Admin Control</h1>
      <p className="text-gray-400 mb-8 font-bold uppercase tracking-widest text-xs">System Resource Management.</p>
      
      {message && (
        <div className="mb-6 p-4 bg-green-500/20 text-green-400 rounded-xl flex items-center gap-2 border border-green-500/30 font-black text-xs uppercase">
          <CheckCircle size={16} /> {message}
        </div>
      )}

      <div className="space-y-8">
        <Section title="Premium Diets" items={diets} type="diets" onUnlock={unlockItem} />
        <Section title="Premium Shakes" items={shakes} type="shakes" onUnlock={unlockItem} />
      </div>
    </AppLayout>
  );
}

function Section({ title, items, type, onUnlock }: { title: string, items: any[], type: string, onUnlock: (t: string, id: string) => void }) {
  if (items.length === 0) return null;

  return (
    <GlassCard>
      <h2 className="text-xl font-black mb-4 uppercase tracking-tight text-[#00f0ff]">{title}</h2>
      <div className="space-y-4">
        {items.map(item => (
          <div key={item.id} className="flex justify-between items-center p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
            <div>
              <p className="font-black uppercase tracking-tight">{item.title || item.name}</p>
              <p className="text-[10px] font-black text-gray-500 uppercase">System ID: {item.id}</p>
            </div>
            <button 
              onClick={() => onUnlock(type, item.id.toString())}
              className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg font-black uppercase text-[10px] tracking-widest flex items-center gap-2 transition-all shadow-lg shadow-purple-900/20"
            >
              <LockOpen size={14} /> Global Unlock
            </button>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
