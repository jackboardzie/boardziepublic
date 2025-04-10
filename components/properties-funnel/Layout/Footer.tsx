import React from 'react'
import Link from 'next/link'
import { useRouter } from "next/router";
import PrimaryButton from '@/components/Buttons/PrimaryButton';
import { LuLoaderCircle } from 'react-icons/lu';

const Footer = ({ isLoading }: { isLoading: boolean }) => {
  const router = useRouter()
  return (
    <footer className='w-full h-[120px] bg-[#f5f5f5] fixed bottom-0 flex items-center justify-center gap-[10px] border border-gray-900/10'>
      <PrimaryButton conditions={isLoading} type='submit' title={isLoading ? <LuLoaderCircle className='text-[14px] animate-spin' /> : 'Next'} />
      <div onClick={() => router.back()} className=' px-[10px] w-max h-[45px] !text-blue-800 flex items-center justify-center !no-underline font-bold text-[18px] leading-[26px] hover:!underline cursor-pointer'>
        Back
      </div>
    </footer>
  )
}

export default Footer
