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
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const role = searchParams.get('role') as 'student' | 'instructor' | 'admin' | null;
    const search = searchParams.get('search');

    const filters: {
      role?: 'student' | 'instructor' | 'admin';
      search?: string;
    } = {};
    if (role) filters.role = role;
    if (search) filters.search = search;

    const { data: users, error } = await AdminService.getAllUsers(page, limit, filters);

    if (error) {
      console.error('Error fetching users:', error);
      return NextResponse.json(
        { 
          error: 'Failed to fetch users',
          message: 'Unable to retrieve user data.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      users,
      pagination: {
        page,
        limit,
        hasMore: users && users.length === limit
      }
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

    const { userId, newRole } = await request.json();

    if (!userId || !newRole) {
      return NextResponse.json(
        { 
          error: 'Missing Data',
          message: 'User ID and new role are required.',
          type: 'validation_error'
        },
        { status: 400 }
      );
    }

    if (!['student', 'instructor', 'admin'].includes(newRole)) {
      return NextResponse.json(
        { 
          error: 'Invalid Role',
          message: 'Role must be student, instructor, or admin.',
          type: 'validation_error'
        },
        { status: 400 }
      );
    }

    const { data: updatedUser, error } = await AdminService.updateUserRole(userId, newRole);

    if (error) {
      console.error('Error updating user role:', error);
      return NextResponse.json(
        { 
          error: 'Update Failed',
          message: 'Unable to update user role.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      user: updatedUser,
      message: `User role updated to ${newRole} successfully!`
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
