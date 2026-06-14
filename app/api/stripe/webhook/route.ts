import { stripe } from '@/lib/stripe';
import { createServerSupabaseClient } from '@/lib/supabase';
import { headers } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.text();
  const signature = (await headers()).get('Stripe-Signature') as string;

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
  }

  const session = event.data.object as any;

  if (event.type === 'checkout.session.completed') {
    const { userId, planId, coachId } = session.metadata;
    const amount = session.amount_total / 100; // Total in PKR
    const commission = Math.floor(amount * 0.20); // 20% app commission
    const coachEarning = amount - commission;

    const supabase = await createServerSupabaseClient();
    
    // Create Purchase Record (Fills Module 2, Module 3, Module 5 analytics)
    const { error } = await supabase
      .from('purchases')
      .insert({
        user_id: userId,
        plan_id: planId,
        coach_id: coachId,
        amount_pkr: amount,
        amount_usd: amount / 280, // Approximate conversion for analytics
        stripe_payment_intent: session.payment_intent as string,
        status: 'paid',
        commission_pkr: commission,
        coach_earning_pkr: coachEarning,
      });

    if (error) {
       console.error('[PURCHASE_STORAGE_ERROR]', error);
       return new NextResponse('Internal error', { status: 500 });
    }

    // Initialize Progress Record (Fills Module 6)
    await supabase
      .from('client_progress')
      .upsert({ user_id: userId, plan_id: planId });
  }

  return new NextResponse(null, { status: 200 });
}
