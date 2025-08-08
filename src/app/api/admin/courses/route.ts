import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { AdminService } from '@/services/adminService';

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    
    // Check if user is authenticated
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json(
        { 
          error: 'Authentication Required',
          message: 'Please sign in to access admin features.',
          type: 'authentication_error'
        },
        { status: 401 }
      );
    }

    // Verify admin role
    const { isAdmin, error: roleError } = await AdminService.verifyAdminRole(user.id);
    
    if (roleError || !isAdmin) {
      return NextResponse.json(
        { 
          error: 'Access Denied',
          message: 'Administrator privileges required.',
          type: 'authorization_error'
        },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);
    const filters: {
      is_published?: boolean;
      level?: string;
      category?: string;
      instructor_id?: string;
      search?: string;
    } = {};
    
    const isPublished = searchParams.get('is_published');
    if (isPublished !== null) {
      filters.is_published = isPublished === 'true';
    }
    
    const level = searchParams.get('level');
    if (level) filters.level = level;
    
    const category = searchParams.get('category');
    if (category) filters.category = category;
    
    const instructor_id = searchParams.get('instructor_id');
    if (instructor_id) filters.instructor_id = instructor_id;
    
    const search = searchParams.get('search');
    if (search) filters.search = search;

    const { data: courses, error } = await AdminService.getAllCoursesAdmin(filters);

    if (error) {
      console.error('Error fetching courses:', error);
      return NextResponse.json(
        { 
          error: 'Failed to fetch courses',
          message: 'Unable to retrieve course data.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      courses
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: 'Server Error',
        message: 'An unexpected error occurred.',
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
          message: 'Please sign in to access admin features.',
          type: 'authentication_error'
        },
        { status: 401 }
      );
    }

    // Verify admin role
    const { isAdmin, error: roleError } = await AdminService.verifyAdminRole(user.id);
    
    if (roleError || !isAdmin) {
      return NextResponse.json(
        { 
          error: 'Access Denied',
          message: 'Administrator privileges required.',
          type: 'authorization_error'
        },
        { status: 403 }
      );
    }

    const courseData = await request.json();

    // Validate required fields
    const requiredFields = ['title', 'description', 'instructor_id', 'instructor_name', 'duration', 'level', 'price', 'category'];
    const missingFields = requiredFields.filter(field => !courseData[field] && courseData[field] !== 0);

    if (missingFields.length > 0) {
      return NextResponse.json(
        { 
          error: 'Missing Required Fields',
          message: `Please provide: ${missingFields.join(', ')}`,
          type: 'validation_error'
        },
        { status: 400 }
      );
    }

    // Validate level
    if (!['beginner', 'intermediate', 'advanced'].includes(courseData.level)) {
      return NextResponse.json(
        { 
          error: 'Invalid Level',
          message: 'Level must be beginner, intermediate, or advanced.',
          type: 'validation_error'
        },
        { status: 400 }
      );
    }

    // Validate price
    if (courseData.price < 0) {
      return NextResponse.json(
        { 
          error: 'Invalid Price',
          message: 'Price cannot be negative.',
          type: 'validation_error'
        },
        { status: 400 }
      );
    }

    const { data: course, error } = await AdminService.createCourse(courseData);

    if (error) {
      console.error('Error creating course:', error);
      return NextResponse.json(
        { 
          error: 'Creation Failed',
          message: 'Unable to create course.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      course,
      message: 'Course created successfully! 🎉'
    }, { status: 201 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: 'Server Error',
        message: 'An unexpected error occurred.',
        type: 'server_error'
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const supabase = await createClient();
    
    // Check if user is authenticated
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json(
        { 
          error: 'Authentication Required',
          message: 'Please sign in to access admin features.',
          type: 'authentication_error'
        },
        { status: 401 }
      );
    }

    // Verify admin role
    const { isAdmin, error: roleError } = await AdminService.verifyAdminRole(user.id);
    
    if (roleError || !isAdmin) {
      return NextResponse.json(
        { 
          error: 'Access Denied',
          message: 'Administrator privileges required.',
          type: 'authorization_error'
        },
        { status: 403 }
      );
    }

    const { courseIds, isPublished } = await request.json();

    if (!courseIds || !Array.isArray(courseIds) || courseIds.length === 0) {
      return NextResponse.json(
        { 
          error: 'Invalid Course IDs',
          message: 'Please provide valid course IDs.',
          type: 'validation_error'
        },
        { status: 400 }
      );
    }

    if (typeof isPublished !== 'boolean') {
      return NextResponse.json(
        { 
          error: 'Invalid Status',
          message: 'Please specify publish status.',
          type: 'validation_error'
        },
        { status: 400 }
      );
    }

    const { data: courses, error } = await AdminService.bulkUpdateCourseStatus(courseIds, isPublished);

    if (error) {
      console.error('Error updating course status:', error);
      return NextResponse.json(
        { 
          error: 'Update Failed',
          message: 'Unable to update course status.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      courses,
      message: `${courseIds.length} course(s) ${isPublished ? 'published' : 'unpublished'} successfully!`
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: 'Server Error',
        message: 'An unexpected error occurred.',
        type: 'server_error'
      },
      { status: 500 }
    );
  }
}
