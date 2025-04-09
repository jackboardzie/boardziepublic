import React from 'react'
import LineSeparator from '../common/LineSeparator'
import LocationInputForm from './LocationInputForm'

const data = {
    title: 'Location'
  }
const ListingLocation = () => {
  return (
    <div className=''>
      <div>
        <div className='text-[20px] leading-[25px] text-black font-medium'>{data?.title}</div>
        <LineSeparator />
      </div>
      <LocationInputForm />
    </div>
  )
}

export default ListingLocation
