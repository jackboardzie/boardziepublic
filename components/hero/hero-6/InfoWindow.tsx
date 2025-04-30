import { BillboardExtendTypes } from '@/types/Billboard';
import { InfoWindow as InfoWindowComp } from '@react-google-maps/api'
import Image from 'next/image'
import React from 'react'
import SingleBox from './SingleBox';

const InfoWindow = ({
    seletedLat,
    selectedLng,
    data,
    setSelectedBillboard,
    handleSidebarClick,
    handleInfoWindowClick
}: {
    seletedLat: number;
    selectedLng: number;
    data: BillboardExtendTypes;
    setSelectedBillboard: (val: any) => void;
    handleSidebarClick: (billboard: any) => void
    handleInfoWindowClick: () => void;
}) => {
    return (
        <InfoWindowComp
            position={{
                lat: seletedLat,
                lng: selectedLng,
            }}
            onCloseClick={() => setSelectedBillboard(null)}
        >
            <div>
                <SingleBox
                    billboard={data}
                    handleInfoWindowClick={handleInfoWindowClick}
                    handleSidebarClick={handleSidebarClick}
                    setIsCompare={undefined}
                    setSelectedBillboardsForComparison={undefined}
                    selectedBillboardsForComparison={undefined}
                />
            </div>
        </InfoWindowComp>
    )
}

export default InfoWindow
