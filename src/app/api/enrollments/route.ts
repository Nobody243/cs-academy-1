import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    
    // Check if user is authenticated
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json(
        { 
          error: 'Authentication Required',
          message: 'Please sign in to enroll in courses.',
          details: 'You need to be logged in to access our course enrollment.',
          type: 'authentication_error'
        },
        { status: 401 }
      );
    }

    const { course_id } = await request.json();

    if (!course_id) {
      return NextResponse.json(
        { 
          error: 'Course Selection Required',
          message: 'Please select a course to enroll in.',
          details: 'We need to know which course you\'d like to join.',
          type: 'validation_error'
        },
        { status: 400 }
      );
    }

    // Check if course exists and is published
    const { data: course, error: courseError } = await supabase
      .from('courses')
      .select('id, title, price, is_published')
      .eq('id', course_id)
      .eq('is_published', true)
      .single();

    if (courseError || !course) {
      return NextResponse.json(
        { 
          error: 'Course Not Available',
          message: 'This course is currently not available for enrollment.',
          details: 'The course may have been removed or is not yet published.',
          type: 'resource_error'
        },
        { status: 404 }
      );
    }

    // Check if user is already enrolled
    const { data: existingEnrollment } = await supabase
      .from('enrollments')
      .select('id')
      .eq('student_id', user.id)
      .eq('course_id', course_id)
      .single();

    if (existingEnrollment) {
      return NextResponse.json(
        { 
          error: 'Already Enrolled',
          message: 'Great news! You\'re already enrolled in this course.',
          details: 'You can access your course materials from your dashboard.',
          type: 'enrollment_exists'
        },
        { status: 409 }
      );
    }

    // Create enrollment
    const { data: enrollment, error } = await supabase
      .from('enrollments')
      .insert({
        student_id: user.id,
        course_id,
        enrollment_date: new Date().toISOString(),
        status: 'active'
      })
      .select(`
        *,
        course:courses(
          id,
          title,
          description,
          thumbnail_url
        )
      `)
      .single();

    if (error) {
      console.error('Error creating enrollment:', error);
      return NextResponse.json(
        { 
          error: 'Enrollment Failed',
          message: 'We couldn\'t complete your enrollment at this time.',
          details: 'Please try again in a few moments. If the issue persists, contact our support team.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      enrollment,
      message: 'Welcome to the Course! 🎓',
      details: `You've successfully enrolled in "${course.title}". Your learning journey starts now!`,
      next_steps: [
        'Access your course materials',
        'Join the course community',
        'Start your first lesson',
        'Track your progress'
      ],
      type: 'success'
    }, { status: 201 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: 'Server Error',
        message: 'We encountered an unexpected issue during enrollment.',
        details: 'Our team has been notified. Please try again in a few minutes.',
        type: 'server_error'
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    
    // Check if user is authenticated
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json(
        { 
          error: 'Authentication Required',
          message: 'Please sign in to view your enrollments.',
          details: 'You need to be logged in to access your course progress.',
          type: 'authentication_error'
        },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    let query = supabase
      .from('enrollments')
      .select(`
        *,
        course:courses(
          id,
          title,
          description,
          thumbnail_url,
          level,
          category,
          instructor:profiles!courses_instructor_id_fkey(
            full_name,
            avatar_url
          )
        )
      `)
      .eq('student_id', user.id);

    if (status) {
      query = query.eq('status', status);
    }

    const { data: enrollments, error } = await query
      .order('enrollment_date', { ascending: false });

    if (error) {
      console.error('Error fetching enrollments:', error);
      return NextResponse.json(
        { 
          error: 'Unable to Load Enrollments',
          message: 'We\'re having trouble loading your course enrollments.',
          details: 'Please refresh the page or try again in a few moments.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    const message = enrollments.length === 0 
      ? 'No enrollments found. Ready to start your learning journey? 🚀'
      : `You're enrolled in ${enrollments.length} amazing course${enrollments.length !== 1 ? 's' : ''}! 📚`;

    return NextResponse.json({ 
      success: true,
      enrollments,
      message,
      total_count: enrollments.length,
      active_courses: enrollments.filter(e => e.status === 'active').length,
      type: 'success'
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: 'Server Error',
        message: 'We encountered an issue while loading your enrollments.',
        details: 'Our team has been notified. Please try refreshing the page.',
        type: 'server_error'
      },
      { status: 500 }
    );
  }
}
