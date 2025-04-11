import React from 'react'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "./tooltip"
import { cn } from '@/lib/utils';

const CustomTooltip = ({ triggerComponent, tooltipNote, className, align = "center", side = "top" }: {
    triggerComponent: React.ReactNode;
    tooltipNote: string | false;
    className?: string;
    align?: "start" | "center" | "end";
    side?: "top" | "right" | "bottom" | "left"
}) => {
    return (
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger type='button'>
                        {triggerComponent}
                    </TooltipTrigger>
                    {tooltipNote && <TooltipContent align={align} side={side}>
                        <div className={cn(`text-[14px] leading-[20px]`, className)}>{tooltipNote}</div>
                    </TooltipContent>}
                </Tooltip>
            </TooltipProvider>
    )
}

export default CustomTooltip
