import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { email, password, full_name, role = 'student' } = await request.json();

    if (!email || !password || !full_name) {
      return NextResponse.json(
        { 
          error: 'Registration Information Required',
          message: 'Please fill in all required fields to create your account.',
          details: 'We need your email, password, and full name to set up your learning journey.',
          missing_fields: [
            !email && 'email',
            !password && 'password', 
            !full_name && 'full_name'
          ].filter(Boolean),
          type: 'validation_error'
        },
        { status: 400 }
      );
    }

    // Sign up the user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name,
          role,
        },
      },
    });

    if (authError) {
      console.error('Auth error:', authError);
      
      let userMessage = 'Registration Failed';
      let userDetails = 'Please check your information and try again.';
      
      if (authError.message.includes('already registered')) {
        userMessage = 'Account Already Exists';
        userDetails = 'An account with this email already exists. Try signing in instead.';
      } else if (authError.message.includes('Password should be')) {
        userMessage = 'Password Requirements Not Met';
        userDetails = 'Please choose a stronger password with at least 6 characters.';
      } else if (authError.message.includes('Invalid email')) {
        userMessage = 'Invalid Email Address';
        userDetails = 'Please enter a valid email address.';
      }
      
      return NextResponse.json(
        { 
          error: userMessage,
          message: userDetails,
          type: 'registration_error'
        },
        { status: 400 }
      );
    }

    if (!authData.user) {
      return NextResponse.json(
        { 
          error: 'Account Creation Failed',
          message: 'We couldn\'t create your account at this time.',
          details: 'Please try again in a few moments. If the problem persists, contact our support team.',
          type: 'server_error'
        },
        { status: 500 }
      );
    }

    // Create profile in the profiles table
    const { error: profileError } = await supabase
      .from('profiles')
      .insert({
        id: authData.user.id,
        email,
        full_name,
        role,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

    if (profileError) {
      console.error('Profile creation error:', profileError);
      // Don't return error here as the user is already created
      // Just log it for debugging
    }

    return NextResponse.json({
      success: true,
      message: 'Welcome to CS Academy! 🚀',
      details: 'Your account has been created successfully. Please check your email for a verification link to complete your registration.',
      user: {
        id: authData.user.id,
        email: authData.user.email,
        full_name,
        role,
      },
      next_steps: [
        'Check your email for a verification link',
        'Click the verification link to activate your account',
        'Sign in and start your learning journey'
      ],
      type: 'success'
    }, { status: 201 });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: 'Server Error',
        message: 'We encountered an unexpected issue during registration.',
        details: 'Our team has been notified and is working to resolve this issue. Please try again in a few minutes.',
        type: 'server_error'
      },
      { status: 500 }
    );
  }
}
