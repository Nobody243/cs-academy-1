/**
 * API Response Utilities
 * Provides consistent, beautiful, and user-friendly API responses
 */

export interface ApiResponse<T = unknown> {
  success?: boolean;
  error?: string;
  message: string;
  details?: string;
  data?: T;
  type: 'success' | 'error' | 'validation_error' | 'authentication_error' | 
        'authorization_error' | 'resource_error' | 'database_error' | 'server_error';
  next_steps?: string[];
  missing_fields?: string[];
  total_count?: number;
  [key: string]: unknown;
}

export class ApiResponseBuilder {
  /**
   * Success responses with beautiful messaging
   */
  static success<T>(data: T, message: string, details?: string, additionalData?: Record<string, unknown>): ApiResponse<T> {
    return {
      success: true,
      message,
      details,
      data,
      type: 'success',
      ...additionalData
    };
  }

  /**
   * Authentication errors
   */
  static authRequired(message = 'Authentication Required', details = 'Please sign in to continue.'): ApiResponse {
    return {
      error: message,
      message: details,
      details: 'You need to be logged in to access this resource.',
      type: 'authentication_error'
    };
  }

  /**
   * Validation errors
   */
  static validationError(message: string, details: string, missingFields?: string[]): ApiResponse {
    return {
      error: message,
      message: details,
      type: 'validation_error',
      ...(missingFields && { missing_fields: missingFields })
    };
  }

  /**
   * Resource not found errors
   */
  static notFound(resource: string, details?: string): ApiResponse {
    return {
      error: `${resource} Not Found`,
      message: details || `The requested ${resource.toLowerCase()} could not be found.`,
      details: 'Please check the resource identifier and try again.',
      type: 'resource_error'
    };
  }

  /**
   * Database errors
   */
  static databaseError(operation: string, details?: string): ApiResponse {
    return {
      error: `${operation} Failed`,
      message: details || `We encountered an issue while ${operation.toLowerCase()}.`,
      details: 'Please try again in a few moments. If the problem persists, contact support.',
      type: 'database_error'
    };
  }

  /**
   * Server errors
   */
  static serverError(details?: string): ApiResponse {
    return {
      error: 'Server Error',
      message: details || 'We encountered an unexpected issue.',
      details: 'Our team has been notified and is working to resolve this issue.',
      type: 'server_error'
    };
  }

  /**
   * Already exists errors
   */
  static alreadyExists(resource: string, action?: string): ApiResponse {
    return {
      error: `${resource} Already Exists`,
      message: `This ${resource.toLowerCase()} already exists.`,
      details: action || 'Please check your information or try a different approach.',
      type: 'validation_error'
    };
  }
}

/**
 * Database status messages
 */
export class DatabaseMessages {
  static connected = {
    message: 'Database Connected Successfully! ✅',
    details: 'All systems are operational and ready to serve your requests.',
    type: 'success' as const
  };

  static connecting = {
    message: 'Connecting to Database... ⏳',
    details: 'Please wait while we establish a secure connection.',
    type: 'info' as const
  };

  static disconnected = {
    message: 'Database Connection Lost ❌',
    details: 'We\'re working to restore the connection. Please try again in a moment.',
    type: 'error' as const
  };

  static slowQuery = {
    message: 'Query Processing... 🔄',
    details: 'This request is taking longer than usual. Thank you for your patience.',
    type: 'warning' as const
  };
}

/**
 * User-friendly error messages for common Supabase errors
 */
export function formatSupabaseError(error: { message?: string }): { message: string; details: string } {
  const errorMessage = error?.message?.toLowerCase() || '';

  if (errorMessage.includes('invalid login credentials')) {
    return {
      message: 'Invalid Credentials',
      details: 'The email or password you entered is incorrect. Please double-check and try again.'
    };
  }

  if (errorMessage.includes('email not confirmed')) {
    return {
      message: 'Email Verification Required',
      details: 'Please check your email and click the verification link before signing in.'
    };
  }

  if (errorMessage.includes('user already registered')) {
    return {
      message: 'Account Already Exists',
      details: 'An account with this email already exists. Try signing in instead.'
    };
  }

  if (errorMessage.includes('password should be')) {
    return {
      message: 'Password Requirements Not Met',
      details: 'Please choose a stronger password with at least 6 characters.'
    };
  }

  if (errorMessage.includes('invalid email')) {
    return {
      message: 'Invalid Email Address',
      details: 'Please enter a valid email address.'
    };
  }

  if (errorMessage.includes('too many requests')) {
    return {
      message: 'Too Many Attempts',
      details: 'Please wait a few minutes before trying again.'
    };
  }

  if (errorMessage.includes('row level security')) {
    return {
      message: 'Access Denied',
      details: 'You don\'t have permission to access this resource.'
    };
  }

  if (errorMessage.includes('foreign key')) {
    return {
      message: 'Related Data Missing',
      details: 'This action requires related data that doesn\'t exist.'
    };
  }

  if (errorMessage.includes('unique constraint')) {
    return {
      message: 'Duplicate Entry',
      details: 'This information already exists in our system.'
    };
  }

  // Default fallback
  return {
    message: 'Database Error',
    details: 'We encountered an issue with the database. Please try again.'
  };
}

/**
 * Toast notification helpers
 */
export const ToastMessages = {
  auth: {
    signInSuccess: {
      message: 'Welcome back! 🎉',
      details: 'You have successfully signed in to your account.'
    },
    signUpSuccess: {
      message: 'Account created successfully! 🚀',
      details: 'Please check your email for verification instructions.'
    },
    signOutSuccess: {
      message: 'Signed out successfully! 👋',
      details: 'Come back soon to continue your learning journey.'
    }
  },
  course: {
    enrollSuccess: {
      message: 'Welcome to the course! 🎓',
      details: 'Your learning journey begins now. Access your materials anytime.'
    },
    createSuccess: {
      message: 'Course created successfully! ✨',
      details: 'Your course is ready. You can publish it when you\'re satisfied with the content.'
    }
  },
  general: {
    saveSuccess: {
      message: 'Changes saved! ✅',
      details: 'Your updates have been saved successfully.'
    },
    deleteSuccess: {
      message: 'Item deleted! 🗑️',
      details: 'The item has been permanently removed.'
    }
  }
};
