'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, ExternalLink, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function SupabaseSetupPage() {
  const [copied, setCopied] = useState(false);

  const envTemplate = `# Supabase Configuration - Your Actual Values
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key_here
SUPABASE_SERVICE_ROLE_KEY=your_supabase_key_here
NEXT_PUBLIC_SITE_URL=http://localhost:3001`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(envTemplate);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-6">
        <div className="text-center">
          <AlertTriangle className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Supabase Setup Required
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            To use this application, you need to configure your Supabase project credentials.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 bg-blue-600 text-white rounded-full text-sm font-bold">
                  1
                </span>
                Create Supabase Project
              </CardTitle>
              <CardDescription>
                Set up a new project in Supabase dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="space-y-2 text-sm">
                <li>• Go to <a href="https://supabase.com" className="text-blue-600 hover:underline" target="_blank" rel="noopener">supabase.com</a></li>
                <li>• Sign up/Sign in</li>
                <li>• Click &quot;New Project&quot;</li>
                <li>• Enter project details</li>
                <li>• Wait for project creation</li>
              </ol>
              <Button 
                className="w-full mt-4" 
                variant="outline"
                onClick={() => window.open('https://supabase.com/dashboard', '_blank')}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Open Supabase Dashboard
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 bg-blue-600 text-white rounded-full text-sm font-bold">
                  2
                </span>
                Get API Credentials
              </CardTitle>
              <CardDescription>
                Copy your project URL and API keys
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="space-y-2 text-sm">
                <li>• Go to Settings → API</li>
                <li>• Copy Project URL</li>
                <li>• Copy anon/public key</li>
                <li>• Copy service_role key</li>
              </ol>
              <Button 
                className="w-full mt-4" 
                variant="outline"
                onClick={() => window.open('https://supabase.com/dashboard/project/_/settings/api', '_blank')}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Open API Settings
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 bg-blue-600 text-white rounded-full text-sm font-bold">
                3
              </span>
              Update Environment Variables
            </CardTitle>
            <CardDescription>
              Replace the values in your .env.local file
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Copy this template and update your <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">.env.local</code> file:
              </p>
              
              <div className="relative">
                <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{envTemplate}</code>
                </pre>
                <Button
                  onClick={copyToClipboard}
                  size="sm"
                  variant="outline"
                  className="absolute top-2 right-2"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 mr-1" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-1" />
                      Copy
                    </>
                  )}
                </Button>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-medium text-yellow-800 dark:text-yellow-200 mb-1">
                      Important Notes:
                    </p>
                    <ul className="text-yellow-700 dark:text-yellow-300 space-y-1">
                      <li>• All your Supabase credentials are ready to use</li>
                      <li>• Simply copy this template to your .env.local file</li>
                      <li>• Do not include quotes around the values</li>
                      <li>• Make sure there are no trailing spaces</li>
                      <li>• Restart your development server after updating</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 bg-blue-600 text-white rounded-full text-sm font-bold">
                4
              </span>
              Set Up Database Schema
            </CardTitle>
            <CardDescription>
              Create the required tables and security policies
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              After updating your environment variables, run the database setup:
            </p>
            <ol className="space-y-2 text-sm">
              <li>• Go to your Supabase dashboard</li>
              <li>• Navigate to SQL Editor</li>
              <li>• Copy the SQL schema from <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">SUPABASE_QUICK_SETUP.md</code></li>
              <li>• Run the SQL to create tables and policies</li>
            </ol>
          </CardContent>
        </Card>

        <div className="text-center">
          <Button 
            onClick={() => window.location.reload()}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            I&apos;ve Updated My Environment Variables
          </Button>
          <p className="text-xs text-gray-500 mt-2">
            This will refresh the page to check your configuration
          </p>
        </div>
      </div>
    </div>
  );
}
