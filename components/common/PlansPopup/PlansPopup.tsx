'use client'
import React, { useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Check } from "lucide-react";
import bullet_icon from "../../../public/img/pages/list-billboard/right-arrow.png"
import Image from 'next/image';
import Link from 'next/link';
import { useHooks } from '@/components/context/HookContext';
import { LuLoaderCircle } from 'react-icons/lu';
import { PlanTypes } from '@/types/Plans';
import { useAuth } from '@/components/context/AuthContext';
import { useMainContext } from '@/components/context/MainContext';
import toast from 'react-hot-toast';
import axios from 'axios';

const PlansPopup = ({
    open,
    onOpenChange,
    billboardId
}: {
    open: boolean;
    onOpenChange: (val: boolean) => void;
    billboardId: string
}) => {
    const { plans, planLoading } = useHooks();
    const { user } = useAuth();
    const { useModal } = useMainContext();

    const handleSubscription = async (plan: PlanTypes) => {
        // console.log("Data: ", res?.data)
        let name = user?.name
        let email = user?.email
        let userId = user?._id
        let customerId = user?.stripeCustomerId
        let type = "quarterly"
        let assetId = billboardId
        let planId = plan?._id
        let priceId = plan?.priceId
        const stripeSubscriptionId = user?.stripeSubscriptionId
        // alert(assetId)
        const response = await axios.post(`/api/stripe/checkout`, {
            priceId, userId, planId, type, email, customerId, name, assetId,stripeSubscriptionId
        });
        // console.log("Response: ", response)
        const { url } = await response.data;
        if (url) {
            window.location.href = url;
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className='w-full max-w-[1200px] p-[40px] max-xl:w-[90vw] max-h-[90%] overflow-y-auto max-mobile:px-[10px] max-mobile:w-[95vw]'>
                {!planLoading && plans?.length > 0 && <div className='grid grid-cols-2 gap-[20px] max-md:grid-cols-1'>
                    {plans?.map((plan: PlanTypes) => (
                        <div key={plan?._id} className='flex flex-col justify-between gap-[30px] bg-white/60 rounded-3xl p-8 ring-1 ring-gray-900/10 hover:shadow-2xl transition-all duration-200 relative max-mobile:px-[15px]'>
                            <div className='flex flex-col gap-[30px]'>
                                <div className='flex flex-col gap-[5px]'>
                                    <div className='text-indigo-600 text-[16px] leading-[20px] font-semibold uppercase text-center max-xl:text-[14px] max-xl:leading-[20px]'>{plan?.name}</div>
                                    <div className='flex justify-center items-baseline gap-x-2 text-center'>
                                        <span className='text-gray-900 font-semibold text-[48px] leading-[60px] max-xl:text-[40px] max-xl:leading-[50px]'>${plan?.priceMonthly}</span>
                                        <span className='text-gray-500 font-semibold text-base max-xl:text-sm'>/month</span>
                                    </div>
                                    <div className='text-gray-600 font-semibold text-base text-center max-xl:text-sm'>(${plan?.billQuarterly} billed quarterly)</div>
                                </div>
                                <div className='flex flex-col gap-[15px] max-xl:gap-[10px]'>
                                    {plan?.features?.map((f, index) => (
                                        <div key={`plan-feature-${index + 1}`} className='flex items-center gap-[15px] text-[16px] leading-[20px] max-xl:text-[15px]'>
                                            <div className='w-[20px] h-[20px] shrink-0 max-xl:w-[15px] max-xl:h-[15px]'><Image src={bullet_icon} alt='bullet_point' width={20} height={20} /></div>
                                            <div>{f}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className='flex justify-center items-center'>
                                {user && user?.userType == "signOwner" && <button
                                    onClick={() => handleSubscription(plan)}
                                    className='w-[140px] h-[45px] bg-blue-600 hover:!bg-blue-800 transition-all duration-200 rounded-[5px] flex items-center justify-center !text-white !no-underline font-bold text-[18px] leading-[26px]'>
                                    Select
                                </button>}
                                {!user && <button onClick={() => {
                                    toast.error("Please Login to continue!")
                                    useModal("login", {})
                                }} className='w-[140px] h-[45px] bg-blue-600 hover:!bg-blue-800 transition-all duration-200 rounded-[5px] flex items-center justify-center !text-white !no-underline font-bold text-[18px] leading-[26px]'>
                                    Select
                                </button>}
                                {user && user?.userType == "advertiser" && <button onClick={() => {
                                    toast.error("Please Login with Billboard Owner Account!")
                                    useModal("login", {})
                                }} className='w-[140px] h-[45px] bg-blue-600 hover:!bg-blue-800 transition-all duration-200 rounded-[5px] flex items-center justify-center !text-white !no-underline font-bold text-[18px] leading-[26px]'>
                                    Select
                                </button>}
                            </div>
                        </div>
                    ))}
                </div>}
                {planLoading && <div className='w-full h-[50vh] flex items-center justify-center'>
                    <div className='text-[20px] text-blue-600 animate-spin'>
                        <LuLoaderCircle />
                    </div>
                </div>}
            </DialogContent>
        </Dialog>
    )
}

export default PlansPopup
