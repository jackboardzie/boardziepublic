'use client'
import React, { useEffect, useState } from 'react'
import { FormProvider, useForm } from "react-hook-form";
import toast from 'react-hot-toast';
import { useRouter } from 'next/router';
import ApiService from '@/lib/Service';
import { yupResolver } from '@hookform/resolvers/yup';
import { FormDataTypes } from '@/components/common/BillboardListingFormSection/types';
import { validationSchema } from '@/components/common/BillboardListingFormSection/ValidationSchema/ValidationSchema';
import BillboardListingFormSection from '@/components/common/BillboardListingFormSection/BillboardListingFormSection';
import PrimaryButton from '../Buttons/PrimaryButton';
import { LuLoaderCircle } from 'react-icons/lu';

const EditBillboardInfo = ({ data }: { data: any }) => {
    console.log(data?._id)
    let billboardId = data?._id
    const router = useRouter();
    const { sale_type } = router.query;
    const [isLoading, setIsLoading] = useState(false)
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

    // Map incoming data to the expected structure in FormDataTypes
    const defaultFormValues: any = {
        // If contact_info is provided (adjust if needed)
        contact_info: data.contact_info ? data.contact_info : undefined,
        listing_location: data?.location
            ? {
                type: data?.location?.type || "Point",
                coordinates: data?.location?.coordinates ?? [0, 0],
                country: data?.location?.country ?? undefined,
                state: data?.location?.state ?? undefined,
                city: data?.location?.city ?? undefined,
                address: data?.location?.address ?? undefined,
                latitude: data?.location?.latitude ?? undefined,
                longitude: data?.location?.longitude ?? undefined,
            } : undefined,
        property: {
            price: data?.price ?? 0,
            distressed: data?.property?.distressed ? "yes" : "no",
            title: data?.title ?? undefined,
            description: data?.description ?? undefined,
            finance_options: data?.financeOptions || [],
        },
        details: {
            media_type: data?.mediaType || [],
            visibility_direction: data?.visibilityDirection ?? undefined,
            view: data?.view ?? undefined,
            size: data?.size || { width: data?.size?.width ?? undefined, height: data?.size?.height ?? undefined },
            daily_circulation: data?.dailyCirculation ?? undefined,
            images: data?.images || [],
            attachments: data?.attachments || [],
            illuminated: data?.property?.illuminated ? "yes" : "no",
            video_url: data?.video_url ?? undefined,
        },
        listingType: saleType || "rent",
    };
    // console.log("defaultFormValues: ", defaultFormValues)
    const methodsB = useForm<FormDataTypes>({
        resolver: yupResolver(validationSchema) as any,
        defaultValues: defaultFormValues,
        context: { listingType: saleType },
        shouldFocusError: true
    });
    const onSubmit = methodsB.handleSubmit(async (data) => {
        try {
            setIsLoading(true)
            const formData = await convertIntoFormData(data)
            let url = `/api/billboards/update-billboard/${billboardId}`
            let res = await ApiService.post(url,
                formData,
                { 'Content-Type': 'multipart/form-data' }
            );
            if (res.success == false) {
                toast.error("❌" + res?.message)
            } else {
                toast.success("Data updated successfully")
                // Reset the form fields to default values after success
                methodsB.reset({
                    listingType: saleType, // Reset to your default values if needed
                });
                router.push(`/dashboard/billboards/${billboardId}`)
            }
            setIsLoading(false)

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
        // Extract and append image Files only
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
        console.log(formData)
        // Optional: Append the contact_info if needed
        if (updatedData?.contact_info) {
            formData.append("contact_info", JSON.stringify(updatedData?.contact_info));
        }
        return formData
    }

    return (
        <FormProvider {...methodsB}>
            <form onSubmit={onSubmit}>
                {isValidSaleType && (
                    <>
                        <BillboardListingFormSection saleType={saleType} isLocationOptional={true} />
                        <PrimaryButton title={isLoading ? <LuLoaderCircle className='text-[14px] animate-spin' /> : "Update"} type='submit' conditions={isLoading} />
                    </>
                )}
            </form>
        </FormProvider>
    )
}

export default EditBillboardInfo
