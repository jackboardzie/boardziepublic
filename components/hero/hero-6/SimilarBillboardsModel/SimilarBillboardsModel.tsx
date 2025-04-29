import { BillboardExtendTypes } from '@/types/Billboard'
import React from 'react'
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import Image from 'next/image';
import SingleBox from '../SingleBox';

const SimilarBillboardsModel = ({
    isOpen,
    setIsOpen,
    similarBillboards,
    selectedBillboard,
    handleSidebarClick
}: {
    isOpen: boolean
    setIsOpen: (open: boolean) => void;
    similarBillboards: BillboardExtendTypes[] | [];
    selectedBillboard: BillboardExtendTypes;
    handleSidebarClick: (billboard: any) => void
}) => {
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="w-[90vw] max-w-[1100px] h-[90vh] max-h-[800px] flex flex-col gap-[10px] overflow-y-auto !p-0 !rounded-[12px]">
                <div className='pt-[60px] w-full h-max'>
                    <div className='border' />
                    <div className='p-[24px] !pt-[16px] bg-[#f6f6fa] flex flex-col gap-[10px]'>
                        <div className='text-[20px] leading-[26px] font-bold text-black'>{similarBillboards?.length} more billboads like this</div>
                        <div className='flex items-center gap-[8px]'>
                            <div className='w-[120px] h-[80px] shrink-0 rounded-[4px] overflow-hidden'>
                                {selectedBillboard?.images?.length == 0 ? <Image
                                    src={`https://maps.googleapis.com/maps/api/streetview?size=340x180&location=${selectedBillboard?.location?.coordinates[1]},${selectedBillboard?.location?.coordinates[0]}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`}
                                    alt={selectedBillboard?.title}
                                    width={120}
                                    height={80}
                                    className="w-[120px] h-[80px] object-cover object-center" /> :
                                    <Image
                                        src={selectedBillboard?.images[0]?.url}
                                        alt={selectedBillboard?.title}
                                        width={120}
                                        height={80}
                                        className="w-[120px] h-[80px] object-cover object-center"
                                    />}
                            </div>
                            <div>
                                <div className="text-[20px] left-[30px] font-bold text-black">${selectedBillboard?.price}</div>
                                <div className="text-[14px] left-[20px] flex items-center gap-[4px]">
                                    {(() => {
                                        const width = Number(selectedBillboard?.size?.width);
                                        const height = Number(selectedBillboard?.size?.height);

                                        const hasValidDimensions =
                                            selectedBillboard?.size?.width != null &&
                                            selectedBillboard?.size?.height != null &&
                                            width > 0 &&
                                            height > 0;

                                        return hasValidDimensions ? <span>{width * height} sqft - </span> : null;
                                    })()}
                                    <span>{selectedBillboard?.listingType[0] == "Rent" ? "Billboard For Rent" : "Billboard For Sale"}</span>
                                </div>
                                <div className="text-[14px] left-[20px]">{selectedBillboard?.location?.address ?? `${selectedBillboard?.location?.city}, ${selectedBillboard?.location?.state}, ${selectedBillboard?.location?.country}`}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='flex items-center justify-start gap-[15px] flex-wrap p-[10px] pl-[20px]'>
                    {similarBillboards && similarBillboards?.length > 0 && similarBillboards?.map((smB: BillboardExtendTypes) => (
                        <SingleBox key={smB?._id} billboard={smB} handleSidebarClick={handleSidebarClick} isSimilarBillboardBox={true} />
                    ))
                    }
                </div>
            </DialogContent>
        </Dialog >
    )
}

export default SimilarBillboardsModel
