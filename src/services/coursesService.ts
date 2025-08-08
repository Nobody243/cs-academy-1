import { supabase } from '@/lib/supabase/client'
import type { CourseInsert, CourseUpdate } from '@/types/database'

export class CoursesService {
  /**
   * Get all courses with optional filtering
   */
  static async getAllCourses(filters?: {
    level?: string;
    instructor?: string;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
  }) {
    try {
      let query = supabase
        .from('courses')
        .select('*')
        .order('created_at', { ascending: false });

      // Apply filters
      if (filters?.level) {
        query = query.eq('level', filters.level);
      }
      if (filters?.instructor) {
        query = query.eq('instructor', filters.instructor);
      }
      if (filters?.minPrice) {
        query = query.gte('price', filters.minPrice);
      }
      if (filters?.maxPrice) {
        query = query.lte('price', filters.maxPrice);
      }
      if (filters?.search) {
        query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
      }

      const { data, error } = await query;
      return { data, error };
    } catch (error) {
      console.error('Error in getAllCourses:', error);
      return { data: null, error };
    }
  }

  /**
   * Get course by ID
   */
  static async getCourseById(id: string) {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('id', id)
        .single();
      
      return { data, error };
    } catch (error) {
      console.error('Error in getCourseById:', error);
      return { data: null, error };
    }
  }

  /**
   * Get featured courses (latest courses for now)
   */
  static async getFeaturedCourses(limit: number = 6) {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(limit);
      
      return { data, error };
    } catch (error) {
      console.error('Error in getFeaturedCourses:', error);
      return { data: null, error };
    }
  }

  /**
   * Create new course
   */
  static async createCourse(course: CourseInsert) {
    try {
      const { data, error } = await supabase
        .from('courses')
        .insert(course)
        .select()
        .single();
      
      return { data, error };
    } catch (error) {
      console.error('Error in createCourse:', error);
      return { data: null, error };
    }
  }

  /**
   * Update course
   */
  static async updateCourse(id: string, updates: CourseUpdate) {
    try {
      const { data, error } = await supabase
        .from('courses')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      return { data, error };
    } catch (error) {
      console.error('Error in updateCourse:', error);
      return { data: null, error };
    }
  }

  /**
   * Delete course
   */
  static async deleteCourse(id: string) {
    try {
      const { error } = await supabase
        .from('courses')
        .delete()
        .eq('id', id);
      
      return { error };
    } catch (error) {
      console.error('Error in deleteCourse:', error);
      return { error };
    }
  }

  /**
   * Search courses
   */
  static async searchCourses(query: string) {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .or(`title.ilike.%${query}%,description.ilike.%${query}%,instructor.ilike.%${query}%`)
        .order('created_at', { ascending: false });
      
      return { data, error };
    } catch (error) {
      console.error('Error in searchCourses:', error);
      return { data: null, error };
    }
  }

  /**
   * Get courses by level
   */
  static async getCoursesByLevel(level: string) {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('level', level)
        .order('created_at', { ascending: false });
      
      return { data, error };
    } catch (error) {
      console.error('Error in getCoursesByLevel:', error);
      return { data: null, error };
    }
  }

  /**
   * Get courses by instructor
   */
  static async getCoursesByInstructor(instructor: string) {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('instructor', instructor)
        .order('created_at', { ascending: false });
      
      return { data, error };
    } catch (error) {
      console.error('Error in getCoursesByInstructor:', error);
      return { data: null, error };
    }
  }

  /**
   * Get unique instructors
   */
  static async getInstructors() {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('instructor')
        .order('instructor');

      if (error) return { data: null, error };

      // Remove duplicates
      const uniqueInstructors = [...new Set(data?.map(course => course.instructor))];
      return { data: uniqueInstructors, error: null };
    } catch (error) {
      console.error('Error in getInstructors:', error);
      return { data: null, error };
    }
  }

  /**
   * Get course statistics
   */
  static async getCourseStats() {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('level, price');

      if (error) return { data: null, error };

      const stats = {
        total: data?.length || 0,
        byLevel: data?.reduce((acc: Record<string, number>, course) => {
          acc[course.level] = (acc[course.level] || 0) + 1;
          return acc;
        }, {}),
        averagePrice: data?.reduce((sum, course) => sum + course.price, 0) / (data?.length || 1)
      };

      return { data: stats, error: null };
    } catch (error) {
      console.error('Error in getCourseStats:', error);
      return { data: null, error };
    }
  }
}
