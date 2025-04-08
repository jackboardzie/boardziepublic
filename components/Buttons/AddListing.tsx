import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link';
import { LuMapPinPlus } from "react-icons/lu";
type Props = {
    renderTrigger: (props: { onClick: () => void }) => React.ReactNode;
};

const subItems: {
    name: string;
    path: string;
}[] = [
        {
            name: "For Rent",
            path: "/list-billboard-for-rent"
        },
        {
            name: "For Sale",
            path: "/list-billboard-for-sale"
        },
    ]

const AddListing = ({ renderTrigger }: Props) => {
    const [isOpen, setIsOpen] = useState(false);
    const modelDivRef = useRef<HTMLDivElement>(null);
    const handleClickOutside = (event: MouseEvent) => {
        if (modelDivRef.current && !modelDivRef.current.contains(event.target as Node)) {
            setIsOpen(false);
        }
    };
    useEffect(() => {
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const toggleDropdown = () => setIsOpen(!isOpen);
    return (
        <div className="relative" ref={modelDivRef}>
            {renderTrigger({ onClick: toggleDropdown })}
            {isOpen && <div className={`w-[120px] flex absolute z-50 top-10 left-0 bg-blue-800 text-[16px] leading-[22px] font-bold rounded-[5px] p-1 flex-col gap-[4px]`}>
                {subItems?.map((item, index) => (
                    <>
                        <Link key={`${item?.name}-${index}`} onClick={() => setIsOpen(!isOpen)} href={item?.path} className="cursor-pointer px-[8px] py-[4px] !text-white !no-underline hover:!text-white hover:!bg-[#7273c75c] transition-all duration-200 rounded-[3px]">{item?.name}</Link>
                        {index !== (subItems?.length - 1) && <div className="px-[8px]">
                            <div className="w-full h-[0.5px] bg-white" />
                        </div>}
                    </>
                ))}
            </div>}
        </div>
    )
}

export default AddListing
