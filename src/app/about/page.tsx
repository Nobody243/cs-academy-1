'use client';

import React from 'react';
import Image from 'next/image';
import { ProtectedRoute } from '@/components/common';
import { Spotlight } from '@/components/ui/Spotlight';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Target, Users, Award, Calendar, TrendingUp } from 'lucide-react';

export default function AboutPage() {
  return (
    <ProtectedRoute>
      <AboutContent />
    </ProtectedRoute>
  );
}

function AboutContent() {
  const stats = [
    { number: '50,000+', label: 'Students Graduated', icon: Users },
    { number: '94%', label: 'Job Placement Rate', icon: TrendingUp },
    { number: '500+', label: 'Industry Partners', icon: Award },
    { number: '9', label: 'Years of Excellence', icon: Calendar },
  ];

  const values = [
    {
      icon: Target,
      title: 'Excellence in Education',
      description: 'We strive to deliver the highest quality computer science education with hands-on learning experiences.',
    },
    {
      icon: Users,
      title: 'Student-Centered Approach',
      description: 'Every student matters. We provide personalized attention and support to ensure your success.',
    },
    {
      icon: CheckCircle,
      title: 'Industry Relevance',
      description: 'Our curriculum is constantly updated to reflect the latest industry trends and technologies.',
    },
    {
      icon: Award,
      title: 'Career Excellence',
      description: 'We focus on building not just technical skills but also professional competencies for career success.',
    },
  ];

  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face&auto=format',
      bio: 'PhD in Computer Science from MIT, 15+ years in tech industry.',
    },
    {
      name: 'Prof. Michael Chen',
      role: 'Academic Director',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face&auto=format',
      bio: 'Former Google senior engineer, expert in algorithms and data structures.',
    },
    {
      name: 'Dr. Aisha Khan',
      role: 'Research Head',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face&auto=format',
      bio: 'AI researcher with publications in top-tier conferences.',
    },
    {
      name: 'James Rodriguez',
      role: 'Industry Relations',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face&auto=format',
      bio: 'Former startup founder, connects students with industry opportunities.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
      <div className="relative">
        <Spotlight
          className="hidden sm:block -top-40 left-0 md:left-60 md:-top-20"
          fill="white"
          id="about-spotlight-desktop"
        />
        <Spotlight
          className="sm:hidden -top-20 -left-10 h-[60vh] w-[120vw]"
          fill="white"
          id="about-spotlight-mobile"
        />
      
        {/* Hero Section */}
        <section className="relative pt-20 pb-16 bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 dark:bg-gradient-to-br dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
          <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-6 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-600 dark:text-teal-400 border-teal-500/30">About CS Academy</Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Transforming Lives Through
              <span className="block bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent"> Technology Education</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              For over 9 years, CS Academy has been at the forefront of computer science education, 
              empowering students to build successful careers in technology through innovative learning experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-full mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">{stat.number}</div>
                <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-br from-gray-50/30 via-teal-50/20 to-cyan-50/30 dark:bg-gradient-to-br dark:from-slate-800/30 dark:via-slate-900/20 dark:to-slate-800/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Mission & Vision
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-teal-600 dark:text-teal-400 mb-3">Mission</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    To provide accessible, high-quality computer science education that prepares students 
                    for successful careers in technology while fostering innovation, critical thinking, 
                    and lifelong learning.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-teal-600 dark:text-teal-400 mb-3">Vision</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    To be the leading institution for technology education, recognized globally for 
                    excellence in teaching, innovation in curriculum, and success in producing 
                    industry-ready professionals.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop&auto=format"
                alt="Students collaborating"
                width={600}
                height={400}
                className="rounded-xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white dark:bg-slate-900/50">
      
        <div className="container mx-auto px-4">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Core Values</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              These principles guide everything we do and shape the learning experience for our students.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-full mb-6">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gradient-to-br from-gray-50/30 via-teal-50/20 to-cyan-50/30 dark:bg-gradient-to-br dark:from-slate-800/30 dark:via-slate-900/20 dark:to-slate-800/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Meet Our Leadership</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Our experienced team of educators and industry experts are dedicated to your success.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6 mx-auto w-48 h-48 rounded-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{member.name}</h3>
                <p className="text-teal-600 dark:text-teal-400 mb-3">{member.role}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 dark:bg-gradient-to-br dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Join thousands of successful graduates who have transformed their careers with CS Academy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-teal-700 hover:to-cyan-700 transition-all duration-300 shadow-lg">
                Explore Courses
              </button>
              <button className="border border-teal-600 text-teal-600 dark:text-teal-400 px-8 py-3 rounded-lg font-semibold hover:bg-gradient-to-r hover:from-teal-600 hover:to-cyan-600 hover:text-white transition-all duration-300">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
