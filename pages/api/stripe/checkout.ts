// pages/api/stripe/checkout.ts
import { NextApiRequest, NextApiResponse } from 'next';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
    apiVersion: '2025-03-31.basil',
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    const { priceId, userId, planId, type, customerId, email, name, assetId } = req.body;
    // console.log("assetId: ", assetId)

    if (!userId || !planId || !email) {
        return res.status(400).json({ message: 'Invalid Credentials' });
    }

    try {
        let stripeCustomerId = customerId;

        if (!stripeCustomerId) {
            const customer = await stripe.customers.create({
                metadata: { userId },
                email,
                name,
            });
            stripeCustomerId = customer.id;
        }

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            customer: stripeCustomerId,
            line_items: [
                {
                    price: priceId,
                    quantity: 1,
                },

            ],
            mode: 'subscription',
            cancel_url: `${process.env.NEXT_PUBLIC_FRONTED_URL}/dashboard/billboards/${assetId}`,
            success_url: `${process.env.NEXT_PUBLIC_FRONTED_URL}/dashboard/billboards/${assetId}`,
            metadata: {
                userId,
                planId,
                type,
                assetId
            },
        });

        return res.status(200).json({ url: session.url });
    } catch (error: any) {
        console.error("Stripe Error: ", error.message);
        return res.status(400).json({ message: error.message });
    }
}
