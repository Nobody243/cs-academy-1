"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Award, Users, TrendingUp } from 'lucide-react';

export default function CompanyTimeline() {
  const timeline = [
    {
      year: "2020",
      title: "CS Academy Founded",
      description: "Started with a vision to democratize computer science education",
      icon: Award,
      color: "from-purple-500 to-pink-500"
    },
    {
      year: "2021",
      title: "10,000 Students",
      description: "Reached our first major milestone with 10,000 enrolled students",
      icon: Users,
      color: "from-blue-500 to-teal-500"
    },
    {
      year: "2022",
      title: "Industry Partnerships",
      description: "Formed partnerships with major tech companies for job placements",
      icon: TrendingUp,
      color: "from-teal-500 to-green-500"
    },
    {
      year: "2023",
      title: "Global Expansion",
      description: "Opened offices in New York, London, Singapore, and Toronto",
      icon: Calendar,
      color: "from-orange-500 to-red-500"
    },
    {
      year: "2024",
      title: "50,000 Graduates",
      description: "Celebrated 50,000+ successful graduates with 94% job placement rate",
      icon: Award,
      color: "from-violet-500 to-purple-500"
    },
    {
      year: "2025",
      title: "AI-Powered Learning",
      description: "Launching next-generation AI-powered personalized learning platform",
      icon: TrendingUp,
      color: "from-cyan-500 to-blue-500"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          Our Growth Journey
        </h2>
        <p className="text-lg sm:text-xl text-gray-800 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
          From a small startup to a global education platform, see how we&apos;ve grown and evolved over the years.
        </p>
      </div>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-1/2 transform -translate-x-0.5 w-0.5 h-full bg-gradient-to-b from-teal-500 to-blue-500 hidden lg:block"></div>

        <div className="space-y-12">
          {timeline.map((item, index) => {
            const IconComponent = item.icon;
            const isEven = index % 2 === 0;
            
            return (
              <div key={index} className={`flex items-center ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex-col lg:space-x-8`}>
                {/* Content Card */}
                <div className={`w-full lg:w-5/12 ${isEven ? 'lg:text-right' : 'lg:text-left'} text-center`}>
                  <Card className="bg-white dark:bg-slate-800/50 border-gray-200 dark:border-slate-700 group hover:border-teal-500/50 transition-colors shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-center lg:justify-start mb-4">
                        <div className={`bg-gradient-to-r ${item.color} p-3 rounded-full`}>
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold text-teal-600 dark:text-teal-400 mb-3">{item.title}</h3>
                      <p className="text-gray-700 dark:text-gray-400 leading-relaxed">{item.description}</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Timeline Dot */}
                <div className="relative lg:w-2/12 flex justify-center my-8 lg:my-0">
                  <div className={`w-6 h-6 bg-gradient-to-r ${item.color} rounded-full border-4 border-white dark:border-slate-900 z-10`}></div>
                </div>

                {/* Spacer */}
                <div className="w-full lg:w-5/12"></div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
