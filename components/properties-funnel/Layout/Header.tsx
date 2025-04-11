import React from 'react'
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from "next/router";

import { useAuth } from "../../context/AuthContext";
import { useMainContext } from "../../context/MainContext";
import ProfileDropdown from "../../header/header-6/ProfileDropdown";

const Header = () => {
    const router = useRouter();
    const { user } = useAuth();
    const { useModal } = useMainContext();
    return (
        <header className='w-full h-[100px] bg-[#f5f5f5] relative'>
            <nav className='h-full w-[90vw] max-w-[1500px] mx-auto flex items-center justify-between'>
                <div className='w-full h-full flex items-center'>
                    {router.pathname !== '/' && <Link
                        href="/"
                        className="flex items-center justify-center max-w-[200px] relative shrink-0 max-sm:max-w-[150px]"
                    >
                        <Image
                            src="/img/general/logo.png"
                            className="w-full h-full"
                            alt="Boardzie Logo"
                            width={158}
                            height={48}
                        />
                    </Link>}
                </div>
                <div className='w-full h-full flex justify-end items-center'>
                    {!user && (
                        <div className="">
                            <button
                                onClick={() => {
                                    useModal("login", {});
                                }}
                                className="px-2 w-auto bg-blue-800 hover:!bg-blue-600 transition-all duration-200 text-white font-bold h-10 rounded-lg"
                            >
                                Log In
                            </button>
                        </div>)}
                    {user && (
                        <div className="block">
                            <div className="col-auto">
                                <div className="d-flex items-center">
                                    <div className='text-[18px] font-medium uppercase max-miniMobile:hidden'> Hi, {(user?.name)?.split(' ')[0]}</div>
                                    <div className="pl-15 max-sm:!pl-[8px]">
                                        <ProfileDropdown />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </nav>
        </header>
    )
}

export default Header
