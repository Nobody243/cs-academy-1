import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { searchParams } = new URL(request.url);
    
    // Optional filters
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const limit = searchParams.get('limit');

    let query = supabase
      .from('courses')
      .select(`
        *,
        instructor:profiles!courses_instructor_id_fkey(
          id,
          full_name,
          avatar_url,
          bio
        ),
        enrollments(count)
      `)
      .eq('is_published', true);

    // Apply filters
    if (category) {
      query = query.eq('category', category);
    }
    
    if (featured === 'true') {
      query = query.eq('is_featured', true);
    }

    if (limit) {
      query = query.limit(parseInt(limit));
    }

    const { data: courses, error } = await query.order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching courses:', error);
      return NextResponse.json(
        { 
          error: 'Course Catalog Unavailable',
          message: 'We\'re having trouble loading the course catalog right now.',
          details: 'Please refresh the page or try again in a few moments.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      courses,
      message: courses.length > 0 ? 
        `Found ${courses.length} amazing course${courses.length !== 1 ? 's' : ''} for you! 📚` : 
        'No courses found matching your criteria.',
      total_count: courses.length,
      type: 'success'
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: 'Server Error',
        message: 'We encountered an issue while loading the courses.',
        details: 'Our team has been notified. Please try refreshing the page.',
        type: 'server_error'
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    
    // Check if user is authenticated
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json(
        { 
          error: 'Authentication Required',
          message: 'Please sign in to create a course.',
          details: 'You must be logged in as an instructor to create courses.',
          type: 'authentication_error'
        },
        { status: 401 }
      );
    }

    const body = await request.json();
    const {
      title,
      description,
      category,
      level,
      price,
      duration_weeks,
      thumbnail_url,
      is_featured = false,
      syllabus = [],
      requirements = []
    } = body;

    // Validate required fields
    if (!title || !description || !category || !level) {
      const missingFields = [
        !title && 'title',
        !description && 'description',
        !category && 'category',
        !level && 'level'
      ].filter(Boolean);

      return NextResponse.json(
        { 
          error: 'Course Information Incomplete',
          message: 'Please fill in all required fields to create your course.',
          details: 'A complete course needs a title, description, category, and difficulty level.',
          missing_fields: missingFields,
          type: 'validation_error'
        },
        { status: 400 }
      );
    }

    const { data: course, error } = await supabase
      .from('courses')
      .insert({
        title,
        description,
        category,
        level,
        price: price || 0,
        duration_weeks: duration_weeks || 1,
        thumbnail_url,
        is_featured,
        syllabus,
        requirements,
        instructor_id: user.id,
        is_published: false // Default to unpublished
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating course:', error);
      return NextResponse.json(
        { 
          error: 'Course Creation Failed',
          message: 'We couldn\'t create your course at this time.',
          details: 'Please check your information and try again. If the problem persists, contact support.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      course,
      message: 'Course Created Successfully! 🎉',
      details: 'Your course has been created as a draft. You can publish it when you\'re ready.',
      next_steps: [
        'Review your course content',
        'Add lessons and materials',
        'Publish when ready'
      ],
      type: 'success'
    }, { status: 201 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: 'Server Error',
        message: 'We encountered an unexpected issue while creating your course.',
        details: 'Our team has been notified. Please try again in a few minutes.',
        type: 'server_error'
      },
      { status: 500 }
    );
  }
}
