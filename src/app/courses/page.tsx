'use client';

import React, { useState } from 'react';
import { ProtectedRoute } from '@/components/common';
import CoursesHeader from '@/components/sections/courses/CoursesHeader';
import CourseGrid from '@/components/sections/courses/CourseGrid';

const sampleCourses = [
  {
    id: 1,
    title: 'Web Development Fundamentals',
    slug: 'web-development-fundamentals',
    description: 'Learn the basics of HTML, CSS, and JavaScript to start your web development journey.',
    image: '/courses/web-basics.jpg',
    instructor: 'John Smith',
    duration: '8 weeks',
    level: 'Beginner',
    students: 1250,
    rating: 4.8,
    price: 99,
    originalPrice: 149,
    category: 'Web Development',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    featured: false
  },
  {
    id: 2,
    title: 'React for Beginners',
    slug: 'react-for-beginners',
    description: 'Master React.js and build modern, interactive user interfaces.',
    image: '/courses/react.jpg',
    instructor: 'Jane Doe',
    duration: '10 weeks',
    level: 'Beginner',
    students: 980,
    rating: 4.9,
    price: 149,
    originalPrice: 199,
    category: 'Frontend',
    technologies: ['React', 'JavaScript', 'HTML'],
    featured: false
  },
  {
    id: 3,
    title: 'Node.js Backend Development',
    slug: 'nodejs-backend-development',
    description: 'Build scalable backend applications with Node.js and Express.',
    image: '/courses/nodejs.jpg',
    instructor: 'Mike Johnson',
    duration: '12 weeks',
    level: 'Intermediate',
    students: 756,
    rating: 4.7,
    price: 129,
    originalPrice: 179,
    category: 'Backend',
    technologies: ['Node.js', 'Express', 'MongoDB'],
    featured: false
  },
  {
    id: 4,
    title: 'Database Design & SQL',
    slug: 'database-design-sql',
    description: 'Learn database fundamentals and SQL to manage data effectively.',
    image: '/courses/database.jpg',
    instructor: 'Sarah Wilson',
    duration: '6 weeks',
    level: 'Beginner',
    students: 1100,
    rating: 4.6,
    price: 89,
    originalPrice: 129,
    category: 'Database',
    technologies: ['SQL', 'PostgreSQL', 'MySQL'],
    featured: false
  }
];

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredCourses = sampleCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 dark:bg-slate-950 py-8 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CoursesHeader 
            onSearchChange={setSearchQuery}
            onCategoryFilter={setSelectedCategory}
            selectedCategory={selectedCategory}
          />
          <CourseGrid 
            courses={filteredCourses}
          />
        </div>
      </div>
    </ProtectedRoute>
  );
}
