"use client"
import React, { useState } from 'react'
import ActionButton from '../common/Selectors/ActionButton'
import { OptionsType } from './types'
import { useUserBillboards } from './useUserListings'
import { LuLoaderCircle } from 'react-icons/lu'
import Image from 'next/image'
import { FaLocationDot } from "react-icons/fa6";
import Link from 'next/link'
import CustomTooltip from '../ui/Tooltip/CustomTooltip'

let listingOptions: OptionsType[] =
    [
        {
            name: "All",
            value: "All",
            tooltipNote: false
        },
        {
            name: "For Sale",
            value: "Sale",
            tooltipNote: "Billboard For Sale"
        },
        {
            name: "For Rent",
            value: "Rent",
            tooltipNote: "Billboard For Rent"
        },
    ]

let statusOptions: OptionsType[] =
    [
        {
            name: "All",
            value: "All",
            tooltipNote: false
        },
        {
            name: "Active",
            value: "active",
            tooltipNote: false
        },
        {
            name: "Inactive",
            value: "inactive",
            tooltipNote: false
        },
        {
            name: "Not Paid",
            value: "not_paid",
            tooltipNote: false
        },
    ]
const MyListings = () => {
    const [selectedListingType, setSelectedListingType] = useState(listingOptions?.[0]?.value)
    const [selectedStatus, setSelectedStatus] = useState(statusOptions?.[0]?.value)

    const { data, error, isLoading, isError } = useUserBillboards(selectedStatus, selectedListingType)
    console.log(data)
    return (
        <div className='py-[30px] px-[30px] rounded-4 bg-white shadow-3 flex flex-col gap-[30px] max-miniMobile:py-[25px] max-miniMobile:px-[15px]'>
            <div className='flex items-center gap-[20px] justify-end max-mobile:flex-col max-mobile:!items-end'>
                <ActionButton title='Listing Types:' options={listingOptions} selectedValue={selectedListingType} setSelectedValue={setSelectedListingType} />
                <ActionButton title='Status:' options={statusOptions} selectedValue={selectedStatus} setSelectedValue={setSelectedStatus} />
            </div>
            <div className='h-full w-full min-h-[50vh] relative'>
                {isError && (
                    <div className='w-full h-[45vh] flex items-center justify-center text-[16px] leading-[24px] text-gray-900'>{error?.message}</div>
                )}
                {isLoading ? (
                    <div className='w-full h-[45vh] flex items-center justify-center'>
                        <LuLoaderCircle className='animate-spin text-blue-800 text-[25px]' />
                    </div>
                ) : (
                    <div className='grid grid-cols-3 gap-[20px] max-1400:grid-cols-2 max-md:grid-cols-1'>
                        {data?.length > 0 && data?.map((item) => (
                            <Link href={`/dashboard/billboards/${item?._id}`} key={item?._id} className='bg-[#f5f5f5] rounded-[8px] overflow-hidden w-full h-full flex flex-col gap-[10px] shadow-md'>
                                <div className='h-[20vw] w-full relative max-lg:h-[30vw] max-md:h-[40vw] max-mobile:min-h-[200px] max-mobile:h-[50vw]'>
                                    {item?.images?.length > 0 ? <Image src={item?.images[0]?.url} alt={item?.title} width={300} height={300}
                                        className='w-full h-full object-cover'
                                    /> : (
                                        <img src={`https://maps.googleapis.com/maps/api/streetview?size=300x300&location=${item?.location?.coordinates?.[1]},${item?.location?.coordinates?.[0]}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`} alt={item?.title} width={300} height={300}
                                            className='w-full h-full object-cover'
                                        />
                                    )}
                                </div>
                                <div className='p-[10px] flex flex-col gap-[10px] mb-2'>
                                    <div className='text-[16px] leading-[22px] font-medium'>{item?.title}</div>
                                    <div className='text-[15px] leading-[20px] flex items-center gap-[5px]'>
                                        <FaLocationDot className='shrink-0' />
                                        <Link href={`/dashboard/billboards/${item?._id}`} className='text-black hover:underline'>{item?.location?.address}</Link>
                                    </div>
                                    <div className='flex items-center flex-wrap gap-[10px] mt-2'>
                                        <CustomTooltip
                                            tooltipNote={"Listing Type"}
                                            triggerComponent={
                                                <div className='text-[16px] leading-[22px] border border-gray-900/25 w-max px-[7px] py-[3px] rounded-[4px] bg-white'>Billboard for {item?.listingType == "Sale" ? "Sale" : "Rent"}
                                                </div>
                                            } />
                                        <div className='flex flex-wrap gap-[8px]'>
                                            {item?.mediaType?.map((media, i) => (
                                                <CustomTooltip
                                                    tooltipNote={"Media Type"}
                                                    key={`${media}-${i}`}
                                                    triggerComponent={
                                                        <div className='text-[16px] leading-[22px] border border-gray-900/25 w-max px-[7px] py-[3px] rounded-[4px] bg-white'>{media}</div>
                                                    } />
                                            ))}
                                        </div>

                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default MyListings
