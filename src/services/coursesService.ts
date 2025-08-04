import { supabase } from '@/lib/supabase/client'
import type { CourseInsert, CourseUpdate } from '@/types/database'

export class CoursesService {
  // Get all courses
  static async getAllCourses() {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: false })
    
    return { data, error }
  }

  // Get course by ID
  static async getCourseById(id: string) {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('id', id)
      .single()
    
    return { data, error }
  }

  // Create new course
  static async createCourse(course: CourseInsert) {
    const { data, error } = await supabase
      .from('courses')
      .insert(course)
      .select()
      .single()
    
    return { data, error }
  }

  // Update course
  static async updateCourse(id: string, updates: CourseUpdate) {
    const { data, error } = await supabase
      .from('courses')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    return { data, error }
  }

  // Delete course
  static async deleteCourse(id: string) {
    const { error } = await supabase
      .from('courses')
      .delete()
      .eq('id', id)
    
    return { error }
  }

  // Search courses
  static async searchCourses(query: string) {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .or(`title.ilike.%${query}%,description.ilike.%${query}%,instructor.ilike.%${query}%`)
      .order('created_at', { ascending: false })
    
    return { data, error }
  }
}
