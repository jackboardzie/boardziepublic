import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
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

  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/api/billboards`,
    {
      params: { neLat, neLng, swLat, swLng, searchName, page, limit },
    }
  );
  return response.data;
};

const useBillboards = () => {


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
    getBillboardById,
    getlikedBillboards,
    likeBillboard,
    deleteBillboard,
    fetchBillboards
  };
};

export default useBillboards;
