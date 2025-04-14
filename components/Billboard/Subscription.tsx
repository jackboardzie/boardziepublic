'use client'
import React, { useState } from 'react'
import LineSeparator from '../common/LineSeparator'
import PrimaryButton from '../Buttons/PrimaryButton'
import { BillboardExtendTypes } from '@/types/Billboard'
import PlansPopup from '../common/PlansPopup/PlansPopup'
import { formatDate } from "@/utils/index"
const Subscription = ({ data }: { data: BillboardExtendTypes }) => {
    const [openPlansPopup, setOpenPlansPopup] = useState(false)
    return (
        <div className='mt-[20px]'>
            <div>
                <div className='text-[20px] leading-[25px] text-black font-medium'>Subscription</div>
                <LineSeparator />
            </div>
            {data?.billingStatus == "not_paid" ? (
                <div className='flex flex-col gap-[15px]'>
                    <div className='bg-[#f8d7da] p-[15px] rounded-[5px] border border-[#f1aeb5] text-[#58151c] text-[14px] leading-[20px]'>
                        This billboard for {data?.listingType[0] == "Rent" ? "rent" : "sale"} does not have listing subscription - it is not visible to others. Click the link below to add a subscription.
                    </div>
                    <PrimaryButton
                        title="Add Subscription"
                        type='button'
                        className='w-[160px] h-[40px] text-[15px]'
                        onClick={async () => setOpenPlansPopup(!openPlansPopup)}
                    />
                </div>) : (
                <div className='flex flex-col gap-[10px]'>
                    <div className={`flex items-center gap-[5px] text-[16px] leading-[22px] text-gray-900 `}>
                        <div className='font-medium'>Subscription Start:</div>
                        <div className=''>{formatDate(data?.currentPlan?.startDate)}</div>
                    </div>
                    <div className={`flex items-center gap-[5px] text-[16px] leading-[22px] text-gray-900 `}>
                        <div className='font-medium'>Subscription End:</div>
                        <div className=''>{formatDate(data?.currentPlan?.endDate)}</div>
                    </div>
                </div>
            )}

            {openPlansPopup && <PlansPopup open={openPlansPopup} onOpenChange={setOpenPlansPopup} billboardId={data?._id} />}
        </div>
    )
}

export default Subscription
