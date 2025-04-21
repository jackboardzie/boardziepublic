"use client"
import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useAuth } from "@/components/context/AuthContext";
import ApiService from "@/lib/Service"
import { useUserLocationBounds } from "@/hooks/useUserLocationBounds";

export interface NearestBillboard {
    id: string;
    hoverText: string;
    city: string;
    link: string;
    img: string;
}

export interface UseNearestBillboardsOptions {
    /** search term to filter by name */
    searchName?: string;
    /** pagination: page number */
    page?: number;
    /** pagination: items per page */
    limit?: number;
}

export interface UseNearestBillboardsResult {
    billboards: NearestBillboard[];
    loading: boolean;
    error: Error | null;
    /** manually trigger a refetch */
    refetch: () => void;
}

export default function useNearestBillboards({
    searchName,
    page,
    limit
}: UseNearestBillboardsOptions = {}): UseNearestBillboardsResult {
    const { bounds, error: boundsError } = useUserLocationBounds(5000);
    const { user } = useAuth();

    const [billboards, setBillboards] = useState<NearestBillboard[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<Error | null>(null);

    const fetchBillboards = useCallback(
        async (
            neLat?: number,
            neLng?: number,
            swLat?: number,
            swLng?: number
        ) => {
            const params = {
                ...(neLat && { neLat }),
                ...(neLng && { neLng }),
                ...(swLat && { swLat }),
                ...(swLng && { swLng }),
                ...(searchName && { searchName }),
                ...(page && { page }),
                ...(limit && { limit }),
            };

            try {
                setLoading(true);
                setError(null);
                const response = user
                    ? await ApiService.get('/api/billboards', params)
                    : await axios.get(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/billboards`, {
                        params,
                    });

                const { data, userBillboards, success } = user ? response : response.data;
                let returnResposne = []
                if (success) {
                    let new_data = data || []
                    let new_user_data = userBillboards || []
                    returnResposne = [...new_data, ...new_user_data]
                    return returnResposne
                } else {
                    return returnResposne
                }

            } catch (err: any) {
                setError(err);
                return [];
            } finally {
                setLoading(false);
            }
        },
        [user, searchName, page, limit]
    );

    const load = useCallback(async () => {
        let neLat = bounds?.neLat
        let neLng = bounds?.neLng
        let swLat = bounds?.swLat
        let swLng = bounds?.swLng
        let raw = await fetchBillboards(neLat, neLng, swLat, swLng);
        Array.isArray(raw) ? raw : []
        const formatted: NearestBillboard[] = raw.map((d: any) => {
            const [lng, lat] = d?.location?.coordinates || [0, 0];
            const cityParts = [
                d?.location?.city,
                d?.location?.state,
                d?.location?.country,
            ]
                .filter(Boolean)
                .join(", ");

            const link = `/search?location=${lat},${lng}&zoom=12`;
            const img =
                d?.images?.[0]?.url ||
                `https://maps.googleapis.com/maps/api/streetview?size=500x500&location=${lat},${lng}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`;

            return {
                id: d._id,
                hoverText: "",
                city: cityParts,
                link,
                img,
            };
        });

        // console.log("formatted: ", formatted)
        setBillboards(formatted);
    }, [bounds, fetchBillboards]);

    // Re-fetch whenever bounds (or filters) change
    useEffect(() => {
        if (boundsError) {
            setError(new Error("Could not get user location bounds"));
            return;
        }
        load();
    }, [bounds, boundsError, load]);

    return {
        billboards,
        loading,
        error,
        refetch: load,
    };
}
