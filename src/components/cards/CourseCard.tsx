'use client';

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Clock, 
  Users, 
  Star,
} from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  duration: string;
  students: number;
  rating: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}

interface CourseCardProps {
  course: Course;
  onEnrollClick: (courseId: string) => void;
}

export default function CourseCard({ course, onEnrollClick }: CourseCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="outline">{course.level}</Badge>
          <div className="flex items-center text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="ml-1 text-sm text-gray-600">{course.rating}</span>
          </div>
        </div>
        
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {course.title}
        </h3>
        
        <p className="text-gray-600 mb-4 line-clamp-3">
          {course.description}
        </p>
        
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            {course.duration}
          </div>
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1" />
            {course.students.toLocaleString()} students
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-blue-600">
            ${course.price}
          </span>
          <Button 
            onClick={() => onEnrollClick(course.id)}
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            Learn More
          </Button>
        </div>
      </div>
    </div>
  );
}
