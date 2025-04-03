import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Billboard } from "../types/Billboard";

const fetchBillboards = async (neLat?: number, neLng?: number, swLat?: number, swLng?: number, searchName?: string, page?: number, limit?: number) => {
    console.log("Fetching billboards within bounds:", { neLat, neLng, swLat, swLng });
    const response = await axios.get(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/billboards`, {
        params: { neLat, neLng, swLat, swLng, searchName, page, limit },
    });
    return response.data;
};

const useBillboards = () => {
    const queryClient = useQueryClient();
    const [searchName, setSearchName] = useState<string>("");
    const [neLat, setNeLat] = useState<number | null>(33.748);
    const [neLng, setNeLng] = useState<number | null>(-111.836);
    const [swLat, setSwLat] = useState<number | null>(33.148);
    const [swLng, setSwLng] = useState<number | null>(-112.574);
    const [page, setPage] = useState<number>(1);
    const [limit, setLimit] = useState<number>(10);

    const { data, isLoading, isFetching } = useQuery({
        queryKey: ["billboards", neLat, neLng, swLat, swLng, searchName, page, limit], 
        queryFn: () => fetchBillboards(neLat || undefined, neLng || undefined, swLat || undefined, swLng || undefined, searchName, page, limit),
        placeholderData: (previousData) => previousData,
        enabled: neLat !== null && neLng !== null && swLat !== null && swLng !== null, // Fetch only if bounds are available
    });

    // Function to update bounds dynamically from the map
    const updateBounds = (newNeLat: number, newNeLng: number, newSwLat: number, newSwLng: number) => {
        setNeLat(newNeLat);
        setNeLng(newNeLng);
        setSwLat(newSwLat);
        setSwLng(newSwLng);
    };

    return {
        billboards: data?.data || [],
        totalPages: data?.totalPages || 0,
        page,
        isLoading,
        searchLoading: isFetching,
        setSearchName,
        setPage,
        setLimit,
        updateBounds, // Use this in frontend when map moves
    };
};

export default useBillboards;


// import { useState } from "react";
// import { useQuery, useQueryClient } from "@tanstack/react-query";
// import axios from "axios";
// import { Billboard } from "../types/Billboard";
// import { getRadiusFromZoom } from "../utils/index";

// const fetchBillboards = async (lat?: number, lng?: number, radius?: number, searchName?: string, page?: number, limit?: number) => {
//     console.log("in the fetch Billboards")
//     const response = await axios.get(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/billboards`, {
//         params: { lat, lng, radius, searchName, page, limit },
//     });
//     return response.data;
// };

// const useBillboards = () => {
//     const queryClient = useQueryClient();
//     const [searchName, setSearchName] = useState<string>("");
//     const [lat, setLat] = useState<number | null>(33.4484);
//     const [lng, setLng] = useState<number | null>(-112.074);
//     const [radius, setRadius] = useState<number>(getRadiusFromZoom(12)); // Default radius 10km
//     const [page, setPage] = useState<number>(1);
//     const [limit, setLimit] = useState<number>(10);

//     const { data, isLoading, isFetching } = useQuery({
//         queryKey: ["billboards", lat, lng, radius, searchName, page, limit], 
//         queryFn: () => fetchBillboards(lat || undefined, lng || undefined, radius, searchName, page, limit),
//         keepPreviousData: true,
//         enabled: lat !== null && lng !== null, // Fetch only if coordinates are available
//     });

//     // Function to manually refresh data
//     const fetchData = () => {
//         queryClient.invalidateQueries(["billboards"]);
//     };

//     return {
//         billboards: data?.data || [],
//         totalPages: data?.totalPages || 0,
//         page,
//         isLoading,
//         searchLoading: isFetching,
//         setSearchName,
//         setLat,
//         setLng,
//         setRadius,
//         setPage,
//         setLimit,
//         fetchData,
//     };
// };

// export default useBillboards;
