import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, { apiVersion: '2025-03-31.basil' });

export async function POST(req: NextRequest) {
    const { priceId, userId, planId, customerId} = await req.json();

    if (!userId || !planId) {
        return NextResponse.json(
            { message: "Invalid Credentials" },
            { status: 400 }
        );
    }

    try {
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            customer:customerId,
            line_items: [
                {
                    price: priceId,
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/api/stripe/credits/checkout?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.NEXT_PUBLIC_FRONTEND_URL}/success`,
            metadata: {
                userId,
                planId,
                startDate: new Date().toISOString()
            },
        });

        return NextResponse.json(
            { url: session.url },
            { status: 200 }
        );
    } catch (error: any) {
        console.log("The Stripe err is ",error);
        return NextResponse.json(
            { message: error?.message },
            { status: 400 }
        );
    }
}
