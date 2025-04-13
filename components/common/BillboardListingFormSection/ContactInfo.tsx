'use client'
import React from 'react'
import LineSeparator from '../../common/LineSeparator'
import Input from './common/Input'
import { useFormContext } from 'react-hook-form';
import { FormDataTypes } from './types';

const data = {
  title: 'Contact Information'
}

const ContactInfo = () => {
  const { register, formState: { errors } } = useFormContext<FormDataTypes>();
  return (
    <div className=''>
      <div>
        <div className='text-[20px] leading-[25px] text-black font-medium'>{data?.title}</div>
        <LineSeparator />
      </div>
      <div className='grid grid-cols-2 gap-x-[30px] gap-y-[15px] max-sm:grid-cols-1'>
        <Input
          registerProps={register("contact_info.user_first_name")}
          error={errors?.contact_info?.user_first_name?.message}
          keyName='user_first_name'
          label='First Name'
          required
        />
        <Input
          registerProps={register("contact_info.user_last_name")}
          error={errors?.contact_info?.user_last_name?.message}
          keyName='user_last_name' label='Last Name' required />
        <Input
          registerProps={register("contact_info.user_email")}
          error={errors?.contact_info?.user_email?.message}
          keyName='user_email' label='Email' required inputType='email' />
        <Input
          registerProps={register("contact_info.user_password")}
          error={errors?.contact_info?.user_password?.message}
          keyName='user_password' label='Password' required inputType='password' note='Min. 5 characters with at least 1 lowercase, 1 CAP and 1 number' isPasswordField />
        <Input
          registerProps={register("contact_info.user_phone")}
          error={errors?.contact_info?.user_phone?.message}
          keyName='user_phone' label='Phone' required inputType='tel' />
        <Input
          registerProps={register("contact_info.user_company")}
          error={errors?.contact_info?.user_company?.message}
          keyName='user_company' label='Company' />
        <Input
          registerProps={register("contact_info.user_website_url")}
          error={errors?.contact_info?.user_website_url?.message}
          keyName='user_website_url' label='Website URL' inputType='url' />
      </div>
    </div>
  )
}

export default ContactInfo
