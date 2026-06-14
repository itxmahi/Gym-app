import { createServerSupabaseClient } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return new NextResponse('Unauthorized', { status: 401 });

    // 1. Total Purchases & Revenue Calculation
    const { data: orders, error: ordersError } = await supabase
      .from('purchases')
      .select('*')
      .eq('coach_id', user.id)
      .eq('status', 'paid');

    if (ordersError) throw ordersError;

    const totalRevenue = orders.reduce((acc, o) => acc + o.amount_pkr, 0);
    const totalEarnings = orders.reduce((acc, o) => acc + (o.coach_earning_pkr || 0), 0);
    const totalSales = orders.length;

    // 2. Client Counts
    const uniqueClients = [...new Set(orders.map((o) => o.user_id))].length;

    // 3. Monthly Graph Data Generation (Last 6 Months)
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now = new Date();
    const graphData = Array.from({ length: 6 }).map((_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthLabel = months[d.getMonth()];
      const monthlyTotal = orders
        .filter((o) => {
          const od = new Date(o.created_at);
          return od.getMonth() === d.getMonth() && od.getFullYear() === d.getFullYear();
        })
        .reduce((acc, o) => acc + (o.coach_earning_pkr || 0), 0);

      return { name: monthLabel, val: monthlyTotal };
    }).reverse();

    return NextResponse.json({
      totalSales,
      totalRevenue,
      totalEarnings,
      uniqueClients,
      graphData,
      conversionRate: 85, // Mocked for UI feedback
    });
  } catch (err: any) {
    console.error('[COACH_STATS_API_ERROR]', err);
    return new NextResponse('Internal error', { status: 500 });
  }
}
