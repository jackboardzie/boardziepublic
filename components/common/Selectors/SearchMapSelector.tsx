import React, { useState } from 'react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { cn } from '@/lib/utils'
import { FaRegCircle } from "react-icons/fa";
import { FaCircleDot } from "react-icons/fa6";
import PrimaryButton from '@/components/Buttons/PrimaryButton'

const SearchMapSelector = ({
    options,
    className,
    selectedValue,
    setSelectedValue,
}: {
    options: {
        name: string;
    }[];
    className?: string;
    selectedValue: string;
    setSelectedValue: (val: string) => void;
}) => {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <div className='flex items-center gap-[8px] m-[6px]'>
            <Select open={isOpen} onOpenChange={setIsOpen} defaultValue={selectedValue} onValueChange={setSelectedValue}>
                <SelectTrigger className={cn(`w-[140px] font-medium bg-white !border !rounded-[4px]`, className, " !text-[16px] !leading-[22px] select-none")}>
                    <SelectValue>{selectedValue}</SelectValue>
                </SelectTrigger>
                <SelectContent className='flex flex-col bg-white w-[300px] rounded-[10px] relative'>
                    <div className='max-h-[400px] overflow-y-auto w-full mb-[55px]'>
                        {options?.map((opt, index) => (
                            <SelectItem key={`${opt?.name}-${index + 1}`} value={opt?.name} isCheck={false} className='!bg-transparent hover:!bg-transparent !text-[20px] !leading-[28px] px-[10px] py-[4px] !my-[8px] hover:!text-blue-500' >
                                <div className='w-full flex items-center gap-[20px] duration-200 transition-colors cursor-pointer'>
                                    {opt?.name === selectedValue ? <FaCircleDot className='size-[25px] text-blue-500' /> : <FaRegCircle className='size-[25px]' />}
                                    {opt?.name}
                                </div>
                            </SelectItem>
                        ))}
                    </div>
                    <div className='px-[10px] py-[8px] absolute bottom-0 left-0 w-full bg-white'>
                        <PrimaryButton title={'Apply'} className='w-full' type='button' onClick={async () => setIsOpen(!isOpen)} />
                    </div>
                </SelectContent>
            </Select>
        </div>
    )
}

export default SearchMapSelector
