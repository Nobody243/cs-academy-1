// SIMPLE DATABASE TYPES - CS Academy Basic Setup
// Minimal structure for basic authentication

export interface Database {
  public: {
    Tables: {
      // Users Profile Table with Role Support
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          role: 'student' | 'instructor' | 'admin';
          bio: string | null;
          avatar_url: string | null;
          expertise: string[] | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          role?: 'student' | 'instructor' | 'admin';
          bio?: string | null;
          avatar_url?: string | null;
          expertise?: string[] | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          role?: 'student' | 'instructor' | 'admin';
          bio?: string | null;
          avatar_url?: string | null;
          expertise?: string[] | null;
          updated_at?: string;
        };
      };
      // Enhanced Courses Table
      courses: {
        Row: {
          id: string;
          title: string;
          description: string;
          instructor_id: string;
          instructor_name: string;
          duration: string;
          level: 'beginner' | 'intermediate' | 'advanced';
          price: number;
          category: string;
          tags: string[] | null;
          thumbnail_url: string | null;
          is_published: boolean;
          max_students: number | null;
          rating: number | null;
          total_lessons: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          instructor_id: string;
          instructor_name: string;
          duration: string;
          level: 'beginner' | 'intermediate' | 'advanced';
          price: number;
          category: string;
          tags?: string[] | null;
          thumbnail_url?: string | null;
          is_published?: boolean;
          max_students?: number | null;
          rating?: number | null;
          total_lessons?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          instructor_id?: string;
          instructor_name?: string;
          duration?: string;
          level?: 'beginner' | 'intermediate' | 'advanced';
          price?: number;
          category?: string;
          tags?: string[] | null;
          thumbnail_url?: string | null;
          is_published?: boolean;
          max_students?: number | null;
          rating?: number | null;
          total_lessons?: number;
          updated_at?: string;
        };
      };
      // Enhanced User Enrollments Table
      enrollments: {
        Row: {
          id: string;
          user_id: string;
          course_id: string;
          status: 'active' | 'completed' | 'paused' | 'cancelled';
          progress: number;
          enrolled_at: string;
          completed_at: string | null;
          last_accessed: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          course_id: string;
          status?: 'active' | 'completed' | 'paused' | 'cancelled';
          progress?: number;
          enrolled_at?: string;
          completed_at?: string | null;
          last_accessed?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          course_id?: string;
          status?: 'active' | 'completed' | 'paused' | 'cancelled';
          progress?: number;
          enrolled_at?: string;
          completed_at?: string | null;
          last_accessed?: string | null;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}

// Simple Type Exports for Easy Use
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert'];
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update'];

export type Course = Database['public']['Tables']['courses']['Row'];
export type CourseInsert = Database['public']['Tables']['courses']['Insert'];
export type CourseUpdate = Database['public']['Tables']['courses']['Update'];

export type Enrollment = Database['public']['Tables']['enrollments']['Row'];
export type EnrollmentInsert = Database['public']['Tables']['enrollments']['Insert'];
export type EnrollmentUpdate = Database['public']['Tables']['enrollments']['Update'];