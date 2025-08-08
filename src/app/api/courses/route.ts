import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

interface CourseFilters {
  category?: string;
  level?: string;
  instructor?: string;
  featured?: boolean;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  limit?: number;
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { searchParams } = new URL(request.url);
    
    // Build filter object from search parameters
    const filters: CourseFilters = {};
    
    const category = searchParams.get('category');
    const level = searchParams.get('level');
    const instructor = searchParams.get('instructor');
    const featured = searchParams.get('featured');
    const search = searchParams.get('search');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const limit = searchParams.get('limit');

    if (category) filters.category = category;
    if (level) filters.level = level;
    if (instructor) filters.instructor = instructor;
    if (featured === 'true') filters.featured = true;
    if (search) filters.search = search;
    if (minPrice) filters.minPrice = parseFloat(minPrice);
    if (maxPrice) filters.maxPrice = parseFloat(maxPrice);
    if (limit) filters.limit = parseInt(limit);

    // Build dynamic query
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
    if (filters.category) {
      query = query.eq('category', filters.category);
    }
    
    if (filters.level) {
      query = query.eq('level', filters.level);
    }
    
    if (filters.instructor) {
      query = query.eq('instructor_id', filters.instructor);
    }
    
    if (filters.featured) {
      query = query.eq('is_featured', true);
    }
    
    if (filters.search) {
      query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
    }
    
    if (filters.minPrice !== undefined) {
      query = query.gte('price', filters.minPrice);
    }
    
    if (filters.maxPrice !== undefined) {
      query = query.lte('price', filters.maxPrice);
    }

    if (filters.limit) {
      query = query.limit(filters.limit);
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
      courses: courses || [],
      message: (courses?.length || 0) > 0 ? 
        `Found ${courses?.length} amazing course${courses?.length !== 1 ? 's' : ''} for you! 📚` : 
        'No courses found matching your criteria.',
      total_count: courses?.length || 0,
      applied_filters: filters,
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

    const courseData = {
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
    };

    const { data: course, error } = await supabase
      .from('courses')
      .insert(courseData)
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
