import { createServerSupabaseClient } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { planId, dayIndex, note } = await req.json();
    const supabase = await createServerSupabaseClient();
    
    // Auth Check
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return new NextResponse('Unauthorized', { status: 401 });

    // Fetch Existing Progress Record
    const { data: progress, error: fetchError } = await supabase
      .from('client_progress')
      .select('*')
      .eq('user_id', user.id)
      .eq('plan_id', planId)
      .single();

    if (fetchError || !progress) {
      return new NextResponse('Progress record not found', { status: 404 });
    }

    // Update Days Logic (Add day if not present)
    const currentDays = progress.completed_days || [];
    const newDays = currentDays.includes(dayIndex) 
      ? currentDays 
      : [...currentDays, dayIndex].sort((a, b) => a - b);

    // Save Updated Progress
    const { data: updated, error: updateError } = await supabase
      .from('client_progress')
      .update({
        completed_days: newDays,
        notes: note || progress.notes,
        updated_at: new Date().toISOString(),
      })
      .eq('id', progress.id)
      .select()
      .single();

    if (updateError) throw updateError;

    return NextResponse.json(updated);
  } catch (err: any) {
    console.error('[PROGRESS_TRACKER_ERROR]', err);
    return new NextResponse(err.message, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');
    const planId = searchParams.get('planId');

    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return new NextResponse('Unauthorized', { status: 401 });

    // RLS Policy in DB ensures Coaches view permissions
    const { data: progress, error } = await supabase
      .from('client_progress')
      .select('*, profiles(name), coach_plans(title)')
      .eq('user_id', userId || user.id)
      .eq('plan_id', planId)
      .single();

    if (error) throw error;
    return NextResponse.json(progress);
  } catch (err: any) {
    return new NextResponse('Internal error', { status: 500 });
  }
}
