"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "@/lib/auth-actions";
import {
  LayoutDashboard,

  Dumbbell,
  Utensils,
  Droplet,
  Star,
  Settings,
  LogOut,
  Menu,
  X,
  Trophy,
  ScanLine,
  MessageSquare,
  Crown,
  ShoppingBag,
  Library,
  UserCog,
  Clock,
  ShieldCheck
} from "lucide-react";


const NAV_ITEMS = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Marketplace", href: "/marketplace", icon: ShoppingBag },
  { name: "Library", href: "/workout/library", icon: Library },
  { name: "My Archive", href: "/dashboard/library", icon: ShieldCheck },
  { name: "Coach Panel", href: "/coach/dashboard", icon: UserCog },
  { name: "AI Body Scan", href: "/body-scan", icon: ScanLine },
  { name: "Elite Hall", href: "/legends", icon: Crown },
  { name: "Global Chat", href: "/chat", icon: MessageSquare },
  { name: "Workout", href: "/workout", icon: Dumbbell },
  { name: "Diet Plan", href: "/diet", icon: Utensils },
  { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
  { name: "Admin", href: "/admin", icon: Settings },
];


export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await signOut();
  };


  return (
    <div className="min-h-screen flex bg-[#0f172a] text-white" suppressHydrationWarning>
      {/* Mobile Nav Toggle */}
      <button
        className="lg:hidden fixed top-4 right-4 z-50 p-2 glass rounded-full"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>

      {/* Sidebar */}
      <aside className={`
        fixed lg:static top-0 left-0 h-full w-64 glass border-r border-white/10 z-40
        transition-transform duration-300 ease-in-out
        ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        <div className="p-6">
          <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-purple-500 uppercase tracking-tighter mb-10">AESTHETIQ</h1>
          <nav className="space-y-4">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all ${isActive ? "bg-white/10 text-[#00f0ff] shadow-[0_0_10px_rgba(0,240,255,0.2)]" : "hover:bg-white/5"
                    }`}
                  onClick={() => setOpen(false)}
                >
                  <Icon size={20} />
                  <span className="text-xs font-black uppercase tracking-widest">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="absolute bottom-6 left-6 right-6">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full p-3 rounded-xl hover:bg-white/10 text-red-400 transition-colors bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 lg:p-8 h-screen overflow-y-auto w-full">
        <div className="max-w-6xl mx-auto pb-20">
          {children}
        </div>
      </main>
    </div>
  );
}
