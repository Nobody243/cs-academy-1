/**
 * API Status Dashboard Component
 * Demonstrates beautiful API and database messaging
 */

'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast, useAuthToast, useCourseToast, useDatabaseToast } from '@/providers/ToastProvider';
import { 
  Database, 
  Server, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  RefreshCw,
  Users,
  BookOpen,
  MessageSquare
} from 'lucide-react';

const ApiStatusDashboard: React.FC = () => {
  const [apiStatus, setApiStatus] = useState<'online' | 'offline' | 'slow'>('online');
  const [dbStatus, setDbStatus] = useState<'connected' | 'connecting' | 'disconnected'>('connected');
  
  const toast = useToast();
  const authToast = useAuthToast();
  const courseToast = useCourseToast();
  const dbToast = useDatabaseToast();

  const handleApiTest = async () => {
    toast.loading('Testing API Connection...', 'Checking all endpoints');
    
    // Simulate API call
    setTimeout(() => {
      // Remove loading toast (commented out as method doesn't exist)
      if (Math.random() > 0.3) {
        toast.success(
          'API Test Successful! ✅',
          'All endpoints are responding correctly.',
          'Response time: 120ms • All systems operational'
        );
        setApiStatus('online');
      } else {
        toast.error(
          'API Test Failed ❌',
          'Some endpoints are not responding.',
          'Please check your network connection or try again later.'
        );
        setApiStatus('offline');
      }
    }, 2000);
  };

  const handleDbTest = async () => {
    setDbStatus('connecting');
    dbToast.connecting();
    
    // Simulate database connection
    setTimeout(() => {
      if (Math.random() > 0.2) {
        setDbStatus('connected');
        dbToast.connected();
      } else {
        setDbStatus('disconnected');
        dbToast.disconnected();
      }
    }, 1500);
  };

  const simulateSlowQuery = () => {
    dbToast.slowQuery();
    setTimeout(() => {
      toast.success(
        'Query Completed! 🎉',
        'Complex data analysis finished successfully.',
        'Processed 10,000+ records in 3.2 seconds'
      );
    }, 3000);
  };

  const testAuthFlow = () => {
    const loadingId = toast.loading('Signing in...', 'Authenticating your credentials');
    
    setTimeout(() => {
      toast.removeToast(loadingId);
      if (Math.random() > 0.3) {
        authToast.signInSuccess();
      } else {
        authToast.authError('Invalid email or password. Please check your credentials.');
      }
    }, 1500);
  };

  const testCourseEnrollment = () => {
    const courseName = 'Advanced React Patterns';
    courseToast.enrolling(courseName);
    
    setTimeout(() => {
      if (Math.random() > 0.2) {
        courseToast.enrollSuccess(courseName);
      } else {
        courseToast.enrollError('This course is currently at capacity. Please try again later.');
      }
    }, 2000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
      case 'connected':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'offline':
      case 'disconnected':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'connecting':
        return <RefreshCw className="w-4 h-4 text-yellow-500 animate-spin" />;
      case 'slow':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
      case 'connected':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'offline':
      case 'disconnected':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'connecting':
      case 'slow':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="space-y-6 p-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          API & Database Status Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Experience our beautiful and user-friendly API messaging system
        </p>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* API Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="w-5 h-5" />
              API Status
            </CardTitle>
            <CardDescription>
              Current status of our API endpoints
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <Badge className={getStatusColor(apiStatus)}>
                {getStatusIcon(apiStatus)}
                <span className="ml-1 capitalize">{apiStatus}</span>
              </Badge>
              <div className="text-sm text-gray-500">
                Last checked: {new Date().toLocaleTimeString()}
              </div>
            </div>
            <Button onClick={handleApiTest} className="w-full">
              Test API Connection
            </Button>
          </CardContent>
        </Card>

        {/* Database Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              Database Status
            </CardTitle>
            <CardDescription>
              Connection status with our database
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <Badge className={getStatusColor(dbStatus)}>
                {getStatusIcon(dbStatus)}
                <span className="ml-1 capitalize">{dbStatus}</span>
              </Badge>
              <div className="text-sm text-gray-500">
                {dbStatus === 'connected' ? '< 10ms latency' : 'Testing...'}
              </div>
            </div>
            <div className="space-y-2">
              <Button onClick={handleDbTest} className="w-full">
                Test Database Connection
              </Button>
              <Button onClick={simulateSlowQuery} variant="outline" className="w-full">
                Simulate Complex Query
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Demo Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Interactive Message Demos
          </CardTitle>
          <CardDescription>
            Try our beautiful notification system with realistic scenarios
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Users className="w-4 h-4" />
                Authentication
              </h4>
              <div className="space-y-2">
                <Button onClick={testAuthFlow} variant="outline" className="w-full text-sm">
                  Test Sign In
                </Button>
                <Button onClick={authToast.signUpSuccess} variant="outline" className="w-full text-sm">
                  Success Message
                </Button>
                <Button onClick={authToast.signOutSuccess} variant="outline" className="w-full text-sm">
                  Sign Out Message
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Course Actions
              </h4>
              <div className="space-y-2">
                <Button onClick={testCourseEnrollment} variant="outline" className="w-full text-sm">
                  Test Enrollment
                </Button>
                <Button onClick={courseToast.createSuccess} variant="outline" className="w-full text-sm">
                  Course Created
                </Button>
                <Button 
                  onClick={() => courseToast.enrollError('Course is full')} 
                  variant="outline" 
                  className="w-full text-sm"
                >
                  Enrollment Error
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Database className="w-4 h-4" />
                Database Events
              </h4>
              <div className="space-y-2">
                <Button onClick={dbToast.syncSuccess} variant="outline" className="w-full text-sm">
                  Data Sync
                </Button>
                <Button onClick={dbToast.connecting} variant="outline" className="w-full text-sm">
                  Connecting
                </Button>
                <Button onClick={dbToast.disconnected} variant="outline" className="w-full text-sm">
                  Connection Lost
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Information */}
      <Card>
        <CardHeader>
          <CardTitle>Enhanced User Experience</CardTitle>
          <CardDescription>
            Our improved API messaging system provides:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h5 className="font-semibold mb-2">✨ Beautiful Messages</h5>
              <ul className="space-y-1 text-gray-600 dark:text-gray-400">
                <li>• Clear, friendly error messages</li>
                <li>• Contextual success notifications</li>
                <li>• Progress indicators for long operations</li>
                <li>• Actionable next steps</li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-2">🚀 Enhanced UX</h5>
              <ul className="space-y-1 text-gray-600 dark:text-gray-400">
                <li>• Consistent messaging across all APIs</li>
                <li>• Detailed error context and solutions</li>
                <li>• Celebration of user achievements</li>
                <li>• Real-time status updates</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ApiStatusDashboard;
