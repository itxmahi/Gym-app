import { stripe } from '@/lib/stripe';
import { createServerSupabaseClient } from '@/lib/supabase';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { planId } = await req.json();
    const supabase = await createServerSupabaseClient();
    
    // Auth Check
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return new NextResponse('Unauthorized', { status: 401 });

    // Fetch Plan Details
    const { data: plan, error } = await supabase
      .from('coach_plans')
      .select('*')
      .eq('id', planId)
      .single();

    if (error || !plan) {
      return new NextResponse('Plan not found', { status: 404 });
    }

    // Create Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'pkr',
            product_data: {
              name: plan.title,
              description: `Aesthetics Protocol Deployment: ${plan.duration_weeks} Weeks`,
            },
            unit_amount: plan.price_pkr * 100, // Stripe expects installments in cents/paisa
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/dashboard/library?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/marketplace?canceled=true`,
      metadata: {
        userId: user.id,
        planId: plan.id,
        coachId: plan.coach_id,
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    console.error('[STRIPE_CHECKOUT_ERROR]', err);
    return new NextResponse(err.message, { status: 500 });
  }
}
