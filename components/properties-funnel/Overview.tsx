'use client'
import React from 'react'
import LineSeparator from '../common/LineSeparator'
import Input from './common/Input'
import PriceInput from './common/PriceInput'
import CustomRadio from './common/CustomRadio'
import TextArea from './common/TextArea'
import MultipleOptionsCheckbox from './common/MultipleOptionsCheckbox'
import { FormDataTypes } from './types'
import { useFormContext } from 'react-hook-form'

const data = {
    title: 'Overview'
}

let options = [
    { label: "Cash", value: "Cash" },
    { label: "New Loan", value: "New Loan" },
    { label: "Seller Financing", value: "Seller Financing" },
    { label: "Assumable Loan", value: "Assumable Loan" },
]

const Overview = ({ sale_type }: {
    sale_type: 'rent' | 'sale'
}) => {
    const { register } = useFormContext<FormDataTypes>();
    return (
        <div className=''>
            <div>
                <div className='text-[20px] leading-[25px] text-black font-medium'>{data?.title}</div>
                <LineSeparator />
            </div>
            <div className='grid grid-cols-2 gap-x-[30px] gap-y-[15px]'>
                <PriceInput registerProps={register("property.price")} keyName={'price'} label={sale_type == "rent" ? 'Monthly Rent' : 'Price'} required note={`Enter 0 to display "Call for Price"`} />
                <Input registerProps={register("property.title")} keyName='title' label='Name or Title' required />
                <div className='col-span-2'>
                    <TextArea registerProps={register("property.description")} keyName='description' label='Description' required />
                </div>

                {sale_type == "sale" && <>
                    <MultipleOptionsCheckbox
                        label="Finance Options"
                        keyName="finance_options"
                        options={options}
                        registerProps={register("property.finance_options")}
                    />
                    <CustomRadio registerProps={register("property.distressed")} label='Distressed' keyName='distressed' tooltipNote={`This property is in default, REO or is in a foreclosure`} />
                </>}
            </div>
        </div>
    )
}

export default Overview
