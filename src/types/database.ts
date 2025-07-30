// Database Types for CS Academy

export interface Database {
  public: {
    Tables: {
      // Users Profile Table
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          role: 'student' | 'instructor' | 'admin';
          created_at: string;
          updated_at: string;
          bio: string | null;
          phone: string | null;
          date_of_birth: string | null;
          country: string | null;
          city: string | null;
          github_url: string | null;
          linkedin_url: string | null;
          portfolio_url: string | null;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: 'student' | 'instructor' | 'admin';
          created_at?: string;
          updated_at?: string;
          bio?: string | null;
          phone?: string | null;
          date_of_birth?: string | null;
          country?: string | null;
          city?: string | null;
          github_url?: string | null;
          linkedin_url?: string | null;
          portfolio_url?: string | null;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: 'student' | 'instructor' | 'admin';
          created_at?: string;
          updated_at?: string;
          bio?: string | null;
          phone?: string | null;
          date_of_birth?: string | null;
          country?: string | null;
          city?: string | null;
          github_url?: string | null;
          linkedin_url?: string | null;
          portfolio_url?: string | null;
        };
      };

      // Courses Table
      courses: {
        Row: {
          id: string;
          title: string;
          slug: string;
          description: string;
          long_description: string | null;
          price: number;
          duration_weeks: number;
          difficulty_level: 'beginner' | 'intermediate' | 'advanced';
          instructor_id: string;
          category_id: string;
          thumbnail_url: string | null;
          video_preview_url: string | null;
          is_featured: boolean;
          is_published: boolean;
          enrollment_count: number;
          rating: number;
          created_at: string;
          updated_at: string;
          prerequisites: string[] | null;
          learning_outcomes: string[] | null;
          syllabus: Record<string, unknown> | null;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          description: string;
          long_description?: string | null;
          price: number;
          duration_weeks: number;
          difficulty_level: 'beginner' | 'intermediate' | 'advanced';
          instructor_id: string;
          category_id: string;
          thumbnail_url?: string | null;
          video_preview_url?: string | null;
          is_featured?: boolean;
          is_published?: boolean;
          enrollment_count?: number;
          rating?: number;
          created_at?: string;
          updated_at?: string;
          prerequisites?: string[] | null;
          learning_outcomes?: string[] | null;
          syllabus?: Record<string, unknown> | null;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          description?: string;
          long_description?: string | null;
          price?: number;
          duration_weeks?: number;
          difficulty_level?: 'beginner' | 'intermediate' | 'advanced';
          instructor_id?: string;
          category_id?: string;
          thumbnail_url?: string | null;
          video_preview_url?: string | null;
          is_featured?: boolean;
          is_published?: boolean;
          enrollment_count?: number;
          rating?: number;
          created_at?: string;
          updated_at?: string;
          prerequisites?: string[] | null;
          learning_outcomes?: string[] | null;
          syllabus?: Record<string, unknown> | null;
        };
      };

