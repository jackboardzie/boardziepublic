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
            {isOpen && <div className={`flex z-50 bg-blue-800 text-[16px] leading-[22px] font-medium rounded-[5px] p-1 flex-col gap-[4px] relative bg-transparent top-0 left-4 w-full select-none`}>
                {subItems?.map((item, index) => (
                    <>
                        <Link key={`${item?.name}-${index}`} onClick={() => setIsOpen(!isOpen)} href={item?.path} className="cursor-pointer py-[4px] !no-underline hover:!bg-[#7273c75c] transition-all duration-200 !text-gray-900 hover:!text-gray-900 rounded-none hover:!bg-gray-100 max-sm:py-[6px] px-[12px]">{item?.name}</Link>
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
