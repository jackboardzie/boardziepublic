'use client'
import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import axios from "axios"
import PrimaryButton from '@/components/Buttons/PrimaryButton';
import { useAuth } from '@/components/context/AuthContext';
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

const CheckoutButton = ({ planId, priceId }: { planId: string, priceId: string }) => {
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    const handleClick = async () => {
        try {
            let name = user?.name
            let email = user?.email
            let userId = user?._id
            let customerId = user?.stripeCustomerId
            const stripeSubscriptionId = user?.stripeSubscriptionId
            let type = "quarterly"
            setLoading(true);
            const stripe = await stripePromise;
            const response = await axios.post(`/api/stripe/checkout`, { priceId, userId, planId, type, email, customerId, name, stripeSubscriptionId });
            console.log("Response: ", response)
            const { url } = await response.data;
            if (url) {
                window.location.href = url;
            } else {
                alert('Error creating checkout session');
                setLoading(false);
            }
        } catch (err) {
            console.log('The ERROR is ', err)
            alert('Error creating checkout session');
        }
    };

    return (
        <PrimaryButton title='Next' onClick={handleClick} conditions={loading} />
    );
};

export default CheckoutButton;
