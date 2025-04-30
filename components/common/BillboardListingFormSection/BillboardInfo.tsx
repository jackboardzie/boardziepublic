'use client'
import React from 'react'
import LineSeparator from '../../common/LineSeparator'
import Input from './common/Input'
import MediaType from './common/MediaType'
import SizeInput from './common/SizeInput'
import CustomRadio from './common/CustomRadio'
import UploadFile from './common/UploadFile'
import { useFormContext } from 'react-hook-form'
import { FormDataTypes, MediaTypeEnum } from './types'


let options: {
    label: string;
    value: MediaTypeEnum;
    description: string
}[] = [
        {
            label: "Billboard",
            value: MediaTypeEnum.BILLBOARD,
            description: "Billboard structure including 8 Sheet posters, 30 sheet posters, bulletins (14' x 48'), tri faced signs, spectaculars, and other sizes"
        },
        {
            label: "Street Furniture",
            value: MediaTypeEnum.STREET_FURNITURE,
            description: "Advertising displays nearby foot traffic and usually provides a public service such as bus transit shelters, kiosks, benches, etc"
        },
        {
            label: "Mobile Billboard",
            value: MediaTypeEnum.MOBILE_BILLBOARD,
            description: "Advertising displays on the sides of trucks or other vehicles."
        },
        {
            label: "Wallscape",
            value: MediaTypeEnum.WALLSCAPE,
            description: "Murals, paintings, or vinyls on the exterior of a building."
        },
        {
            label: "Transit Display",
            value: MediaTypeEnum.TRANSIT_DISPLAY,
            description: "Advertising displays nearby foot traffic and usually provides a public service such as bus transit shelters, kiosks, benches, etc"
        },
        {
            label: "Mall Display",
            value: MediaTypeEnum.MALL_DISPLAY,
            description: "Advertising displays located in high traffic areas of shopping centers."
        },
        {
            label: "Digital Billboard",
            value: MediaTypeEnum.DIGITAL_BILLBOARD,
            description: "Digital billboard signs, LED signs, and other digital media"
        },
        {
            label: "Vinyl Billboard",
            value: MediaTypeEnum.VINYL_BILLBOARD,
            description: "Traditional billboard made of vinyl material, commonly used for long-term advertising."
        },
        {
            label: "Bus Shelter",
            value: MediaTypeEnum.BUS_SHELTER,
            description: "Advertising displays located in bus stops, often providing shelter and a place for passengers to wait."
        },
        {
            label: "Digital Poster",
            value: MediaTypeEnum.DIGITAL_POSTER,
            description: "Digital media posters displayed in high-traffic areas, often featuring dynamic content."
        },
        {
            label: "Digital Bulletin",
            value: MediaTypeEnum.DIGITAL_BULLETIN,
            description: "Large-format digital displays, typically used for more permanent advertising solutions."
        },
        {
            label: "Vinyl Bulletin",
            value: MediaTypeEnum.VINYL_BULLETIN,
            description: "Large, high-quality vinyl billboard, commonly used for long-term outdoor advertising."
        },
        {
            label: "Static",
            value: MediaTypeEnum.STATIC,
            description: "Traditional non-digital advertising displays that remain in place for a fixed duration."
        },
        {
            label: "Static Poster",
            value: MediaTypeEnum.STATIC_POSTER,
            description: "Printed posters displayed in high-traffic areas, often seen on bus stops or walls."
        },
        {
            label: "Street Poster",
            value: MediaTypeEnum.STREET_POSTER,
            description: "Posters displayed in urban street environments, often targeting pedestrians."
        },
        {
            label: "Permanent Bulletin",
            value: MediaTypeEnum.PERMENANT_BULLETIN,
            description: ""
        },
        {
            label: "Junior Bulletin",
            value: MediaTypeEnum.JUNIOR_BULLETIN,
            description: ""
        },
        {
            label: "Rotary Bulletin",
            value: MediaTypeEnum.ROTARY_BULLETIN,
            description: ""
        },
        {
            label: "Poster",
            value: MediaTypeEnum.POSTER,
            description: ""
        },
        {
            label: "Junior Poster",
            value: MediaTypeEnum.JUNIOR_POSTER,
            description: ""
        },
        {
            label: "Other",
            value: MediaTypeEnum.OTHER,
            description: "Other forms of outdoor advertising media"
        },
    ]

const BillboardInfo = () => {
    const { register, getValues, formState: { errors } } = useFormContext<FormDataTypes>();
    return (
        <div className='flex flex-col gap-[50px] mb-[50px]'>
            <div className=''>
                <div>
                    <div className='text-[20px] leading-[25px] text-black font-medium'>Billboard Information</div>
                    <LineSeparator />
                </div>
                <div className='flex flex-col gap-[20px]'>
                    <MediaType keyName='media_type' label='Media Type:' options={options} />
                    <div className='grid grid-cols-2 gap-x-[30px] gap-y-[15px] max-sm:grid-cols-1'>
                        <Input
                            registerProps={register("details.visibility_direction")}
                            error={errors?.details?.visibility_direction?.message}
                            keyName='visibility_direction' label='Visibility Direction' tooltipNote='Direction of traffic that can view the billboard ie. North' />
                        <Input
                            registerProps={register("details.view")}
                            error={errors?.details?.view?.message}
                            keyName='view' label='View' tooltipNote='Describe (Sign Face Direction) from where viewers will be able to see your billboard, ie. North' />
                        <SizeInput
                            keyName='size'
                            required
                            tooltipNote={`Format n' or n'n"`}
                            label='Size of Ad Width x Length (ft):' />
                        <Input
                            registerProps={register("details.daily_circulation")}
                            error={errors?.details?.daily_circulation?.message}
                            inputType='number' keyName='daily_circulation' label='Daily Effective Circulation' tooltipNote='Average number of people who can see the message in a day.' />
                        <CustomRadio
                            registerProps={register("details.illuminated")}
                            defaultValue={getValues("details.illuminated")}
                            error={errors?.details?.illuminated?.message}
                            label='Illuminated'
                            keyName='illuminated'
                        />
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-2 gap-[30px] max-sm:grid-cols-1'>
                <UploadFile
                    heading='Upload Photos'
                    description='Upload up to 10 photos. gif, jpeg, png files are supported. 1MB or smaller files are recommended.'
                    allowedFileExtensions='image/jpeg, image/png, image/gif'
                    fileType="image"
                    MAX_FILE_COUNT={10}
                    MAX_FILE_SIZE_MB={1}
                />
                <UploadFile
                    heading='Upload Attachments'
                    description='Upload files for the listing such as sales sheets and floor plans. txt, doc, docx, pdf, xls, xlsx, ppt, pptx file formats are supported.'
                    allowedFileExtensions=".txt,.doc,.docx,.pdf,.xls,.xlsx,.ppt,.pptx"
                    fileType="others"
                    MAX_FILE_COUNT={20}
                    MAX_FILE_SIZE_MB={1}
                />
            </div>
            <div>
                <UploadFile
                    heading='Upload Video'
                    description='Upload a video to showcase your listing. MP4, MOV, and WEBM formats are supported. A file size of 10MB or smaller is recommended'
                    allowedFileExtensions=".mp4,.mov,.webm"
                    fileType="video"
                    MAX_FILE_COUNT={1}
                    MAX_FILE_SIZE_MB={10}
                />
            </div>
        </div>
    )
}

export default BillboardInfo
