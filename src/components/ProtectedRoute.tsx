/**
 * Protected Route Component
 * Ensures only authenticated users can access certain routes
 * Redirects unauthenticated users to login
 */

import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: "admin" | "owner" | "seeker";
}

/**
 * Protects routes that require authentication
 * Shows loading spinner while checking auth status
 * Redirects to login if not authenticated
 */
export const ProtectedRoute = ({ children, requiredRole }: ProtectedRouteProps) => {
  const { user, loading, isAuthenticated } = useAuth();

  // Show loading spinner while checking auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated || !user) {
    return <Navigate to="/auth" replace />;
  }

  // TODO: Add role-based access control here if needed
  // if (requiredRole) {
  //   const userRole = getUserRole(user);
  //   if (userRole !== requiredRole) {
  //     return <Navigate to="/" replace />;
  //   }
  // }

  return <>{children}</>;
};

export default ProtectedRoute;
