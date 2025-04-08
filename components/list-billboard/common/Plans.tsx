import React from 'react'
import { Check } from "lucide-react";
import bullet_icon from "../../../public/img/pages/list-billboard/right-arrow.png"
import Image from 'next/image';
import Link from 'next/link';
import { PlansTypes } from './types';


const Plans = ({ data }: { data: PlansTypes[] }) => {
    return (
        <div className='layout-pt-md layout-pb-lg bg-[#f5f5f5]'>
            <div className='container grid grid-cols-2 gap-[20px] max-w-[1500px]'>
                {data?.map((plan) => (
                    <div key={plan?.id} className='flex flex-col gap-[30px] bg-white/60 rounded-3xl p-8 ring-1 ring-gray-900/10 hover:shadow-2xl transition-all duration-200'>
                        <div className='flex flex-col gap-[5px]'>
                            <div className='text-indigo-600 text-[16px] leading-[20px] font-semibold uppercase text-center'>{plan?.name}</div>
                            <div className='flex justify-center items-baseline gap-x-2 text-center'>
                                <span className='text-gray-900 font-semibold text-[48px] leading-[60px]'>${plan?.priceMonthly}</span>
                                <span className='text-gray-500 font-semibold text-base'>/month</span>
                            </div>
                            <div className='text-gray-600 font-semibold text-base text-center'>(${plan?.billQuarterly} billed quarterly)</div>
                        </div>
                        <div className='flex flex-col gap-[15px]'>
                            {plan?.features?.map((f, index) => (
                                <div key={`plan-feature-${index + 1}`} className='flex items-center gap-[15px] text-[16px] leading-[20px] '>
                                    <div className='w-[20px] h-[20px] shrink-0'><Image src={bullet_icon} alt='bullet_point' width={20} height={20} /></div>
                                    <div>{f}</div>
                                </div>
                            ))}
                        </div>
                        <div className='flex justify-center items-center'>
                            <Link href={plan?.buttonPath} className='w-[140px] h-[45px] bg-blue-600 hover:!bg-blue-800 transition-all duration-200 rounded-[5px] flex items-center justify-center !text-white !no-underline font-bold text-[18px] leading-[26px]'>
                                Select
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Plans
