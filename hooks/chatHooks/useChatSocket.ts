import { useEffect } from "react";
import { useSocket } from "@/components/context/SocketContext";
import { useQueryClient } from "@tanstack/react-query";
import Message from "@/types/Messages";
import toast from "react-hot-toast";

const useChatSocket = (
  conversationId: string | null,
  opponentId: string | null
) => {
  const socket = useSocket();
  const queryClient = useQueryClient();
  useEffect(() => {
    if (!socket || !conversationId) return;

    socket.emit("join-conversation", conversationId);

    const handleNewMessage = (message: Message) => {
      // toast.success("Message Received successfully!")
      if (message.conversationId === conversationId) {
        // toast.success("Message Verified successfully!")
        queryClient.setQueryData(
          ["conversationMessages", conversationId, opponentId],
          (old: any) => {
            if (!old) return old;
            const exists = old.messages.some(
              (m: Message) => m._id === message._id
            );
            if (exists) return old;
            return {
              ...old,
              messages: [...old.messages, message],
            };
          }
        );
      }
    };

    socket.on("receive-message", handleNewMessage);

    return () => {
      socket.off("receive-message", handleNewMessage);
    };
  }, [socket, conversationId, opponentId]);
};

export default useChatSocket;
