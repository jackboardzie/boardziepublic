'use client'
import React, { useEffect, useRef, useState } from 'react'
import LineSeparator from '../../../common/LineSeparator'
import Input from './../common/Input'
import MediaType from './MediaType'
import SizeInput from './../common/SizeInput'
import CustomRadio from './../common/CustomRadio'
import PrimaryButton from '@/components/Buttons/PrimaryButton'
import Image from 'next/image'
import { LuLoaderCircle } from 'react-icons/lu'
import { MdDelete } from "react-icons/md";
import { useFormContext, UseFormRegister } from 'react-hook-form'
import { FormDataTypes } from '../types'

const getCurrentKey = (fileType: "image" | "video" | "others"): "details.images" | "details.attachments" | "details.video_url" => {
    let key: "details.images" | "details.attachments" | "details.video_url";
    if (fileType === "image") return key = "details.images";
    else if (fileType === "others") return key = "details.attachments";
    else if (fileType === "video") return key = "details.video_url";
    else return "details.images";
}

const UploadFile = ({
    heading,
    description,
    allowedFileExtensions,
    fileType,
    MAX_FILE_SIZE_MB = 1,
    MAX_FILE_COUNT = 10,
}: {
    heading: string;
    allowedFileExtensions: string;
    description: string;
    fileType: "image" | "video" | "others";
    MAX_FILE_SIZE_MB: number;
    MAX_FILE_COUNT: number;
}) => {
    const {
        setValue,
        getValues,
        formState: { errors }
    } = useFormContext<FormDataTypes>()

    const formValue = getValues(getCurrentKey(fileType));
    const defaultFiles: { url: string | File; name: string }[] = Array.isArray(formValue) ? formValue : [];


    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [selectedFiles, setSelectedFiles] = useState<{
        name: string;
        url: string | File;
        size?: number | string;
    }[]>(defaultFiles.map(file => ({
        name: file.name,
        url: file.url
    })));

    // State for file preview URLs (only strings)
    const [filePreviews, setFilePreviews] = useState<string[]>(
        defaultFiles.flatMap(file => typeof file.url === 'string' ? [file.url] : [])
    );

    const [error, setError] = useState<string | null>(null);
    const [loadedFiles, setLoadedFiles] = useState<{ [key: string]: boolean }>(
        {}
    );

    const handleFileLoad = (url: string) => {
        setLoadedFiles((prev) => ({ ...prev, [url]: true }));
    };
    const handleButtonClick = async () => {
        setError(null)
        fileInputRef.current?.click();
    };
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setError(null)
        const files = Array.from(e.target.files || []);
        let errorMessage = "";
        const newFiles: {
            name: string;
            url: string | File;
        }[] = [];
        const newPreviews: string[] = [];

        // Calculate how many files can still be added.
        const allowedCount = MAX_FILE_COUNT - selectedFiles.length;
        // If there are more files selected than allowed, set an error message.
        if (files.length > allowedCount) {
            errorMessage =
                selectedFiles.length === 0
                    ? `Only the first ${MAX_FILE_COUNT} files were selected.`
                    : `Files limit reached!`;
        }

        // Build a set of keys for already selected files: file.name + "_" + file.size
        const existingFilesSet = new Set(
            selectedFiles.map(file => `${file.name}_${file?.size}`)
        );

        // Process new files until we reach allowedCount.
        let count = 0;
        for (const file of files) {
            if (count >= allowedCount) {
                break;
            }

            const fileKey = `${file.name}_${file.size}`;
            // Skip duplicate files and note error if found.
            if (existingFilesSet.has(fileKey)) {
                errorMessage = `File "${file.name}" is already selected.`;
                continue;
            }

            // Check file size.
            if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
                errorMessage = `File "${file.name}" must be under ${MAX_FILE_SIZE_MB}MB.`;
                continue;
            }

            newFiles.push({ name: file.name, url: file })
            newPreviews.push(URL.createObjectURL(file));
            count++;
        }

        // Update error message (if any) and add new files/previews.
        setError(errorMessage || null);

        // Update the state with new files and previews (limit to MAX_FILE_COUNT)
        const updatedFiles = [...selectedFiles, ...newFiles].slice(0, MAX_FILE_COUNT);
        const updatedPreviews = [...filePreviews, ...newPreviews].slice(0, MAX_FILE_COUNT);

        setSelectedFiles(updatedFiles);
        setFilePreviews(updatedPreviews);

        // Clear input field so the same file can be reselected if needed
        e.target.value = '';
    };



    const handleDeleteFile = (index: number) => {
        setError(null);

        const fileToDelete = selectedFiles[index];
        if (typeof fileToDelete !== 'string') {
            URL.revokeObjectURL(filePreviews[index]);
        }

        const updatedFiles = selectedFiles.filter((_, i) => i !== index);
        const updatedPreviews = filePreviews.filter((_, i) => i !== index);

        setSelectedFiles(updatedFiles);
        setFilePreviews(updatedPreviews);
    };


    useEffect(() => {
        return () => {
            filePreviews.forEach((url) => typeof url === 'string' && URL.revokeObjectURL(url));
        };
    }, [filePreviews]);

    useEffect(() => {
        if (!selectedFiles) return;

        const key = getCurrentKey(fileType)
        console.log("Key: ", key)
        setValue(key, selectedFiles)

    }, [selectedFiles, fileType])


    return (
        <div>
            <div>
                <div className='text-[20px] leading-[25px] text-black font-medium flex items-center gap-[4px]'>
                    {heading}
                    {(errors?.details?.images?.message || errors?.details?.attachments?.message || errors?.details?.video_url?.message) && (
                        <span className='text-red-500 text-[14px] leading-[20px]'>({(errors?.details?.images?.message || errors?.details?.attachments?.message || errors?.details?.video_url?.message)})</span>
                    )}
                </div>
                <LineSeparator />
            </div>
            <div className='text-[16px] leading-[22px] max-w-[400px]'>
                {description}
            </div>
            {fileType == "image" && selectedFiles?.length > 0 && (<div className='flex items-center gap-[10px] flex-wrap mt-2'>
                {filePreviews.map((url, index) => (
                    <div key={index} className="w-[100px] h-[100px] rounded-[3px] overflow-hidden shrink-0 relative z-0 bg-[#341dcb1c]">
                        {!loadedFiles[url] && (
                            <div
                                className={`relative z-[3] bg-[#341dcb1c] left-0 top-0 w-[100px] h-[100px] flex items-center justify-center `}
                            >
                                <div>
                                    <LuLoaderCircle className="animate-spin text-[35px] text-white" />
                                </div>
                            </div>
                        )}
                        <Image
                            src={url}
                            onLoad={() => handleFileLoad(url)}
                            alt={'Uploaded File - ' + index + 1}
                            width={100}
                            height={100}
                            className='relative z-[1] object-cover w-[100px] h-[100px]'
                        />
                        <button
                            className='absolute z-[2] top-1.5 right-1.5 p-[5px] bg-[#f8f9fa] rounded-full'
                            type="button"
                            onClick={() => handleDeleteFile(index)}
                        >
                            <MdDelete className='text-[12px] text-red-500' />
                        </button>
                    </div>

                ))}
            </div>)}
            {fileType == "others" && selectedFiles.length > 0 && (
                <div className='flex flex-col gap-[10px] mt-2'>
                    {selectedFiles.map((file, index) => {
                        return (
                            <div key={file.name} className="w-full rounded-[3px] border border-gray-900/10 px-[10px] py-[4px] flex items-center justify-between">
                                <div className='flex items-center text-[14px] leading-[20px] text-black'>
                                    {file.name}
                                </div>
                                <button
                                    className='p-[5px] bg-[#f8f9fa] rounded-full'
                                    type="button"
                                    onClick={() => handleDeleteFile(index)}
                                >
                                    <MdDelete className='text-[12px] text-red-500' />
                                </button>
                            </div>
                        )
                    })}
                </div>
            )}
            {fileType == "video" && selectedFiles?.length > 0 && (<div className='flex items-center gap-[10px] flex-wrap mt-2'>
                {filePreviews.map((url, index) => (
                    <div key={index} className="w-[100px] h-[100px] rounded-[3px] overflow-hidden shrink-0 relative z-0 bg-[#341dcb1c]">
                        <video
                            muted
                            autoPlay={false}
                            controls={false}
                            playsInline
                            width={100}
                            height={100}
                            className='relative z-[1] object-cover w-[100px] h-[100px]'
                            controlsList='nodownload'
                            disablePictureInPicture={true}
                            style={{
                                pointerEvents: "none",
                            }}
                        >
                            <source src={url} type="video/mp4" />
                            <source src={url} type="video/quicktime" /> {/* for .mov */}
                            <source src={url} type="video/webm" />
                            Your browser does not support the video tag.
                        </video>
                        <button
                            className='absolute z-[2] top-1.5 right-1.5 p-[5px] bg-[#f8f9fa] rounded-full'
                            type="button"
                            onClick={() => handleDeleteFile(index)}
                        >
                            <MdDelete className='text-[12px] text-red-500' />
                        </button>
                    </div>

                ))}
            </div>)}
            <div className='mt-[20px]'>
                {error && (
                    <div className="text-sm font-medium text-red-600 mb-2">{error}</div>
                )}
                <PrimaryButton title='Select Files' onClick={handleButtonClick} />
                <input
                    ref={fileInputRef}
                    type="file"
                    accept={allowedFileExtensions}
                    multiple
                    className="hidden"
                    onChange={handleFileChange}
                    name={fileType == "image" ? "images" : fileType == "others" ? "attachments" : fileType == "video" && "videos"}
                />
            </div>
        </div>
    )
}

export default UploadFile
