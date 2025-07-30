"use client";

import React from 'react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Github, Linkedin, Twitter, Star } from 'lucide-react';
import instructorsData from '@/data/instructors.json';

export default function TeamSection() {
  const topInstructors = instructorsData.instructors.slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          Meet Our Expert Team
        </h2>
        <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Our world-class instructors bring years of industry experience and passion for education to help you succeed.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {topInstructors.map((instructor) => (
          <Card key={instructor.id} className="bg-slate-800/50 border-slate-700 group hover:border-teal-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-teal-500/10">
            <CardContent className="p-6">
              <div className="relative mb-6">
                <Image
                  src={instructor.image}
                  alt={instructor.name}
                  width={120}
                  height={120}
                  className="w-24 h-24 rounded-full mx-auto object-cover"
                />
                <div className="absolute -top-2 -right-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white p-2 rounded-full">
                  <Star className="w-4 h-4 fill-current" />
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-xl font-bold text-white mb-2">{instructor.name}</h3>
                <p className="text-teal-400 text-sm mb-3">{instructor.designation}</p>
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">{instructor.bio}</p>
                
                <div className="flex flex-wrap gap-1 justify-center mb-4">
                  {instructor.specialties.slice(0, 3).map((specialty) => (
                    <Badge key={specialty} variant="outline" className="text-xs border-slate-600 text-slate-300">
                      {specialty}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex items-center justify-center space-x-3 text-gray-400">
                  <a href={instructor.social.linkedin} className="hover:text-blue-400 transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href={instructor.social.github} className="hover:text-gray-200 transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                  <a href={instructor.social.twitter} className="hover:text-blue-300 transition-colors">
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
                
                <div className="mt-4 text-xs text-gray-500">
                  {instructor.students.toLocaleString()} students • {instructor.rating}★ rating
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
