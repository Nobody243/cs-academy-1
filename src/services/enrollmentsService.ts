import { supabase } from '@/lib/supabase/client'
import type { EnrollmentInsert } from '@/types/database'

export class EnrollmentsService {
  /**
   * Enroll a user in a course
   */
  static async enrollInCourse(userId: string, courseId: string) {
    try {
      // Check if user is already enrolled
      const { data: existingEnrollment } = await supabase
        .from('enrollments')
        .select('id')
        .eq('user_id', userId)
        .eq('course_id', courseId)
        .single();

      if (existingEnrollment) {
        return { 
          data: null, 
          error: { message: 'User is already enrolled in this course' } 
        };
      }

      const enrollment: EnrollmentInsert = {
        user_id: userId,
        course_id: courseId,
        progress: 0
      };

      const { data, error } = await supabase
        .from('enrollments')
        .insert(enrollment)
        .select(`
          *,
          courses:course_id (
            id,
            title,
            description,
            instructor,
            duration,
            level,
            price
          )
        `)
        .single();

      return { data, error };
    } catch (error) {
      console.error('Error in enrollInCourse:', error);
      return { data: null, error };
    }
  }

  /**
   * Get user's enrollments
   */
  static async getUserEnrollments(userId: string) {
    try {
      const { data, error } = await supabase
        .from('enrollments')
        .select(`
          *,
          courses:course_id (
            id,
            title,
            description,
            instructor,
            duration,
            level,
            price
          )
        `)
        .eq('user_id', userId)
        .order('enrolled_at', { ascending: false });

      return { data, error };
    } catch (error) {
      console.error('Error in getUserEnrollments:', error);
      return { data: null, error };
    }
  }

  /**
   * Check if user is enrolled in a specific course
   */
  static async isUserEnrolled(userId: string, courseId: string) {
    try {
      const { data, error } = await supabase
        .from('enrollments')
        .select('id, progress')
        .eq('user_id', userId)
        .eq('course_id', courseId)
        .single();

      if (error && error.code !== 'PGRST116') {
        // PGRST116 is "no rows returned" which is expected when not enrolled
        return { data: null, error };
      }

      return { 
        data: data ? { enrolled: true, progress: data.progress, enrollmentId: data.id } : { enrolled: false, progress: 0, enrollmentId: null }, 
        error: null 
      };
    } catch (error) {
      console.error('Error in isUserEnrolled:', error);
      return { data: { enrolled: false, progress: 0, enrollmentId: null }, error };
    }
  }

  /**
   * Enroll user in course (legacy method for compatibility)
   */
  static async enrollUser(enrollment: EnrollmentInsert) {
    return this.enrollInCourse(enrollment.user_id, enrollment.course_id);
  }

  /**
   * Update enrollment progress
   */
  static async updateProgress(enrollmentId: string, progress: number) {
    try {
      // Ensure progress is between 0 and 100
      const normalizedProgress = Math.max(0, Math.min(100, progress));

      const { data, error } = await supabase
        .from('enrollments')
        .update({ progress: normalizedProgress })
        .eq('id', enrollmentId)
        .select(`
          *,
          courses:course_id (
            id,
            title,
            description,
            instructor,
            duration,
            level,
            price
          )
        `)
        .single();

      return { data, error };
    } catch (error) {
      console.error('Error in updateProgress:', error);
      return { data: null, error };
    }
  }

  /**
   * Unenroll from a course
   */
  static async unenrollFromCourse(userId: string, courseId: string) {
    try {
      const { error } = await supabase
        .from('enrollments')
        .delete()
        .eq('user_id', userId)
        .eq('course_id', courseId);

      return { error };
    } catch (error) {
      console.error('Error in unenrollFromCourse:', error);
      return { error };
    }
  }

  /**
   * Unenroll user from course (legacy method for compatibility)
   */
  static async unenrollUser(userId: string, courseId: string) {
    return this.unenrollFromCourse(userId, courseId);
  }

  /**
   * Get course enrollment statistics
   */
  static async getCourseStats(courseId: string) {
    try {
      const { data, error } = await supabase
        .from('enrollments')
        .select('id, progress')
        .eq('course_id', courseId);
      
      if (error) return { data: null, error };
      
      const totalEnrolled = data.length;
      const avgProgress = data.length > 0 
        ? data.reduce((sum, enrollment) => sum + enrollment.progress, 0) / data.length
        : 0;
      
      return { 
        data: { 
          totalEnrolled, 
          avgProgress: Math.round(avgProgress),
          completedCount: data.filter(e => e.progress === 100).length,
          inProgressCount: data.filter(e => e.progress > 0 && e.progress < 100).length
        }, 
        error: null 
      };
    } catch (error) {
      console.error('Error in getCourseStats:', error);
      return { data: null, error };
    }
  }

  /**
   * Get enrollment statistics for a user
   */
  static async getUserStats(userId: string) {
    try {
      const { data, error } = await supabase
        .from('enrollments')
        .select('progress, enrolled_at')
        .eq('user_id', userId);

      if (error) return { data: null, error };

      const stats = {
        totalEnrollments: data?.length || 0,
        completedCourses: data?.filter(e => e.progress === 100).length || 0,
        inProgressCourses: data?.filter(e => e.progress > 0 && e.progress < 100).length || 0,
        averageProgress: data?.length ? 
          data.reduce((sum, e) => sum + e.progress, 0) / data.length : 0
      };

      return { data: stats, error: null };
    } catch (error) {
      console.error('Error in getUserStats:', error);
      return { data: null, error };
    }
  }

  /**
   * Get recently enrolled courses
   */
  static async getRecentEnrollments(userId: string, limit: number = 5) {
    try {
      const { data, error } = await supabase
        .from('enrollments')
        .select(`
          *,
          courses:course_id (
            id,
            title,
            description,
            instructor,
            duration,
            level,
            price
          )
        `)
        .eq('user_id', userId)
        .order('enrolled_at', { ascending: false })
        .limit(limit);

      return { data, error };
    } catch (error) {
      console.error('Error in getRecentEnrollments:', error);
      return { data: null, error };
    }
  }

  /**
   * Get courses in progress for a user
   */
  static async getInProgressCourses(userId: string) {
    try {
      const { data, error } = await supabase
        .from('enrollments')
        .select(`
          *,
          courses:course_id (
            id,
            title,
            description,
            instructor,
            duration,
            level,
            price
          )
        `)
        .eq('user_id', userId)
        .gt('progress', 0)
        .lt('progress', 100)
        .order('enrolled_at', { ascending: false });

      return { data, error };
    } catch (error) {
      console.error('Error in getInProgressCourses:', error);
      return { data: null, error };
    }
  }

  /**
   * Get completed courses for a user
   */
  static async getCompletedCourses(userId: string) {
    try {
      const { data, error } = await supabase
        .from('enrollments')
        .select(`
          *,
          courses:course_id (
            id,
            title,
            description,
            instructor,
            duration,
            level,
            price
          )
        `)
        .eq('user_id', userId)
        .eq('progress', 100)
        .order('enrolled_at', { ascending: false });

      return { data, error };
    } catch (error) {
      console.error('Error in getCompletedCourses:', error);
      return { data: null, error };
    }
  }
}
