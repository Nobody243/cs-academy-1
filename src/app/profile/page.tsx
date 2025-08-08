'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ProfilesService } from '@/services/profilesService';
import { EnrollmentsService } from '@/services/enrollmentsService';
import { 
  User, 
  BookOpen, 
  Trophy, 
  TrendingUp, 
  Calendar,
  Clock,
  GraduationCap,
  Target,
  BarChart3,
  Settings
} from 'lucide-react';

interface RecentActivity {
  id: string;
  title: string;
  description: string;
  date: string;
  type: string;
}

interface UserStats {
  totalEnrollments: number;
  activeEnrollments: number;
  completedCourses: number;
  totalProgress: number;
  averageProgress: number;
  recentActivity: RecentActivity[];
}

interface Enrollment {
  id: string;
  status: string;
  progress: number;
  enrolled_at: string;
  course?: {
    title: string;
    description?: string;
  };
}

interface ProfileData {
  full_name: string;
  bio?: string;
  avatar_url?: string;
  experience_level?: string;
  preferred_subjects?: string[];
  learning_goals?: string[];
}

export default function Profile() {
  const { user, loading, profile } = useAuth();
  const router = useRouter();
  
  // Form states
  const [profileData, setProfileData] = useState<ProfileData>({
    full_name: '',
    bio: '',
    avatar_url: '',
    experience_level: 'beginner',
    preferred_subjects: [],
    learning_goals: []
  });
  
  // UI states
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  
  // Data states
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [userStats, setUserStats] = useState<UserStats>({
    totalEnrollments: 0,
    activeEnrollments: 0,
    completedCourses: 0,
    totalProgress: 0,
    averageProgress: 0,
    recentActivity: []
  });
  const [loadingData, setLoadingData] = useState(true);

  const loadUserData = useCallback(async () => {
    if (!user) return;
    
    setLoadingData(true);
    try {
      // Load enrollments and stats
      const { data: enrollmentsData } = await EnrollmentsService.getUserEnrollments(user.id);
      setEnrollments(enrollmentsData || []);

      // Get user statistics
      const { data: stats } = await EnrollmentsService.getUserStats(user.id);
      if (stats) {
        setUserStats({
          totalEnrollments: stats.totalEnrollments || 0,
          activeEnrollments: stats.inProgressCourses || 0,
          completedCourses: stats.completedCourses || 0,
          totalProgress: 0,
          averageProgress: stats.averageProgress || 0,
          recentActivity: []
        });
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoadingData(false);
    }
  }, [user]);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/signin');
    }
    if (user) {
      loadUserData();
    }
  }, [user, loading, router, loadUserData]);

  useEffect(() => {
    if (profile) {
      setProfileData({
        full_name: profile.full_name || '',
        bio: '',
        avatar_url: '',
        experience_level: 'beginner',
        preferred_subjects: [],
        learning_goals: []
      });
    }
  }, [profile]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setUpdating(true);
    setMessage('');

    try {
      const { error } = await ProfilesService.updateProfile(user.id, profileData);

      if (error) {
        setMessage(`Error: ${error.message}`);
      } else {
        setMessage('Profile updated successfully!');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch {
      setMessage('An unexpected error occurred.');
    } finally {
      setUpdating(false);
    }
  };

  if (loading || loadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50 to-emerald-50 dark:from-slate-900 dark:via-gray-900 dark:to-slate-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-emerald-50 dark:from-slate-900 dark:via-gray-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-600/20 to-blue-600/20 rounded-lg"></div>
          <div className="relative p-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <Button 
                  variant="outline"
                  onClick={() => router.back()}
                  className="shrink-0"
                >
                  ← Back
                </Button>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    My Profile
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Manage your learning journey and account settings
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button 
                  onClick={() => router.push('/dashboard')}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Dashboard
                </Button>
                <Badge variant="secondary" className="flex items-center gap-1">
                  <GraduationCap className="w-3 h-3" />
                  Student
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  Member since {new Date(user.created_at).getFullYear()}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4 border-l-emerald-500">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 dark:bg-emerald-900/20 rounded-lg">
                  <BookOpen className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {userStats.totalEnrollments}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Courses</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {userStats.activeEnrollments}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Active Courses</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                  <Trophy className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {userStats.completedCourses}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                  <Target className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {Math.round(userStats.averageProgress)}%
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Avg Progress</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap gap-2 mb-6">
          <Button
            variant={activeTab === 'overview' ? 'default' : 'outline'}
            onClick={() => setActiveTab('overview')}
            className="flex items-center gap-2"
          >
            <BarChart3 className="w-4 h-4" />
            Overview
          </Button>
          <Button
            variant={activeTab === 'enrollments' ? 'default' : 'outline'}
            onClick={() => setActiveTab('enrollments')}
            className="flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            My Courses
          </Button>
          <Button
            variant={activeTab === 'profile' ? 'default' : 'outline'}
            onClick={() => setActiveTab('profile')}
            className="flex items-center gap-2"
          >
            <User className="w-4 h-4" />
            Edit Profile
          </Button>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Profile Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {profileData.full_name || 'No name set'}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {user.email}
                      </p>
                      {profileData.bio && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                          {profileData.bio}
                        </p>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Experience Level</p>
                      <Badge variant="outline" className="capitalize">
                        {profileData.experience_level}
                      </Badge>
                    </div>
                    {profileData.preferred_subjects && profileData.preferred_subjects.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Preferred Subjects</p>
                        <div className="flex flex-wrap gap-1">
                          {profileData.preferred_subjects.slice(0, 3).map((subject) => (
                            <Badge key={subject} variant="secondary" className="text-xs">
                              {subject}
                            </Badge>
                          ))}
                          {profileData.preferred_subjects.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{profileData.preferred_subjects.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}
                    {profileData.learning_goals && profileData.learning_goals.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Learning Goals</p>
                        <div className="flex flex-wrap gap-1">
                          {profileData.learning_goals.slice(0, 2).map((goal) => (
                            <Badge key={goal} variant="outline" className="text-xs">
                              {goal}
                            </Badge>
                          ))}
                          {profileData.learning_goals.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{profileData.learning_goals.length - 2} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      Learning Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Overall Progress</span>
                        <span className="text-sm font-medium">{Math.round(userStats.averageProgress)}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                        <div 
                          className="h-full bg-emerald-500 rounded-full transition-all"
                          style={{ width: `${userStats.averageProgress}%` }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Enrollments Tab */}
          {activeTab === 'enrollments' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  My Enrolled Courses
                </CardTitle>
                <CardDescription>
                  Track your progress across all enrolled courses
                </CardDescription>
              </CardHeader>
              <CardContent>
                {enrollments.length > 0 ? (
                  <div className="space-y-4">
                    {enrollments.map((enrollment: Enrollment) => (
                      <div key={enrollment.id} className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        <div className="flex items-center justify-between flex-wrap gap-4">
                          <div className="flex-1">
                            <h3 className="font-medium text-gray-900 dark:text-white">
                              {enrollment.course?.title || 'Course Title'}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Enrolled: {new Date(enrollment.enrolled_at).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Badge 
                              variant={enrollment.status === 'active' ? 'default' : 'secondary'}
                              className="capitalize"
                            >
                              {enrollment.status}
                            </Badge>
                            <div className="text-right">
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {enrollment.progress}% Complete
                              </p>
                              <div className="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                                <div 
                                  className="h-full bg-emerald-500 rounded-full transition-all"
                                  style={{ width: `${enrollment.progress}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400 mb-2">No courses enrolled yet</p>
                    <Button onClick={() => router.push('/courses')}>
                      Browse Courses
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Edit Profile Tab */}
          {activeTab === 'profile' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Edit Profile
                </CardTitle>
                <CardDescription>
                  Update your personal information and preferences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUpdateProfile} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={user.email || ''}
                        disabled
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                      />
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Email cannot be changed
                      </p>
                    </div>

                    <div>
                      <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Full Name
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={profileData.full_name}
                        onChange={(e) => setProfileData(prev => ({ ...prev, full_name: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="bio" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bio
                    </label>
                    <textarea
                      id="bio"
                      rows={4}
                      value={profileData.bio || ''}
                      onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                      placeholder="Tell us about yourself..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="experienceLevel" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Experience Level
                      </label>
                      <select
                        id="experienceLevel"
                        value={profileData.experience_level || 'beginner'}
                        onChange={(e) => setProfileData(prev => ({ ...prev, experience_level: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                      >
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="avatarUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Avatar URL
                      </label>
                      <input
                        id="avatarUrl"
                        type="url"
                        value={profileData.avatar_url || ''}
                        onChange={(e) => setProfileData(prev => ({ ...prev, avatar_url: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                        placeholder="https://example.com/avatar.jpg"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Preferred Subjects
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['JavaScript', 'Python', 'React', 'Node.js', 'Data Science', 'Machine Learning', 'Mobile Development', 'DevOps'].map((subject) => (
                        <button
                          key={subject}
                          type="button"
                          onClick={() => {
                            const currentSubjects = profileData.preferred_subjects || [];
                            const isSelected = currentSubjects.includes(subject);
                            const updatedSubjects = isSelected
                              ? currentSubjects.filter(s => s !== subject)
                              : [...currentSubjects, subject];
                            setProfileData(prev => ({ ...prev, preferred_subjects: updatedSubjects }));
                          }}
                          className={`px-3 py-1 rounded-full text-sm transition-colors ${
                            (profileData.preferred_subjects || []).includes(subject)
                              ? 'bg-emerald-500 text-white'
                              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                          }`}
                        >
                          {subject}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Learning Goals
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Career Change', 'Skill Enhancement', 'Personal Project', 'Academic Requirements', 'Certification'].map((goal) => (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => {
                            const currentGoals = profileData.learning_goals || [];
                            const isSelected = currentGoals.includes(goal);
                            const updatedGoals = isSelected
                              ? currentGoals.filter(g => g !== goal)
                              : [...currentGoals, goal];
                            setProfileData(prev => ({ ...prev, learning_goals: updatedGoals }));
                          }}
                          className={`px-3 py-1 rounded-full text-sm transition-colors ${
                            (profileData.learning_goals || []).includes(goal)
                              ? 'bg-blue-500 text-white'
                              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                          }`}
                        >
                          {goal}
                        </button>
                      ))}
                    </div>
                  </div>

                  {message && (
                    <div className={`p-3 text-sm rounded-md ${
                      message.includes('Error') 
                        ? 'text-red-600 bg-red-50 border border-red-200' 
                        : 'text-green-600 bg-green-50 border border-green-200'
                    }`}>
                      {message}
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={updating}
                    className="w-full bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-600 hover:to-cyan-700 text-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    {updating ? 'Updating...' : 'Update Profile'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