      // Course Categories Table
      course_categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          icon: string | null;
          color: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          icon?: string | null;
          color?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          icon?: string | null;
          color?: string | null;
          created_at?: string;
        };
      };

      // Enrollments Table
      enrollments: {
        Row: {
          id: string;
          student_id: string;
          course_id: string;
          enrollment_date: string;
          completion_date: string | null;
          progress_percentage: number;
          is_completed: boolean;
          certificate_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          course_id: string;
          enrollment_date?: string;
          completion_date?: string | null;
          progress_percentage?: number;
          is_completed?: boolean;
          certificate_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          student_id?: string;
          course_id?: string;
          enrollment_date?: string;
          completion_date?: string | null;
          progress_percentage?: number;
          is_completed?: boolean;
          certificate_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };

      // Lessons Table
      lessons: {
        Row: {
          id: string;
          course_id: string;
          title: string;
          description: string | null;
          video_url: string | null;
          content: string | null;
          duration_minutes: number | null;
          order_index: number;
          is_preview: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          course_id: string;
          title: string;
          description?: string | null;
          video_url?: string | null;
          content?: string | null;
          duration_minutes?: number | null;
          order_index: number;
          is_preview?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          course_id?: string;
          title?: string;
          description?: string | null;
          video_url?: string | null;
          content?: string | null;
          duration_minutes?: number | null;
          order_index?: number;
          is_preview?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };

      // Lesson Progress Table
      lesson_progress: {
        Row: {
          id: string;
          student_id: string;
          lesson_id: string;
          is_completed: boolean;
          completion_date: string | null;
          watch_time_seconds: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          lesson_id: string;
          is_completed?: boolean;
          completion_date?: string | null;
          watch_time_seconds?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          student_id?: string;
          lesson_id?: string;
          is_completed?: boolean;
          completion_date?: string | null;
          watch_time_seconds?: number;
          created_at?: string;
          updated_at?: string;
        };
      };

      // Course Reviews Table
      course_reviews: {
        Row: {
          id: string;
          course_id: string;
          student_id: string;
          rating: number;
          comment: string | null;
          is_featured: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          course_id: string;
          student_id: string;
          rating: number;
          comment?: string | null;
          is_featured?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          course_id?: string;
          student_id?: string;
          rating?: number;
          comment?: string | null;
          is_featured?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };

      // Webinars Table
      webinars: {
        Row: {
          id: string;
          title: string;
          description: string;
          instructor_id: string;
          scheduled_date: string;
          duration_minutes: number;
          meeting_url: string | null;
          is_free: boolean;
          price: number | null;
          max_attendees: number | null;
          current_attendees: number;
          thumbnail_url: string | null;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          instructor_id: string;
          scheduled_date: string;
          duration_minutes: number;
          meeting_url?: string | null;
          is_free?: boolean;
          price?: number | null;
          max_attendees?: number | null;
          current_attendees?: number;
          thumbnail_url?: string | null;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          instructor_id?: string;
          scheduled_date?: string;
          duration_minutes?: number;
          meeting_url?: string | null;
          is_free?: boolean;
          price?: number | null;
          max_attendees?: number | null;
          current_attendees?: number;
          thumbnail_url?: string | null;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };

      // Webinar Registrations Table
      webinar_registrations: {
        Row: {
          id: string;
          webinar_id: string;
          student_id: string;
          registration_date: string;
          attended: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          webinar_id: string;
          student_id: string;
          registration_date?: string;
          attended?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          webinar_id?: string;
          student_id?: string;
          registration_date?: string;
          attended?: boolean;
          created_at?: string;
        };
      };

      // Certificates Table
      certificates: {
        Row: {
          id: string;
          student_id: string;
          course_id: string;
          certificate_url: string;
          issued_date: string;
          verification_code: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          student_id: string;
          course_id: string;
          certificate_url: string;
          issued_date: string;
          verification_code: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          student_id?: string;
          course_id?: string;
          certificate_url?: string;
          issued_date?: string;
          verification_code?: string;
          created_at?: string;
        };
      };

      // Contact Messages Table
      contact_messages: {
        Row: {
          id: string;
          name: string;
          email: string;
          subject: string;
          message: string;
          is_read: boolean;
          responded: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          subject: string;
          message: string;
          is_read?: boolean;
          responded?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          subject?: string;
          message?: string;
          is_read?: boolean;
          responded?: boolean;
          created_at?: string;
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
  };
}

// Helper types
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Course = Database['public']['Tables']['courses']['Row'];
export type CourseCategory = Database['public']['Tables']['course_categories']['Row'];
export type Enrollment = Database['public']['Tables']['enrollments']['Row'];
export type Lesson = Database['public']['Tables']['lessons']['Row'];
export type LessonProgress = Database['public']['Tables']['lesson_progress']['Row'];
export type CourseReview = Database['public']['Tables']['course_reviews']['Row'];
export type Webinar = Database['public']['Tables']['webinars']['Row'];
export type WebinarRegistration = Database['public']['Tables']['webinar_registrations']['Row'];
export type Certificate = Database['public']['Tables']['certificates']['Row'];
export type ContactMessage = Database['public']['Tables']['contact_messages']['Row'];

// Insert types
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert'];
export type CourseInsert = Database['public']['Tables']['courses']['Insert'];
export type CourseReviewInsert = Database['public']['Tables']['course_reviews']['Insert'];
export type ContactMessageInsert = Database['public']['Tables']['contact_messages']['Insert'];

// Update types
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update'];
export type CourseUpdate = Database['public']['Tables']['courses']['Update'];

// Extended types with relationships
export interface CourseWithInstructor extends Course {
  instructor: Profile;
  category: CourseCategory;
  reviews?: CourseReview[];
  lessons?: Lesson[];
}

export interface EnrollmentWithCourse extends Enrollment {
  course: CourseWithInstructor;
}

export interface WebinarWithInstructor extends Webinar {
  instructor: Profile;
}

export interface ReviewWithStudent extends CourseReview {
  student: Profile;
}
