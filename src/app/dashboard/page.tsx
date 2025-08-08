'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function Dashboard() {
  const { user, loading, signOut, profile } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/signin');
    }
  }, [user, loading, router]);

  const handleSignOut = async () => {
    try {
      const { error } = await signOut();
      if (!error) {
        router.push('/');
        router.refresh(); // Force a refresh to clear auth state
      }
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50 to-emerald-50 dark:from-slate-900 dark:via-gray-900 dark:to-slate-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect to signin
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-emerald-50 dark:from-slate-900 dark:via-gray-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-600/20 to-blue-600/20 rounded-lg"></div>
            <div className="relative flex justify-between items-center p-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Welcome back, {profile?.full_name || user.email?.split('@')[0]}!
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Here&apos;s your learning dashboard
                </p>
              </div>
              <Button 
                onClick={handleSignOut}
                variant="outline"
                className="border-emerald-300 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-600 dark:text-emerald-300 dark:hover:bg-emerald-900/20"
              >
                Sign Out
              </Button>
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Profile Card */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Profile Information
              </h3>
              <div className="space-y-2">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">Email:</span> {user.email}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">Name:</span> {profile?.full_name || 'Not set'}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">Member since:</span> {
                    new Date(user.created_at).toLocaleDateString()
                  }
                </p>
              </div>
            </div>

            {/* Courses Card */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold bg-gradient-to-r from-blue-800 to-indigo-800 bg-clip-text text-transparent mb-4">
                My Courses
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                You haven&apos;t enrolled in any courses yet.
              </p>
              <Button 
                className="mt-4 w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg"
                onClick={() => router.push('/courses')}
              >
                Browse Courses
              </Button>
            </div>

            {/* Progress Card */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold bg-gradient-to-r from-blue-800 to-indigo-800 bg-clip-text text-transparent mb-4">
                Learning Progress
              </h3>
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">0%</div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Overall completion
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Quick Actions
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button 
                variant="outline"
                className="justify-start"
                onClick={() => router.push('/courses')}
              >
                Browse Courses
              </Button>
              <Button 
                variant="outline"
                className="justify-start"
                onClick={() => router.push('/profile')}
              >
                Edit Profile
              </Button>
              <Button 
                variant="outline"
                className="justify-start"
                onClick={() => router.push('/instructors')}
              >
                View Instructors
              </Button>
              <Button 
                variant="outline"
                className="justify-start"
                onClick={() => router.push('/about')}
              >
                About Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
