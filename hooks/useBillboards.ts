import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Billboard } from "../types/Billboard";
import ApiService from "@/lib/Service";

const fetchBillboards = async (
  neLat?: number,
  neLng?: number,
  swLat?: number,
  swLng?: number,
  searchName?: string,
  page?: number,
  limit?: number
) => {
  console.log("Fetching billboards within bounds:", {
    neLat,
    neLng,
    swLat,
    swLng,
  });
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/api/billboards`,
    {
      params: { neLat, neLng, swLat, swLng, searchName, page, limit },
    }
  );
  return response.data;
};

const fetchBillboardById = async (id: string) => {
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/api/billboards/${id}`
  );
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
    queryKey: [
      "billboards",
      neLat,
      neLng,
      swLat,
      swLng,
      searchName,
      page,
      limit,
    ],
    queryFn: () =>
      fetchBillboards(
        neLat || undefined,
        neLng || undefined,
        swLat || undefined,
        swLng || undefined,
        searchName,
        page,
        limit
      ),
    placeholderData: (previousData) => previousData,
    enabled:
      neLat !== null && neLng !== null && swLat !== null && swLng !== null, // Fetch only if bounds are available
  });

  // Function to update bounds dynamically from the map
  const updateBounds = (
    newNeLat: number,
    newNeLng: number,
    newSwLat: number,
    newSwLng: number
  ) => {
    setNeLat(newNeLat);
    setNeLng(newNeLng);
    setSwLat(newSwLat);
    setSwLng(newSwLng);
  };

  const getBillboardById = async (id: string) => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/billboards/getOne/${id}`
      );
      return response.data;
    } catch (error) {
    //   console.error("Error fetching billboard by ID:", error);
    }
  };

  const likeBillboard = async (id: string) => {
    try {
      const response = await ApiService.post(`/api/billboards/${id}/like`);
      return response.data;
    } catch (error) {
    //   console.error("Error fetching billboard by ID:", error);
    }
  };
  const deleteBillboard = async (id: string) => {
    try {
      const response = await ApiService.delete(`/api/billboards/${id}`);
      return response.message;
    } catch (error) {
    //   console.error("Error fetching billboard by ID:", error);
    }
  };

  const getlikedBillboards = async (id: string) => {
    try {
      const response = await ApiService.get(`/api/billboards/liked`);
      return response.data;
    } catch (error) {
    //   console.error("Error fetching billboard by ID:", error);
    }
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
    getBillboardById,
    getlikedBillboards,
    likeBillboard,
    deleteBillboard
  };
};

export default useBillboards;
