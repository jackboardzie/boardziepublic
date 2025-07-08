import { useMemo } from "react";
import axios from "axios";
import { useAuth } from "@/components/context/AuthContext";
import ApiService from "@/lib/Service";
import { useUserLocationBounds } from "@/hooks/useUserLocationBounds";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getPlaceIdByAutocomplete } from "@/utils";

export interface NearestBillboard {
    id: string;
    hoverText: string;
    city: string;
    link: string;
    img: string;
    // plus any other fields from your API...
}

export interface UseNearestBillboardsOptions {
    searchName?: string;
    page?: number;
    limit?: number;
    lat?: number;
    lng?: number;
}

export interface UseNearestBillboardsResult {
    billboards: any[];
    isBillboardsDataLoading: boolean;
    error: Error | null;
    refetch: () => void;
}

function getBoundsFromLatLng(lat: number, lng: number, radiusMeters = 12000) {
    const earthRadius = 6378137;
    const latDelta = (radiusMeters / earthRadius) * (180 / Math.PI);
    const lngDelta = (radiusMeters / (earthRadius * Math.cos((Math.PI * lat) / 180))) * (180 / Math.PI);

    return {
        neLat: lat + latDelta,
        neLng: lng + lngDelta,
        swLat: lat - latDelta,
        swLng: lng - lngDelta,
    };
}

export default function useNearestBillboards({
    searchName,
    page,
    limit = 20,
    lat,
    lng
}: UseNearestBillboardsOptions = {}): UseNearestBillboardsResult {
    const { bounds, error: boundsError } = useUserLocationBounds(5000);
    const { user } = useAuth();
    const bounds_using = (lat&&lng)?useMemo(() => getBoundsFromLatLng(lat, lng), [lat, lng]):bounds;
    // build query params object
    const params = useMemo(() => ({
        ...(bounds_using?.neLat && { neLat: bounds_using.neLat }),
        ...(bounds_using?.neLng && { neLng: bounds_using.neLng }),
        ...(bounds_using?.swLat && { swLat: bounds_using.swLat }),
        ...(bounds_using?.swLng && { swLng: bounds_using.swLng }),
        ...(searchName && { searchName }),
        ...(page && { page }),
        ...(limit && { limit }),
    }), [bounds_using, searchName?.length, page, limit]);

    const {
        data: rawData = [],
        isLoading,
        error,
        refetch,
    } = useQuery({
        queryKey: ["nearestBillboards", params],
        queryFn: async () => {
            const resp = user
                ? await ApiService.get("/api/billboards", params)
                : await axios
                    .get(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/billboards`, { params })
                    .then(r => r.data);
            const { data = [], userBillboards = [], success } = user ? resp : resp;
            if (!success) return [];
            const raw = [...data, ...userBillboards];
            const detailed = await Promise.all(
                raw.map(async (d: any) => {
                    const [lng, lat] = d.location.coordinates;
                    const city = [d.location.city, d.location.state, d.location.country]
                        .filter(Boolean)
                        .join(", ");
                    const placeId = await getPlaceIdByAutocomplete(d?.location?.address)
                    // const link = `/search?location=${lat},${lng}&placeId=${placeId}&zoom=12`;
                    const link = `/search?billboardId=${d._id}`;
                    const img =
                        d.images?.[0]?.url ||
                        `https://maps.googleapis.com/maps/api/streetview?size=500x500&location=${lat},${lng}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`;

                    return {
                        id: d._id,
                        hoverText: "",
                        city,
                        link,
                        img,
                        ...d,
                    };
                })
            );
            return detailed;
        },
        placeholderData: keepPreviousData,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        staleTime: 1000 * 60 * 5,
        gcTime: 1000 * 60 * 5,
        retry: 2
    });

    return {
        billboards: rawData,
        isBillboardsDataLoading: isLoading,
        error,
        refetch,
    };
}
