"use client"
import React from 'react'
import bullet_icon from "../../../public/img/pages/list-billboard/right-arrow.png"
import Image from 'next/image'
import Link from 'next/link'
import { WhyListTypes } from './types'
import PrimaryButton from '@/components/Buttons/PrimaryButton'
import { useAuth } from '@/components/context/AuthContext'
import toast from 'react-hot-toast'
import { useMainContext } from '@/components/context/MainContext'


const WhyList = ({ data }: { data: WhyListTypes }) => {

    const { user } = useAuth();
    const { useModal } = useMainContext()

    return (
        <div className='layout-pt-md layout-pb-lg'>
            <div className="container flex flex-col gap-[50px] max-lg:gap-[20px] max-sm:px-[20px]">
                <div className='text-[45px] leading-[55px] font-semibold text-[#111827] text-center max-lg:text-[30px] max-lg:leading-[40px]'>{data?.title}</div>
                <div className='grid grid-cols-2 gap-[30px] relative w-full max-lg:flex max-lg:flex-col-reverse'>
                    <div className='flex flex-col gap-[15px]'>
                        {data?.benefits?.map((benefit, index) => (
                            <div key={`benefit-${index + 1}`} className='flex items-center gap-[10px]'>
                                <div className='shrink-0'>
                                    <Image
                                        src={bullet_icon}
                                        alt='bullet_point'
                                        width={30} height={30}
                                        className='w-[30px] h-[30px] max-lg:w-[25px] max-lg:h-[25px] max-sm:w-[15px] max-sm:h-[15px]'
                                    />
                                </div>
                                <div className='text-[#4b5563] text-[20px] leading-[30px] max-lg:text-[18px] max-lg:leading-[24px] max-sm:text-[15px] max-sm:leading-[20px]'>{benefit}</div>
                            </div>
                        ))}
                        <div className='mt-[40px] w-max'>
                            {user && user?.userType == "signOwner" && <PrimaryButton
                                title={`List your Billboard`}
                                isLink={true}
                                className='w-[220px]'
                                linkPath={`/properties-funnel?sale_type=${data.sale_type}`} />}
                            {!user && <PrimaryButton
                                title={`List your Billboard`}
                                type='button'
                                className='w-[220px]'
                                onClick={async () => {
                                    toast.error("Please Login to continue!")
                                    useModal("login", {})
                                }} />}
                            {user && user?.userType == "advertiser" && <PrimaryButton
                                title={`List your Billboard`}
                                type='button'
                                className='w-[220px]'
                                onClick={async () => {
                                    toast.error("Please Login with Billboard Owner Account!")
                                    useModal("login", {})
                                }} />}
                        </div>
                    </div>
                    {/* <div className='flex items-end w-full relative max-lg:items-start'>
                        <div className='w-full bg-gradient-to-r from-[#0630b9] to-[#00218bf7] text-white text-[18px] leading-[24px] font-medium p-[20px] rounded-[10px] max-lg:bg-none max-lg:!text-[#4b5563] max-lg:text-[16px] max-lg:leading-[22px] max-lg:font-normal max-sm:p-0 max-sm:text-[15px] max-sm:leading-[20px]'>
                            <div className=''>{data?.contactInfo?.line1}</div>
                            <div className=''>{data?.contactInfo?.line2}</div>
                            <div className=''>
                                <span>{data?.contactInfo?.line3} </span>
                                <Link href={`tel:${data?.contactInfo?.contactNumber?.value}`} className="!text-white !no-underline hover:!text-white hover:!underline max-lg:!text-blue-700 max-lg:hover:!text-blue-600 duration-200 transition-colors">{data?.contactInfo?.contactNumber?.name}</Link>
                            </div>
                        </div>
                    </div> */}
                </div>
            </div>
        </div>
    )
}

export default WhyList
