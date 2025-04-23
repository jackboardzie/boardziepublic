import React from 'react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { OptionsType } from '../../my-listings/types'
import { cn } from '@/lib/utils'
import CustomTooltip from '../../ui/Tooltip/CustomTooltip'


const ActionButton = ({
    title,
    options,
    className,
    selectedValue,
    setSelectedValue
}: {
    title: string;
    options: OptionsType[];
    className?: string;
    selectedValue: string;
    setSelectedValue: (val: string) => void
}) => {
    return (
        <div className='flex items-center gap-[8px]'>
            <div className='text-black font-medium text-[16px] leading-[22px]'>{title}</div>
            <Select defaultValue={selectedValue} onValueChange={setSelectedValue}>
                <SelectTrigger className={cn(`w-[120px]`, className)}>
                    <SelectValue />
                </SelectTrigger>
                <SelectContent className='flex flex-col'>
                    {options?.map((opt, index) => (
                        <CustomTooltip
                            key={`${opt?.value}-${index + 1}`}
                            tooltipNote={opt?.tooltipNote}
                            align='center'
                            side='left'
                            triggerComponent={
                                <SelectItem value={opt?.value}>{opt?.name}</SelectItem>
                            }
                        />
                    ))}
                </SelectContent>
            </Select>

        </div>
    )
}

export default ActionButton
