import { readJSON } from "@/lib/filedb";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const data = await readJSON("users.json");
    const protocols = (data.protocols || []).filter((p: any) => p.muscle_group === 'Shake');
    
    return NextResponse.json(protocols.map((p: any) => ({
       id: p.id,
       name: p.title,
       calories: p.xp_reward || 200,
       isPremium: p.intensity === 'High'
    })));
  } catch (err) {
    return NextResponse.json({ error: "Fail" }, { status: 500 });
  }
}

