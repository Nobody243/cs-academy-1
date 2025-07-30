"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Award, Target, Star } from 'lucide-react';

export default function CompanyStats() {
  const stats = [
    { value: "50,000+", label: "Students Graduated", icon: Users },
    { value: "94%", label: "Job Placement Rate", icon: Target },
    { value: "500+", label: "Hiring Partners", icon: Award },
    { value: "4.8/5", label: "Average Rating", icon: Star }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-8">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index} className="bg-slate-800/50 border-slate-700 text-center group hover:border-teal-500/50 transition-colors">
              <CardContent className="p-6">
                <IconComponent className="w-8 h-8 text-teal-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <div className="text-2xl sm:text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
