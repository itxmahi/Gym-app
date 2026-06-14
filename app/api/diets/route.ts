import { createServerSupabaseClient } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: protocols, error } = await supabase
      .from('protocols')
      .select('*')
      .eq('muscle_group', 'Nutrition');

    if (error) throw error;
    
    // Convert to client format if needed
    return NextResponse.json(protocols.map(p => ({
       id: p.id,
       title: p.title,
       calories: p.xp_reward || 350, // XP reward used as calories for nutrition protocols
       isPremium: p.intensity === 'High'
    })));
  } catch (err) {
    return NextResponse.json({ error: "Fail" }, { status: 500 });
  }
}
