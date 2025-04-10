"use client";

import React, { createContext, ReactNode, useContext } from 'react';
import usePlans from '@/hooks/usePlans';
import { PlanTypes } from '@/types/Plans';

interface contextProps {
    plans: PlanTypes[];
    planLoading: boolean;
}

export const HookContext = createContext<contextProps | null>(null);
export const useHooks = () => {
    return useContext(HookContext)
}
export const HookContextProvider = ({ children }: { children: ReactNode; }) => {
    let { plans, loading } = usePlans();
    let value: contextProps = {
        plans,
        planLoading: loading
    }
    return <HookContext.Provider value={value}>{children}</HookContext.Provider>;
};
