'use client';

import { useState, useEffect } from 'react';
import { Enrollment } from '@/types/database';

export function useEnrollments(status?: string) {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams();
        if (status) params.set('status', status);

        const response = await fetch(`/api/enrollments?${params.toString()}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch enrollments');
        }

        const data = await response.json();
        setEnrollments(data.enrollments || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchEnrollments();
  }, [status]);

  const enrollInCourse = async (courseId: string) => {
    try {
      const response = await fetch('/api/enrollments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ course_id: courseId }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to enroll');
      }

      const data = await response.json();
      setEnrollments(prev => [data.enrollment, ...prev]);
      return { success: true, enrollment: data.enrollment };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An error occurred';
      setError(message);
      return { success: false, error: message };
    }
  };

  return { 
    enrollments, 
    loading, 
    error, 
    enrollInCourse 
  };
}
