import ApiService from "@/lib/Service";
import { BillboardExtendTypes } from "@/types/Billboard";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";

interface Response {
    success: boolean;
    message?: string;
    error?: string;
    data?: BillboardExtendTypes[]
}

const fetchUserBillboards = async (billingStatus?: string, listingType?: string) => {
    try {
        const response = await ApiService.post<Response>(
            `/api/billboards/getUserListings`, {
            billingStatus,
            listingType
        }
        );
        // If success is false, throw an error with the message
        if (!response?.success) {
            if (response.error) {
                toast.error(response.error); // Show the error toast message
            }
            throw new Error(response.message || 'Failed to fetch billboards');
        }
        return response?.data as BillboardExtendTypes[];
    } catch (error) {
        throw new Error(error?.message || 'Error fetching data');
    }
};

export const useUserBillboards = (billingStatus?: string, listingType?: string) => {
    return useQuery({
        queryKey: ['userBillboards', billingStatus, listingType], // Query key with optional query params
        queryFn: () => fetchUserBillboards(billingStatus, listingType), // Query function
        enabled: !!billingStatus || !!listingType,
    });
};
