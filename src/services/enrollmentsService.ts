import { supabase } from '@/lib/supabase/client'
import type {  EnrollmentInsert } from '@/types/database'

export class EnrollmentsService {
  // Get user enrollments
  static async getUserEnrollments(userId: string) {
    const { data, error } = await supabase
      .from('enrollments')
      .select(`
        *,
        courses (
          id,
          title,
          description,
          instructor,
          duration,
          level
        )
      `)
      .eq('user_id', userId)
      .order('enrolled_at', { ascending: false })
    
    return { data, error }
  }

  // Check if user is enrolled in course
  static async isUserEnrolled(userId: string, courseId: string) {
    const { data, error } = await supabase
      .from('enrollments')
      .select('id')
      .eq('user_id', userId)
      .eq('course_id', courseId)
      .single()
    
    return { data: !!data, error }
  }

  // Enroll user in course
  static async enrollUser(enrollment: EnrollmentInsert) {
    const { data, error } = await supabase
      .from('enrollments')
      .insert(enrollment)
      .select()
      .single()
    
    return { data, error }
  }

  // Update enrollment progress
  static async updateProgress(enrollmentId: string, progress: number) {
    const { data, error } = await supabase
      .from('enrollments')
      .update({ progress })
      .eq('id', enrollmentId)
      .select()
      .single()
    
    return { data, error }
  }

  // Unenroll user from course
  static async unenrollUser(userId: string, courseId: string) {
    const { error } = await supabase
      .from('enrollments')
      .delete()
      .eq('user_id', userId)
      .eq('course_id', courseId)
    
    return { error }
  }

  // Get course enrollment stats
  static async getCourseStats(courseId: string) {
    const { data, error } = await supabase
      .from('enrollments')
      .select('id, progress')
      .eq('course_id', courseId)
    
    if (error) return { data: null, error }
    
    const totalEnrolled = data.length
    const avgProgress = data.length > 0 
      ? data.reduce((sum, enrollment) => sum + enrollment.progress, 0) / data.length
      : 0
    
    return { 
      data: { 
        totalEnrolled, 
        avgProgress: Math.round(avgProgress) 
      }, 
      error: null 
    }
  }
}
