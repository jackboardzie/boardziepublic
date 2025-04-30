import ApiService from '@/lib/Service';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useSocket } from "@/components/context/SocketContext";
import toast from 'react-hot-toast';

export interface SendMessagePayload {
    sender: string;
    recipient: string;
    content: string;
    conversationId: string;
    attachments?: {
        url: string;
        name: string;
        type: string;
    }[];

}

// Fix sendMessageFn to accept the message parameter properly
const sendMessageFn = async (message: SendMessagePayload) => {
    const formData = new FormData();
    formData.append('sender', message.sender);
    formData.append('recipient', message.recipient);
    formData.append('content', message.content);
    formData.append('conversationId', message.conversationId);
    formData.append('attachments', JSON.stringify(message.attachments));

    const response = await ApiService.post('/api/messages/send', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    if (response?.success) {
        return response?.message;
    } else {
        toast.error("Internal Server Error")
        console.log(response?.error)
    }


}

const useSendMessage = () => {
    const queryClient = useQueryClient();
    const socket = useSocket();

    const {
        mutate: sendMessage,
        isPending: isSendingMessage,
        isSuccess: isMessageSent
    } = useMutation({
        mutationFn: sendMessageFn,
        onSuccess: (newMessage) => {
            // 1) update any cache whose key matches ["conversationMessages", newMessage.conversationId, *]
            queryClient.setQueriesData(
                {
                    predicate: (query) => {
                        const k = query.queryKey;
                        return Array.isArray(k)
                            && k[0] === 'conversationMessages'
                            && k[1] === newMessage.conversationId;
                    }
                },
                (old: any) => ({
                    ...old,
                    messages: [...(old?.messages || []), newMessage],
                })
            );

            // 2) let the other side know
            socket?.emit('send-message', newMessage);
        },
        onError: (err) => {
            console.error("❌ sendMessage error", err);
            toast.error("Send failed");
        }
    });

    // Function to handle typing event
    const handleTyping = (conversationId: string, senderId: string, recipientId: string, isTyping: boolean) => {
        socket?.emit('typing', {
            conversationId,
            isTyping,
            senderId,
            recipientId,
        });
    };


    return {
        sendMessage,
        isSendingMessage,
        isMessageSent,
        handleTyping
    }
}

export default useSendMessage
