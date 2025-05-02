"use client";

import React, { createContext, useContext } from 'react';
import useBillboards from '@/hooks/useBillboards';

export const BillboardContext = createContext(null);
export const useBillboardHook = () => {
    return useContext(BillboardContext)
}
export const BillboardContextProvider = ({ children }) => {
    const {
        getBillboardById,
        getlikedBillboards,
        likeBillboard,
        deleteBillboard,
    } = useBillboards()
    let value = {
        getBillboardById,
        getlikedBillboards,
        likeBillboard,
        deleteBillboard,
    }
    return <BillboardContext.Provider value={value}>{children}</BillboardContext.Provider>;
};
