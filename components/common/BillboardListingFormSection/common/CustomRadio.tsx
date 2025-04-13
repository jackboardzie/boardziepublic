'use client';

import React, { useState } from 'react';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { IoIosHelpCircleOutline } from "react-icons/io";
import CustomTooltip from '@/components/ui/Tooltip/CustomTooltip';
import { UseFormRegister } from 'react-hook-form';
import { FormDataTypes } from '../types';

interface YesNoRadioProps {
  label: string;
  keyName: string;
  labelClassName?: string;
  required?: boolean;
  note?: string;
  tooltipNote?: string;
  registerProps: ReturnType<UseFormRegister<FormDataTypes>>;
  error: string;
  defaultValue?:string;
}

const CustomRadio: React.FC<YesNoRadioProps> = ({
  label,
  keyName,
  labelClassName,
  required = false,
  note,
  tooltipNote,
  registerProps,
  error,
  defaultValue
}) => {

  return (
    <div className="flex flex-col gap-[10px]">
      <label
        htmlFor={keyName}
        className={cn(`text-[16px] leading-[22px] flex items-center gap-[4px] font-medium`,
          // required ? "font-medium" : "font-normal",
          labelClassName)}
      >
        {label}
        {required && (<span className='text-red-500'>*</span>)}
        {!error && !tooltipNote && note && (
          <span className='text-gray-500 text-[14px] leading-[20px]'>({note})</span>
        )}
        {error && (
          <span className='text-red-500 text-[14px] leading-[20px]'>({error})</span>
        )}
        {tooltipNote && (
          <span className='inline-block ml-[5px] text-black/80 text-[14px] leading-[20px]'>
            <CustomTooltip triggerComponent={<IoIosHelpCircleOutline className='!text-[16px]' />} tooltipNote={tooltipNote} className='max-w-[200px] py-[6px]' />
          </span>
        )}
      </label>
      <RadioGroup {...registerProps} defaultValue={defaultValue} >
        <div className="flex gap-[20px]">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="yes" id={keyName + "yes"} />
            <Label htmlFor="yes">Yes</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="no" id={keyName + "no"} />
            <Label htmlFor="no">No</Label>
          </div>
        </div>
      </RadioGroup>
    </div>
  );
};

export default CustomRadio;
