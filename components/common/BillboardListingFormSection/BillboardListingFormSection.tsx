import React from 'react'
import ListingLocation from './ListingLocation'
import Overview from './Overview'
import BillboardInfo from './BillboardInfo'

const BillboardListingFormSection = ({ saleType }: { saleType: "rent" | "sale" }) => {
    return (
        <div className='flex flex-col gap-[40px]'>
            <ListingLocation />
            <Overview sale_type={saleType} />
            <BillboardInfo />
        </div>
    )
}

export default BillboardListingFormSection
