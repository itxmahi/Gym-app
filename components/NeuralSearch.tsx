"use client";

import { useState, useEffect } from "react";
import { Search, Zap, Activity } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function NeuralSearch({ plans }: { plans: any[] }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (query.length > 1) {
      setSuggestions(plans.filter(p => p.title.toLowerCase().includes(query.toLowerCase())).slice(0, 5));
    } else {
      setSuggestions([]);
    }
  }, [query, plans]);

  return (
    <div className="flex-1 relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur rounded-2xl group-active:opacity-60 transition duration-300 pointer-events-none" />
      <div className={`relative flex bg-black border ${isFocused ? 'border-[#00f0ff]' : 'border-white/10'} rounded-2xl p-2 h-20 items-center transition-all duration-300`}>
        <div className="absolute left-8 h-6 w-6 pointer-events-none flex items-center justify-center">
            <Search className={`text-[#00f0ff] ${isFocused ? 'animate-pulse' : ''}`} size={24} />
            <motion.div initial={{ scale: 0 }} animate={{ scale: isFocused ? 1.5 : 0 }} transition={{ duration: 0.3 }} className="absolute inset-0 bg-[#00f0ff]/10 blur-xl rounded-full" />
        </div>
        <input 
          type="text" 
          value={query}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="NEURAL_SEARCH_FOR_NEW_PROTOCOLS..." 
          className="w-full bg-transparent border-none py-4 pl-20 pr-10 text-xs font-black uppercase italic tracking-[0.2em] text-white outline-none placeholder:text-gray-700" 
        />
        <div className="absolute right-8 text-[9px] font-black text-gray-600 uppercase italic px-4 py-2 border border-white/5 rounded-xl bg-white/[0.02] pointer-events-none">
           CMD + K
        </div>
      </div>

      {/* AUTO-SUGGEST DROPDOWN */}
      <AnimatePresence>
        {isFocused && suggestions.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 5, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute left-0 right-0 top-full p-4 bg-black/95 backdrop-blur-2xl border border-white/10 rounded-2xl z-50 shadow-2xl overflow-hidden"
          >
             <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00f0ff]/20 to-transparent" />
             <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-4 px-2 italic leading-none">Suggested_Protocols</p>
             <div className="space-y-2">
                {suggestions.map((p, idx) => (
                  <motion.div 
                    key={p.id}
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="p-4 hover:bg-white/5 rounded-xl cursor-not-allowed group/item border border-transparent hover:border-white/5 transition-all flex items-center justify-between"
                  >
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-[#00f0ff] group-hover/item:text-white group-hover/item:bg-[#00f0ff] transition-colors">
                           <Zap size={18} />
                        </div>
                        <div>
                           <p className="text-xs font-black italic text-white uppercase group-hover/item:text-[#00f0ff]">{p.title}</p>
                           <div className="flex items-center gap-2 mt-1">
                              <p className="text-[8px] font-black text-gray-500 uppercase leading-none italic">{p.level}</p>
                              <Activity size={8} className="text-gray-700" />
                              <p className="text-[8px] font-black text-white uppercase leading-none tracking-widest">PKR {p.price.toLocaleString()}</p>
                           </div>
                        </div>
                     </div>
                     <motion.div whileHover={{ x: 3 }} className="text-gray-600 group-hover/item:text-[#00f0ff] transition-colors">
                         <Zap size={16} />
                     </motion.div>
                  </motion.div>
                ))}
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
