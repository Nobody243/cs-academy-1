import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { AdminService } from '@/services/adminService';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient();
    const { id: instructorId } = await params;
    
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

    const { data: instructor, error } = await AdminService.updateInstructor(instructorId, updates);

    if (error) {
      console.error('Error updating instructor:', error);
      return NextResponse.json(
        { 
          error: 'Update Failed',
          message: 'Unable to update instructor.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      instructor,
      message: 'Instructor updated successfully!'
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
    const { id: instructorId } = await params;
    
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

    const { error } = await AdminService.deleteInstructor(instructorId);

    if (error) {
      console.error('Error deleting instructor:', error);
      return NextResponse.json(
        { 
          error: 'Delete Failed',
          message: 'Unable to delete instructor.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      message: 'Instructor deleted successfully!'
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
