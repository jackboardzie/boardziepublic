import { cn } from '@/lib/utils'
import React from 'react'

const LineSeparator = ({ className }: { className?: string }) => {
    return (
        <div className={cn(`w-full h-[1px] bg-gray-900/10 mt-[20px] mb-[15px]`, className)} />
    )
}

export default LineSeparator
