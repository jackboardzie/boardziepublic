'use client'
import React from 'react'
import LineSeparator from '../common/LineSeparator'
import Input from './common/Input'
import MediaType from './common/MediaType'
import SizeInput from './common/SizeInput'
import CustomRadio from './common/CustomRadio'
import UploadFile from './common/UploadFile'
import { useFormContext } from 'react-hook-form'
import { FormDataTypes } from './types'


let options = [
    {
        label: "Billboard",
        value: "Billboard",
        description: "Billboard structure including 8 Sheet posters, 30 sheet posters, bulletins (14' x 48'), tri faced signs, spectaculars, and other sizes"
    },
    {
        label: "Street Furniture",
        value: "Street Furniture",
        description: "Advertising displays nearby foot traffic and usually provides a public service such as bus transit shelters, kiosks, benches, etc"
    },
    {
        label: "Mobile Billboard",
        value: "Mobile Billboard",
        description: "Advertising displays on the sides of trucks or other vehicles."
    },
    {
        label: "Wallscape",
        value: "Wallscape",
        description: "Murals, paintings, or vinyls on the exterior of a building."
    },
    {
        label: "Transit Display",
        value: "Transit Display",
        description: "Advertising displays nearby foot traffic and usually provides a public service such as bus transit shelters, kiosks, benches, etc"
    },
    {
        label: "Mall Display",
        value: "Mall Display",
        description: "Advertising displays located in high traffic areas of shopping centers."
    },
    {
        label: "Digital Billboard",
        value: "Digital Billboard",
        description: "Digital billboard signs, LED signs, and other digital media"
    },
    {
        label: "Vinyl Billboard",
        value: "Vinyl Billboard",
        description: "Traditional billboard made of vinyl material, commonly used for long-term advertising."
    },
    {
        label: "Bus Shelter",
        value: "Bus Shelter",
        description: "Advertising displays located in bus stops, often providing shelter and a place for passengers to wait."
    },
    {
        label: "Digital Poster",
        value: "Digital Poster",
        description: "Digital media posters displayed in high-traffic areas, often featuring dynamic content."
    },
    {
        label: "Digital Bulletin",
        value: "Digital Bulletin",
        description: "Large-format digital displays, typically used for more permanent advertising solutions."
    },
    {
        label: "Vinyl Bulletin",
        value: "Vinyl Bulletin",
        description: "Large, high-quality vinyl billboard, commonly used for long-term outdoor advertising."
    },
    {
        label: "Static",
        value: "Static",
        description: "Traditional non-digital advertising displays that remain in place for a fixed duration."
    },
    {
        label: "Static Poster",
        value: "Static Poster",
        description: "Printed posters displayed in high-traffic areas, often seen on bus stops or walls."
    },
    {
        label: "Street Poster",
        value: "Street Poster",
        description: "Posters displayed in urban street environments, often targeting pedestrians."
    },
    {
        label: "Other",
        value: "Other",
        description: "Other forms of outdoor advertising media"
    },
]

const BillboardInfo = () => {
    const { register } = useFormContext<FormDataTypes>();
    return (
        <div className='flex flex-col gap-[50px] mb-[50px]'>
            <div className=''>
                <div>
                    <div className='text-[20px] leading-[25px] text-black font-medium'>Billboard Information</div>
                    <LineSeparator />
                </div>
                <div className='flex flex-col gap-[20px]'>
                    <MediaType registerProps={register("details.media_type")} keyName='media_type' label='Media Type:' options={options} />
                    <div className='grid grid-cols-2 gap-x-[30px] gap-y-[15px]'>
                        <Input registerProps={register("details.visibility_direction")} keyName='visibility_direction' label='Visibility Direction' tooltipNote='Direction of traffic that can view the billboard ie. North' />
                        <Input registerProps={register("details.view")} keyName='view' label='View' tooltipNote='Describe from where viewers will be able to see your billboard, ie. Left-Hand.' />
                        <SizeInput keyName='size' label='Size of Ad Width x Length (ft):' />
                        <Input registerProps={register("details.daily_circulation")} inputType='number' keyName='daily_circulation' label='Daily Effective Circulation' tooltipNote='Average number of people who can see the message in a day.' />
                        <CustomRadio registerProps={register("details.illuminated")} label='Illuminated' keyName='illuminated' />
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-2 gap-[30px]'>
                <UploadFile
                    heading='Upload Photos'
                    description='Upload up to 10 photos. gif, jpeg, png files are supported. 1MB or smaller files are recommended.'
                    allowedFileExtensions='image/jpeg, image/png, image/gif'
                    fileType="image"
                    MAX_FILE_COUNT={10}
                    MAX_FILE_SIZE_MB={1}
                    registerProps={register("details.images")}
                />
                <UploadFile
                    heading='Upload Attachments'
                    description='Upload files for the listing such as sales sheets and floor plans. txt, doc, docx, pdf, xls, xlsx, ppt, pptx file formats are supported.'
                    allowedFileExtensions=".txt,.doc,.docx,.pdf,.xls,.xlsx,.ppt,.pptx"
                    fileType="others"
                    MAX_FILE_COUNT={20}
                    MAX_FILE_SIZE_MB={1}
                    registerProps={register("details.attachments")}
                />
            </div>
            <div>
                <div>
                    <div className='text-[20px] leading-[25px] text-black font-medium'>Video</div>
                    <LineSeparator />
                </div>
                <Input registerProps={register("details.video_url")} keyName='video_url' label='Enter URL for a YouTube or Vimeo Video' labelClassName='font-normal' />
            </div>
        </div>
    )
}

export default BillboardInfo
