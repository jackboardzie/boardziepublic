import React from 'react'
import ListingLocation from './ListingLocation'
import Overview from './Overview'
import BillboardInfo from './BillboardInfo'

const BillboardListingFormSection = ({ saleType, isLocationOptional }: { saleType: "rent" | "sale", isLocationOptional?: boolean }) => {
    return (
        <div className='flex flex-col gap-[40px]'>
            <ListingLocation isLocationOptional={isLocationOptional} />
            <Overview sale_type={saleType} />
            <BillboardInfo />
        </div>
    )
}

export default BillboardListingFormSection
