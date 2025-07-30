'use client';

import React, { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface SupabaseGuardProps {
  children: React.ReactNode;
}

export function SupabaseGuard({ children }: SupabaseGuardProps) {
  const { supabaseConfigured } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Skip the guard for the setup page itself and static pages
    const allowedPaths = ['/setup', '/', '/about', '/courses', '/instructors', '/contact'];
    
    if (!supabaseConfigured && !allowedPaths.includes(pathname)) {
      // Only redirect if we're trying to access auth-required pages
      const authRequiredPaths = ['/profile', '/dashboard', '/search', '/auth'];
      const isAuthRequired = authRequiredPaths.some(path => pathname.startsWith(path));
      
      if (isAuthRequired) {
        router.push('/setup');
      }
    }
  }, [supabaseConfigured, pathname, router]);

  // If Supabase is not configured and we're on an auth-required page, show loading
  const allowedPaths = ['/setup', '/', '/about', '/courses', '/instructors', '/contact'];
  const authRequiredPaths = ['/profile', '/dashboard', '/search', '/auth'];
  const isAuthRequired = authRequiredPaths.some(path => pathname.startsWith(path));
  
  if (!supabaseConfigured && isAuthRequired && !allowedPaths.includes(pathname)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto mb-4"></div>
          <p className="text-white">Redirecting to setup...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
