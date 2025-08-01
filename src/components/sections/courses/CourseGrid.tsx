'use client';

import React from 'react';
import CourseCard from '@/components/shared/CourseCard';
import { BookOpen } from 'lucide-react';

interface Course {
  id: number;
  title: string;
  slug: string;
  description: string;
  image: string;
  instructor: string;
  duration: string;
  level: string;
  students: number;
  rating: number;
  price: number;
  technologies: string[];
  featured: boolean;
  category: string;
}

interface CourseGridProps {
  courses: Course[];
}

export default function CourseGrid({ courses }: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <div className="text-center py-12">
        <BookOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
        <p className="text-gray-600">
          Try adjusting your search or filter criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
        />
      ))}
    </div>
  );
}
