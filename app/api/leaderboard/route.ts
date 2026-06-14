import { readJSON } from "@/lib/filedb";
import { decrypt } from "@/lib/auth";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("session")?.value;
    const session = await decrypt(token);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const data = await readJSON("users.json");
    const users = data.users || [];

    const leaderboard = users.map((p: any) => {
       const xp = p.points || p.xp || 500;
       const consistency = p.consistency || 1;
       const tiers = ["Bronze", "Silver", "Gold", "Platinum", "Diamond", "Conqueror"];
       const tierIdx = Math.min(tiers.length - 1, Math.floor(consistency / 50));

       return {
          id: p.id,
          name: p.name || 'ANONYMOUS_WARRIOR',
          points: xp,
          consistency: consistency,
          tier: p.tier || tiers[tierIdx],
          phase: p.phase || Math.max(1, 5 - Math.floor((consistency % 50) / 10)),
          isMe: p.id === session.userId || p.email === session.email
       };
    }).sort((a: any, b: any) => (b.points || 0) - (a.points || 0));

    return NextResponse.json(leaderboard);
  } catch (err) {
    console.error('Leaderboard API Failure:', err);
    return NextResponse.json({ error: "Fail" }, { status: 500 });
  }
}

