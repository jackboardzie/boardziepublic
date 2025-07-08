import React, { useState } from 'react'
import SingleBox from "./SingleBox";
import { IoClose } from 'react-icons/io5';
import { FaMinus } from "react-icons/fa6";
import { BillboardExtendTypes } from '@/types/Billboard';
import Image from 'next/image';
import toast from 'react-hot-toast';
import PrimaryButton from '@/components/Buttons/PrimaryButton';
import { useRouter } from 'next/router';
import { LuLoaderCircle } from 'react-icons/lu';

const SearchSideBar = ({
    selectedMode,
    billboardData,
    totalBillboardsData,
    selectedBillboard,
    handleSidebarClick,
    handleInfoWindowClick,
    isLoading
}: {
    selectedMode: string;
    billboardData: any;
    totalBillboardsData: any;
    selectedBillboard: any;
    handleSidebarClick: (billboard: any) => void;
    handleInfoWindowClick: () => void;
    isLoading: boolean
}) => {
    const router = useRouter()
    const [selectedBillboardsForComparison, setSelectedBillboardsForComparison] = useState([])
    const [isCompare, setIsCompare] = useState(false)

    const handleCompare = async () => {
        try {
            if (selectedBillboardsForComparison?.length < 2) {
                toast?.error("Please select at least two billboards for comparison")
                return
            } else {
                const ids = selectedBillboardsForComparison?.map((b) => b?._id)
                const queryString = ids.join(",");
                router.push(`/compare?propertyIds=${queryString}`)
            }
        } catch (error) {
            console.log(error)
        }
    }

    const removeBillboardFromComparison = (billboardId: string) => {
        setSelectedBillboardsForComparison((prev) =>
            prev.filter((b) => b._id !== billboardId)
        );
    };


    return (
        <div
            className={`${selectedMode == "list" ? "flex" : "hidden"
                } md:flex flex-col gap-[20px]  w-[750px] px-[20px] py-[20px] shrink-0 bg-white overflow-y-auto max-xl:w-[380px] max-md:w-full max-md:px-[10px] max-md:pr-[5px]`}
        >
            {!isCompare ? <div className="">
                <h2 className="text-[20px] leading-[28px] font-semibold text-black">
                    Billboards & OOH Advertising Locations
                </h2>
                <p className="text-[14px] leading-[20px] font-semibold text-[#2a2a33]">{isLoading ? 'Loading...' : `Displaying ${billboardData?.length} out of ${totalBillboardsData} Locations`}</p>
            </div> :
                <div className="flex items-center justify-between gap-[20px]">
                    <div className="text-[20px] leading-[28px] font-semibold text-black">
                        Select billboards to compare
                    </div>
                    <div
                        onClick={() => {
                            setIsCompare(false)
                            setSelectedBillboardsForComparison([])
                        }}
                        className='bg-[#001751] size-[36px] flex-center text-white rounded-full cursor-pointer'><IoClose size={25} /></div>
                </div>
            }
            {isLoading ? (
                <div className='w-full h-full flex items-center justify-center text-[34px] leading-[42px]'>
                    <LuLoaderCircle className='size-[30px] text-blue-500 animate-spin' />
                </div>
            ) : (<div className={`grid grid-cols-2 gap-[10px] ${isCompare ? "mb-[120px]" : "mb-0"} max-xl:grid-cols-1 max-md:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-[20px]`}>
                {billboardData && billboardData?.length > 0 && billboardData?.map((billboard: any, ind: number) => (
                    <SingleBox
                        key={billboard?._id}
                        billboard={billboard}
                        handleSidebarClick={handleSidebarClick}
                        isCompare={isCompare}
                        setIsCompare={setIsCompare}
                        setSelectedBillboardsForComparison={setSelectedBillboardsForComparison}
                        selectedBillboardsForComparison={selectedBillboardsForComparison}
                        handleInfoWindowClick={handleInfoWindowClick}

                    />
                ))}
            </div>)
            }
            {
                isCompare && <div className='fixed bottom-0 shadow-[0px_-4px_6px_-1px_#0000001a] bg-white !w-[750px] h-[100px] z-[20] left-0 flex items-center justify-end gap-[20px] px-[30px]'>
                    <div className='text-[16px] leading-[22px] text-black'>Select 2-5 billboards</div>
                    {selectedBillboardsForComparison?.length > 0 && <div className='flex items-center gap-[10px]'>
                        {selectedBillboardsForComparison?.map((b: BillboardExtendTypes) => {
                            let img = b?.images?.length > 0 ? b?.images[0]?.url : `https://maps.googleapis.com/maps/api/streetview?size=60x60&location=${b?.location?.coordinates[1]},${b?.location?.coordinates[0]}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`
                            return (
                                <div key={b?._id} className='size-[60px] shrink-0 relative'>
                                    <Image src={img} alt={b?.title} width={60} height={60} className='size-[60px] object-cover object-center' />
                                    <div onClick={() => removeBillboardFromComparison(b._id)} className='absolute -top-2 -left-2 size-[20px] bg-red-500 rounded-full overflow-hidden flex-center cursor-pointer'>
                                        <FaMinus size={12} className='text-white' />
                                    </div>
                                </div>
                            )
                        })}
                    </div>}
                    <div>
                        <PrimaryButton
                            title={'Compare'}
                            type='button'
                            conditions={selectedBillboardsForComparison?.length < 2}
                            onClick={handleCompare} />
                    </div>
                </div>
            }
        </div >
    )
}

export default SearchSideBar
