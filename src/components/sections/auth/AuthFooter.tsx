'use client';

import React from 'react';
import Link from 'next/link';

interface AuthFooterProps {
  type: 'signin' | 'signup';
}

export default function AuthFooter({ type }: AuthFooterProps) {
  return (
    <div className="mt-6 text-center text-sm">
      {type === 'signin' ? (
        <p className="text-gray-600">
          Don&apos;t have an account?{' '}
          <Link href="/auth/signup" className="text-teal-600 hover:text-teal-700 font-medium">
            Sign up
          </Link>
        </p>
      ) : (
        <p className="text-gray-600">
          Already have an account?{' '}
          <Link href="/auth/signin" className="text-teal-600 hover:text-teal-700 font-medium">
            Sign in
          </Link>
        </p>
      )}
    </div>
  );
}
