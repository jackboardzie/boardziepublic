'use client'
import React from 'react'
import LineSeparator from '../../common/LineSeparator'
import Input from './common/Input'
import PriceInput from './common/PriceInput'
import CustomRadio from './common/CustomRadio'
import TextArea from './common/TextArea'
import MultipleOptionsCheckbox from './common/MultipleOptionsCheckbox'
import { FinanceOptionEnum, FormDataTypes } from './types'
import { useFormContext } from 'react-hook-form'

const data = {
    title: 'Overview'
}

let options: {
    label: string;
    value: FinanceOptionEnum
}[] = [
        { label: "Cash", value: FinanceOptionEnum.CASH },
        { label: "New Loan", value: FinanceOptionEnum.NEW_LOAN },
        { label: "Seller Financing", value: FinanceOptionEnum.SELLER_FINANCING },
        { label: "Assumable Loan", value: FinanceOptionEnum.ASSUMABLE_LOAN },
    ]

const Overview = ({ sale_type }: {
    sale_type: 'rent' | 'sale'
}) => {
    const { register,getValues, formState: { errors } } = useFormContext<FormDataTypes>();
    return (
        <div className=''>
            <div>
                <div className='text-[20px] leading-[25px] text-black font-medium'>{data?.title}</div>
                <LineSeparator />
            </div>
            <div className='grid grid-cols-2 gap-x-[30px] gap-y-[15px] max-sm:grid-cols-1'>
                <PriceInput
                    registerProps={register("property.price")}
                    error={errors?.property?.price?.message}
                    keyName={'price'} label={sale_type == "rent" ? 'Monthly Rent' : 'Price'} required note={`Enter 0 to display "Call for Price"`} />
                <Input
                    registerProps={register("property.title")}
                    error={errors?.property?.title?.message}
                    keyName='title' label='Name or Title' required />
                <div className='col-span-2 max-sm:col-span-1'>
                    <TextArea
                        registerProps={register("property.description")}
                        error={errors?.property?.description?.message}
                        keyName='description' label='Description' required />
                </div>

                {sale_type == "sale" && <>
                    <MultipleOptionsCheckbox
                        label="Finance Options"
                        keyName="finance_options"
                        options={options}
                    />
                    <CustomRadio
                        registerProps={register("property.distressed")}
                        defaultValue={getValues("property.distressed")}
                        error={errors?.property?.distressed?.message}
                        label='Distressed' keyName='distressed' tooltipNote={`This property is in default, REO or is in a foreclosure`} />
                </>}
            </div>
        </div>
    )
}

export default Overview
