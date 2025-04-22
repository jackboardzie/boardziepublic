import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useState } from 'react';

const fetchNearbyBillboards = async (placeId?: string, lat?: number, lng?: number, limit?: number, page?: number, removeBoundaries?: boolean) => {
    const { data } = await axios.get(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/billboards/nearby`, {
        params: {
            placeId: placeId || undefined,
            lat: lat || undefined,
            lng: lng || undefined,
            page,
            limit,
            removeBoundaries
        }
    });
    return data
};

const useNearbyBillboards = (placeId?: string, lat?: number, lng?: number, limit?: number, page?: number) => {
    const [removeBoundaries, setRemoveBoundaries] = useState(false);
    const { data, isLoading, error, refetch, isFetching } = useQuery({
        queryKey: ['nearbyBillboards', placeId, lat, lng, limit, page, removeBoundaries],
        queryFn: () => fetchNearbyBillboards(placeId, lat, lng, limit, page, removeBoundaries),
        staleTime: 5 * 60 * 1000,
        retry: 2
    })

    return {
        billboards: data?.data || [],
        totalCount: data?.totalCount || 0,
        totalPages: data?.totalPages || 1,
        currentPage: data?.currentPage || 1,
        isLoading,
        isFetching,
        error,
        refetch,
        removeBoundaries,
        setRemoveBoundaries
    }
};

export default useNearbyBillboards;