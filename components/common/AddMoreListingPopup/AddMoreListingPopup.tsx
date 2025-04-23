"use client"
import React, { useEffect, useState } from 'react'
import {
    Dialog,
    DialogContent
} from "@/components/ui/dialog";
import Image from 'next/image';
import PrimaryButton from '@/components/Buttons/PrimaryButton';
import { useRouter } from 'next/router';

const AddMoreListingPopup = ({
    showPopup,
    listingType
}:
    {
        showPopup: boolean
        listingType: string
    }
) => {
    const router = useRouter()
    const [isOpen, setIsOpen] = useState(showPopup)

    useEffect(() => {
        if (router.query.success) {
            const clean = router.asPath.split("?")[0]; 
            router.replace(clean, undefined, { shallow: true });
        }
    }, [isOpen])

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className='max-w-[800px] p-[20px]'>
                <div className='w-full flex justify-center'>
                    <Image src={'/img/general/new-logo.png'} alt='Boardzie Logo' width={200} height={60} className='h-7 w-auto' />
                </div>
                <div className='text-center flex items-center justify-center text-[18px] leading-[26px] font-medium'>You have successfully listed your Billboard. Do you want to add more Billboards?</div>
                <div className='flex justify-center'>
                    <PrimaryButton
                        title={'Add More'}
                        isLink={true}
                        linkPath={`/list-billboard-for-${listingType}`}
                        className='w-max px-[20px] text-[16px] leading-[22px] h-max py-[8px]' />
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default AddMoreListingPopup
