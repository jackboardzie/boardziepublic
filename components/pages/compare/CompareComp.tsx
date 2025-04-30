import ApiService from '@/lib/Service';
import { formatDate } from '@/lib/utils';
import { BillboardExtendTypes } from '@/types/Billboard';
import Image from 'next/image';
import { useRouter } from 'next/router'
import React, { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast';
import { IoIosArrowBack } from "react-icons/io";
import { MdKeyboardArrowDown } from 'react-icons/md';

const tableHeader = [
    {
        id: 'comparison-table-overview',
        title: 'Overview'
    },
    {
        id: 'comparison-table-properties',
        title: 'Properties'
    },
    {
        id: 'comparison-table-location',
        title: 'Location'
    },
]

interface RowDefinition {
    label: string;
    section?: string;
    getValue: (b: BillboardExtendTypes) => React.ReactNode;
}
const GOOGLE_MAPS_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
const CompareComp = () => {
    const router = useRouter()
    const [billboards, setBillboards] = useState([]);
    const [selected, setSelected] = useState(tableHeader[0]?.id)
    const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

    const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

    const toggleSection = (section: string) => {
        setExpandedSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    };

    useEffect(() => {
        const fetchBillboards = async () => {
            if (router.isReady) {
                const ids = router.query.propertyIds;

                if (typeof ids === "string") {
                    const parsedIds = ids.split(",");
                    try {
                        const response = await ApiService.post("/api/billboards/getMany", {
                            ids: parsedIds,
                        });
                        if (response?.success) {
                            setBillboards(response.data || []);
                        } else {
                            toast.error("Internal Server Error")
                            console.log(response?.message)
                        }
                    } catch (err) {
                        console.error("Error loading billboards", err);
                    }
                }
            }
        };

        fetchBillboards();
    }, [router.isReady, router.query.propertyIds]);


    useEffect(() => {
        const element = sectionRefs.current[selected];
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [selected]);



    const rows: RowDefinition[] = [
        { label: 'Created At', getValue: (b) => formatDate(b.createdAt) },
        { label: 'Updated At', getValue: (b) => formatDate(b.updatedAt) },
        { label: 'Likes', getValue: (b) => b.likeCount },
        { label: 'Views', getValue: (b) => '- - -' },
        { label: 'Price (USD)', getValue: (b) => b?.price > 0 ? `${b?.price}` : "Call for Price" },

        { label: 'Daily Circulation', getValue: (b) => b.dailyCirculation, section: 'Properties' },
        { label: 'Illuminated', getValue: (b) => (b.illuminated ? 'Yes' : 'No'), section: 'Properties' },
        {
            label: 'Listing Type',
            getValue: (b) =>
                b.listingType === 'Rent' ? 'Billboard for Rent' : 'Billboard for Sale',
            section: 'Properties'
        },
        {
            label: 'Media Type',
            getValue: (b) =>
                b.mediaType?.length > 0 ? b.mediaType : '- - -',
            section: 'Properties'
        },
        {
            label: 'Finance Option',
            getValue: (b) =>
                b.financeOptions?.length > 0 ? b.financeOptions : '- - -',
            section: 'Properties'
        },
        { label: 'Status', getValue: (b) => b.status, section: 'Properties' },

        { label: 'City', getValue: (b) => b.location.city, section: 'Location' },
        { label: 'State', getValue: (b) => b.location.state, section: 'Location' },
        { label: 'Country', getValue: (b) => b.location.country, section: 'Location' },
        { label: 'Address', getValue: (b) => b.location.address || '- - -', section: 'Location' },
    ];

    const groupedRows = rows?.reduce<Record<string, RowDefinition[]>>((acc, row) => {
        const section = row.section || 'Overview';
        if (!acc[section]) acc[section] = [];
        acc[section].push(row);
        return acc;
    }, {});

    const setSectionRef = (id: string) => (el: HTMLDivElement | null) => {
        sectionRefs.current[id] = el;
    };


    return (
        <div className='flex flex-col gap-[20px]'>
            <div onClick={() => router.back() ?? router.push('/search')} className='text-[18px] leading-[24px] flex items-center gap-[15px] text-blue-400 cursor-pointer'>
                <span><IoIosArrowBack size={20} /></span>
                <span>Back to search</span>
            </div>
            {billboards && billboards?.length > 0 && <div className='flex flex-col gap-[25px]'>
                <div className='text-[35px] leading-[45px] font-semibold'>Compare Billboards</div>
                <div className='px-[20px] py-[5px] border bg-white w-full'>
                    <div className='sticky top-0 bg-white z-50 flex items-center gap-[10px] select-none'>
                        {tableHeader?.map((h) => (
                            <div
                                key={h?.id}
                                onClick={() => setSelected(h?.id)}
                                className={`cursor-pointer text-[20px] leading-[30px] px-[10px] py-[10px] border-b-[5px] ${h?.id == selected ? " border-blue-600 text-blue-600" : "border-transparent text-black"} duration-200 transition-all ease-in-out `}
                            >
                                {h?.title}
                            </div>
                        ))}
                    </div>
                    {/* Image + Address Row */}
                    <div className="grid grid-cols-[200px_1fr_1fr_1fr_1fr_1fr] gap-4 border-b mt-1">
                        <div className='bg-[#f6f6fa] py-3 px-[10px]'></div>
                        {billboards.map((billboard: BillboardExtendTypes) => (
                            <div key={billboard._id} className="flex flex-col items-center text-sm mb-[10px]">
                                <Image
                                    src={
                                        billboard.images?.[0]?.url ||
                                        `https://maps.googleapis.com/maps/api/streetview?size=340x96&location=${billboard.location.coordinates[1]},${billboard.location.coordinates[0]}&key=${GOOGLE_MAPS_KEY}`
                                    }
                                    width={200}
                                    height={96}
                                    alt={billboard?.title}
                                    className="w-[200px] max-w-[200px] h-24 object-cover rounded-md mb-2"
                                />
                                <p className="text-center text-[14px] left-[20px]">{billboard?.location?.address || `${billboard?.location?.city}, ${billboard?.location?.state}, ${billboard?.location?.country}`}</p>
                            </div>
                        ))}
                    </div>

                    {Object.entries(groupedRows).map(([section, sectionRows]) => {
                        const isExpanded = expandedSections[section];
                        const rowsToRender = isExpanded ? sectionRows : sectionRows.slice(0, 5);
                        const sectionId = `comparison-table-${section.toLowerCase()}`;

                        return (
                            <div
                                key={section}
                                id={sectionId}
                                ref={setSectionRef(sectionId)}
                            >
                                <div className="bg-gray-200 font-semibold px-[10px] py-3">{section}</div>
                                {rowsToRender.map((row) => (
                                    <div key={row.label} className="grid grid-cols-[200px_1fr_1fr_1fr_1fr_1fr] gap-4 border-b text-sm">
                                        <div className="font-medium bg-[#f6f6fa] py-3 px-[10px]">{row.label}</div>
                                        {billboards?.map((b) => (
                                            <div key={b._id + row.label} className="py-3 px-[10px]">
                                                {row.getValue(b)}
                                            </div>
                                        ))}
                                    </div>
                                ))}
                                {sectionRows.length > 5 && (
                                    <button onClick={() => toggleSection(section)} className="text-blue-800 hover:underline cursor-pointer w-max flex items-center gap-[3px] my-[15px]">
                                        <div><MdKeyboardArrowDown size={25} className={`${isExpanded ? "-rotate-180" : "rotate-0"} duration-200 transition-all`} /></div>
                                        <div className="text-[16px] leading-[22px] font-medium">{isExpanded ? "Show less" : "Show more"}</div>
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>}
            {billboards?.length == 0 && (
                <div className='h-[60vh] w-full flex-center text-[25px] leading-[32px]'>Please select some billboards to compare</div>
            )}
        </div >
    )
}

export default CompareComp
