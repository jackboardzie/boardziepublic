// hooks/useActiveUsers.ts
import { useState, useEffect } from "react";
import { useSocket } from "@/components/context/SocketContext";

export function useActiveUsers(): string[] {
  const socket = useSocket();
  const [activeUsers, setActiveUsers] = useState<string[]>([]);

  useEffect(() => {
    // listen for the full list
    socket.on("online-users", (list: string[]) => {
      setActiveUsers(list);
    });
    return () => {
      socket.off("online-users");
    };
  }, [socket]);

  return activeUsers;
}
