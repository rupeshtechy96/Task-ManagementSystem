import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
import { clearAuth, getToken, getUser, setToken, setUser } from "../utils/token";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(getUser());
  const [token, setTokenState] = useState(getToken());
  const [loading, setLoading] = useState(true);

  const register = async (formData) => {
    const response = await api.post("/auth/register", formData);
    const { user, token } = response.data.data;

    setToken(token);
    setUser(user);
    setTokenState(token);
    setUserState(user);

    return response.data;
  };

  const login = async (formData) => {
    const response = await api.post("/auth/login", formData);
    const { user, token } = response.data.data;

    setToken(token);
    setUser(user);
    setTokenState(token);
    setUserState(user);

    return response.data;
  };

  const logout = () => {
    clearAuth();
    setTokenState(null);
    setUserState(null);
  };

  const fetchProfile = async () => {
    try {
      const response = await api.get("/auth/profile");
      const profileUser = response.data.data;
      setUser(profileUser);
      setUserState(profileUser);
    } catch (error) {
      clearAuth();
      setUserState(null);
      setTokenState(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, [token]);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        register,
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);