"use client";

import { useState } from "react";
import { Plus, Trash2, Video, GripVertical, Save, Zap, Activity, Clock } from "lucide-react";
import { motion, Reorder, AnimatePresence } from "framer-motion";
import GlassCard from "@/components/GlassCard";

interface WorkoutStep {
  id: string;
  name: string;
  reps: string;
  sets: string;
  video: string;
}

export default function ProtocolForge() {
  const [steps, setSteps] = useState<WorkoutStep[]>([
    { id: "1", name: "BENCH_PRESS_V1", reps: "10", sets: "4", video: "https://youtube.com/..." }
  ]);

  const addStep = () => {
    setSteps([...steps, { 
      id: Math.random().toString(36).substr(2, 9), 
      name: "NEW_EXERCISE_NODE", 
      reps: "0", 
      sets: "0", 
      video: "" 
    }]);
  };

  const removeStep = (id: string) => {
    setSteps(steps.filter(s => s.id !== id));
  };

  const updateStep = (id: string, field: keyof WorkoutStep, value: string) => {
    setSteps(steps.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  return (
    <GlassCard variant="white" className="p-10 border-white/5 sticky top-10">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center text-black">
            <Zap size={20} />
          </div>
          <h2 className="text-2xl font-black italic uppercase tracking-tighter text-white">Protocol Forge</h2>
        </div>
        <div className="text-[10px] font-black text-[#00f0ff] uppercase tracking-widest animate-pulse italic">
          Forge_Ready_V2.0
        </div>
      </div>

      <div className="space-y-8">
        <div className="space-y-3">
          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">PROTOCOL_ID // TITLE</label>
          <input placeholder="HYBRID_STRENGTH_MOD_1" className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl py-5 px-6 text-xs font-black uppercase text-white outline-none focus:border-[#00f0ff] transition-all font-mono" />
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest italic">TIME_CYCLE</label>
            <input placeholder="12 WEEKS" className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl py-5 px-6 text-xs font-black uppercase text-white outline-none focus:border-[#00f0ff] transition-all font-mono" />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest italic">VAL_PKR</label>
            <input placeholder="15000" className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl py-5 px-6 text-xs font-black uppercase text-white outline-none focus:border-[#00f0ff] transition-all font-mono" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">EXERCISE_DATA_STREAM</label>
            <button onClick={addStep} className="p-2 bg-[#00f0ff]/10 text-[#00f0ff] rounded-lg hover:bg-[#00f0ff] hover:text-black transition-all">
              <Plus size={16} />
            </button>
          </div>

          <Reorder.Group axis="y" values={steps} onReorder={setSteps} className="space-y-4">
            <AnimatePresence>
              {steps.map((step) => (
                <Reorder.Item 
                  key={step.id} 
                  value={step}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-4 flex items-center gap-4 group/row hover:border-white/20 transition-all">
                    <div className="cursor-grab active:cursor-grabbing text-gray-700 group-hover/row:text-[#00f0ff] transition-colors">
                      <GripVertical size={20} />
                    </div>
                    
                    <div className="flex-1 grid grid-cols-12 gap-4">
                      <div className="col-span-12 md:col-span-5">
                         <input 
                           value={step.name} 
                           onChange={(e) => updateStep(step.id, "name", e.target.value)}
                           className="w-full bg-black/40 border border-white/5 rounded-xl py-3 px-4 text-[10px] font-black uppercase text-white outline-none focus:border-[#00f0ff]/50 font-mono" 
                         />
                      </div>
                      <div className="col-span-6 md:col-span-2">
                         <input 
                           placeholder="SETS" 
                           value={step.sets}
                           onChange={(e) => updateStep(step.id, "sets", e.target.value)}
                           className="w-full bg-black/40 border border-white/5 rounded-xl py-3 px-4 text-[10px] font-black uppercase text-center text-white outline-none focus:border-[#00f0ff]/50 font-mono" 
                         />
                      </div>
                      <div className="col-span-6 md:col-span-2">
                         <input 
                           placeholder="REPS" 
                           value={step.reps}
                           onChange={(e) => updateStep(step.id, "reps", e.target.value)}
                           className="w-full bg-black/40 border border-white/5 rounded-xl py-3 px-4 text-[10px] font-black uppercase text-center text-white outline-none focus:border-[#00f0ff]/50 font-mono" 
                         />
                      </div>
                      <div className="col-span-12 md:col-span-3 flex items-center gap-2">
                         <div className="flex-1 relative">
                            <Video size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                            <input 
                              placeholder="VIDEO_ID" 
                              value={step.video}
                              onChange={(e) => updateStep(step.id, "video", e.target.value)}
                              className="w-full bg-black/40 border border-white/5 rounded-xl py-3 pl-8 pr-4 text-[10px] font-black uppercase text-white outline-none focus:border-[#00f0ff]/50 font-mono" 
                            />
                         </div>
                         <button onClick={() => removeStep(step.id)} className="p-3 text-red-500/50 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all">
                            <Trash2 size={14} />
                         </button>
                      </div>
                    </div>
                  </div>
                </Reorder.Item>
              ))}
            </AnimatePresence>
          </Reorder.Group>
        </div>

        <button className="w-full py-6 bg-[#00f0ff] text-black text-xs font-black uppercase rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_30px_rgba(0,240,255,0.3)] flex items-center justify-center gap-3">
          <Save size={18} strokeWidth={3} /> INITIALIZE_DEPLOYMENT
        </button>
      </div>
    </GlassCard>
  );
}
