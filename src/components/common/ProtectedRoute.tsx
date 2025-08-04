'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  redirectTo?: string;
  requireAuth?: boolean;
}

function ProtectedRouteInner({ 
  children, 
  fallback,
  redirectTo = '/auth/signin',
  requireAuth = true 
}: ProtectedRouteProps) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);

  // Handle SSG/hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !loading && requireAuth && !user) {
      // Store the current path for redirect after login
      const currentPath = pathname + (searchParams.toString() ? `?${searchParams.toString()}` : '');
      const redirectUrl = `${redirectTo}?redirect=${encodeURIComponent(currentPath)}`;
      router.push(redirectUrl);
    }
  }, [mounted, user, loading, requireAuth, redirectTo, router, pathname, searchParams]);

  // During SSG or before hydration, render children without auth check
  if (!mounted) {
    return <>{children}</>;
  }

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

export function ProtectedRoute(props: ProtectedRouteProps) {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-300">Loading...</p>
        </div>
      </div>
    }>
      <ProtectedRouteInner {...props} />
    </Suspense>
  );
}

// Hook to check if user can access a feature
export function useFeatureAccess() {
  const { user, loading } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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
    if (!mounted || typeof window === 'undefined') return '/auth/signin';
    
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
