// hooks/useAnnounceOnline.ts
import { useEffect } from "react";
import { useSocket } from "@/components/context/SocketContext";
import { useAuth } from "@/components/context/AuthContext";

export function useAnnounceOnline() {
    const socket = useSocket();
    const { user } = useAuth();

    useEffect(() => {
        if (!socket) return;
        const handleConnect = () => {
            if (user?._id) {
                socket.emit("user-online", user._id);
            }
        };
        socket.on("connect", handleConnect);
        return () => {
            socket.off("connect", handleConnect);
        };
    }, [socket, user?._id]);
}
