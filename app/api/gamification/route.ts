import { readJSON, writeJSON } from "@/lib/filedb";
import { decrypt } from "@/lib/auth";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  if (!token) return null;
  return await decrypt(token);
}

export async function GET() {
  try {
    const session = await getSession();
    if (!session?.userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const logsData = await readJSON("metabolic_logs.json");
    const logs = (logsData.logs || []).filter((l: any) => l.user_id === session.userId);

    const uniqueDates = [...new Set(logs.map((l: any) => new Date(l.created_at).toDateString()))];
    const progressDays = uniqueDates.length;
    const totalXP = progressDays * 500;

    const tiers = [
      { name: "Bronze", milestone: 50, icon: "🥉" },
      { name: "Silver", milestone: 100, icon: "🥈" },
      { name: "Gold", milestone: 150, icon: "🥇" },
      { name: "Platinum", milestone: 200, icon: "💎" },
      { name: "Diamond", milestone: 250, icon: "💠" },
      { name: "Conqueror", milestone: 300, icon: "👑" }
    ];

    const currentTierIndex = tiers.findIndex(t => progressDays < t.milestone);
    const nextMedal = currentTierIndex === -1 ? tiers[tiers.length - 1] : tiers[currentTierIndex];
    
    const daysInCurrentSegment = progressDays % 50;
    const phase = 5 - Math.floor(daysInCurrentSegment / 10);
    const finalPhase = Math.max(1, phase);

    const daysToNextMedal = Math.max(0, nextMedal.milestone - progressDays);
    const xpToNextMedal = daysToNextMedal * 500;
    const medalProgress = ((50 - daysToNextMedal) / 50) * 100;

    const justUnlocked = progressDays > 0 && progressDays % 50 === 0;
    const unlockedMedal = justUnlocked ? tiers.find(t => t.milestone === progressDays)?.name : null;

    return NextResponse.json({
      totalXP,
      uniqueDays: progressDays,
      remains: Math.max(0, 300 - progressDays),
      evolution: {
        tier: nextMedal.name,
        phase: progressDays >= 300 ? 1 : finalPhase,
        icon: nextMedal.icon,
        daysToNextMedal,
        xpToNextMedal,
        medalProgress: Math.min(100, medalProgress),
        status: progressDays >= 300 ? "COMPLETED" : "MATRIX_SYNC",
        justUnlocked,
        unlockedMedal
      },
      medals: tiers.map(t => ({
        name: t.name,
        earned: progressDays >= t.milestone,
        dayReq: t.milestone,
        icon: t.icon
      }))
    });
  } catch (error) {
    console.error("[GAMIFICATION_GET]", error);
    return NextResponse.json({ error: "Matrix Synchronization Failure" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session?.userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { action } = await req.json();
    if (action === "reset-all") {
       const logsData = await readJSON("metabolic_logs.json");
       const filteredLogs = (logsData.logs || []).filter((l: any) => l.user_id !== session.userId);
       await writeJSON("metabolic_logs.json", { logs: filteredLogs });
       
       return NextResponse.json({ success: true, message: "Evolution Matrix reset successfully." });
    }
    return NextResponse.json({ error: "Invalid Action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

