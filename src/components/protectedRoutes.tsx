import { Navigate } from "react-router-dom";
import type { JSX } from "react";
import { useAuth } from "../hooks/useAuth";

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const authContext = useAuth();
  console.log("Available properties on authContext:", Object.keys(authContext));

  const { user, loading } = authContext;
  // Type assertion as a temporary fix
  const isInitialized = (authContext as any).isInitialized;

  console.log("🛡️ ProtectedRoute:", {
    user: user ? { id: user.id, email: user.email } : null,
    loading,
    isInitialized,
  });

  // Show loading while checking authentication or during auth operations
  if (loading || !isInitialized) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <p>Loading...</p>
      </div>
    );
  }

  // If not authenticated, redirect to login
  if (!user) {
    console.log("🛡️ ProtectedRoute: No user found, redirecting to login");
    return <Navigate to="/login" replace />;
  }

  // If authenticated, render the protected component
  console.log("🛡️ ProtectedRoute: User authenticated, rendering children");
  return children;
};

export default ProtectedRoute;
