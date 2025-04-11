import { cn } from '@/lib/utils'
import React from 'react'
import { UseFormRegister } from 'react-hook-form';
import { FormDataTypes } from '../types';
import CustomTooltip from '@/components/ui/Tooltip/CustomTooltip';
import { IoIosHelpCircleOutline } from 'react-icons/io';

const PriceInput = ({
  label,
  keyName,
  labelClassName,
  required = false,
  note,
  registerProps,
  error
}: {
  label: string;
  keyName: string;
  labelClassName?: string;
  required?: boolean;
  note?: string;
  registerProps: ReturnType<UseFormRegister<FormDataTypes>>;
  error: string
}) => {
  return (
    <div className='flex flex-col gap-[5px]'>
      <label
        htmlFor={keyName}
        className={cn(`text-[16px] leading-[22px] flex items-center gap-[4px] font-medium`,
          // required ? "font-medium" : "font-normal",
          labelClassName)}
      >
        {label}
        {required && (<span className='text-red-500'>*</span>)}
        {!error && note && (
          <>
            <span className='text-gray-500 text-[14px] leading-[20px] max-md:hidden'>({note})</span>
            <span className='hidden max-md:inline-block ml-[5px] text-black/80 text-[14px] leading-[20px]'>
              <CustomTooltip triggerComponent={<IoIosHelpCircleOutline className='!text-[16px]' />} tooltipNote={note} className='max-w-[200px] py-[6px]' />
            </span>
          </>
        )}
        {error && (
          <span className='text-red-500 text-[14px] leading-[20px]'>({error})</span>
        )}
      </label>
      <div className='flex items-center flex-nowrap'>
        <div className='w-max h-max border !border-r-0 border-gray-900/10 px-[14px] py-[8px] rounded-[4px_0px_0px_4px] text-[16px] leading-[22px] bg-[#f8f9fa] shrink-0'>$</div>
        <input
          type="number"
          id={keyName}
          name={keyName}
          {...registerProps}
          className='border border-gray-900/10 px-[12px] py-[8px] rounded-[0px_4px_4px_0px] text-[16px] leading-[22px] focus:!border-blue-800 transition-all duration-200'
          // {...(required && { required })}
          style={{
            MozAppearance: 'textfield', // For Firefox
            WebkitAppearance: 'none',  // For Webkit-based browsers (Chrome, Safari)
            appearance: 'none',        // For other browsers
          }}
        />
      </div>
    </div>
  )
}

export default PriceInput
