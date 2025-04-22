"use client";

import React, { createContext, useContext } from 'react';
import useBillboards from '@/hooks/useBillboards';

export const BillboardContext = createContext(null);
export const useBillboardHook = () => {
    return useContext(BillboardContext)
}
export const BillboardContextProvider = ({ children }) => {
    const {
        billboards,
        totalPages,
        page,
        isLoading,
        searchLoading,
        setSearchName,
        setPage,
        setLimit,
        updateBounds,
        getBillboardById,
        getlikedBillboards,
        likeBillboard,
        deleteBillboard,
        fetchBillboards
    } = useBillboards()
    let value = {
        billboards,
        totalPages,
        page,
        isLoading,
        searchLoading,
        setSearchName,
        setPage,
        setLimit,
        updateBounds,
        getBillboardById,
        getlikedBillboards,
        likeBillboard,
        deleteBillboard,
        fetchBillboards
    }
    return <BillboardContext.Provider value={value}>{children}</BillboardContext.Provider>;
};
