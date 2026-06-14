"use client";

import React from "react";

import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "cyan" | "purple" | "white" | "none";
  hover?: boolean;
}

export default function GlassCard({ children, className = "", variant = "white", hover = true }: GlassCardProps) {
  const glows = {
    cyan: "bg-[#00f0ff]/5 border-[#00f0ff]/20 shadow-[0_0_20px_rgba(0,240,255,0.05)]",
    purple: "bg-[#7000ff]/5 border-[#7000ff]/20 shadow-[0_0_20px_rgba(112,0,255,0.05)]",
    white: "bg-white/5 border-white/10 shadow-xl",
    none: "bg-transparent border-white/5"
  };

  const highlight = {
    cyan: "bg-[#00f0ff]/10",
    purple: "bg-[#7000ff]/10",
    white: "bg-white/5",
    none: "hidden"
  };

  return (
    <motion.div 
      whileHover={hover ? { scale: 1.01, translateY: -2 } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`relative overflow-hidden group backdrop-blur-xl border rounded-[2rem] ${glows[variant]} ${className}`}
    >
      {/* Internal Neon Highlight */}
      <div className={`absolute -top-12 -right-12 w-40 h-40 blur-3xl pointer-events-none rounded-full ${highlight[variant]}`} />
      <div className={`absolute -bottom-12 -left-12 w-32 h-32 blur-3xl pointer-events-none rounded-full ${highlight[variant]} opacity-50`} />
      
      {/* Gloss Edge */}
      <div className="absolute inset-px rounded-[2rem] border border-white/5 pointer-events-none" />
      
      <div className="relative z-10 h-full">
        {children}
      </div>
    </motion.div>
  );
}
