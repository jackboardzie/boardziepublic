'use client';

import React, { useState } from 'react';
import { IoIosHelpCircleOutline } from "react-icons/io";
import CustomTooltip from '@/components/ui/Tooltip/CustomTooltip';
import { cn } from '@/lib/utils';
import { useFormContext } from 'react-hook-form';
import { FormDataTypes } from '../types';

const SizeInput = ({
    label,
    keyName,
    labelClassName,
    required = false,
    note,
    tooltipNote
}: {
    label: string;
    keyName: string;
    labelClassName?: string;
    required?: boolean;
    note?: string;
    isPasswordField?: boolean;
    tooltipNote?: string;
}) => {

    const { register, formState: { errors } } = useFormContext<FormDataTypes>();
    return (
        <div className='flex flex-col gap-[5px]'>
            <label
                htmlFor={keyName}
                className={cn(`text-[16px] leading-[22px] flex items-center gap-[4px] font-medium`, labelClassName)}
            >
                {label}
                {required && (<span className='text-red-500'>*</span>)}
                {(!errors?.details?.size?.width?.message || !errors?.details?.size?.height?.message) && !tooltipNote && note && (
                    <span className='text-gray-500 text-[14px] leading-[20px]'>({note})</span>
                )}
                {(errors?.details?.size?.width?.message || errors?.details?.size?.height?.message) && (
                    <span className='text-red-500 text-[14px] leading-[20px]'>({(errors?.details?.size?.width?.message || errors?.details?.size?.height?.message)})</span>
                )}
                {tooltipNote && (
                    <span className='inline-block ml-[5px] text-black/80 text-[14px] leading-[20px]'>
                        <CustomTooltip triggerComponent={<IoIosHelpCircleOutline className='!text-[16px]' />} tooltipNote={tooltipNote} className='max-w-[200px] py-[6px]' />
                    </span>
                )}
            </label>

            <div className='flex items-center flex-nowrap'>
                {/* Width input */}
                <input
                    type="number"
                    id={`width`}
                    name={`width`}
                    className='border border-gray-900/10 px-[12px] py-[8px] rounded-[4px_0px_0px_4px] text-[16px] leading-[22px] focus:!border-blue-800 transition-all duration-200'
                    // {...(required && { required })}
                    {...register("details.size.width")}
                    placeholder="Width"
                    style={{
                        MozAppearance: 'textfield', // For Firefox
                        WebkitAppearance: 'none',  // For Webkit-based browsers (Chrome, Safari)
                        appearance: 'none',        // For other browsers
                    }}
                />
                <div className='w-max h-max border !border-r-0 border-gray-900/10 px-[14px] py-[8px] text-[16px] leading-[22px] bg-[#f8f9fa] shrink-0'>X</div>
                <input
                    type="number"
                    id={`height`}
                    name={`height`}
                    className='border border-gray-900/10 px-[12px] py-[8px] rounded-[0px_4px_4px_0px] text-[16px] leading-[22px] focus:!border-blue-800 transition-all duration-200'
                    // {...(required && { required })}
                    {...register("details.size.height")}
                    placeholder="Height"
                    style={{
                        MozAppearance: 'textfield', // For Firefox
                        WebkitAppearance: 'none',  // For Webkit-based browsers (Chrome, Safari)
                        appearance: 'none',        // For other browsers
                    }}
                />
            </div>
        </div>
    );
};

export default SizeInput;
