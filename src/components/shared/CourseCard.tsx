"use client";

import React from 'react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Star, Clock, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';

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

interface CourseCardProps {
  course: Course;
  className?: string;
}

export default function CourseCard({ course, className = "" }: CourseCardProps) {
  return (
    <div className={`group overflow-hidden bg-slate-800/50 border border-slate-700 rounded-xl hover:border-teal-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-teal-500/10 ${className}`}>
      <div className="relative overflow-hidden">
        <Image
          src={course.image}
          alt={course.title}
          width={400}
          height={240}
          className="w-full h-48 sm:h-56 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-3 left-3 flex gap-2">
          {course.featured && (
            <Badge className="bg-gradient-to-r from-teal-500 to-blue-500 text-white">
              <Star className="w-3 h-3 mr-1 fill-current" />
              Featured
            </Badge>
          )}
          <Badge variant="secondary" className="bg-slate-800/80 text-slate-200">
            {course.level}
          </Badge>
        </div>
        <div className="absolute top-3 right-3">
          <Badge className="bg-green-600 text-white font-semibold">
            ${course.price}
          </Badge>
        </div>
      </div>
      
      <div className="p-6">
        <div className="mb-3">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-teal-300 transition-colors line-clamp-2">
            {course.title}
          </h3>
          <p className="text-slate-800 dark:text-slate-200 text-sm line-clamp-3 leading-relaxed">
            {course.description}
          </p>
        </div>
        
        <div className="flex items-center justify-between mb-4 text-sm text-slate-800 dark:text-slate-200">
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            {course.duration}
          </div>
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1" />
            {course.students.toLocaleString()} students
          </div>
          <div className="flex items-center">
            <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
            {course.rating}
          </div>
        </div>
        
        <div className="mb-4">
          <p className="text-sm text-slate-800 dark:text-slate-200 mb-2">Instructor: {course.instructor}</p>
          <div className="flex flex-wrap gap-1">
            {course.technologies.slice(0, 3).map((tech) => (
              <Badge key={tech} variant="outline" className="text-xs border-slate-600 text-slate-800 dark:text-slate-200">
                {tech}
              </Badge>
            ))}
            {course.technologies.length > 3 && (
              <Badge variant="outline" className="text-xs border-slate-600 text-slate-800 dark:text-slate-200">
                +{course.technologies.length - 3} more
              </Badge>
            )}
          </div>
        </div>
        
        <Link 
          href={`/courses/${course.slug}`}
          className="inline-flex items-center justify-center w-full px-4 py-3 bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-105 group/button"
        >
          Learn More
          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/button:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
