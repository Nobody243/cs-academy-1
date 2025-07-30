'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  redirectTo?: string;
  requireAuth?: boolean;
}

export function ProtectedRoute({ 
  children, 
  fallback,
  redirectTo = '/auth/signin',
  requireAuth = true 
}: ProtectedRouteProps) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && requireAuth && !user) {
      // Store the current path for redirect after login
      const currentPath = window.location.pathname + window.location.search;
      const redirectUrl = `${redirectTo}?redirect=${encodeURIComponent(currentPath)}`;
      router.push(redirectUrl);
    }
  }, [user, loading, requireAuth, redirectTo, router]);

  if (loading) {
    return fallback || (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-300">Loading...</p>
        </div>
      </div>
    );
  }

  if (requireAuth && !user) {
    return fallback || null;
  }

  return <>{children}</>;
}

// Hook to check if user can access a feature
export function useFeatureAccess() {
  const { user, loading } = useAuth();

  const canAccess = (feature: string) => {
    if (loading) return false;
    if (!user) return false;

    // Define which features require authentication
    const protectedFeatures = [
      'courses',
      'enrollments',
      'dashboard',
      'profile',
      'search',
      'webinars',
      'instructors',
      'contact'
    ];

    return protectedFeatures.includes(feature);
  };

  const requireLogin = (currentPath?: string) => {
    const redirectPath = currentPath || window.location.pathname + window.location.search;
    return `/auth/signin?redirect=${encodeURIComponent(redirectPath)}`;
  };

  return {
    user,
    loading,
    isAuthenticated: !!user,
    canAccess,
    requireLogin,
  };
}
