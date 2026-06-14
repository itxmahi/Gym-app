import { createServerSupabaseClient } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    
    // Fetch profiles and logic to find legends
    const { data: profiles, error: profileError } = await supabase
      .from('profiles')
      .select('id, name');

    if (profileError) throw profileError;

    const { data: allLogs, error: logsError } = await supabase
      .from('metabolic_logs')
      .select('user_id, created_at');

    if (logsError) throw logsError;

    const legends = profiles.map(p => {
       const userLogs = (allLogs || []).filter(l => l.user_id === p.id);
       const uniqueDays = [...new Set(userLogs.map(l => new Date(l.created_at).toDateString()))].length;
       
       return {
          id: p.id,
          name: p.name || 'Anonymous',
          days: uniqueDays,
          isLegend: uniqueDays >= 300
       };
    }).filter(l => l.isLegend);

    return NextResponse.json(legends);
  } catch (err) {
    return NextResponse.json({ error: "Fail" }, { status: 500 });
  }
}
