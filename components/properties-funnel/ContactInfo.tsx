import React from 'react'
import LineSeparator from '../common/LineSeparator'

const data = {
  title: 'Contact Information'
}

const ContactInfo = () => {
  return (
    <div className=''>
      <div>
        <div className='text-[20px] leading-[25px] text-black font-medium'>{data?.title}</div>
        <LineSeparator />
      </div>
      <div className=''>

      </div>
    </div>
  )
}

export default ContactInfo
