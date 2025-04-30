// context/SocketContext.tsx
import { createContext, useContext, useEffect, ReactNode } from "react";
import { getSocket } from "@/lib/socket";

type SocketContextType = ReturnType<typeof getSocket>;

const SocketContext = createContext<SocketContextType | null>(null);

export function SocketProvider({ children }: { children: ReactNode }) {
  const socket = getSocket();

  useEffect(() => {
    // connect once on mount
    if (!socket.connected) {
      socket.connect();
    }
    // NO cleanup disconnect here
  }, [socket]);

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
}

export const useSocket = () => useContext(SocketContext);
