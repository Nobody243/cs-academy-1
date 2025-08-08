import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { AdminService } from '@/services/adminService';

export async function GET() {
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

    const { data: instructors, error } = await AdminService.getAllInstructors();

    if (error) {
      console.error('Error fetching instructors:', error);
      return NextResponse.json(
        { 
          error: 'Failed to fetch instructors',
          message: 'Unable to retrieve instructor data.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      instructors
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

    const { email, full_name, bio, expertise, avatar_url } = await request.json();

    if (!email || !full_name) {
      return NextResponse.json(
        { 
          error: 'Missing Required Fields',
          message: 'Email and full name are required.',
          type: 'validation_error'
        },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { 
          error: 'Invalid Email',
          message: 'Please provide a valid email address.',
          type: 'validation_error'
        },
        { status: 400 }
      );
    }

    const instructorData = {
      email,
      full_name,
      bio,
      expertise: expertise || [],
      avatar_url
    };

    const { data: instructor, error } = await AdminService.createInstructor(instructorData);

    if (error) {
      console.error('Error creating instructor:', error);
      
      // Check for duplicate email
      const pgError = error as { message?: string; code?: string };
      if (pgError?.message?.includes('duplicate') || pgError?.code === '23505') {
        return NextResponse.json(
          { 
            error: 'Email Already Exists',
            message: 'An account with this email already exists.',
            type: 'validation_error'
          },
          { status: 409 }
        );
      }

      return NextResponse.json(
        { 
          error: 'Creation Failed',
          message: 'Unable to create instructor account.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      instructor,
      message: 'Instructor created successfully! 🎉'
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
