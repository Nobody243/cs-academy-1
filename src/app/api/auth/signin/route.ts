import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { 
          error: 'Authentication Required', 
          message: 'Please provide both your email address and password to sign in.',
          details: 'Both email and password fields are required for secure authentication.',
          type: 'validation_error'
        },
        { status: 400 }
      );
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error('Sign in error:', error);
      
      // Provide more specific error messages
      let userMessage = 'Sign In Failed';
      let userDetails = 'Please check your credentials and try again.';
      
      if (error.message.includes('Invalid login credentials')) {
        userMessage = 'Invalid Credentials';
        userDetails = 'The email or password you entered is incorrect. Please double-check and try again.';
      } else if (error.message.includes('Email not confirmed')) {
        userMessage = 'Email Verification Required';
        userDetails = 'Please check your email and click the verification link before signing in.';
      } else if (error.message.includes('Too many requests')) {
        userMessage = 'Too Many Attempts';
        userDetails = 'Please wait a few minutes before trying to sign in again.';
      }
      
      return NextResponse.json(
        { 
          error: userMessage,
          message: userDetails,
          type: 'authentication_error'
        },
        { status: 401 }
      );
    }

    // Get user profile
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .single();

    if (profileError) {
      console.error('Profile fetch error:', profileError);
    }

    return NextResponse.json({
      success: true,
      message: 'Welcome Back! 🎉',
      details: 'You have successfully signed in to your account.',
      user: data.user,
      profile: profile || null,
      session: data.session,
      type: 'success'
    });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        error: 'Server Error',
        message: 'We encountered an unexpected issue. Please try again in a moment.',
        details: 'Our team has been notified and is working to resolve this issue.',
        type: 'server_error'
      },
      { status: 500 }
    );
  }
}
