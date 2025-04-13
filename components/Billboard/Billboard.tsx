import { BillboardExtendTypes } from '@/types/Billboard'
import React from 'react'
import LineSeparator from '../common/LineSeparator'
import { formatDate } from "@/utils/index"
import StaticMap from './StaticMap'
import { FaTrash, FaFacebookF } from "react-icons/fa";
import { FiEdit3 } from "react-icons/fi";
import Link from 'next/link'
import CustomTooltip from '../ui/Tooltip/CustomTooltip'
const Billboard = ({ data }: { data: BillboardExtendTypes }) => {
    return (
        <div className='flex gap-[20px] w-full h-full bg-white p-[30px]'>
            <div className='w-full flex flex-col gap-[50px]'>
                <div>
                    <div>
                        <div className='text-[20px] leading-[25px] text-black font-medium'>Billboard Details</div>
                        <LineSeparator />
                    </div>
                    <div className='grid grid-cols-2 gap-[15px]'>
                        {data?.mediaType && <InfoBox title={'Media Type'} value={data?.mediaType} />}
                        <InfoBox title={'Posted On'} value={formatDate(data?.createdAt)} />
                        {data?.visibilityDirection && <InfoBox title={'Visibility'} value={data?.visibilityDirection} />}
                        <InfoBox title={'Updated On'} value={formatDate(data?.updatedAt)} />
                        {data?.view && <InfoBox title={'View'} value={data?.view} />}
                        {data?.listingType && <InfoBox title={'Listing Type'} value={`Billboard for ${data?.listingType[0] == "Sell" ? "Sale" : "Rent"}`} />}
                        {data?.status && <InfoBox title={'Availability'} value={data?.status} />}
                    </div>
                </div>
                <div>
                    <div>
                        <div className='text-[20px] leading-[25px] text-black font-medium'>Description</div>
                        <LineSeparator />
                    </div>
                    <div className='flex items-center gap-[5px] text-[16px] leading-[22px] text-gray-900 '>{data?.description}</div>
                </div>
                <div className=''>
                    <div>
                        <div className='text-[20px] leading-[25px] text-black font-medium'>Location</div>
                        <LineSeparator />
                    </div>
                    <div>
                        <StaticMap location={data?.location} />
                    </div>
                </div>
            </div>
            <div className='w-[300px] shrink-0'>
                <div className='flex items-center justify-end gap-[15px] h-max'>
                    <CustomButton icon={<FaFacebookF />} buttonType='link' tooltipNote='Share to Facebook' linkPath={`https://www.facebook.com/sharer/sharer.php?u=${process.env.NEXT_PUBLIC_FRONTED_URL}/dashboard/billboards/${data?._id}`} />
                    <CustomButton icon={<FiEdit3 />}
                        buttonType='link'
                        tooltipNote='Edit Listing Data'
                        linkPath={`/dashboard/billboards/${data?._id}/edit?sale_type=${data?.listingType[0] == "Rent" ? "rent" : "sale"}`}
                    />
                    <CustomButton icon={<FaTrash />} buttonType='button' tooltipNote='Delete Listing' />
                </div>
            </div>
        </div>
    )
}

export default Billboard

const InfoBox = ({ title, value }: { title: string, value: any }) => {
    return (
        <div className='flex items-center gap-[5px] text-[16px] leading-[22px] text-gray-900 '>
            <div className='font-medium'>{title}:</div>
            <div>{value}</div>
        </div>
    )
}

const CustomButton = ({ icon, buttonType, onClick, linkPath, tooltipNote }: {
    icon: React.ReactNode;
    buttonType: "link" | "button";
    onClick?: () => void;
    linkPath?: string;
    tooltipNote: string;
}) => {

    if (buttonType == "button") {
        return (
            <CustomTooltip
                tooltipNote={tooltipNote}
                triggerComponent={
                    <button type='button' onClick={onClick} className='text-blue-800 text-[20px] w-[40px] h-[40px] flex items-center justify-center shrink-0 rounded-sm hover:bg-gray-100 duration-200 transition-all'>{icon}</button>
                }
            />
        )
    } else {
        return (
            <CustomTooltip
                tooltipNote={tooltipNote}
                triggerComponent={
                    <Link href={linkPath ?? '#'} className='text-blue-800 text-[20px] w-[40px] h-[40px] flex items-center justify-center shrink-0 rounded-sm hover:bg-gray-100 duration-200 transition-all'>{icon}</Link>
                }
            />
        )
    }
}