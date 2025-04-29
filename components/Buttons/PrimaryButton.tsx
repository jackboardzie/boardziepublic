import { cn } from '@/lib/utils'
import Link from 'next/link';
import React from 'react'

const PrimaryButton = ({ title, className, onClick, type = "button", conditions, isLink, linkPath }: {
    title: string | React.ReactNode;
    className?: string;
    onClick?: () => Promise<void>;
    type?: "button" | "submit" | "reset";
    conditions?: boolean;
    isLink?: boolean;
    linkPath?: string;
}) => {

    if (isLink) {
        return (
            <Link href={linkPath ?? '#'} className={cn(`w-[140px] h-[45px] bg-blue-800 hover:!bg-blue-600 transition-all duration-200 rounded-[5px] flex items-center justify-center !text-white !no-underline font-bold text-[18px] leading-[26px]`, className)}>
                {title}
            </Link>
        )
    } else {
        return (
            <button disabled={conditions} type={type} onClick={onClick} className={cn(`w-[140px] h-[45px] bg-blue-800 hover:!bg-blue-600 transition-all duration-200 rounded-[5px] flex items-center justify-center !text-white !no-underline font-bold text-[18px] leading-[26px] ${conditions ? "cursor-not-allowed bg-gray-600/40 hover:!bg-gray-600/40" : "cursor-pointer"} `, className)}>
                {title}
            </button>
        )
    }
}

export default PrimaryButton
