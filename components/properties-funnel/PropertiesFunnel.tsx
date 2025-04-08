import React, { useState } from 'react'
import ContactInfo from './ContactInfo'
import Seo from "../../components/common/Seo";
import Header from './Layout/Header';
import Footer from './Layout/Footer';
import LineSeparator from '../common/LineSeparator';
import { useAuth } from '../context/AuthContext';
const PropertiesFunnel = () => {
    const { user } = useAuth();
    const [step, setStep] = useState(1)
    return (
        <>
            <Seo pageTitle="List Your Billboard For Rent" />
            <Header />
            <section className='w-[90vw] max-w-[1500px] mx-auto my-[20px]'>
                <div className='flex flex-col gap-[3px] mb-[10px]'>
                    <h1 className='m-0 p-0 text-[30px] leading-[38px] text-black font-medium'>Step {step} of 2: Listing Information</h1>
                    <div className='text-[16px] leading-[22px] text-gray-600'>* Everything but the <span className='text-red-500 font-medium'>Required Fields *</span> can be completed later.</div>
                </div>
                <LineSeparator />
                <div>
                    <form action="">
                        {!user && <ContactInfo />}
                    </form>
                </div>

            </section>
            <Footer />
        </>
    )
}

export default PropertiesFunnel
