import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { AdminService } from '@/services/adminService';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient();
    const { id: courseId } = await params;
    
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

    const updates = await request.json();

    // Validate level if provided
    if (updates.level && !['beginner', 'intermediate', 'advanced'].includes(updates.level)) {
      return NextResponse.json(
        { 
          error: 'Invalid Level',
          message: 'Level must be beginner, intermediate, or advanced.',
          type: 'validation_error'
        },
        { status: 400 }
      );
    }

    // Validate price if provided
    if (updates.price !== undefined && updates.price < 0) {
      return NextResponse.json(
        { 
          error: 'Invalid Price',
          message: 'Price cannot be negative.',
          type: 'validation_error'
        },
        { status: 400 }
      );
    }

    const { data: course, error } = await AdminService.updateCourse(courseId, updates);

    if (error) {
      console.error('Error updating course:', error);
      return NextResponse.json(
        { 
          error: 'Update Failed',
          message: 'Unable to update course.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      course,
      message: 'Course updated successfully!'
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

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient();
    const { id: courseId } = await params;
    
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

    const { error } = await AdminService.deleteCourse(courseId);

    if (error) {
      console.error('Error deleting course:', error);
      return NextResponse.json(
        { 
          error: 'Delete Failed',
          message: 'Unable to delete course.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      message: 'Course deleted successfully!'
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
