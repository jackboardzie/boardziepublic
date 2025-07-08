// pages/api/stripe/checkout.ts
import ApiService from '@/lib/Service';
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
        planId,
        assetId,
        user
    } = req.body;

    if (!user?._id || !priceId || !user?.email) {
        return res.status(400).json({ message: 'Invalid Credentials' });
    }

    let name = user?.name
    let email = user?.email
    let userId = user?._id
    let customerId = user?.stripeCustomerId
    const stripeSubscriptionId = user?.subscriptions?.find((s: any) => s?.planId === planId && s?.status === 'active')?.stripeSubscriptionId;

    try {

        let stripeCustomerId = customerId;
        if (!stripeCustomerId) {
            const customer = await stripe.customers.create({ email, name, metadata: { userId } })
            stripeCustomerId = customer.id
        }
        // first-time purchase of this plan
        if (!stripeSubscriptionId) {
            const session = await stripe.checkout.sessions.create({
                mode: 'subscription',
                customer: stripeCustomerId,
                payment_method_types: ['card'],
                line_items: [{ price: priceId, quantity: 1 }],
                subscription_data: {
                    metadata: {
                        userId,
                        assetId,
                        priceId,
                        planId,
                        duration: 'quarterly'
                    }
                },
                success_url: `${process.env.NEXT_PUBLIC_FRONTEND_URL}/dashboard/billboards/${assetId}?success=true`,
                cancel_url: `${process.env.NEXT_PUBLIC_FRONTEND_URL}/dashboard/billboards/${assetId}?success=false`,
            })
            return res.status(200).json({ url: session.url })
        }

        // 3b) adding another listing under same plan → proration
        const subscription = await stripe.subscriptions.retrieve(stripeSubscriptionId)
        const itemId = subscription.items.data[0].id
        await stripe.subscriptions.update(stripeSubscriptionId, {
            items: [{ id: itemId, quantity: subscription.items.data[0].quantity + 1 }],
            proration_behavior: 'create_prorations',
            metadata: {
                ...subscription.metadata,
                userId,
                assetId,
                priceId,
                planId,
                duration: 'quarterly'
            }
        })
        return res.status(200).json({
            success: true,
            url: `${process.env.NEXT_PUBLIC_FRONTEND_URL}/dashboard/billboards/${assetId}?success=true`
        })

    } catch (error: any) {
        console.error("Stripe Error: ", error.message);
        return res.status(400).json({ message: error.message });
    }
}
