import { BillboardExtendTypes } from '@/types/Billboard';
import { InfoWindow as InfoWindowComp } from '@react-google-maps/api'
import Image from 'next/image'
import React from 'react'
import SingleBox from './SingleBox';

// const InfoWindow = ({
//     seletedLat,
//     selectedLng,
//     data,
//     setSelectedBillboard,
//     handleSidebarClick,
//     handleInfoWindowClick
// }: {
//     seletedLat: number;
//     selectedLng: number;
//     data: BillboardExtendTypes;
//     setSelectedBillboard: (val: any) => void;
//     handleSidebarClick: (billboard: any) => void
//     handleInfoWindowClick: () => void;
// }) => {
//     return (
//         <InfoWindowComp
//             position={{
//                 lat: seletedLat,
//                 lng: selectedLng,
//             }}
//             onCloseClick={() => setSelectedBillboard(null)}
//         >
//             <div>
//                 <SingleBox
//                     billboard={data}
//                     handleInfoWindowClick={handleInfoWindowClick}
//                     handleSidebarClick={handleSidebarClick}
//                     setIsCompare={undefined}
//                     setSelectedBillboardsForComparison={undefined}
//                     selectedBillboardsForComparison={undefined}
//                 />
//             </div>
//         </InfoWindowComp>
//     )
// }


import { useEffect, useState } from 'react';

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
  handleSidebarClick: (billboard: any) => void;
  handleInfoWindowClick: () => void;
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (isMobile) {
    return (
      <div className="fixed bottom-[10px] left-[4px] right-[4px] mx-auto z-[999] rounded-xl w-[calc(100%-8px)]">
        <SingleBox
          billboard={data}
          handleInfoWindowClick={handleInfoWindowClick}
          handleSidebarClick={handleSidebarClick}
          setIsCompare={undefined}
          setSelectedBillboardsForComparison={undefined}
          selectedBillboardsForComparison={undefined}
        />
      </div>
    );
  }

  return (
    <InfoWindowComp
      position={{ lat: seletedLat, lng: selectedLng }}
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
  );
};

export default InfoWindow