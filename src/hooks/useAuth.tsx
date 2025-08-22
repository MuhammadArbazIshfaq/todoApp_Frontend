// Updated auth hook with proper global state management
import { useEffect, createContext, useContext, useReducer } from "react";
import type { ReactNode } from "react";
import { login, signup, logout, checkAuthApi } from "../apis/auth";

interface User {
  id: string | number;
  email: string;
  name: string;
  // Add other user properties as needed
}

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  isInitialized: boolean;
}

type AuthAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_USER"; payload: User | null }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "SET_INITIALIZED"; payload: boolean }
  | { type: "CLEAR_ERROR" }
  | { type: "LOGOUT" };

interface AuthContextType extends AuthState {
  handleLogin: (email: string, password: string) => Promise<boolean>;
  handleSignup: (
    email: string,
    password: string,
    name: string
  ) => Promise<boolean>;
  handleLogout: () => Promise<void>;
  checkAuth: () => Promise<boolean>;
  clearError: () => void;
  // Explicitly include inherited properties for better TypeScript inference
  user: User | null;
  loading: boolean;
  error: string | null;
  isInitialized: boolean;
}

// Auth reducer for better state management
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_USER":
      return { ...state, user: action.payload, error: null };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    case "SET_INITIALIZED":
      return { ...state, isInitialized: action.payload };
    case "CLEAR_ERROR":
      return { ...state, error: null };
    case "LOGOUT":
      return { ...state, user: null, error: null };
    default:
      return state;
  }
};

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
  isInitialized: false,
};

// Create the context
const AuthContext = createContext<AuthContextType | null>(null);

// Custom hook that contains all the auth logic with global state management
export const useAuthLogic = () => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Debug state changes
  useEffect(() => {
    console.log("🔐 Auth State Changed:", {
      user: state.user ? { id: state.user.id, email: state.user.email } : null,
      loading: state.loading,
      error: state.error,
      isInitialized: state.isInitialized,
    });
  }, [state]);

  const clearError = () => dispatch({ type: "CLEAR_ERROR" });

  const checkAuth = async (): Promise<boolean> => {
    try {
      console.log("🔍 checkAuth: Starting auth verification...");
      dispatch({ type: "SET_LOADING", payload: true });

      const response = await checkAuthApi();
      console.log("🔍 checkAuth: API response:", response);

      if (response && response.user) {
        console.log("✅ checkAuth: User authenticated:", response.user);
        dispatch({ type: "SET_USER", payload: response.user });
        return true;
      } else {
        console.log("❌ checkAuth: No user data in response");
        dispatch({ type: "SET_USER", payload: null });
        return false;
      }
    } catch (error) {
      console.error("❌ checkAuth: Auth check failed:", error);
      dispatch({ type: "SET_USER", payload: null });
      return false;
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
      dispatch({ type: "SET_INITIALIZED", payload: true });
    }
  };

  const handleLogin = async (
    email: string,
    password: string
  ): Promise<boolean> => {
    try {
      console.log("🚀 Login: Starting login process...");
      dispatch({ type: "SET_LOADING", payload: true });
      dispatch({ type: "CLEAR_ERROR" });

      const response = await login(email, password);
      console.log("🚀 Login: API response:", response);

      if (response && response.user) {
        console.log(
          "✅ Login: Setting user from login response:",
          response.user
        );
        dispatch({ type: "SET_USER", payload: response.user });
        dispatch({ type: "SET_INITIALIZED", payload: true });
      } else {
        console.log("🔍 Login: No user in login response, checking auth...");
        // If login doesn't return user, fetch it
        const authSuccess = await checkAuth();
        if (!authSuccess) {
          dispatch({
            type: "SET_ERROR",
            payload: "Login successful but could not fetch user data",
          });
          return false;
        }
      }

      console.log("✅ Login: Login successful!");
      return true;
    } catch (err: any) {
      console.error("❌ Login: Login failed:", err);
      const errorMessage =
        err.response?.data?.error || err.message || "Login failed";
      dispatch({ type: "SET_ERROR", payload: errorMessage });
      return false;
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const handleSignup = async (
    email: string,
    password: string,
    name: string
  ): Promise<boolean> => {
    try {
      console.log("🚀 Signup: Starting signup process...");
      dispatch({ type: "SET_LOADING", payload: true });
      dispatch({ type: "CLEAR_ERROR" });

      const response = await signup(email, password, name);
      console.log("🚀 Signup: API response:", response);

      if (response && response.user) {
        dispatch({ type: "SET_USER", payload: response.user });
        dispatch({ type: "SET_INITIALIZED", payload: true });
      }

      return true;
    } catch (err: any) {
      console.error("❌ Signup: Signup failed:", err);
      const errorMessage =
        err.response?.data?.error || err.message || "Signup failed";
      dispatch({ type: "SET_ERROR", payload: errorMessage });
      return false;
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const handleLogout = async (): Promise<void> => {
    try {
      console.log("🚪 Logout: Starting logout process...");
      await logout();
      console.log("✅ Logout: Logout successful!");
    } catch (error) {
      console.error("❌ Logout: Logout failed:", error);
    } finally {
      dispatch({ type: "LOGOUT" });
      dispatch({ type: "SET_INITIALIZED", payload: true });
    }
  };

  // Initialize auth check on first load
  useEffect(() => {
    if (!state.isInitialized) {
      console.log("🔄 Initializing auth check...");
      checkAuth();
    }
  }, [state.isInitialized]);

  return {
    ...state,
    handleLogin,
    handleSignup,
    handleLogout,
    checkAuth,
    clearError,
  };
};

// Provider component that uses the hook
interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const authValues = useAuthLogic();

  return (
    <AuthContext.Provider value={authValues}>{children}</AuthContext.Provider>
  );
};

// Hook to consume the context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
