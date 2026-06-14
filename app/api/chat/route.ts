import { createServerSupabaseClient } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: messages, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: true })
      .limit(50);

    if (error) throw error;
    
    // Map to old format if needed
    return NextResponse.json(messages.map(m => ({
       id: m.id,
       userId: m.user_id,
       userName: m.user_name || 'Anonymous',
       message: m.message,
       timestamp: m.created_at,
       type: m.type
    })));
  } catch (err) {
    return NextResponse.json({ error: "Fail" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { message } = await req.json();

    const { data: profile } = await supabase
      .from('profiles')
      .select('name')
      .eq('id', user.id)
      .single();

    const { data, error } = await supabase
      .from('messages')
      .insert({
        user_id: user.id,
        user_name: profile?.name || user.email?.split('@')[0],
        message: message,
        type: 'user'
      })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: "Fail" }, { status: 500 });
  }
}
