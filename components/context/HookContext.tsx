"use client";

import React, { createContext, ReactNode, useContext } from 'react';
import usePlans from '@/hooks/usePlans';
import { PlanTypes } from '@/types/Plans';
import useNearestBillboards, { NearestBillboard } from '@/hooks/useNearestBillboards';
import useNearbyBillboards from '@/hooks/useNearbyBillboards';

interface contextProps {
    plans: PlanTypes[];
    planLoading: boolean;
    billboards: NearestBillboard[]
}

export const HookContext = createContext<contextProps | null>(null);
export const useHooks = () => {
    return useContext(HookContext)
}
export const HookContextProvider = ({ children }: { children: ReactNode; }) => {
    let { plans, loading } = usePlans();
    const { billboards } = useNearestBillboards()
    let value: contextProps = {
        plans,
        planLoading: loading,
        billboards: billboards
    }
    return <HookContext.Provider value={value}>{children}</HookContext.Provider>;
};
