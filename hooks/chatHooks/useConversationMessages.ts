import ApiService from '@/lib/Service';
import Message, { ConversationDataResponse } from '@/types/Messages';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { useState } from 'react';
import useChatSocket from './useChatSocket';

const fetchMessages = async (selectedConversationId: string, opponentId?: string) => {
    const response = await ApiService.post(`/api/messages/${selectedConversationId}`, {
        opponentId
    });
    let responseData: ConversationDataResponse = {
        messages: response.messages,
        opponent: response.opponent
    }
    return responseData as ConversationDataResponse;
};

const useConversationMessages = () => {
    const [selectedConversationId, setSelectedConversationId] = useState(null)
    const [opponentId, setOpponentId] = useState(null)
    const { data, isLoading, error, refetch, isFetching } = useQuery({
        queryKey: ['conversationMessages', selectedConversationId, opponentId],
        queryFn: () => fetchMessages(selectedConversationId!, opponentId!),
        enabled: !!selectedConversationId,
        refetchOnWindowFocus: false,
        placeholderData: keepPreviousData,
        retry: 2
    })

    useChatSocket(selectedConversationId, opponentId)

    return {
        data, isLoading, error, refetch, isFetching, setSelectedConversationId, selectedConversationId, setOpponentId
    }
};

export default useConversationMessages