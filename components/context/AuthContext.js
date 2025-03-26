import { createContext, useContext, useState } from "react";

// Create Context
const AuthContext = createContext(null);

// Custom Hook for easy access
export function useAuth() {
  return useContext(AuthContext);
}

// Provider Component
export function AuthProvider({ children, initialUser }) {
  const [user, setAuthUser] = useState(initialUser);

  return (
    <AuthContext.Provider value={{ user, setAuthUser }}>
      {children}
    </AuthContext.Provider>
  );
}
