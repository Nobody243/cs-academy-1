/**
 * Global Toast Provider
 * Manages toast notifications across the entire application
 */

'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { ToastContainer, useToast as useToastHook, ToastProps } from '@/components/ui/Toast';
import { ApiResponse } from '@/utils/api-responses';

interface ToastContextType {
  toasts: ToastProps[];
  addToast: (toast: Omit<ToastProps, 'id' | 'onClose'>) => string;
  removeToast: (id: string) => void;
  success: (title: string, message?: string, details?: string) => string;
  error: (title: string, message?: string, details?: string) => string;
  info: (title: string, message?: string, details?: string) => string;
  warning: (title: string, message?: string, details?: string) => string;
  loading: (title: string, message?: string) => string;
  // API response handlers
  handleApiResponse: (response: ApiResponse) => void;
  handleApiError: (error: { response?: { data: ApiResponse }; message?: string }) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

interface ToastProviderProps {
  children: ReactNode;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const toastHook = useToastHook();

  const handleApiResponse = (response: ApiResponse) => {
    if (response.success) {
      toastHook.success(
        response.message,
        response.details,
        response.next_steps ? `Next: ${response.next_steps.join(', ')}` : undefined
      );
    } else {
      const title = response.error || 'Error';
      toastHook.error(title, response.message, response.details);
    }
  };

  const handleApiError = (error: { response?: { data: ApiResponse }; message?: string }) => {
    console.error('API Error:', error);
    
    if (error?.response?.data) {
      handleApiResponse(error.response.data);
    } else if (error?.message) {
      toastHook.error('Network Error', error.message, 'Please check your connection and try again.');
    } else {
      toastHook.error(
        'Unexpected Error',
        'Something went wrong. Please try again.',
        'If the problem persists, please contact support.'
      );
    }
  };

  const contextValue: ToastContextType = {
    ...toastHook,
    handleApiResponse,
    handleApiError
  };

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <ToastContainer toasts={toastHook.toasts} onClose={toastHook.removeToast} />
    </ToastContext.Provider>
  );
};

// Convenience hooks for specific use cases
export const useAuthToast = () => {
  const { success, error } = useToast();

  return {
    signInSuccess: () => success(
      'Welcome back! 🎉',
      'You have successfully signed in to your account.',
      'Ready to continue your learning journey?'
    ),
    signUpSuccess: () => success(
      'Account created! 🚀',
      'Please check your email for verification instructions.',
      'Once verified, you can start exploring our courses.'
    ),
    signOutSuccess: () => success(
      'Signed out successfully! 👋',
      'Come back soon to continue learning.',
      'Your progress has been saved.'
    ),
    authError: (message: string) => error(
      'Authentication Failed',
      message,
      'Please check your credentials and try again.'
    )
  };
};

export const useCourseToast = () => {
  const { success, error, loading } = useToast();

  return {
    enrollSuccess: (courseName: string) => success(
      'Welcome to the course! 🎓',
      `You're now enrolled in "${courseName}".`,
      'Access your course materials from your dashboard.'
    ),
    enrollError: (message: string) => error(
      'Enrollment Failed',
      message,
      'Please try again or contact support if the issue persists.'
    ),
    createSuccess: () => success(
      'Course created! ✨',
      'Your course has been created successfully.',
      'You can now add content and publish it when ready.'
    ),
    enrolling: (courseName: string) => loading(
      'Enrolling in course...',
      `Processing your enrollment in "${courseName}"`
    )
  };
};

export const useDatabaseToast = () => {
  const { success, error, warning, info } = useToast();

  return {
    connected: () => success(
      'Database Connected ✅',
      'All systems are operational.',
      'Your data is secure and up to date.'
    ),
    connecting: () => info(
      'Connecting to Database... ⏳',
      'Please wait while we establish a secure connection.',
      'This usually takes just a few seconds.'
    ),
    disconnected: () => error(
      'Connection Lost ❌',
      'Database connection has been interrupted.',
      'We\'re working to restore the connection automatically.'
    ),
    slowQuery: () => warning(
      'Processing... 🔄',
      'This request is taking longer than usual.',
      'Thank you for your patience. Complex queries may take time.'
    ),
    syncSuccess: () => success(
      'Data Synchronized ✅',
      'Your data has been synchronized successfully.',
      'All changes are now saved across all your devices.'
    )
  };
};
