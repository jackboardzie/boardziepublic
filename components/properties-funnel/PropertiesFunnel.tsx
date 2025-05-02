'use client'
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router';
import Seo from "../../components/common/Seo";
import Header from './Layout/Header';
import Footer from './Layout/Footer';
import LineSeparator from '../common/LineSeparator';
import { useAuth } from '../context/AuthContext';
import { useForm, FormProvider } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import ApiService from '@/lib/Service';
import { toast } from "react-hot-toast";
import axios from 'axios';
import { useHooks } from '../context/HookContext';
import { FormDataTypes } from '@/components/common/BillboardListingFormSection/types';
import { validationSchema } from '@/components/common/BillboardListingFormSection/ValidationSchema/ValidationSchema';
import BillboardListingFormSection from '@/components/common/BillboardListingFormSection/BillboardListingFormSection';

const PropertiesFunnel = () => {
    const { user } = useAuth();
    const [step, setStep] = useState(1)
    const router = useRouter();
    // const { plans } = useHooks();
    const { sale_type } = router.query;
    // let planId = Array.isArray(plan_id) ? plan_id[0] : plan_id
    const [isLoading, setIsLoading] = useState(false)
    const [priceId, setPriceId] = useState("")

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
    console.log("SaleType: ", saleType)
    const methodsA = useForm<FormDataTypes>({
        resolver: yupResolver(validationSchema) as any,
        defaultValues: {
            listingType: saleType,
        },
        context: { listingType: saleType },
        shouldFocusError: true
    });
    const onSubmit = methodsA.handleSubmit(async (data) => {
        try {
            setIsLoading(true)
            if (!user) {
                toast.error("Please login to continue!")
                return null
            }
            const formData = await convertIntoFormData(data)
            let url = '/api/billboards/listing-billboard'
            // console.log(formData)
            let res = await ApiService.post(url,
                formData,
                { 'Content-Type': 'multipart/form-data' }
            );
            if (res.success == false) {
                setIsLoading(false)
                toast.error("❌" + res?.message)
                return null
            }
            else {
                // console.log("Data: ", res?.data)             
                let assetId = res?.data?._id
                if (assetId){
                    setIsLoading(false)
                    methodsA.reset({
                        listingType: saleType,
                    });
                    router.push(`/dashboard/billboards/${assetId}?success=true`)
                }
                // let response = await axios.post(`/api/stripe/checkout`, {
                //     priceId, planId, assetId, user
                // });
                // // console.log("Response: ", response)
                // const { url } = await response?.data;
                // console.log("response: ", response)
                // if (url) {
                //     window.location.href = url;
                //     setIsLoading(false)
                //     methodsA.reset({
                //         listingType: saleType,
                //     });
                // } else {
                //     setIsLoading(false)
                //     alert('Error creating checkout session');
                // }
            }

        } catch (error) {
            setIsLoading(false)
            toast.error("❌" + error?.message)
        }
    });

    const convertIntoFormData = async (data: FormDataTypes) => {
        const updatedData = {
            ...data,
            details: {
                ...data?.details,
                illuminated: data?.details?.illuminated === 'yes',  // Converts 'yes' to true and 'no' to false
            },
            listingType: saleType,
            property: {
                ...data?.property,
                distressed: data?.property?.distressed === 'yes',
                // finance_options: data?.property?.finance_options
            },
        };
        // ✅ Remove finance_options if listingType is 'rent'
        if (saleType === 'rent') {
            delete updatedData.property.finance_options;
        }
        const formData = new FormData();
        formData.append("listingType", updatedData?.listingType)

        if (updatedData?.details?.images) {
            updatedData?.details?.images?.forEach((file) => {
                formData.append("images", file?.url);  // Append actual files
            });
        }

        if (data.details.attachments) {
            data.details.attachments.forEach((file) => {
                formData.append("attachments", file?.url);  // Append actual files
            });
        }
        if (data.details.video_url) {
            data.details.video_url.forEach((file) => {
                formData.append("videos", file?.url);  // Append actual files
            });
        }

        // Serialize the details, property, and location objects as JSON strings
        formData.append("details", JSON.stringify(updatedData?.details));
        formData.append("property", JSON.stringify(updatedData?.property));
        formData.append("listing_location", JSON.stringify(updatedData?.listing_location));

        // Optional: Append the contact_info if needed
        if (updatedData?.contact_info) {
            formData.append("contact_info", JSON.stringify(updatedData?.contact_info));
        }
        return formData
    }

    // useEffect(() => {
    //     if (plans?.length > 0) {
    //         let getPlanPrice = plans?.find((id) => id._id == planId)?.priceId
    //         setPriceId(getPlanPrice)
    //     }
    // }, [plans])

    return (
        <>
            <Seo pageTitle="List Your Billboard For Rent" />
            <FormProvider {...methodsA}>
                <form onSubmit={onSubmit}>
                    <Header />
                    <section className='w-[90vw] max-w-[1500px] mx-auto my-[20px] mb-[130px]'>
                        {isValidSaleType && (
                            <>
                                {/* {JSON.stringify(methodsA.formState.errors)} */}
                                <div className='flex flex-col gap-[3px] mb-[10px]'>
                                    <h1 className='m-0 p-0 text-[30px] leading-[38px] text-black font-medium max-sm:text-[24px] max-sm:leading-[30px]'>Step {step} of 2: Listing Information</h1>
                                    <div className='text-[16px] leading-[22px] text-gray-600'>* Everything but the <span className='text-red-500 font-medium'>Required Fields *</span> can be completed later.</div>
                                </div>
                                <LineSeparator />
                                <BillboardListingFormSection saleType={saleType} />
                            </>)
                        }
                    </section>
                    <Footer isLoading={isLoading} />
                </form>
            </FormProvider>
        </>
    )
}

export default PropertiesFunnel
