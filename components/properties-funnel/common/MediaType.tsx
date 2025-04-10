'use client';

import React, { useEffect, useState } from 'react';
import { Switch } from "@/components/ui/switch";
import { useFormContext } from 'react-hook-form';
import { FormDataTypes, MediaTypeEnum } from '../types';

interface MediaTypeProps {
    label: string;
    options: {
        label: string;
        value: MediaTypeEnum;
        description: string;
    }[]; // Array of options
    keyName: string; // Unique keyName for this group
}

const MediaType: React.FC<MediaTypeProps> = ({
    label,
    options,
    keyName
}) => {
    // State to track selected options (as an array of selected values)
    const [selectedOptions, setSelectedOptions] = useState<MediaTypeEnum[]>([]);
    const { setValue, watch, formState: { errors } } = useFormContext<FormDataTypes>();

    // Handle change event for each switch
    const handleSwitchChange = (value: MediaTypeEnum, checked: boolean) => {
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

    useEffect(() => {
        setValue('details.media_type', selectedOptions)
    }, [selectedOptions.length])

    return (
        <div className="flex flex-col gap-[10px]">
            <label htmlFor={keyName} className="text-[16px] leading-[22px] font-medium">
                {label} {errors?.details?.media_type?.message && (
                    <span className='text-red-500 text-[14px] leading-[20px]'>({errors?.details?.media_type?.message})</span>
                )}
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
                value={selectedOptions}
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
