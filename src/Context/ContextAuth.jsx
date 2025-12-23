import { createContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext(null);

export default function AuthContextProvider({ children }) {
  const [loginData, setLoginData] = useState(null);
  const [loading, setLoading] = useState(true);

  const saveLoginData = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoginData(null);
      return;
    }

    try {
      const decodedToken = jwtDecode(token);
      setLoginData(decodedToken);
    } catch (error) {
      console.error("Invalid token", error);
      localStorage.removeItem("token");
      setLoginData(null);
    }
  };

  const logOut = () => {
    localStorage.removeItem("token");
    setLoginData(null);
  };

  useEffect(() => {
    saveLoginData();
    setLoading(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{ loginData, loading, saveLoginData, logOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}
