import React, { createContext, useState } from "react";
import { loginUser, signUp } from "../services/AuthServices";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = async (credentials) => {
    const data = await loginUser(credentials);
    setUser(data.user || data);
    return data;
  };

  const register = async (userData) => {
    const data = await signUp(userData);
    setUser(data.user || data);
    return data;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
