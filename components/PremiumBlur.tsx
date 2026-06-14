import React from "react";
import { Lock } from "lucide-react";

export default function PremiumBlur({ isLocked, isPremiumUser, children }: { isLocked: boolean, isPremiumUser: boolean, children: React.ReactNode }) {
  const needsUnlock = isLocked && !isPremiumUser;

  if (needsUnlock) {
    return (
      <div className="relative rounded-2xl overflow-hidden group">
        <div className="blur-md select-none pointer-events-none opacity-50">
          {children}
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
          <div className="glass p-4 rounded-full mb-3 neon-glow">
            <Lock className="text-[#00f0ff]" size={24} />
          </div>
          <span className="font-bold text-gradient text-lg">Premium Content</span>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
