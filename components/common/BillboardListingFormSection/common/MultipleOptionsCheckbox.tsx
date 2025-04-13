'use client';

import React, { useEffect, useState } from 'react';
import { Checkbox } from "@/components/ui/checkbox"
import { useFormContext, UseFormRegister } from 'react-hook-form';
import { FormDataTypes, FinanceOptionEnum } from '../types';


interface MultipleOptionsCheckboxProps {
  label: string;
  options: { label: string; value: FinanceOptionEnum }[]; // Array of options
  keyName: string; // Unique keyName for this group
}

const MultipleOptionsCheckbox: React.FC<MultipleOptionsCheckboxProps> = ({
  label,
  options,
  keyName
}) => {
  // State to track selected options (as an array of selected values)
  const { setValue, getValues, formState: { errors } } = useFormContext<FormDataTypes>();
  const [selectedOptions, setSelectedOptions] = useState<FinanceOptionEnum[]>(() => {
    const initialOptions = getValues('property.finance_options');
    return Array.isArray(initialOptions) ? initialOptions : [];
  });
  // Handle change event for each checkbox
  const handleCheckboxChange = (value: FinanceOptionEnum) => {
    setSelectedOptions((prevSelected) => {
      // If the option is already selected, remove it; otherwise, add it
      if (prevSelected.includes(value)) {
        return prevSelected.filter((item) => item !== value);
      } else {
        return [...prevSelected, value];
      }
    });
  };

  useEffect(() => {
    setValue('property.finance_options', selectedOptions)
  }, [selectedOptions.length])

  return (
    <div className="flex flex-col gap-[10px]">
      <label htmlFor={keyName} className="text-[16px] leading-[22px] font-medium">
        {label} {errors?.property?.finance_options?.message && (
          <span className='text-red-500 text-[14px] leading-[20px]'>({errors?.property?.finance_options?.message})</span>
        )}
      </label>
      <div className="flex items-center gap-[15px]">
        {options.map((option) => (
          <div key={option.value} className="flex items-center">
            <Checkbox
              id={`${keyName}-${option.value}`}
              checked={selectedOptions.includes(option.value)}
              onCheckedChange={() => handleCheckboxChange(option.value)}
            />
            <label htmlFor={`${keyName}-${option.value}`} className="ml-2 text-sm">
              {option.label}
            </label>
          </div>
        ))}
      </div>
      <input
        type="hidden"
        value={selectedOptions}
      />
    </div>
  );
};

export default MultipleOptionsCheckbox;
