import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useState } from 'react';

const fetchNearbyBillboards = async (params) => {
    const { data } = await axios.get(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/billboards/nearby`,
        { params }
    );
    return data
};

const defaultNeLat = 33.748;
const defaultNeLng = -111.836;
const defaultSwLat = 33.148;
const defaultSwLng = -112.574;

const useNearbyBillboards = (mediaType: string, placeId?: string, lat?: number, lng?: number, limit?: number, page?: number) => {
    const [neLat, setNeLat] = useState<number | null>(null);
    const [neLng, setNeLng] = useState<number | null>(null);
    const [swLat, setSwLat] = useState<number | null>(null);
    const [swLng, setSwLng] = useState<number | null>(null);

    const [removeBoundaries, setRemoveBoundaries] = useState(false);
    const { data, isLoading, error, refetch, isFetching } = useQuery({
        queryKey: [
            'nearbyBillboards',
            mediaType,
            placeId, lat, lng,
            removeBoundaries, neLat, neLng, swLat, swLng,
            limit, page
        ],
        queryFn: () => fetchNearbyBillboards({
            mediaType,
            placeId,
            lat,
            lng,
            limit,
            page,
            removeBoundaries,
            neLat: removeBoundaries ? neLat : undefined,
            neLng: removeBoundaries ? neLng : undefined,
            swLat: removeBoundaries ? swLat : undefined,
            swLng: removeBoundaries ? swLng : undefined,
        }),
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

        // controls:
        removeBoundaries,
        setRemoveBoundaries,

        // ─── new: view‑bounds setter ─────────────────
        setNeLat,
        setNeLng,
        setSwLat,
        setSwLng,
    }
};

export default useNearbyBillboards;