'use client'
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router';

import ContactInfo from './ContactInfo'
import Seo from "../../components/common/Seo";
import Header from './Layout/Header';
import Footer from './Layout/Footer';
import LineSeparator from '../common/LineSeparator';
import { useAuth } from '../context/AuthContext';
import ListingLocation from './ListingLocation';
import Overview from './Overview';
import BillboardInfo from './BillboardInfo';
import { useForm, FormProvider } from "react-hook-form";
import { FormDataTypes } from './types';


const PropertiesFunnel = () => {
    const { user } = useAuth();
    const [step, setStep] = useState(1)
    const router = useRouter();
    const methods = useForm<FormDataTypes>();
    const { sale_type } = router.query;

    // Type guard to check if sale_type is 'rent' or 'sale'
    let saleType: 'rent' | 'sale' | undefined;

    if (Array.isArray(sale_type)) {
        saleType = sale_type[0] as 'rent' | 'sale' | undefined;
    } else {
        saleType = sale_type as 'rent' | 'sale' | undefined
    }

    // Update the query param if sale_type is not in the URL
    useEffect(() => {
        if (!sale_type) {
            router.push({
                pathname: router.pathname,
                query: { ...router.query, sale_type: 'rent' },
            }, undefined, { shallow: true });
        }
    }, [sale_type, router]);

    // Check if saleType is a valid 'rent' or 'sale'
    const isValidSaleType = saleType === 'rent' || saleType === 'sale';

    const onSubmit = methods.handleSubmit((data) => {
        const updatedData = {
            ...data,
            details: {
                ...data?.details,
                illuminated: data?.details?.illuminated === 'yes',  // Converts 'yes' to true and 'no' to false
            },
            property: {
                ...data?.property,
                distressed: data?.property?.distressed === 'yes',
                finance_options: data?.property?.finance_options
            },
        };
        console.log('Form data:', updatedData);
    });

    return (
        <>
            <Seo pageTitle="List Your Billboard For Rent" />
            <FormProvider {...methods}>
                <form onSubmit={onSubmit}>
                    <Header />
                    <section className='w-[90vw] max-w-[1500px] mx-auto my-[20px] mb-[130px]'>
                        {isValidSaleType ? (
                            <>
                                <div className='flex flex-col gap-[3px] mb-[10px]'>
                                    <h1 className='m-0 p-0 text-[30px] leading-[38px] text-black font-medium'>Step {step} of 2: Listing Information</h1>
                                    <div className='text-[16px] leading-[22px] text-gray-600'>* Everything but the <span className='text-red-500 font-medium'>Required Fields *</span> can be completed later.</div>
                                </div>
                                <LineSeparator />
                                <div className='flex flex-col gap-[40px]'>
                                    {!user && <ContactInfo />}
                                    <ListingLocation />
                                    <Overview sale_type={saleType} />
                                    <BillboardInfo />
                                </div>
                            </>) : (
                            <div className="text-center text-red-500 font-medium">
                                Please select one of these
                            </div>
                        )
                        }

                    </section>
                    <Footer />
                </form>
            </FormProvider>
        </>
    )
}

export default PropertiesFunnel
