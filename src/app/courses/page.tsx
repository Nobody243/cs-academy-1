'use client';

import React from 'react';
import Image from 'next/image';
import { ProtectedRoute } from '@/components/common';
import { Spotlight } from '@/components/ui/Spotlight';
import { Badge } from '@/components/ui/badge';
import { 
  Clock, 
  Users, 
  Star, 
  ArrowRight, 
  Filter,
  Search,
  BookOpen,
  Award,
  TrendingUp,
  Code
} from 'lucide-react';

export default function CoursesPage() {
  return (
    <ProtectedRoute>
      <CoursesContent />
    </ProtectedRoute>
  );
}

function CoursesContent() {
  const categories = [
    'All Courses',
    'Web Development',
    'Mobile Development',
    'Data Science',
    'AI & Machine Learning',
    'Cybersecurity',
    'DevOps'
  ];

  const levels = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];

  const courses = [
    {
      id: 1,
      title: 'Full Stack Web Development',
      description: 'Master modern web development with React, Node.js, and MongoDB. Build real-world projects from scratch.',
      image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&h=300&fit=crop',
      category: 'Web Development',
      level: 'Intermediate',
      duration: '16 weeks',
      students: 1250,
      rating: 4.9,
      price: 15000,
      instructor: 'Dr. Sarah Johnson',
      features: [
        'React & Next.js',
        'Node.js & Express',
        'MongoDB & PostgreSQL',
        'Real-world projects',
        'Job placement support'
      ]
    },
    {
      id: 2,
      title: 'Mobile App Development',
      description: 'Create stunning mobile apps for iOS and Android using React Native and Flutter.',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=300&fit=crop',
      category: 'Mobile Development',
      level: 'Intermediate',
      duration: '14 weeks',
      students: 890,
      rating: 4.8,
      price: 18000,
      instructor: 'Prof. Michael Chen',
      features: [
        'React Native',
        'Flutter & Dart',
        'App Store deployment',
        'UI/UX principles',
        'Backend integration'
      ]
    },
    {
      id: 3,
      title: 'Data Science & Analytics',
      description: 'Learn Python, machine learning, and data visualization to become a data scientist.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=300&fit=crop',
      category: 'Data Science',
      level: 'Beginner',
      duration: '20 weeks',
      students: 756,
      rating: 4.9,
      price: 22000,
      instructor: 'Dr. Aisha Khan',
      features: [
        'Python & R',
        'Machine Learning',
        'Data Visualization',
        'Statistical Analysis',
        'Real datasets'
      ]
    },
    {
      id: 4,
      title: 'AI & Machine Learning',
      description: 'Deep dive into artificial intelligence, neural networks, and deep learning algorithms.',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=300&fit=crop',
      category: 'AI & Machine Learning',
      level: 'Advanced',
      duration: '24 weeks',
      students: 432,
      rating: 5.0,
      price: 28000,
      instructor: 'Dr. James Rodriguez',
      features: [
        'Neural Networks',
        'Deep Learning',
        'Computer Vision',
        'NLP & Text Analysis',
        'Research projects'
      ]
    },
    {
      id: 5,
      title: 'Cybersecurity Fundamentals',
      description: 'Learn to protect systems and networks from cyber threats with hands-on security training.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=300&fit=crop',
      category: 'Cybersecurity',
      level: 'Beginner',
      duration: '12 weeks',
      students: 623,
      rating: 4.7,
      price: 16000,
      instructor: 'Lisa Thompson',
      features: [
        'Network Security',
        'Ethical Hacking',
        'Risk Assessment',
        'Security Tools',
        'Compliance & Auditing'
      ]
    },
    {
      id: 6,
      title: 'DevOps Engineering',
      description: 'Master CI/CD, containerization, and cloud infrastructure for modern software delivery.',
      image: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=600&h=300&fit=crop',
      category: 'DevOps',
      level: 'Intermediate',
      duration: '18 weeks',
      students: 567,
      rating: 4.8,
      price: 20000,
      instructor: 'David Kumar',
      features: [
        'Docker & Kubernetes',
        'CI/CD Pipelines',
        'AWS & Azure',
        'Infrastructure as Code',
        'Monitoring & Logging'
      ]
    }
  ];

  const stats = [
    { icon: BookOpen, number: '50+', label: 'Courses Available' },
    { icon: Users, number: '50,000+', label: 'Students Enrolled' },
    { icon: Award, number: '95%', label: 'Completion Rate' },
    { icon: TrendingUp, number: '94%', label: 'Job Placement' },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black/[0.96] antialiased bg-grid-black/[0.02] dark:bg-grid-white/[0.02]">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-6 bg-teal-600 text-white">Our Courses</Badge>
            <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-gray-900 to-gray-600 dark:from-neutral-50 dark:to-neutral-400 mb-6">
              Transform Your Career with
              <span className="text-teal-500 dark:text-teal-400"> Expert-Led Courses</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-neutral-300 mb-8 leading-relaxed">
              Choose from our comprehensive range of technology courses designed by industry experts. 
              From beginner-friendly bootcamps to advanced specializations.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-100 dark:bg-slate-900/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-600 rounded-full mb-4">
                  <stat.icon className="w-8 h-8 text-gray-900 dark:text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">{stat.number}</div>
                <div className="text-neutral-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-gray-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search courses..."
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-neutral-400 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-colors"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-4">
              <Filter className="text-gray-500 dark:text-neutral-400 w-5 h-5" />
              <select className="px-4 py-3 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg text-gray-900 dark:text-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-colors">
                {categories.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              
              <select className="px-4 py-3 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg text-gray-900 dark:text-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-colors">
                {levels.map((level) => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div 
                key={course.id} 
                className="group bg-gray-50 dark:bg-slate-800/50 rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden hover:border-teal-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-teal-500/10"
              >
                {/* Course Image */}
                <div className="relative overflow-hidden">
                  <Image
                    src={course.image}
                    alt={course.title}
                    width={600}
                    height={300}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-teal-600 text-white">
                      {course.level}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-black/70 backdrop-blur-sm rounded-lg px-3 py-1">
                      <span className="text-green-400 font-bold text-lg">
                        PKR {course.price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Course Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <Badge className="text-xs bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-neutral-300 mb-3">
                      {course.category}
                    </Badge>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-neutral-400 text-sm leading-relaxed line-clamp-3">
                      {course.description}
                    </p>
                  </div>

                  {/* Course Meta */}
                  <div className="flex items-center justify-between mb-4 text-sm text-neutral-400">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {course.duration}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {course.students}
                    </div>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 mr-1 fill-yellow-500 text-yellow-500" />
                      {course.rating}
                    </div>
                  </div>

                  {/* Instructor */}
                  <div className="mb-4">
                    <p className="text-sm text-neutral-400">
                      Instructor: <span className="text-teal-400">{course.instructor}</span>
                    </p>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">What you&apos;ll learn:</h4>
                    <ul className="space-y-1">
                      {course.features.slice(0, 3).map((feature, index) => (
                        <li key={index} className="text-xs text-gray-600 dark:text-neutral-400 flex items-center">
                          <Code className="w-3 h-3 mr-2 text-teal-500 dark:text-teal-400" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Button */}
                  <button className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-teal-500 hover:to-cyan-500 transition-all duration-300 flex items-center justify-center group/button">
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/button:translate-x-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-100 dark:bg-slate-900/30">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Ready to Start Learning?
            </h2>
            <p className="text-xl text-neutral-300 mb-8">
              Join thousands of students who have transformed their careers with our expert-led courses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-teal-500 hover:to-cyan-500 transition-all duration-300">
                Browse All Courses
              </button>
              <button className="border border-teal-600 text-teal-400 px-8 py-3 rounded-lg font-semibold hover:bg-teal-600 hover:text-white transition-all duration-300">
                Contact Admissions
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
