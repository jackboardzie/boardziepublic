import { cn } from '@/lib/utils'
import React from 'react'
import { IoIosHelpCircleOutline } from "react-icons/io";
import CustomTooltip from '@/components/ui/Tooltip/CustomTooltip';
import { UseFormRegister } from 'react-hook-form';
import { FormDataTypes } from '../types';
type InputTypes = "button" | "checkbox" | "color" | "date" | "datetime-local" | "email" | "file" | "hidden" | "image" | "month" | "number" | "password" | "radio" | "range" | "reset" | "search" | "submit" | "tel" | "text" | "time" | "url" | "week";


const Input = ({
  label,
  keyName,
  labelClassName,
  required = false,
  inputType = "text",
  note,
  isPasswordField = false,
  tooltipNote,
  registerProps
}: {
  label: string;
  keyName: string;
  labelClassName?: string;
  required?: boolean;
  inputType?: InputTypes;
  note?: string;
  isPasswordField?: boolean;
  tooltipNote?: string;
  registerProps: ReturnType<UseFormRegister<FormDataTypes>>;

}) => {
  return (
    <div className='flex flex-col gap-[5px]'>
      <label
        htmlFor={keyName}
        className={cn(`text-[16px] leading-[22px] flex items-center gap-[4px] font-medium`,
          // required ? "" : "font-normal",
          labelClassName)}
      >
        {label}
        {required && (<span className='text-red-500'>*</span>)}
        {!tooltipNote && note && (
          <span className='text-gray-500 text-[14px] leading-[20px]'>({note})</span>
        )}
        {tooltipNote && (
          <span className='inline-block ml-[5px] text-black/80 text-[14px] leading-[20px]'>
            <CustomTooltip triggerComponent={<IoIosHelpCircleOutline className='!text-[16px]' />} tooltipNote={tooltipNote} className='max-w-[200px] py-[6px]' />
          </span>
        )}
      </label>
      <input
        type={inputType}
        id={keyName}
        name={keyName}
        className='border border-gray-900/10 px-[12px] py-[8px] rounded-[4px] text-[16px] leading-[22px] focus:!border-blue-800 transition-all duration-200'
        {...(required && { required })}
        {...(isPasswordField && {
          minLength: 5,
          pattern: "^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{5,}$",
          title: "Password must be at least 5 characters and include 1 lowercase, 1 uppercase letter, and 1 number.",
        })}
        {...registerProps}
        style={{
          MozAppearance: 'textfield', // For Firefox
          WebkitAppearance: 'none',  // For Webkit-based browsers (Chrome, Safari)
          appearance: 'none',        // For other browsers
        }}
      />
    </div>
  )
}

export default Input
