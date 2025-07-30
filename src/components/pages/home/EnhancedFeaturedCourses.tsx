"use client";

import React from 'react';
import CourseCard from '@/components/shared/CourseCard';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';
import coursesData from '@/data/courses.json';

export default function EnhancedFeaturedCourses() {
  const featuredCourses = coursesData.featuredCourses.filter(course => course.featured);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center mb-4">
          <Star className="w-5 h-5 text-teal-400 mr-2" />
          <span className="text-base text-teal-500 font-semibold tracking-wide uppercase">
            Featured Courses
          </span>
          <Star className="w-5 h-5 text-teal-400 ml-2" />
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-6 dark:text-white">
          Learn with the <span className="text-gradient">Best</span>
        </h2>
        <p className="text-lg sm:text-xl text-gray-800 dark:text-gray-200 max-w-3xl mx-auto leading-relaxed">
          Master in-demand skills with our most popular courses, taught by industry experts 
          and designed to get you job-ready.
        </p>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
        {featuredCourses.map((course) => (
          <CourseCard 
            key={course.id} 
            course={course}
            className="transform hover:-translate-y-2 transition-all duration-300"
          />
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center">
        <Link href="/courses">
          <Button className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-base">
            View All Courses
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </Link>
      </div>

      {/* Stats Section */}
      <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
        <div className="group hover:scale-105 transition-transform duration-300">
          <div className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-teal-400 transition-colors">
            50+
          </div>
          <div className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Expert Courses
          </div>
        </div>
        <div className="group hover:scale-105 transition-transform duration-300">
          <div className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-400 transition-colors">
            25k+
          </div>
          <div className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Students Enrolled
          </div>
        </div>
        <div className="group hover:scale-105 transition-transform duration-300">
          <div className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-400 transition-colors">
            4.8★
          </div>
          <div className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Average Rating
          </div>
        </div>
        <div className="group hover:scale-105 transition-transform duration-300">
          <div className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-green-400 transition-colors">
            94%
          </div>
          <div className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Job Placement
          </div>
        </div>
      </div>
    </div>
  );
}
