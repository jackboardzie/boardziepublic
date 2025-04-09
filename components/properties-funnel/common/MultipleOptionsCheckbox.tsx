'use client';

import React, { useState } from 'react';
import { Checkbox } from "@/components/ui/checkbox"
import { UseFormRegister } from 'react-hook-form';
import { FormDataTypes } from '../types';


interface MultipleOptionsCheckboxProps {
  label: string;
  options: { label: string; value: string }[]; // Array of options
  keyName: string; // Unique keyName for this group
  registerProps: ReturnType<UseFormRegister<FormDataTypes>>;
}

const MultipleOptionsCheckbox: React.FC<MultipleOptionsCheckboxProps> = ({
  label,
  options,
  keyName,
  registerProps
}) => {
  // State to track selected options (as an array of selected values)
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  // Handle change event for each checkbox
  const handleCheckboxChange = (value: string) => {
    setSelectedOptions((prevSelected) => {
      // If the option is already selected, remove it; otherwise, add it
      if (prevSelected.includes(value)) {
        return prevSelected.filter((item) => item !== value);
      } else {
        return [...prevSelected, value];
      }
    });
  };

  return (
    <div className="flex flex-col gap-[10px]">
      <label htmlFor={keyName} className="text-[16px] leading-[22px] font-medium">
        {label}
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
        value={selectedOptions.join(",")}
        {...registerProps}
      />
    </div>
  );
};

export default MultipleOptionsCheckbox;
