"use client";

import React, { createContext, ReactNode, useContext } from 'react';
import usePlans from '@/hooks/usePlans';
import { PlanTypes } from '@/types/Plans';
import useNearestBillboards, { NearestBillboard } from '@/hooks/useNearestBillboards';
import useConversationMessages from '@/hooks/chatHooks/useConversationMessages';
import Message, { ConversationDataResponse } from '@/types/Messages';
import useSendMessage, { SendMessagePayload } from '@/hooks/chatHooks/useSendMessage';
import { UseMutateFunction } from '@tanstack/react-query';

interface contextProps {
    plans: PlanTypes[];
    planLoading: boolean;
    billboards: NearestBillboard[]
    conversationData: ConversationDataResponse;
    conversationLoading: boolean;
    selectedConversationId: string;
    setSelectedConversationId: (val: string) => void;
    isSendingMessage: boolean;
    sendMessage: UseMutateFunction<any, Error, SendMessagePayload, unknown>;
    isMessageSent: boolean;
    handleTyping: (conversationId: string, senderId: string, recipientId: string, isTyping: boolean) => void;
    setOpponentId: (val:string)=>void
}

export const HookContext = createContext<contextProps | null>(null);
export const useHooks = () => {
    return useContext(HookContext)
}
export const HookContextProvider = ({ children }: { children: ReactNode; }) => {
    let { plans, loading } = usePlans();
    const { billboards } = useNearestBillboards()
    const { data: conversationData, isLoading: conversationLoading, selectedConversationId, setSelectedConversationId, setOpponentId } = useConversationMessages()
    const { isSendingMessage, sendMessage, isMessageSent, handleTyping } = useSendMessage()
    let value: contextProps = {
        plans,
        planLoading: loading,
        billboards: billboards,
        conversationData,
        conversationLoading,
        selectedConversationId,
        setSelectedConversationId,
        isSendingMessage,
        sendMessage,
        isMessageSent,
        handleTyping,
        setOpponentId
    }
    return <HookContext.Provider value={value}>{children}</HookContext.Provider>;
};
