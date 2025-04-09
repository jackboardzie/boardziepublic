'use client';

import React, { useState } from 'react';
import { Switch } from "@/components/ui/switch";
import { UseFormRegister } from 'react-hook-form';
import { FormDataTypes } from '../types';

interface MediaTypeProps {
    label: string;
    options: {
        label: string;
        value: string;
        description: string;
    }[]; // Array of options
    keyName: string; // Unique keyName for this group
    registerProps: ReturnType<UseFormRegister<FormDataTypes>>;
}

const MediaType: React.FC<MediaTypeProps> = ({
    label,
    options,
    keyName,
    registerProps
}) => {
    // State to track selected options (as an array of selected values)
    const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

    // Handle change event for each switch
    const handleSwitchChange = (value: string, checked: boolean) => {
        setSelectedOptions((prevSelected) => {
            if (checked) {
                // Add the value to the selected options
                return [...prevSelected, value];
            } else {
                // Remove the value from the selected options
                return prevSelected.filter((item) => item !== value);
            }
        });
    };

    return (
        <div className="flex flex-col gap-[10px]">
            <label htmlFor={keyName} className="text-[16px] leading-[22px] font-medium">
                {label}
            </label>
            <div className="grid grid-cols-3 gap-[20px]">
                {options.map((option) => (
                    <div key={option.value} className="flex gap-[10px] border border-gray-900/10 p-[20px] rounded-[6px]">
                        <Switch
                            id={`${keyName}-${option.value}`}
                            checked={selectedOptions.includes(option.value)}
                            onCheckedChange={(checked) => handleSwitchChange(option.value, checked)}
                        />
                        <div className='flex flex-col gap-[5px]'>
                            <label htmlFor={`${keyName}-${option.value}`} className="text-[16px] leading-[22px] font-medium">
                                {option.label}
                            </label>
                            <div className='text-[14px] leading-[20px]'>{option.description}</div>
                        </div>
                    </div>
                ))}
            </div>
            <input
                type="hidden"
                value={selectedOptions.join(",")}
                {...registerProps}
            />
            {/* Test selector */}
            {/* {selectedOptions.length > 0 && (
                <div className="mt-[10px]">
                    <strong>Selected options:</strong> {selectedOptions.join(', ')}
                </div>
            )} */}
        </div >
    );
};

export default MediaType;
