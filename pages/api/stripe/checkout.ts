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

    const {
        priceId,
        userId,
        planId,
        type,
        customerId,
        email,
        name,
        assetId,
        stripeSubscriptionId
    } = req.body;

    if (!userId || !planId || !email) {
        return res.status(400).json({ message: 'Invalid Credentials' });
    }

    try {

        if (!stripeSubscriptionId) {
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
                subscription_data: {},
                mode: 'subscription',
                cancel_url: `${process.env.NEXT_PUBLIC_FRONTED_URL}/dashboard/billboards/${assetId}?success=false`,
                success_url: `${process.env.NEXT_PUBLIC_FRONTED_URL}/dashboard/billboards/${assetId}?success=true`,
                metadata: {
                    userId,
                    planId,
                    type,
                    assetId
                },
            });
            return res.status(200).json({ url: session.url });
        } else {
            console.log("stripeSubscriptionId found")
            const subscription = await stripe.subscriptions.retrieve(stripeSubscriptionId);
            const itemId = subscription.items.data[0].id;
            await stripe.subscriptions.update(stripeSubscriptionId, {
                items: [{ id: itemId, quantity: subscription.items.data[0].quantity + 1 }],
                proration_behavior: 'create_prorations'
            });
            return res.status(200).json({ url: `${process.env.NEXT_PUBLIC_FRONTED_URL}/dashboard/billboards/${assetId}?success=true` });
        }

    } catch (error: any) {
        console.error("Stripe Error: ", error.message);
        return res.status(400).json({ message: error.message });
    }
}
