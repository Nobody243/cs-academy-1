import { supabase } from '@/lib/supabase/client'
import type { CourseInsert, CourseUpdate, ProfileInsert, ProfileUpdate } from '@/types/database'

export class AdminService {
  /**
   * Verify if user has admin role
   */
  static async verifyAdminRole(userId: string) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', userId)
        .single();

      if (error) return { isAdmin: false, error };
      return { isAdmin: data?.role === 'admin', error: null };
    } catch (error) {
      console.error('Error verifying admin role:', error);
      return { isAdmin: false, error };
    }
  }

  /**
   * Get all users with pagination
   */
  static async getAllUsers(page: number = 1, limit: number = 20, filters?: {
    role?: 'student' | 'instructor' | 'admin';
    search?: string;
  }) {
    try {
      const offset = (page - 1) * limit;
      let query = supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })
        .range(offset, offset + limit - 1);

      if (filters?.role) {
        query = query.eq('role', filters.role);
      }

      if (filters?.search) {
        query = query.or(`full_name.ilike.%${filters.search}%,email.ilike.%${filters.search}%`);
      }

      const { data, error } = await query;
      return { data, error };
    } catch (error) {
      console.error('Error in getAllUsers:', error);
      return { data: null, error };
    }
  }

  /**
   * Create a new instructor profile
   */
  static async createInstructor(instructorData: {
    email: string;
    full_name: string;
    bio?: string;
    expertise?: string[];
    avatar_url?: string;
  }) {
    try {
      // Create instructor profile
      const profileData: ProfileInsert = {
        id: crypto.randomUUID(),
        email: instructorData.email,
        full_name: instructorData.full_name,
        role: 'instructor',
        bio: instructorData.bio || null,
        expertise: instructorData.expertise || null,
        avatar_url: instructorData.avatar_url || null,
      };

      const { data, error } = await supabase
        .from('profiles')
        .insert(profileData)
        .select()
        .single();

      return { data, error };
    } catch (error) {
      console.error('Error in createInstructor:', error);
      return { data: null, error };
    }
  }

  /**
   * Update instructor profile
   */
  static async updateInstructor(instructorId: string, updates: ProfileUpdate) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq('id', instructorId)
        .eq('role', 'instructor')
        .select()
        .single();

      return { data, error };
    } catch (error) {
      console.error('Error in updateInstructor:', error);
      return { data: null, error };
    }
  }

  /**
   * Delete instructor (and their courses)
   */
  static async deleteInstructor(instructorId: string) {
    try {
      // First delete all courses by this instructor
      await supabase
        .from('courses')
        .delete()
        .eq('instructor_id', instructorId);

      // Then delete the instructor profile
      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', instructorId)
        .eq('role', 'instructor');

      return { error };
    } catch (error) {
      console.error('Error in deleteInstructor:', error);
      return { error };
    }
  }

  /**
   * Get all instructors
   */
  static async getAllInstructors() {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'instructor')
        .order('full_name', { ascending: true });

      return { data, error };
    } catch (error) {
      console.error('Error in getAllInstructors:', error);
      return { data: null, error };
    }
  }

  /**
   * Create a new course (admin version with enhanced fields)
   */
  static async createCourse(courseData: {
    title: string;
    description: string;
    instructor_id: string;
    instructor_name: string;
    duration: string;
    level: 'beginner' | 'intermediate' | 'advanced';
    price: number;
    category: string;
    tags?: string[];
    thumbnail_url?: string;
    is_published?: boolean;
    max_students?: number;
    total_lessons?: number;
  }) {
    try {
      const newCourse: CourseInsert = {
        title: courseData.title,
        description: courseData.description,
        instructor_id: courseData.instructor_id,
        instructor_name: courseData.instructor_name,
        duration: courseData.duration,
        level: courseData.level,
        price: courseData.price,
        category: courseData.category,
        tags: courseData.tags || null,
        thumbnail_url: courseData.thumbnail_url || null,
        is_published: courseData.is_published ?? false,
        max_students: courseData.max_students || null,
        total_lessons: courseData.total_lessons || 0,
      };

      const { data, error } = await supabase
        .from('courses')
        .insert(newCourse)
        .select(`
          *,
          instructor:profiles!courses_instructor_id_fkey(
            id,
            full_name,
            email,
            bio,
            expertise
          )
        `)
        .single();

      return { data, error };
    } catch (error) {
      console.error('Error in createCourse:', error);
      return { data: null, error };
    }
  }

  /**
   * Update course (admin version)
   */
  static async updateCourse(courseId: string, updates: CourseUpdate) {
    try {
      const { data, error } = await supabase
        .from('courses')
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq('id', courseId)
        .select(`
          *,
          instructor:profiles!courses_instructor_id_fkey(
            id,
            full_name,
            email,
            bio,
            expertise
          )
        `)
        .single();

      return { data, error };
    } catch (error) {
      console.error('Error in updateCourse:', error);
      return { data: null, error };
    }
  }

  /**
   * Delete course and related enrollments
   */
  static async deleteCourse(courseId: string) {
    try {
      // First delete all enrollments for this course
      await supabase
        .from('enrollments')
        .delete()
        .eq('course_id', courseId);

      // Then delete the course
      const { error } = await supabase
        .from('courses')
        .delete()
        .eq('id', courseId);

      return { error };
    } catch (error) {
      console.error('Error in deleteCourse:', error);
      return { error };
    }
  }

  /**
   * Get all courses with instructor details (admin view)
   */
  static async getAllCoursesAdmin(filters?: {
    is_published?: boolean;
    level?: string;
    category?: string;
    instructor_id?: string;
    search?: string;
  }) {
    try {
      let query = supabase
        .from('courses')
        .select(`
          *,
          instructor:profiles!courses_instructor_id_fkey(
            id,
            full_name,
            email,
            bio,
            expertise
          ),
          enrollments(count)
        `)
        .order('created_at', { ascending: false });

      // Apply filters
      if (filters?.is_published !== undefined) {
        query = query.eq('is_published', filters.is_published);
      }
      if (filters?.level) {
        query = query.eq('level', filters.level);
      }
      if (filters?.category) {
        query = query.eq('category', filters.category);
      }
      if (filters?.instructor_id) {
        query = query.eq('instructor_id', filters.instructor_id);
      }
      if (filters?.search) {
        query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
      }

      const { data, error } = await query;
      return { data, error };
    } catch (error) {
      console.error('Error in getAllCoursesAdmin:', error);
      return { data: null, error };
    }
  }

  /**
   * Get platform statistics
   */
  static async getPlatformStats() {
    try {
      // Get total counts
      const [usersResult, coursesResult, enrollmentsResult] = await Promise.all([
        supabase.from('profiles').select('id, role'),
        supabase.from('courses').select('id, is_published, level, price'),
        supabase.from('enrollments').select('id, status')
      ]);

      if (usersResult.error || coursesResult.error || enrollmentsResult.error) {
        return { 
          data: null, 
          error: usersResult.error || coursesResult.error || enrollmentsResult.error 
        };
      }

      const users = usersResult.data || [];
      const courses = coursesResult.data || [];
      const enrollments = enrollmentsResult.data || [];

      const stats = {
        users: {
          total: users.length,
          students: users.filter(u => u.role === 'student').length,
          instructors: users.filter(u => u.role === 'instructor').length,
          admins: users.filter(u => u.role === 'admin').length,
        },
        courses: {
          total: courses.length,
          published: courses.filter(c => c.is_published).length,
          draft: courses.filter(c => !c.is_published).length,
          byLevel: {
            beginner: courses.filter(c => c.level === 'beginner').length,
            intermediate: courses.filter(c => c.level === 'intermediate').length,
            advanced: courses.filter(c => c.level === 'advanced').length,
          },
          averagePrice: courses.reduce((sum, c) => sum + c.price, 0) / (courses.length || 1),
        },
        enrollments: {
          total: enrollments.length,
          active: enrollments.filter(e => e.status === 'active').length,
          completed: enrollments.filter(e => e.status === 'completed').length,
          paused: enrollments.filter(e => e.status === 'paused').length,
        }
      };

      return { data: stats, error: null };
    } catch (error) {
      console.error('Error in getPlatformStats:', error);
      return { data: null, error };
    }
  }

  /**
   * Update user role
   */
  static async updateUserRole(userId: string, newRole: 'student' | 'instructor' | 'admin') {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .update({ 
          role: newRole,
          updated_at: new Date().toISOString()
        })
        .eq('id', userId)
        .select()
        .single();

      return { data, error };
    } catch (error) {
      console.error('Error in updateUserRole:', error);
      return { data: null, error };
    }
  }

  /**
   * Get course categories
   */
  static async getCourseCategories() {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('category')
        .order('category');

      if (error) return { data: null, error };

      // Remove duplicates and filter out null values
      const categories = [...new Set(data?.map(c => c.category).filter(Boolean))];
      return { data: categories, error: null };
    } catch (error) {
      console.error('Error in getCourseCategories:', error);
      return { data: null, error };
    }
  }

  /**
   * Bulk publish/unpublish courses
   */
  static async bulkUpdateCourseStatus(courseIds: string[], isPublished: boolean) {
    try {
      const { data, error } = await supabase
        .from('courses')
        .update({ 
          is_published: isPublished,
          updated_at: new Date().toISOString()
        })
        .in('id', courseIds)
        .select();

      return { data, error };
    } catch (error) {
      console.error('Error in bulkUpdateCourseStatus:', error);
      return { data: null, error };
    }
  }
}
