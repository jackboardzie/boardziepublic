import { cn } from '@/lib/utils'
import React from 'react'
import { UseFormRegister } from 'react-hook-form';
import { FormDataTypes } from '../types';


const TextArea = ({ label, keyName, labelClassName, required = false, note,registerProps }: {
  label: string;
  keyName: string;
  labelClassName?: string;
  required?: boolean;
  note?: string;
  registerProps: ReturnType<UseFormRegister<FormDataTypes>>;
}) => {
  return (
    <div className='flex flex-col gap-[5px]'>
      <label
        htmlFor={keyName}
        className={cn(`text-[16px] leading-[22px] font-medium`,
          // required ? "font-medium" : "font-normal",
          labelClassName)}
      >
        {label} {required && (<span className='text-red-500'>*</span>)} {note && (
          <span className='text-gray-500 text-[14px] leading-[20px]'>({note})</span>
        )}
      </label>
      <textarea
        id={keyName}
        name={keyName}
        rows={3}
        className='border border-gray-900/10 px-[12px] py-[8px] rounded-[4px] text-[16px] leading-[22px] focus:!border-blue-800 transition-all duration-200 min-h-[80px]'
        {...(required && { required })}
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

export default TextArea
