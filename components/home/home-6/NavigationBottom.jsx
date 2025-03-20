import React from 'react';
import Link from 'next/link';
import { LuHome } from 'react-icons/lu'
import { GoSearch } from 'react-icons/go'
import { CgMenu } from 'react-icons/cg'
import { AiOutlineUser } from 'react-icons/ai'
import { RiContactsBook2Fill } from 'react-icons/ri'

const NavigationBottom = () => {
    return (
        <div className='fixed z-10 md:hidden bg-blue-800 w-screen  bottom-0'>
            <div className='flex my-2 w-full justify-evenly'>
                <a href={'/'} className="dispo flex-col text-white hover:font-bold cursor-pointer">
                    <LuHome size={25} color='white' />
                    <div className='text-sm'>Home</div>
                </a>
               
                <a href='/search' className="dispo flex-col text-white hover:font-bold cursor-pointer">
                    <GoSearch size={25} color='white' />
                    <div className='text-sm'>Search</div>
                </a>
               
                <a href='/contact' className="dispo flex-col text-white hover:font-bold cursor-pointer">
                    <RiContactsBook2Fill size={25} color='white' />
                    <div className='text-sm'>Contact</div>
                </a>
               
                <Link href='https://customer.cartrawler.com/' className="dispo flex-col text-white hover:font-bold cursor-pointer">
                    <AiOutlineUser size={25} color='white' />
                    <div className='text-sm'>Booking</div>
                </Link>
               
            </div>
            {/* <div className=""><GoSearch size={30} color='white' /></div>
            <div className=""><CgMenu size={30} color='white' /></div>
            <div className=""><AiOutlineUser size={30} color='white' /></div> */}
        {/* </div> */}
        </div >
    );
}

export default NavigationBottom;
