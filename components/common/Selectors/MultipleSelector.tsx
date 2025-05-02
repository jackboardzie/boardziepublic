import PrimaryButton from '@/components/Buttons/PrimaryButton';
import {
    Select,
    SelectContent,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { cn } from '@/lib/utils'
import React, { useEffect, useState } from 'react'
import { FaCircleDot, FaRegCircle, FaCircleCheck } from 'react-icons/fa6';

const MultipleSelector = ({
    options,
    className,
    selectedValues,
    setSelectedValues,
}: {
    options: {
        name: string;
    }[];
    className?: string;
    selectedValues: string[];
    setSelectedValues: (val: string[]) => void;
}) => {
    const [isOpen, setIsOpen] = useState(false)
    const [tempSelectedValues, setTempSelectedValues] = useState<string[]>([]);

    useEffect(() => {
        if (isOpen) {
            // Sync temp selection with actual when opening
            setTempSelectedValues(selectedValues);
        }
    }, [isOpen, selectedValues]);


    const handleSelect = (value: string) => {
        const updated = tempSelectedValues.includes(value)
            ? tempSelectedValues.filter(item => item !== value)
            : [...tempSelectedValues, value];
        setTempSelectedValues(updated);
    };

    const isAllSelected = tempSelectedValues.length === options.length;

    const toggleSelectAll = () => {
        if (isAllSelected) {
            setTempSelectedValues([]);
        } else {
            setTempSelectedValues(options.map((opt) => opt.name));
        }
    };

    const handleApply = async () => {
        setSelectedValues(tempSelectedValues); // Only commit changes here
        setIsOpen(false); // Close dropdown
    };

    return (
        <div className='flex items-center gap-[8px] m-[6px]'>
            <Select open={isOpen} onOpenChange={setIsOpen} >
                <SelectTrigger className={cn(`w-[200px] font-medium bg-white !border !rounded-[4px]`, className, "!text-[16px] !leading-[22px] select-none")}>
                    <div className='text-[16px] leading-[24px] font-medium text-black'>Media Type ({selectedValues?.length})</div>
                </SelectTrigger>
                <SelectContent className='flex flex-col bg-white w-[300px] rounded-[10px] relative'>
                    <div className="px-[10px] py-[8px] border-b border-gray-200 bg-white sticky top-0 z-10">
                        <button
                            onClick={toggleSelectAll}
                            type='button'
                            className="font-medium text-blue-500 hover:underline flex items-center gap-[10px] text-[20px] leading-[28px]"
                        >
                            <div>{isAllSelected ? <FaCircleCheck className='size-[25px]' /> : <FaRegCircle className='size-[25px]' />}</div>
                            <div>{isAllSelected ? 'Deselect All' : 'Select All'}</div>
                        </button>
                    </div>
                    <div className='max-h-[300px] overflow-y-auto w-full mb-[55px]'>
                        {options?.map((opt, index) => (
                            <div onClick={() => handleSelect(opt?.name)} key={`mselector-${opt?.name}-${index + 1}`} className='!bg-transparent hover:!bg-transparent !text-[20px] !leading-[28px] px-[10px] py-[4px] !my-[8px] hover:!text-blue-500' >
                                <div className='w-full flex items-center gap-[20px] duration-200 transition-colors cursor-pointer'>
                                    {tempSelectedValues?.includes(opt?.name) ? <FaCircleDot className='size-[25px] text-blue-500' /> : <FaRegCircle className='size-[25px]' />}
                                    {opt?.name}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className='px-[10px] py-[8px] absolute bottom-0 left-0 w-full bg-white'>
                        <PrimaryButton title={'Apply'} className='w-full' type='button' onClick={async () => handleApply()} />
                    </div>
                </SelectContent>
            </Select>
        </div>
    )
}

export default MultipleSelector
