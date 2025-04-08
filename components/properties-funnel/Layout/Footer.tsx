import React from 'react'
import Link from 'next/link'
import { useRouter } from "next/router";

const Footer = () => {
  const router = useRouter()
  return (
    <footer className='w-full h-[120px] bg-[#f5f5f5] fixed bottom-0 flex items-center justify-center gap-[10px] border border-gray-900/10'>
      <Link href={''} className='w-[140px] h-[45px] bg-blue-800 hover:!bg-blue-600 transition-all duration-200 rounded-[5px] flex items-center justify-center !text-white !no-underline font-bold text-[18px] leading-[26px]'>
        Next
      </Link>
      <div onClick={() => router.back()} className=' px-[10px] w-max h-[45px] !text-blue-800 flex items-center justify-center !no-underline font-bold text-[18px] leading-[26px] hover:!underline cursor-pointer'>
        Back
      </div>
    </footer>
  )
}

export default Footer
