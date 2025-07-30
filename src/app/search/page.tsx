'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
// Update the import path below if your AuthContext is in a different location
import { useAuth } from '../../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase/client';
import Link from 'next/link';
import { ProtectedRoute } from '@/components/common';
import { 
  Search, 
  BookOpen, 
  User, 
  Calendar, 
  Filter,
  Clock,
  DollarSign,
  Star
} from 'lucide-react';

interface SearchResult {
  id: string;
  type: 'course' | 'instructor' | 'webinar';
  title: string;
  description: string;
  image?: string;
  instructor?: string;
  category?: string;
  level?: string;
  price?: number;
}

interface SearchFilters {
  type: 'all' | 'course' | 'instructor' | 'webinar';
}

export default function SearchPage() {
  return (
    <ProtectedRoute>
      <SearchContent />
    </ProtectedRoute>
  );
}

function SearchContent() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({ type: 'all' });

  const performSearch = useCallback(async (searchTerm: string) => {
    if (!searchTerm.trim() || !user) return;

    setSearching(true);
    try {
      const searchResults: SearchResult[] = [];

      // Search courses
      if (filters.type === 'all' || filters.type === 'course') {
        const { data: courses, error: coursesError } = await supabase
          .from('courses')
          .select(`
            id,
            title,
            description,
            thumbnail_url,
            category,
            level,
            price,
            is_published,
            instructor:profiles!courses_instructor_id_fkey(
              full_name
            )
          `)
          .eq('is_published', true)
          .or(`title.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%`)
          .limit(20);

        if (!coursesError && courses) {
          courses.forEach(course => {
            searchResults.push({
              id: course.id,
              type: 'course',
              title: course.title,
              description: course.description,
              image: course.thumbnail_url,
              instructor: course.instructor ? (course.instructor as unknown as { full_name: string })?.full_name : undefined,
              category: course.category,
              level: course.level,
              price: course.price,
            });
          });
        }
      }

      // Search instructors
      if (filters.type === 'all' || filters.type === 'instructor') {
        const { data: instructors, error: instructorsError } = await supabase
          .from('profiles')
          .select('id, full_name, bio, avatar_url, expertise')
          .eq('role', 'instructor')
          .or(`full_name.ilike.%${searchTerm}%,bio.ilike.%${searchTerm}%`)
          .limit(10);

        if (!instructorsError && instructors) {
          instructors.forEach(instructor => {
            searchResults.push({
              id: instructor.id,
              type: 'instructor',
              title: instructor.full_name,
              description: instructor.bio || 'Experienced instructor',
              image: instructor.avatar_url,
            });
          });
        }
      }

      // Search webinars
      if (filters.type === 'all' || filters.type === 'webinar') {
        const { data: webinars, error: webinarsError } = await supabase
          .from('webinars')
          .select(`
            id,
            title,
            description,
            thumbnail_url,
            instructor:profiles!webinars_instructor_id_fkey(
              full_name
            )
          `)
          .gte('date', new Date().toISOString())
          .or(`title.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%`)
          .limit(10);

        if (!webinarsError && webinars) {
          webinars.forEach(webinar => {
            searchResults.push({
              id: webinar.id,
              type: 'webinar',
              title: webinar.title,
              description: webinar.description,
              image: webinar.thumbnail_url,
              instructor: webinar.instructor ? (webinar.instructor as unknown as { full_name: string })?.full_name : undefined,
            });
          });
        }
      }

      setResults(searchResults);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setSearching(false);
    }
  }, [filters, user]);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/signin');
      return;
    }

    const searchQuery = searchParams.get('q');
    if (searchQuery) {
      setQuery(searchQuery);
      performSearch(searchQuery);
    }
  }, [user, loading, router, searchParams, performSearch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    const url = new URL(window.location.href);
    url.searchParams.set('q', query);
    router.push(url.pathname + url.search);
    performSearch(query);
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'course':
        return BookOpen;
      case 'instructor':
        return User;
      case 'webinar':
        return Calendar;
      default:
        return Search;
    }
  };

  const getResultBadgeColor = (type: string) => {
    switch (type) {
      case 'course':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'instructor':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'webinar':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Search Learning Resources
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Find courses, instructors, and webinars to advance your learning journey
          </p>
        </div>

        <Card className="mb-8">
          <CardContent className="p-6">
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for courses, instructors, or webinars..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={searching || !query.trim()}
                  className="px-8 py-3"
                >
                  {searching ? 'Searching...' : 'Search'}
                </Button>
              </div>
              
              <div className="flex items-center gap-4">
                <Filter className="h-5 w-5 text-gray-500" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Filter by:</span>
                <div className="flex gap-2">
                  {[
                    { key: 'all', label: 'All' },
                    { key: 'course', label: 'Courses' },
                    { key: 'instructor', label: 'Instructors' },
                    { key: 'webinar', label: 'Webinars' },
                  ].map((filter) => (
                    <button
                      key={filter.key}
                      type="button"
                      onClick={() => setFilters({ type: filter.key as SearchFilters['type'] })}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        filters.type === filter.key
                          ? 'bg-teal-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          </CardContent>
        </Card>

        <div>
          {query && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Search results for &quot;{query}&quot; ({results.length} found)
              </h2>
            </div>
          )}

          {searching && (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Searching...</p>
            </div>
          )}

          {!searching && results.length === 0 && query && (
            <div className="text-center py-12">
              <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No results found
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Try adjusting your search terms or filters
              </p>
            </div>
          )}

          {!searching && results.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {results.map((result) => {
                const Icon = getResultIcon(result.type);
                return (
                  <Card key={`${result.type}-${result.id}`} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <Icon className="h-5 w-5 text-teal-600" />
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getResultBadgeColor(result.type)}`}>
                            {result.type.charAt(0).toUpperCase() + result.type.slice(1)}
                          </span>
                        </div>
                      </div>
                      <CardTitle className="text-lg leading-tight">
                        {result.title}
                      </CardTitle>
                      {result.instructor && (
                        <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                          <User className="h-4 w-4" />
                          {result.instructor}
                        </div>
                      )}
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="mb-4 line-clamp-3">
                        {result.description}
                      </CardDescription>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                          {result.category && (
                            <span className="flex items-center gap-1">
                              <BookOpen className="h-4 w-4" />
                              {result.category}
                            </span>
                          )}
                          {result.level && (
                            <span className="flex items-center gap-1">
                              <Star className="h-4 w-4" />
                              {result.level}
                            </span>
                          )}
                          {result.price && (
                            <span className="flex items-center gap-1 font-medium text-teal-600">
                              <DollarSign className="h-4 w-4" />
                              {result.price}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <Link
                          href={`/${result.type === 'instructor' ? 'instructors' : result.type === 'webinar' ? 'webinars' : 'courses'}/${result.id}`}
                          className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-medium text-sm"
                        >
                          View Details
                          <Clock className="h-4 w-4" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
