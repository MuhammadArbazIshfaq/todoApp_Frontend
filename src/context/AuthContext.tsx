import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import { login, signup, logout, checkAuthApi } from "../apis/auth";

interface User {
  id: string;
  email: string;
  name: string;
  // Add other user properties as needed
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  handleLogin: (email: string, password: string) => Promise<boolean>;
  handleSignup: (
    email: string,
    password: string,
    name: string
  ) => Promise<boolean>;
  handleLogout: () => Promise<void>;
  checkAuth: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await login(email, password);

      // Since you're using cookies, the token should be automatically set
      // Just set the user data if available
      if (response.user) {
        setUser(response.user);
      }

      return true;
    } catch (err: any) {
      console.error("Login error:", err);
      setError(err.response?.data?.error || "Login failed");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (
    email: string,
    password: string,
    name: string
  ) => {
    try {
      setLoading(true);
      setError(null);
      const response = await signup(email, password, name);

      if (response.user) {
        setUser(response.user);
      }

      return true;
    } catch (err: any) {
      setError(err.response?.data?.error || "Signup failed");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const checkAuth = async () => {
    try {
      setLoading(true);
      const res = await checkAuthApi();
      setUser(res.data.user);
      return true;
    } catch (error) {
      console.error("Auth check failed:", error);
      setUser(null);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setUser(null);
    }
  };

  // Check auth on app load
  useEffect(() => {
    checkAuth();
  }, []);

  const value = {
    user,
    loading,
    error,
    handleLogin,
    handleSignup,
    handleLogout,
    checkAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
