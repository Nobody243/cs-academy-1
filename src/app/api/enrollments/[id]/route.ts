import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { EnrollmentsService } from '@/services/enrollmentsService';

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

export async function PUT(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const supabase = await createClient();

    // Check if user is authenticated
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json(
        { 
          error: 'Authentication Required',
          message: 'Please sign in to update your progress.',
          details: 'You need to be logged in to track your learning progress.',
          type: 'authentication_error'
        },
        { status: 401 }
      );
    }

    const { progress } = await request.json();

    if (progress === undefined || progress < 0 || progress > 100) {
      return NextResponse.json(
        { 
          error: 'Invalid Progress Value',
          message: 'Progress must be between 0 and 100.',
          details: 'Please provide a valid progress percentage.',
          type: 'validation_error'
        },
        { status: 400 }
      );
    }

    // Update progress using service
    const { data: enrollment, error } = await EnrollmentsService.updateProgress(
      id, 
      progress
    );

    if (error) {
      console.error('Error updating progress:', error);
      return NextResponse.json(
        { 
          error: 'Progress Update Failed',
          message: 'We couldn\'t update your progress at this time.',
          details: 'Please try again in a few moments.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      enrollment,
      message: 'Progress Updated Successfully! 📈',
      details: `Your progress has been updated to ${progress}%.`,
      type: 'success'
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: 'Server Error',
        message: 'We encountered an issue while updating your progress.',
        details: 'Our team has been notified. Please try again in a few minutes.',
        type: 'server_error'
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const supabase = await createClient();

    // Check if user is authenticated
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return NextResponse.json(
        { 
          error: 'Authentication Required',
          message: 'Please sign in to unenroll from courses.',
          details: 'You need to be logged in to manage your enrollments.',
          type: 'authentication_error'
        },
        { status: 401 }
      );
    }

    // Unenroll using service
    const { error } = await EnrollmentsService.unenrollFromCourse(user.id, id);

    if (error) {
      console.error('Error unenrolling:', error);
      return NextResponse.json(
        { 
          error: 'Unenrollment Failed',
          message: 'We couldn\'t process your unenrollment at this time.',
          details: 'Please try again in a few moments or contact support.',
          type: 'database_error'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      message: 'Successfully Unenrolled',
      details: 'You have been removed from the course.',
      type: 'success'
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: 'Server Error',
        message: 'We encountered an issue while processing your unenrollment.',
        details: 'Our team has been notified. Please try again in a few minutes.',
        type: 'server_error'
      },
      { status: 500 }
    );
  }
}
