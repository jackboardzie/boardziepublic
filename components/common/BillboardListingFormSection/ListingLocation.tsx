'use client'
import React from 'react'
import LineSeparator from '../../common/LineSeparator'
import LocationInputForm from './LocationInputForm'
import { useFormContext } from 'react-hook-form'
import { FormDataTypes } from './types'

const data = {
  title: 'Location'
}
const ListingLocation = ({ isLocationOptional }: { isLocationOptional?: boolean }) => {
  const { setValue, watch, formState: { errors } } = useFormContext<FormDataTypes>();

  return (
    <div className=''>
      <div>
        <div className='text-[20px] leading-[25px] text-black font-medium'>{data?.title}</div>
        <LineSeparator />
      </div>
      <LocationInputForm
        initialLocation={watch("listing_location") ?? undefined}
        error={errors?.listing_location?.message}
        isOptional={isLocationOptional}
        onLocationSelected={(location) => {
          setValue("listing_location", location);
        }}
      />
    </div>
  )
}

export default ListingLocation
