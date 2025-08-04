'use client';

import React from 'react';
import { CourseCard } from '@/components/shared';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const featuredCourses = [
  {
    id: 1,
    title: 'Full Stack Web Development',
    slug: 'full-stack-web-development',
    description: 'Learn modern web development with React, Node.js, and databases. Build real-world applications from scratch.',
    image: '/courses/web-dev.jpg',
    instructor: 'Sarah Johnson',
    duration: '12 weeks',
    level: 'Beginner',
    students: 1250,
    rating: 4.9,
    price: 199,
    originalPrice: 299,
    category: 'Web Development',
    technologies: ['React', 'Node.js', 'MongoDB'],
    featured: true
  },
  {
    id: 2,
    title: 'Data Structures & Algorithms',
    slug: 'data-structures-algorithms',
    description: 'Master the fundamentals of computer science with comprehensive DSA training and real-world problem solving.',
    image: '/courses/dsa.jpg',
    instructor: 'Dr. Michael Chen',
    duration: '10 weeks', 
    level: 'Intermediate',
    students: 980,
    rating: 4.8,
    price: 149,
    originalPrice: 199,
    category: 'Computer Science',
    technologies: ['Python', 'Java', 'JavaScript'],
    featured: true
  },
  {
    id: 3,
    title: 'Machine Learning Fundamentals',
    slug: 'machine-learning-fundamentals',
    description: 'Introduction to ML algorithms, Python programming, and practical AI applications across real-world industries and projects.',
    image: '/courses/ml.jpg',
    instructor: 'Dr. Emily Rodriguez',
    duration: '14 weeks',
    level: 'Intermediate',
    students: 756,
    rating: 4.7,
    price: 249,
    originalPrice: 349,
    category: 'AI/ML',
    technologies: ['Python', 'TensorFlow', 'Scikit-learn'],
    featured: true
  }
];

export default function FeaturedCourses() {
  return (
    <section className="py-16 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Featured <span className="text-teal-600 dark:text-teal-400">Courses</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-neutral-300 max-w-3xl mx-auto">
            Start your journey with our most popular courses, designed by industry experts 
            and loved by thousands of students worldwide.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button size="lg" className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300">
            View All Courses
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
