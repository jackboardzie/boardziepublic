// hooks/useAnnounceOnline.ts
import { useEffect } from "react";
import { useSocket } from "@/components/context/SocketContext";
import { useAuth } from "@/components/context/AuthContext";

export function useAnnounceOnline() {
    const socket = useSocket();
    const { user } = useAuth();

    useEffect(() => {
        let userId = user?._id
        // don't do anything until we know the user and socket
        if (!userId || !socket) return;

        // ensure connection
        if (!socket.connected) {
            socket.connect();
        }

        // 1) as soon as we're connected, tell the server we’re online
        const announce = () => {
            // toast.success("🔔 telling server I’m online:", userId);
            socket.emit("user-online", userId);
        };
        if (socket.connected) {
            announce();
        } else {
            socket.once("connect", announce);
        }

        // (optional) if your auth can change, re-announce on re-login
        return () => {
            socket.off("connect", announce);
        };
    }, [user, socket]);
}
