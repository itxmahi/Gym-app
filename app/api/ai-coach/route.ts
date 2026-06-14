import { createServerSupabaseClient } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { message } = await req.json();

    // Fetch all context data from Supabase protocols
    const { data: protocols } = await supabase.from('protocols').select('*');

    // Simulate AI Coaching Sync
    const reply = `AESTHETIQ COACH SYNC: Analyzing "${message}". 
    Based on ${protocols?.length || 0} available protocols, I recommend emphasizing protein-density 0.5hr post-session. 
    Synchronizing with your metabolic drift.`;

    return NextResponse.json({ reply });
  } catch (err) {
    return NextResponse.json({ error: "Neural Link Failure" }, { status: 500 });
  }
}
