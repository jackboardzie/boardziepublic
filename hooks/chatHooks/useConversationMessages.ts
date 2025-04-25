import ApiService from '@/lib/Service';
import Message, { ConversationDataResponse } from '@/types/Messages';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { useState } from 'react';

const fetchMessages = async (selectedConversationId: string) => {
    const response = await ApiService.get(`/api/messages/${selectedConversationId}`);
    let responseData: ConversationDataResponse = {
        messages: response.messages,
        opponent: response.opponent
    }
    return responseData as ConversationDataResponse;
};

const useConversationMessages = () => {
    const [selectedConversationId, setSelectedConversationId] = useState(null)
    const { data, isLoading, error, refetch, isFetching } = useQuery({
        queryKey: ['conversationMessages', selectedConversationId],
        queryFn: () => fetchMessages(selectedConversationId!),
        enabled: !!selectedConversationId,
        refetchOnWindowFocus: false,
        placeholderData: keepPreviousData,
        retry: 2
    })


    return {
        data, isLoading, error, refetch, isFetching, setSelectedConversationId, selectedConversationId
    }
};

export default useConversationMessages