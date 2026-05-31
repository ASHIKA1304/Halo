import { createContext, useContext, useState } from "react";
import {
  getSession,
  loginSupervisor,
  logoutSupervisor,
} from "./auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getSession());

  const login = (supervisor) => {
    loginSupervisor(supervisor);
    setUser(getSession());
  };

  const logout = () => {
    logoutSupervisor();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user?.id),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
